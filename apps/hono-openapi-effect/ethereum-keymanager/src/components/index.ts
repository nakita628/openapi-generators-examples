import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const PubkeySchema = Schema.String.check(Schema.isPattern(/^0x[a-fA-F0-9]{96}$/))
  .annotate({
    description:
      "The validator's BLS public key, uniquely identifying them. _48-bytes, hex encoded with 0x prefix, case insensitive._\n",
    jsonSchemaExamples: [
      '0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a',
    ],
  })
  .annotate({ identifier: 'Pubkey' })

export type Pubkey = Schema.Schema.Type<typeof PubkeySchema>

export const EthAddressSchema = Schema.String.check(Schema.isPattern(/^0x[a-fA-F0-9]{40}$/))
  .annotate({
    description: 'An address on the execution (Ethereum 1) network.',
    jsonSchemaExamples: ['0xAbcF8e0d4e9587369b2301D0790347320302cc09'],
  })
  .annotate({ identifier: 'EthAddress' })

export type EthAddress = Schema.Schema.Type<typeof EthAddressSchema>

export const KeystoreSchema = Schema.String.annotate({
  description:
    'JSON serialized representation of a single keystore in EIP-2335: BLS12-381 Keystore format.\n',
  jsonSchemaExamples: [
    '{"version":4,"uuid":"9f75a3fa-1e5a-49f9-be3d-f5a19779c6fa","path":"m/12381/3600/0/0/0","pubkey":"93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a","crypto":{"kdf":{"function":"pbkdf2","params":{"dklen":32,"c":262144,"prf":"hmac-sha256","salt":"8ff8f22ef522a40f99c6ce07fdcfc1db489d54dfbc6ec35613edf5d836fa1407"},"message":""},"checksum":{"function":"sha256","params":{},"message":"9678a69833d2576e3461dd5fa80f6ac73935ae30d69d07659a709b3cd3eddbe3"},"cipher":{"function":"aes-128-ctr","params":{"iv":"31b69f0ac97261e44141b26aa0da693f"},"message":"e8228bafec4fcbaca3b827e586daad381d53339155b034e5eaae676b715ab05e"}}}',
  ],
}).annotate({ identifier: 'Keystore' })

export type Keystore = Schema.Schema.Type<typeof KeystoreSchema>

export const Uint64Schema = Schema.String.check(Schema.isPattern(/^(0|[1-9][0-9]{0,19})$/))
  .annotate({ jsonSchemaExamples: ['30000000'] })
  .annotate({ identifier: 'Uint64' })

export type Uint64 = Schema.Schema.Type<typeof Uint64Schema>

export const BuilderEntrySchema = Schema.Struct({
  url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({
    description: "The URL this entry's requests are sent to.\n",
    jsonSchemaExamples: ['https://builder.example.com'],
  }),
  auth_data: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^0x(?:[a-fA-F0-9]{2}){1,4096}$/)).annotate({
      description:
        "Opaque data used to authenticate this validator's requests to the builder. Agreed with the\nbuilder out of band and placed verbatim in the `BuilderRequestAuth.data` the validator\nsigns. The builder checks the signature and the exact bytes. Its meaning is left to the two\nparties (for example, a shared secret). At most `MAX_BUILDER_AUTH_DATA_SIZE` (4096) bytes.\n\nThe keymanager treats this value as opaque bytes: it only ever compares `auth_data` values\nfor equality, and never parses or inspects them. When no value has been agreed with the\nbuilder out of band, the caller SHOULD set `auth_data` to the hex encoded\n[default auth data](https://github.com/ethereum/builder-specs/blob/main/specs/gloas/validator.md#default-auth-data)\nderived from the builder URL, its hostname: it is deterministic, distinct per builder, and\nrequires no coordination between the signers of a distributed validator. That is purely a\nconvention about what tooling writes into the field.\n\nOmitting it leaves the validator client to derive it from the entry's `url` the same way,\nsince the builder requires authentication on every bid request. A zero-length `auth_data`\nis invalid.\n",
      jsonSchemaExamples: ['0x6275696c6465722e6578616d706c652e636f6d'],
    }),
  ),
  builder_pubkeys: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = PubkeySchema
        const M1 = Schema.Unknown.annotate({
          description:
            "A builder's BLS public key. _48-bytes, hex encoded with 0x prefix, case insensitive._",
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    )
      .check(Schema.isMaxLength(64))
      .annotate({
        description:
          'The builder BLS public keys this entry accepts bids from. Empty or omitted accepts any\nbuilder; otherwise a bid not signed by one of them MUST NOT be accepted.\n',
      }),
  ),
  max_execution_payment: Schema.optionalKey(
    (() => {
      const M0 = Uint64Schema
      const M1 = Schema.Unknown.annotate({
        description:
          "A cap, in Gwei, on the execution payment counted from this builder: a bid is valued\nat its `value` plus `min(execution_payment, max_execution_payment)`, so payment above\nthe cap adds nothing to the bid's chances.\n\n`0` counts no execution payment, leaving the bid valued at its trustless `value`\nalone. `MAX_EXECUTION_PAYMENT` (`2**64 - 1`) counts any amount in full.\n",
        jsonSchemaExamples: ['250000000'],
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  min_bid: Schema.optionalKey(
    (() => {
      const M0 = Uint64Schema
      const M1 = Schema.Unknown.annotate({
        description:
          "A floor, in Gwei, on the total payment accepted from this builder, counting a bid's\n`value` plus its counted `execution_payment` (see `max_execution_payment`).\n",
        jsonSchemaExamples: ['10000000'],
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  builder_boost_factor: Schema.optionalKey(
    (() => {
      const M0 = Uint64Schema
      const M1 = Schema.Unknown.annotate({
        description:
          "Percentage multiplier weighting this builder's bid against other builder bids and the\nlocal payload. Below `100` disfavors this builder, above `100` favors it.\n\nValues that encode common preferences:\n\n* `0`: prefer the local payload unless an error makes it unviable.\n* `100`: profit maximization; choose whichever pays more.\n* `2**64 - 1`: prefer this builder unless an error or health check makes it unviable.\n",
        jsonSchemaExamples: ['100'],
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({
    description:
      'One builder a validator public key may source blocks from.\n\nNo two entries may share both their `url` and their `auth_data`. `url` is compared as the\nexact string and `auth_data` as the decoded bytes, so hex case does not distinguish entries,\nand an omitted `auth_data` is compared as the value the validator client would derive for it.\nOne request is made per entry, so several entries MAY share a `url` with different `auth_data`,\nsince several builders may be reachable at one `url`.\n\nSee [produceBlockV4](https://ethereum.github.io/beacon-APIs/#/Validator/produceBlockV4) for the\nselection rule.\n',
  })
  .annotate({ identifier: 'BuilderEntry' })

export type BuilderEntry = Schema.Schema.Type<typeof BuilderEntrySchema>

export const BuilderConfigSchema = Schema.Struct({
  min_bid: Schema.optionalKey(
    (() => {
      const M0 = Uint64Schema
      const M1 = Schema.Unknown.annotate({
        description:
          "This key's default `min_bid`, in Gwei. Applies to any entry that omits its own, and to\np2p bids.\n",
        jsonSchemaExamples: ['10000000'],
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  builder_boost_factor: Schema.optionalKey(
    (() => {
      const M0 = Uint64Schema
      const M1 = Schema.Unknown.annotate({
        description:
          "This key's default `builder_boost_factor`. Applies to any entry that omits its own, and\nto p2p bids.\n\n* `0`: prefer the local payload unless an error makes it unviable.\n* `100`: profit maximization; choose whichever pays more.\n* `2**64 - 1`: prefer the bid unless an error or health check makes it unviable.\n",
        jsonSchemaExamples: ['100'],
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  builders: Schema.optionalKey(
    Schema.Array(BuilderEntrySchema)
      .check(Schema.isMaxLength(64))
      .annotate({
        description:
          "The builders this key sources bids from, replacing any the validator client is configured\nwith. Omit this field to use the validator client's builders instead. Send an empty array to\nuse none, so no bid is requested from any builder and p2p bids remain this key's only\nsource.\n",
      }),
  ),
})
  .annotate({
    description:
      "How a validator public key sources blocks from builders.\n\nAn empty `builders` list requests bids from no builder, overriding any builders the validator\nclient is configured with globally; with a `builder_boost_factor` of `0` the key also prefers\nits local build. This differs from having no configuration, which follows the validator client\nin full.\n\n`BuilderConfig` carries a `min_bid` and a `builder_boost_factor` that are this key's defaults.\nAn entry that omits its own takes the default, so one value covers every builder without being\nrepeated on each entry, and the defaults also apply to p2p bids.\n\nThe validator client resolves the configuration before it reaches the beacon node. An omitted\n`builders` list resolves to the builders the validator client is configured with globally, or\nto an empty list if there are none, and this key's defaults apply to those entries all the\nsame. Within an entry, an omitted `min_bid` or `builder_boost_factor` takes this key's\ndefault, and then the validator client's own configuration; an omitted\n`max_execution_payment` takes the validator client's configuration; an omitted `auth_data` is\nderived from the entry's `url` as described in `BuilderEntry`; an omitted `builder_pubkeys`\nresolves to the empty list.\n",
  })
  .annotate({ identifier: 'BuilderConfig' })

export type BuilderConfig = Schema.Schema.Type<typeof BuilderConfigSchema>

export const FeeRecipientSchema = Schema.Struct({
  pubkey: Schema.optionalKey(PubkeySchema),
  ethaddress: EthAddressSchema,
}).annotate({ identifier: 'FeeRecipient' })

export type FeeRecipient = Schema.Schema.Type<typeof FeeRecipientSchema>

export const GasLimitSchema = Schema.Struct({
  pubkey: Schema.optionalKey(PubkeySchema),
  gas_limit: Uint64Schema,
}).annotate({ identifier: 'GasLimit' })

export type GasLimit = Schema.Schema.Type<typeof GasLimitSchema>

export const GraffitiSchema = Schema.String.annotate({
  description: 'Arbitrary data to set in the graffiti field of BeaconBlockBody',
  jsonSchemaExamples: ['plain text value'],
}).annotate({ identifier: 'Graffiti' })

export type Graffiti = Schema.Schema.Type<typeof GraffitiSchema>

export const SignerDefinitionSchema = Schema.Struct({
  pubkey: PubkeySchema,
  url: Schema.optionalKey(Schema.Unknown),
  readonly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The signer associated with this pubkey cannot be deleted from the API',
    }),
  ),
}).annotate({ identifier: 'SignerDefinition' })

export type SignerDefinition = Schema.Schema.Type<typeof SignerDefinitionSchema>

export const ImportRemoteSignerDefinitionSchema = Schema.Struct({
  pubkey: PubkeySchema,
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to API implementing EIP-3030: BLS Remote Signer HTTP API',
      jsonSchemaExamples: ['https://remote.signer'],
    }),
  ),
}).annotate({ identifier: 'ImportRemoteSignerDefinition' })

export type ImportRemoteSignerDefinition = Schema.Schema.Type<
  typeof ImportRemoteSignerDefinitionSchema
>

export const SlashingProtectionDataSchema = Schema.String.annotate({
  description:
    'JSON serialized representation of the slash protection data in format defined in EIP-3076: Slashing Protection Interchange Format.\n',
  jsonSchemaExamples: [
    '{"metadata":{"interchange_format_version":"5","genesis_validators_root":"0xcf8e0d4e9587369b2301d0790347320302cc0943d5a1884560367e8208d920f2"},"data":[{"pubkey":"0x93247f2209abcacf57b75a51dafae777f9dd38bc7053d1af526f220a7489a6d3a2753e5f3e8b1cfe39b56f43611df74a","signed_blocks":[],"signed_attestations":[]}]}',
  ],
}).annotate({ identifier: 'SlashingProtectionData' })

export type SlashingProtectionData = Schema.Schema.Type<typeof SlashingProtectionDataSchema>

export const ErrorResponseSchema = Schema.Struct({
  message: Schema.String.annotate({
    description: 'Detailed error message',
    jsonSchemaExamples: ['description of the error that occurred'],
  }),
}).annotate({ identifier: 'ErrorResponse' })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const SignedVoluntaryExitSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.Struct({
      epoch: Schema.optionalKey(
        (() => {
          const M0 = Uint64Schema
          const M1 = Schema.Unknown.annotate({ description: 'Minimum epoch for processing exit.' })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
      validator_index: Schema.optionalKey(
        (() => {
          const M0 = Uint64Schema
          const M1 = Schema.Unknown.annotate({ description: 'Index of the exiting validator.' })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    }).annotate({
      description:
        'The [`VoluntaryExit`](https://github.com/ethereum/consensus-specs/blob/v1.0.1/specs/phase0/beacon-chain.md#voluntaryexit) object from the CL spec.',
    }),
  ),
  signature: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9a-fA-F]*$/),
      Schema.isPattern(/^0x[a-fA-F0-9]{192}$/),
    ).annotate({
      jsonSchemaExamples: [
        '0x1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505cc411d61252fb6cb3fa0017b679f8bb2305b26a285fa2737f175668d0dff91cc1b66ac1fb663c9bc59509846d6ec05345bd908eda73e670af888da41af171505',
      ],
    }),
  ),
})
  .annotate({
    description:
      'The [`SignedVoluntaryExit`](https://github.com/ethereum/consensus-specs/blob/v1.0.1/specs/phase0/beacon-chain.md#signedvoluntaryexit) object from the CL spec.',
  })
  .annotate({ identifier: 'SignedVoluntaryExit' })

export type SignedVoluntaryExit = Schema.Schema.Type<typeof SignedVoluntaryExitSchema>

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'URL safe, opaque token',
}

export const BadRequestResponse = {
  description: 'Bad request. Request was malformed and could not be processed',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
  },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized, no token is found',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
  },
}
export const ForbiddenResponse = {
  description: 'Forbidden, a token is found but is invalid',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
  },
}
export const NotFoundResponse = {
  description: 'The key was not found on the server',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
  },
}
export const InternalErrorResponse = {
  description:
    'Internal server error. The server encountered an unexpected error indicative of\na serious fault in the system, or a bug.\n',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
  },
}
