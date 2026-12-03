import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BuilderConfigSchema,
  BuilderEntrySchema,
  EthAddressSchema,
  FeeRecipientSchema,
  GasLimitSchema,
  GraffitiSchema,
  ImportRemoteSignerDefinitionSchema,
  KeystoreSchema,
  PubkeySchema,
  SignedVoluntaryExitSchema,
  SignerDefinitionSchema,
  SlashingProtectionDataSchema,
  Uint64Schema,
} from '../components'

const t = initTRPC.create()

export const ethRouter = t.router({
  getEthV1Keystores: t.procedure
    .output(
      type({
        data: type(
          type({
            validating_pubkey: PubkeySchema,
            'derivation_path?': type('string').describe(
              'The derivation path (if present in the imported keystore).',
            ),
            'readonly?': type('boolean').describe(
              'The key associated with this pubkey cannot be deleted from the API',
            ),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1Keystores: t.procedure
    .input(
      type({
        keystores: type(KeystoreSchema)
          .array()
          .describe('JSON-encoded keystore files generated with the Launchpad.'),
        passwords: type('string[]').describe(
          'Passwords to unlock imported keystore files. `passwords[i]` must unlock `keystores[i]`.',
        ),
        'slashing_protection?': SlashingProtectionDataSchema,
      }),
    )
    .output(
      type({
        data: type(
          type({
            status: type("'imported' | 'duplicate' | 'error'").describe(
              "- imported: Keystore successfully decrypted and imported to keymanager permanent storage\n- duplicate: Keystore's pubkey is already known to the keymanager\n- error: Any other status different to the above: decrypting error, I/O errors, etc.\n",
            ),
            'message?': type('string').describe('error message if status == error'),
          }),
        )
          .array()
          .describe(
            'Status result of each `request.keystores` with same length and order of `request.keystores`',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1Keystores: t.procedure
    .input(type({ pubkeys: type(PubkeySchema).array().describe('List of public keys to delete.') }))
    .output(
      type({
        data: type(
          type({
            status: type("'deleted' | 'not_active' | 'not_found' | 'error'").describe(
              "- deleted: key was active and removed\n- not_active: slashing protection data returned but key was not active\n- not_found: key was not found to be removed, and no slashing data can be returned\n- error: unexpected condition meant the key could not be removed (the key was actually found, but we couldn't stop using it) - this would be a sign that making it active elsewhere would almost certainly cause you headaches / slashing conditions etc.\n",
            ),
            'message?': type('string').describe('error message if status == error'),
          }),
        )
          .array()
          .describe('Deletion status of all keys in `request.pubkeys` in the same order.'),
        slashing_protection: SlashingProtectionDataSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1Remotekeys: t.procedure
    .output(type({ data: type(SignerDefinitionSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1Remotekeys: t.procedure
    .input(type({ remote_keys: type(ImportRemoteSignerDefinitionSchema).array() }))
    .output(
      type({
        data: type(
          type({
            status: type("'imported' | 'duplicate' | 'error'").describe(
              "- imported: Remote key successfully imported to validator client permanent storage\n- duplicate: Remote key's pubkey is already known to the validator client\n- error: Any other status different to the above: I/O errors, etc.\n",
            ),
            'message?': type('string').describe('error message if status == error'),
          }),
        )
          .array()
          .describe(
            'Status result of each `request.remote_keys` with same length and order of `request.remote_keys`',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1Remotekeys: t.procedure
    .input(type({ pubkeys: type(PubkeySchema).array().describe('List of public keys to delete.') }))
    .output(
      type({
        data: type(
          type({
            status: type("'deleted' | 'not_found' | 'error'").describe(
              "- deleted: key was active and removed\n- not_found: key was not found to be removed\n- error: unexpected condition meant the key could not be removed (the key was actually found,\n  but we couldn't stop using it) - this would be a sign that making it active elsewhere would\n  almost certainly cause you headaches / slashing conditions etc.\n",
            ),
            'message?': type('string').describe('error message if status == error'),
          }),
        )
          .array()
          .describe('Deletion status of all keys in `request.pubkeys` in the same order.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorPubkeyBuilderConfig: t.procedure
    .input(type({ pubkey: PubkeySchema }))
    .output(type({ data: BuilderConfigSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPubkeyBuilderConfig: t.procedure
    .input(
      type({
        pubkey: PubkeySchema,
        'min_bid?': type(Uint64Schema).and(
          type('unknown').describe(
            "This key's default `min_bid`, in Gwei. Applies to any entry that omits its own, and to\np2p bids.\n",
          ),
        ),
        'builder_boost_factor?': type(Uint64Schema).and(
          type('unknown').describe(
            "This key's default `builder_boost_factor`. Applies to any entry that omits its own, and\nto p2p bids.\n\n* `0`: prefer the local payload unless an error makes it unviable.\n* `100`: profit maximization; choose whichever pays more.\n* `2**64 - 1`: prefer the bid unless an error or health check makes it unviable.\n",
          ),
        ),
        'builders?': type(type(BuilderEntrySchema).array())
          .and(type('unknown[] <= 64'))
          .describe(
            "The builders this key sources bids from, replacing any the validator client is configured\nwith. Omit this field to use the validator client's builders instead. Send an empty array to\nuse none, so no bid is requested from any builder and p2p bids remain this key's only\nsource.\n",
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1ValidatorPubkeyBuilderConfig: t.procedure
    .input(type({ pubkey: PubkeySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorPubkeyFeerecipient: t.procedure
    .input(type({ pubkey: PubkeySchema }))
    .output(type({ data: FeeRecipientSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPubkeyFeerecipient: t.procedure
    .input(type({ pubkey: PubkeySchema, ethaddress: EthAddressSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1ValidatorPubkeyFeerecipient: t.procedure
    .input(type({ pubkey: PubkeySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorPubkeyGasLimit: t.procedure
    .input(type({ pubkey: PubkeySchema }))
    .output(type({ data: GasLimitSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPubkeyGasLimit: t.procedure
    .input(type({ pubkey: PubkeySchema, gas_limit: Uint64Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1ValidatorPubkeyGasLimit: t.procedure
    .input(type({ pubkey: PubkeySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorPubkeyGraffiti: t.procedure
    .input(type({ pubkey: PubkeySchema }))
    .output(type({ data: type({ 'pubkey?': PubkeySchema, graffiti: GraffitiSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPubkeyGraffiti: t.procedure
    .input(type({ pubkey: PubkeySchema, graffiti: GraffitiSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1ValidatorPubkeyGraffiti: t.procedure
    .input(type({ pubkey: PubkeySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPubkeyVoluntaryExit: t.procedure
    .input(type({ pubkey: PubkeySchema, 'epoch?': Uint64Schema }))
    .output(type({ data: SignedVoluntaryExitSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
