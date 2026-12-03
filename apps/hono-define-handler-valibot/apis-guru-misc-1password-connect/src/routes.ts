import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const APIRequestSchema = v.pipe(
  v.partial(
    v.object({
      action: v.picklist(['READ', 'CREATE', 'UPDATE', 'DELETE']),
      actor: v.partial(
        v.object({
          account: v.string(),
          id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          jti: v.string(),
          requestIp: v.string(),
          userAgent: v.string(),
        }),
      ),
      requestId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The unique id used to identify a single request.'),
      ),
      resource: v.partial(
        v.object({
          item: v.partial(v.object({ id: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)) })),
          itemVersion: v.pipe(v.number(), v.integer()),
          type: v.picklist(['ITEM', 'VAULT']),
          vault: v.partial(v.object({ id: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)) })),
        }),
      ),
      result: v.picklist(['SUCCESS', 'DENY']),
      timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time at which the request was processed by the server.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents a request that was made to the API. Including what Token was used and what resource was accessed.',
  ),
)

export type APIRequest = v.InferOutput<typeof APIRequestSchema>

export const ErrorResponseSchema = v.partial(
  v.object({
    message: v.pipe(v.string(), v.description('A message detailing the error')),
    status: v.pipe(v.pipe(v.number(), v.integer()), v.description('HTTP Status Code')),
  }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const GeneratorRecipeSchema = v.pipe(
  v.object({
    characterSets: v.optional(
      v.pipe(
        v.array(v.picklist(['LETTERS', 'DIGITS', 'SYMBOLS'])),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    excludeCharacters: v.optional(
      v.pipe(
        v.string(),
        v.description('List of all characters that should be excluded from generated passwords.'),
        v.metadata({ examples: ['abc1'] }),
      ),
    ),
    length: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)), 32),
      v.description('Length of the generated value'),
    ),
  }),
  v.description(
    'The recipe is used in conjunction with the "generate" property to set the character set used to generate a new secure value',
  ),
)

export type GeneratorRecipe = v.InferOutput<typeof GeneratorRecipeSchema>

export const FieldSchema = v.object({
  entropy: v.optional(
    v.pipe(
      v.number(),
      v.description('For fields with a purpose of `PASSWORD` this is the entropy of the value'),
      v.metadata({ readOnly: true }),
    ),
  ),
  generate: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If value is not present then a new value should be generated for this field'),
  ),
  id: v.string(),
  label: v.optional(v.string()),
  purpose: v.optional(
    v.pipe(
      v.picklist(['', 'USERNAME', 'PASSWORD', 'NOTES']),
      v.description(
        'Some item types, Login and Password, have fields used for autofill. This property indicates that purpose and is required for some item types.',
      ),
    ),
  ),
  recipe: v.optional(GeneratorRecipeSchema),
  section: v.optional(v.partial(v.object({ id: v.string() }))),
  type: v.optional(
    v.picklist(['STRING', 'EMAIL', 'CONCEALED', 'URL', 'TOTP', 'DATE', 'MONTH_YEAR', 'MENU']),
    'STRING',
  ),
  value: v.optional(v.string()),
})

export type Field = v.InferOutput<typeof FieldSchema>

export const FileSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description(
          'Base64-encoded contents of the file. Only set if size <= OP_MAX_INLINE_FILE_SIZE_KB kb and `inline_files` is set to `true`.',
        ),
      ),
      content_path: v.pipe(
        v.string(),
        v.description(
          'Path of the Connect API that can be used to download the contents of this file.',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(v.string(), v.description('ID of the file')),
      name: v.pipe(v.string(), v.description('Name of the file')),
      section: v.pipe(
        v.partial(v.object({ id: v.string() })),
        v.description('For files that are in a section, this field describes the section.'),
      ),
      size: v.pipe(v.pipe(v.number(), v.integer()), v.description('Size in bytes of the file')),
    }),
  ),
  v.metadata({
    examples: [
      {
        content: 'VGhlIGZ1dHVyZSBiZWxvbmdzIHRvIHRoZSBjdXJpb3VzLgo=',
        content_path:
          'v1/vaults/ionaiwtdvgclrixbt6ztpqcxnq/items/p7eflcy7f5mk7vg6zrzf5rjjyu/files/6r65pjq33banznomn7q22sj44e/content',
        id: '6r65pjq33banznomn7q22sj44e',
        name: 'foo.txt',
        size: 35,
      },
    ],
  }),
)

export type File = v.InferOutput<typeof FileSchema>

export const ItemSchema = v.object({
  category: v.picklist([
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
  createdAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  favorite: v.optional(v.boolean(), false),
  id: v.optional(v.pipe(v.string(), v.regex(/^[\da-z]{26}$/))),
  lastEditedBy: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  state: v.optional(v.pipe(v.picklist(['ARCHIVED', 'DELETED']), v.metadata({ readOnly: true }))),
  tags: v.optional(v.array(v.string())),
  title: v.optional(v.string()),
  updatedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  urls: v.optional(
    v.pipe(
      v.array(
        v.object({
          href: v.pipe(v.string(), v.url()),
          label: v.optional(v.string()),
          primary: v.optional(v.boolean()),
        }),
      ),
      v.metadata({
        examples: [
          [{ href: 'https://example.com', primary: true }, { href: 'https://example.org' }],
        ],
      }),
    ),
  ),
  vault: v.object({ id: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)) }),
  version: v.optional(v.pipe(v.number(), v.integer())),
})

export type Item = v.InferOutput<typeof ItemSchema>

export const FullItemSchema = v.intersect([
  ItemSchema,
  v.partial(
    v.object({
      fields: v.array(FieldSchema),
      files: v.array(FileSchema),
      sections: v.array(v.partial(v.object({ id: v.string(), label: v.string() }))),
    }),
  ),
])

export type FullItem = v.InferOutput<typeof FullItemSchema>

export const PatchSchema = v.array(
  v.object({
    op: v.picklist(['add', 'remove', 'replace']),
    path: v.pipe(
      v.string(),
      v.description(
        'An RFC6901 JSON Pointer pointing to the Item document, an Item Attribute, and Item Field by Field ID, or an Item Field Attribute',
      ),
      v.metadata({ examples: ['/fields/06gnn2b95example10q91512p5/label'] }),
    ),
    value: v.optional(v.object({})),
  }),
)

export type Patch = v.InferOutput<typeof PatchSchema>

export const ServiceDependencySchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.description('Human-readable message for explaining the current state.'),
      ),
      service: v.string(),
      status: v.string(),
    }),
  ),
  v.description('The state of a registered server dependency.'),
)

export type ServiceDependency = v.InferOutput<typeof ServiceDependencySchema>

export const VaultSchema = v.partial(
  v.object({
    attributeVersion: v.pipe(v.pipe(v.number(), v.integer()), v.description('The vault version')),
    contentVersion: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The version of the vault contents'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
    description: v.string(),
    id: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
    items: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of active items in the vault'),
    ),
    name: v.string(),
    type: v.picklist(['USER_CREATED', 'PERSONAL', 'EVERYONE', 'TRANSFER']),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
)

export type Vault = v.InferOutput<typeof VaultSchema>

export const ConnectTokenSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getActivityHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '50',
      ),
      v.metadata({ examples: [10], default: 50 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ examples: [50], default: 0 }),
    ),
  }),
  response: v.array(APIRequestSchema),
})

export const getHealthHandler = defineHandler({
  response: v.object({
    dependencies: v.optional(v.array(ServiceDependencySchema)),
    name: v.string(),
    version: v.pipe(v.string(), v.description("The Connect server's version")),
  }),
})

export const getHeartbeatHandler = defineHandler({})

export const getMetricsHandler = defineHandler({})

export const getVaultsHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.pipe(v.string(), v.metadata({ examples: ['name eq "Some Vault Name"'] })),
    }),
  ),
  response: v.array(VaultSchema),
})

export const getVaultsVaultUuidHandler = defineHandler({
  param: v.object({ vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)) }),
  response: VaultSchema,
})

export const getVaultsVaultUuidItemsHandler = defineHandler({
  param: v.object({ vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)) }),
  query: v.partial(
    v.object({
      filter: v.pipe(v.string(), v.metadata({ examples: ['title eq "Some Item Name"'] })),
    }),
  ),
  response: v.array(ItemSchema),
})

export const postVaultsVaultUuidItemsHandler = defineHandler({
  param: v.object({ vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)) }),
  json: FullItemSchema,
  response: FullItemSchema,
})

export const getVaultsVaultUuidItemsItemUuidHandler = defineHandler({
  param: v.object({
    vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
    itemUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
  }),
  response: FullItemSchema,
})

export const putVaultsVaultUuidItemsItemUuidHandler = defineHandler({
  param: v.object({
    vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
    itemUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
  }),
  json: FullItemSchema,
  response: FullItemSchema,
})

export const deleteVaultsVaultUuidItemsItemUuidHandler = defineHandler({
  param: v.object({
    vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
    itemUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
  }),
})

export const patchVaultsVaultUuidItemsItemUuidHandler = defineHandler({
  param: v.object({
    vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
    itemUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
  }),
  json: PatchSchema,
  response: FullItemSchema,
})

export const getVaultsVaultUuidItemsItemUuidFilesHandler = defineHandler({
  param: v.object({
    vaultUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    itemUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      inline_files: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  response: v.array(FileSchema),
})

export const getVaultsVaultUuidItemsItemUuidFilesFileUuidHandler = defineHandler({
  param: v.object({
    vaultUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    itemUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    fileUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(
    v.object({
      inline_files: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  response: FileSchema,
})

export const getVaultsVaultUuidItemsItemUuidFilesFileUuidContentHandler = defineHandler({
  param: v.object({
    vaultUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    itemUuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    fileUuid: v.string(),
  }),
})
