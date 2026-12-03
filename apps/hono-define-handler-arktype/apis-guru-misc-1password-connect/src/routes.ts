import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const APIRequestSchema = type({
  'action?': "'READ' | 'CREATE' | 'UPDATE' | 'DELETE'",
  'actor?': type({
    'account?': 'string',
    'id?': 'string.uuid',
    'jti?': 'string',
    'requestIp?': 'string',
    'userAgent?': 'string',
  }),
  'requestId?': type('string.uuid').describe('The unique id used to identify a single request.'),
  'resource?': type({
    'item?': type({ 'id?': type('string').and(/^[\da-z]{26}$/) }),
    'itemVersion?': 'number.integer',
    'type?': "'ITEM' | 'VAULT'",
    'vault?': type({ 'id?': type('string').and(/^[\da-z]{26}$/) }),
  }),
  'result?': "'SUCCESS' | 'DENY'",
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the request was processed by the server.'),
}).describe(
  'Represents a request that was made to the API. Including what Token was used and what resource was accessed.',
)

export type APIRequest = typeof APIRequestSchema.infer

export const ErrorResponseSchema = type({
  'message?': type('string').describe('A message detailing the error'),
  'status?': type('number.integer').describe('HTTP Status Code'),
})

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const GeneratorRecipeSchema = type({
  'characterSets?': type("'LETTERS' | 'DIGITS' | 'SYMBOLS'")
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  'excludeCharacters?': type('string').describe(
    'List of all characters that should be excluded from generated passwords.',
  ),
  'length?': type('number.integer >= 1 & number.integer <= 64').describe(
    'Length of the generated value',
  ),
}).describe(
  'The recipe is used in conjunction with the "generate" property to set the character set used to generate a new secure value',
)

export type GeneratorRecipe = typeof GeneratorRecipeSchema.infer

export const FieldSchema = type({
  'entropy?': type('number').describe(
    'For fields with a purpose of `PASSWORD` this is the entropy of the value',
  ),
  'generate?': type('boolean').describe(
    'If value is not present then a new value should be generated for this field',
  ),
  id: 'string',
  'label?': 'string',
  'purpose?': type("'' | 'USERNAME' | 'PASSWORD' | 'NOTES'").describe(
    'Some item types, Login and Password, have fields used for autofill. This property indicates that purpose and is required for some item types.',
  ),
  'recipe?': GeneratorRecipeSchema,
  'section?': type({ 'id?': 'string' }),
  type: "'STRING' | 'EMAIL' | 'CONCEALED' | 'URL' | 'TOTP' | 'DATE' | 'MONTH_YEAR' | 'MENU'",
  'value?': 'string',
})

export type Field = typeof FieldSchema.infer

export const FileSchema = type({
  'content?': type('string').describe(
    'Base64-encoded contents of the file. Only set if size <= OP_MAX_INLINE_FILE_SIZE_KB kb and `inline_files` is set to `true`.',
  ),
  'content_path?': type('string').describe(
    'Path of the Connect API that can be used to download the contents of this file.',
  ),
  'id?': type('string').describe('ID of the file'),
  'name?': type('string').describe('Name of the file'),
  'section?': type({ 'id?': 'string' }).describe(
    'For files that are in a section, this field describes the section.',
  ),
  'size?': type('number.integer').describe('Size in bytes of the file'),
})

export type File = typeof FileSchema.infer

export const ItemSchema = type({
  category: type.enumerated(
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
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'favorite?': 'boolean',
  'id?': type('string').and(/^[\da-z]{26}$/),
  'lastEditedBy?': 'string',
  'state?': "'ARCHIVED' | 'DELETED'",
  'tags?': 'string[]',
  'title?': 'string',
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'urls?': type(type({ href: 'string.url', 'label?': 'string', 'primary?': 'boolean' })).array(),
  vault: type({ id: type('string').and(/^[\da-z]{26}$/) }),
  'version?': 'number.integer',
})

export type Item = typeof ItemSchema.infer

export const FullItemSchema = type(ItemSchema).and(
  type({
    'fields?': type(FieldSchema).array(),
    'files?': type(FileSchema).array(),
    'sections?': type(type({ 'id?': 'string', 'label?': 'string' })).array(),
  }),
)

export type FullItem = typeof FullItemSchema.infer

export const PatchSchema = type(
  type({
    op: "'add' | 'remove' | 'replace'",
    path: type('string').describe(
      'An RFC6901 JSON Pointer pointing to the Item document, an Item Attribute, and Item Field by Field ID, or an Item Field Attribute',
    ),
    'value?': type({}),
  }),
).array()

export type Patch = typeof PatchSchema.infer

export const ServiceDependencySchema = type({
  'message?': type('string').describe('Human-readable message for explaining the current state.'),
  'service?': 'string',
  'status?': 'string',
}).describe('The state of a registered server dependency.')

export type ServiceDependency = typeof ServiceDependencySchema.infer

export const VaultSchema = type({
  'attributeVersion?': type('number.integer').describe('The vault version'),
  'contentVersion?': type('number.integer').describe('The version of the vault contents'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string',
  'id?': type('string').and(/^[\da-z]{26}$/),
  'items?': type('number.integer').describe('Number of active items in the vault'),
  'name?': 'string',
  'type?': "'USER_CREATED' | 'PERSONAL' | 'EVERYONE' | 'TRANSFER'",
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type Vault = typeof VaultSchema.infer

export const ConnectTokenSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getActivityHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(APIRequestSchema).array()['~standard'] },
})

export const getHealthHandler = defineHandler({
  response: {
    '~standard': type({
      'dependencies?': type(ServiceDependencySchema).array(),
      name: 'string',
      version: type('string').describe("The Connect server's version"),
    })['~standard'],
  },
})

export const getHeartbeatHandler = defineHandler({})

export const getMetricsHandler = defineHandler({})

export const getVaultsHandler = defineHandler({
  query: { '~standard': type({ 'filter?': 'string' })['~standard'] },
  response: { '~standard': type(VaultSchema).array()['~standard'] },
})

export const getVaultsVaultUuidHandler = defineHandler({
  param: { '~standard': type({ vaultUuid: type('string').and(/^[\da-z]{26}$/) })['~standard'] },
  response: { '~standard': VaultSchema['~standard'] },
})

export const getVaultsVaultUuidItemsHandler = defineHandler({
  param: { '~standard': type({ vaultUuid: type('string').and(/^[\da-z]{26}$/) })['~standard'] },
  query: { '~standard': type({ 'filter?': 'string' })['~standard'] },
  response: { '~standard': type(ItemSchema).array()['~standard'] },
})

export const postVaultsVaultUuidItemsHandler = defineHandler({
  param: { '~standard': type({ vaultUuid: type('string').and(/^[\da-z]{26}$/) })['~standard'] },
  json: { '~standard': FullItemSchema['~standard'] },
  response: { '~standard': FullItemSchema['~standard'] },
})

export const getVaultsVaultUuidItemsItemUuidHandler = defineHandler({
  param: {
    '~standard': type({
      vaultUuid: type('string').and(/^[\da-z]{26}$/),
      itemUuid: type('string').and(/^[\da-z]{26}$/),
    })['~standard'],
  },
  response: { '~standard': FullItemSchema['~standard'] },
})

export const putVaultsVaultUuidItemsItemUuidHandler = defineHandler({
  param: {
    '~standard': type({
      vaultUuid: type('string').and(/^[\da-z]{26}$/),
      itemUuid: type('string').and(/^[\da-z]{26}$/),
    })['~standard'],
  },
  json: { '~standard': FullItemSchema['~standard'] },
  response: { '~standard': FullItemSchema['~standard'] },
})

export const deleteVaultsVaultUuidItemsItemUuidHandler = defineHandler({
  param: {
    '~standard': type({
      vaultUuid: type('string').and(/^[\da-z]{26}$/),
      itemUuid: type('string').and(/^[\da-z]{26}$/),
    })['~standard'],
  },
})

export const patchVaultsVaultUuidItemsItemUuidHandler = defineHandler({
  param: {
    '~standard': type({
      vaultUuid: type('string').and(/^[\da-z]{26}$/),
      itemUuid: type('string').and(/^[\da-z]{26}$/),
    })['~standard'],
  },
  json: { '~standard': PatchSchema['~standard'] },
  response: { '~standard': FullItemSchema['~standard'] },
})

export const getVaultsVaultUuidItemsItemUuidFilesHandler = defineHandler({
  param: { '~standard': type({ vaultUuid: 'string.uuid', itemUuid: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'inline_files?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(FileSchema).array()['~standard'] },
})

export const getVaultsVaultUuidItemsItemUuidFilesFileUuidHandler = defineHandler({
  param: {
    '~standard': type({
      vaultUuid: 'string.uuid',
      itemUuid: 'string.uuid',
      fileUuid: 'string.uuid',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'inline_files?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': FileSchema['~standard'] },
})

export const getVaultsVaultUuidItemsItemUuidFilesFileUuidContentHandler = defineHandler({
  param: {
    '~standard': type({ vaultUuid: 'string.uuid', itemUuid: 'string.uuid', fileUuid: 'string' })[
      '~standard'
    ],
  },
})
