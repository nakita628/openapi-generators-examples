import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ErrorResponseSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'HTTP Status Code' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'A message detailing the error' }),
  ),
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const FileSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the file' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the file' })),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Size in bytes of the file' }),
  ),
  content_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path of the Connect API that can be used to download the contents of this file.',
      readOnly: true,
    }),
  ),
  section: Schema.optionalKey(
    Schema.Struct({ id: Schema.optionalKey(Schema.String) }).annotate({
      description: 'For files that are in a section, this field describes the section.',
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Base64-encoded contents of the file. Only set if size <= OP_MAX_INLINE_FILE_SIZE_KB kb and `inline_files` is set to `true`.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      id: '6r65pjq33banznomn7q22sj44e',
      name: 'foo.txt',
      size: 35,
      content_path:
        'v1/vaults/ionaiwtdvgclrixbt6ztpqcxnq/items/p7eflcy7f5mk7vg6zrzf5rjjyu/files/6r65pjq33banznomn7q22sj44e/content',
      content: 'VGhlIGZ1dHVyZSBiZWxvbmdzIHRvIHRoZSBjdXJpb3VzLgo=',
    },
  ],
})

export type File = Schema.Schema.Type<typeof FileSchema>

export const VaultSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/))),
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  attributeVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The vault version' }),
  ),
  contentVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The version of the vault contents',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of active items in the vault',
    }),
  ),
  type: Schema.optionalKey(Schema.Literals(['USER_CREATED', 'PERSONAL', 'EVERYONE', 'TRANSFER'])),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
})

export type Vault = Schema.Schema.Type<typeof VaultSchema>

export const GeneratorRecipeSchema = Schema.Struct({
  length: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(64),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(32)))
    .annotate({ description: 'Length of the generated value' }),
  characterSets: Schema.optionalKey(
    Schema.Array(Schema.Literals(['LETTERS', 'DIGITS', 'SYMBOLS'])).check(Schema.isUnique()),
  ),
  excludeCharacters: Schema.optionalKey(
    Schema.String.annotate({
      description: 'List of all characters that should be excluded from generated passwords.',
      jsonSchemaExamples: ['abc1'],
    }),
  ),
}).annotate({
  description:
    'The recipe is used in conjunction with the "generate" property to set the character set used to generate a new secure value',
})

export type GeneratorRecipe = Schema.Schema.Type<typeof GeneratorRecipeSchema>

export const ItemSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/))),
  title: Schema.optionalKey(Schema.String),
  vault: Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)) }),
  category: Schema.Literals([
    'LOGIN',
    'PASSWORD',
    'API_CREDENTIAL',
    'SERVER',
    'DATABASE',
    'CREDIT_CARD',
    'MEMBERSHIP',
    'PASSPORT',
    'SOFTWARE_LICENSE',
    'OUTDOOR_LICENSE',
    'SECURE_NOTE',
    'WIRELESS_ROUTER',
    'BANK_ACCOUNT',
    'DRIVER_LICENSE',
    'IDENTITY',
    'REWARD_PROGRAM',
    'DOCUMENT',
    'EMAIL_ACCOUNT',
    'SOCIAL_SECURITY_NUMBER',
    'MEDICAL_RECORD',
    'SSH_KEY',
    'CUSTOM',
  ]),
  urls: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        label: Schema.optionalKey(Schema.String),
        primary: Schema.optionalKey(Schema.Boolean),
        href: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      }),
    ).annotate({
      jsonSchemaExamples: [
        [{ primary: true, href: 'https://example.com' }, { href: 'https://example.org' }],
      ],
    }),
  ),
  favorite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  state: Schema.optionalKey(Schema.Literals(['ARCHIVED', 'DELETED']).annotate({ readOnly: true })),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  lastEditedBy: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const FieldSchema = Schema.Struct({
  id: Schema.String,
  section: Schema.optionalKey(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
  type: Schema.Literals([
    'STRING',
    'EMAIL',
    'CONCEALED',
    'URL',
    'TOTP',
    'DATE',
    'MONTH_YEAR',
    'MENU',
  ]).pipe(Schema.withDecodingDefault(Effect.succeed('STRING'))),
  purpose: Schema.optionalKey(
    Schema.Literals(['', 'USERNAME', 'PASSWORD', 'NOTES']).annotate({
      description:
        'Some item types, Login and Password, have fields used for autofill. This property indicates that purpose and is required for some item types.',
    }),
  ),
  label: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
  generate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If value is not present then a new value should be generated for this field',
  }),
  recipe: Schema.optionalKey(GeneratorRecipeSchema),
  entropy: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'For fields with a purpose of `PASSWORD` this is the entropy of the value',
      readOnly: true,
    }),
  ),
})

export type Field = Schema.Schema.Type<typeof FieldSchema>

export const FullItemSchema = (() => {
  const M0 = ItemSchema
  const M1 = Schema.Struct({
    sections: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    fields: Schema.optionalKey(Schema.Array(FieldSchema)),
    files: Schema.optionalKey(Schema.Array(FileSchema)),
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
})()

export type FullItem = Schema.Schema.Type<typeof FullItemSchema>

export const APIRequestSchema = Schema.Struct({
  requestId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The unique id used to identify a single request.',
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time at which the request was processed by the server.',
      readOnly: true,
    }),
  ),
  action: Schema.optionalKey(Schema.Literals(['READ', 'CREATE', 'UPDATE', 'DELETE'])),
  result: Schema.optionalKey(Schema.Literals(['SUCCESS', 'DENY'])),
  actor: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      account: Schema.optionalKey(Schema.String),
      jti: Schema.optionalKey(Schema.String),
      userAgent: Schema.optionalKey(Schema.String),
      requestIp: Schema.optionalKey(Schema.String),
    }),
  ),
  resource: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literals(['ITEM', 'VAULT'])),
      vault: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/))),
        }),
      ),
      item: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/))),
        }),
      ),
      itemVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
}).annotate({
  description:
    'Represents a request that was made to the API. Including what Token was used and what resource was accessed.',
})

export type APIRequest = Schema.Schema.Type<typeof APIRequestSchema>

export const PatchSchema = Schema.Array(
  Schema.Struct({
    op: Schema.Literals(['add', 'remove', 'replace']),
    path: Schema.String.annotate({
      description:
        'An RFC6901 JSON Pointer pointing to the Item document, an Item Attribute, and Item Field by Field ID, or an Item Field Attribute',
      jsonSchemaExamples: ['/fields/06gnn2b95example10q91512p5/label'],
    }),
    value: Schema.optionalKey(Schema.Struct({})),
  }),
)

export type Patch = Schema.Schema.Type<typeof PatchSchema>

export const ServiceDependencySchema = Schema.Struct({
  service: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable message for explaining the current state.',
    }),
  ),
}).annotate({ description: 'The state of a registered server dependency.' })

export type ServiceDependency = Schema.Schema.Type<typeof ServiceDependencySchema>

export const ConnectTokenSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const getActivityHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
        .annotate({ jsonSchemaExamples: [10] }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ jsonSchemaExamples: [50] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(APIRequestSchema)),
})

export const getVaultsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['name eq "Some Vault Name"'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VaultSchema)),
})

export const getVaultsVaultUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(VaultSchema),
})

export const getVaultsVaultUuidItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['title eq "Some Item Name"'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ItemSchema)),
})

export const postVaultsVaultUuidItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)) }),
  ),
  json: Schema.toStandardSchemaV1(FullItemSchema),
  response: Schema.toStandardSchemaV1(FullItemSchema),
})

export const getVaultsVaultUuidItemsItemUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
      itemUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(FullItemSchema),
})

export const putVaultsVaultUuidItemsItemUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
      itemUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
    }),
  ),
  json: Schema.toStandardSchemaV1(FullItemSchema),
  response: Schema.toStandardSchemaV1(FullItemSchema),
})

export const deleteVaultsVaultUuidItemsItemUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
      itemUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
    }),
  ),
})

export const patchVaultsVaultUuidItemsItemUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      vaultUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
      itemUuid: Schema.String.check(Schema.isPattern(/^[\da-z]{26}$/)),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchSchema),
  response: Schema.toStandardSchemaV1(FullItemSchema),
})

export const getVaultsVaultUuidItemsItemUuidFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      vaultUuid: Schema.String.check(Schema.isUUID()),
      itemUuid: Schema.String.check(Schema.isUUID()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      inline_files: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(FileSchema)),
})

export const getVaultsVaultUuidItemsItemUuidFilesFileUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      vaultUuid: Schema.String.check(Schema.isUUID()),
      itemUuid: Schema.String.check(Schema.isUUID()),
      fileUuid: Schema.String.check(Schema.isUUID()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      inline_files: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const getVaultsVaultUuidItemsItemUuidFilesFileUuidContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      vaultUuid: Schema.String.check(Schema.isUUID()),
      itemUuid: Schema.String.check(Schema.isUUID()),
      fileUuid: Schema.String,
    }),
  ),
})

export const getHeartbeatHandler = defineHandler({})

export const getHealthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      version: Schema.String.annotate({ description: "The Connect server's version" }),
      dependencies: Schema.optionalKey(Schema.Array(ServiceDependencySchema)),
    }),
  ),
})

export const getMetricsHandler = defineHandler({})
