import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const APIRequestSchema = z
  .object({
    action: z.enum(['READ', 'CREATE', 'UPDATE', 'DELETE']).exactOptional(),
    actor: z
      .object({
        account: z.string().exactOptional(),
        id: z.uuid().exactOptional(),
        jti: z.string().exactOptional(),
        requestIp: z.string().exactOptional(),
        userAgent: z.string().exactOptional(),
      })
      .exactOptional(),
    requestId: z
      .uuid()
      .meta({ description: 'The unique id used to identify a single request.' })
      .exactOptional(),
    resource: z
      .object({
        item: z
          .object({
            id: z
              .string()
              .regex(/^[\da-z]{26}$/)
              .exactOptional(),
          })
          .exactOptional(),
        itemVersion: z.int().exactOptional(),
        type: z.enum(['ITEM', 'VAULT']).exactOptional(),
        vault: z
          .object({
            id: z
              .string()
              .regex(/^[\da-z]{26}$/)
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    result: z.enum(['SUCCESS', 'DENY']).exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time at which the request was processed by the server.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a request that was made to the API. Including what Token was used and what resource was accessed.',
  })

export type APIRequest = z.infer<typeof APIRequestSchema>

export const ErrorResponseSchema = z.object({
  message: z.string().meta({ description: 'A message detailing the error' }).exactOptional(),
  status: z.int().meta({ description: 'HTTP Status Code' }).exactOptional(),
})

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const GeneratorRecipeSchema = z
  .object({
    characterSets: z
      .array(z.enum(['LETTERS', 'DIGITS', 'SYMBOLS']))
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
    excludeCharacters: z
      .string()
      .meta({
        description: 'List of all characters that should be excluded from generated passwords.',
        examples: ['abc1'],
      })
      .exactOptional(),
    length: z
      .int()
      .min(1)
      .max(64)
      .default(32)
      .meta({ description: 'Length of the generated value' })
      .exactOptional(),
  })
  .meta({
    description:
      'The recipe is used in conjunction with the "generate" property to set the character set used to generate a new secure value',
  })

export type GeneratorRecipe = z.infer<typeof GeneratorRecipeSchema>

export const FieldSchema = z.object({
  entropy: z
    .number()
    .meta({
      description: 'For fields with a purpose of `PASSWORD` this is the entropy of the value',
      readOnly: true,
    })
    .exactOptional(),
  generate: z
    .boolean()
    .default(false)
    .meta({
      description: 'If value is not present then a new value should be generated for this field',
    })
    .exactOptional(),
  id: z.string(),
  label: z.string().exactOptional(),
  purpose: z
    .enum(['', 'USERNAME', 'PASSWORD', 'NOTES'])
    .meta({
      description:
        'Some item types, Login and Password, have fields used for autofill. This property indicates that purpose and is required for some item types.',
    })
    .exactOptional(),
  recipe: GeneratorRecipeSchema.exactOptional(),
  section: z.object({ id: z.string().exactOptional() }).exactOptional(),
  type: z
    .enum(['STRING', 'EMAIL', 'CONCEALED', 'URL', 'TOTP', 'DATE', 'MONTH_YEAR', 'MENU'])
    .default('STRING'),
  value: z.string().exactOptional(),
})

export type Field = z.infer<typeof FieldSchema>

export const FileSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          'Base64-encoded contents of the file. Only set if size <= OP_MAX_INLINE_FILE_SIZE_KB kb and `inline_files` is set to `true`.',
      })
      .exactOptional(),
    content_path: z
      .string()
      .meta({
        description:
          'Path of the Connect API that can be used to download the contents of this file.',
        readOnly: true,
      })
      .exactOptional(),
    id: z.string().meta({ description: 'ID of the file' }).exactOptional(),
    name: z.string().meta({ description: 'Name of the file' }).exactOptional(),
    section: z
      .object({ id: z.string().exactOptional() })
      .meta({ description: 'For files that are in a section, this field describes the section.' })
      .exactOptional(),
    size: z.int().meta({ description: 'Size in bytes of the file' }).exactOptional(),
  })
  .meta({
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
  })

export type File = z.infer<typeof FileSchema>

export const ItemSchema = z.object({
  category: z.enum([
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
  createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  favorite: z.boolean().default(false).exactOptional(),
  id: z
    .string()
    .regex(/^[\da-z]{26}$/)
    .exactOptional(),
  lastEditedBy: z.string().meta({ readOnly: true }).exactOptional(),
  state: z.enum(['ARCHIVED', 'DELETED']).meta({ readOnly: true }).exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  title: z.string().exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  urls: z
    .array(
      z.object({
        href: z.url(),
        label: z.string().exactOptional(),
        primary: z.boolean().exactOptional(),
      }),
    )
    .meta({
      examples: [[{ href: 'https://example.com', primary: true }, { href: 'https://example.org' }]],
    })
    .exactOptional(),
  vault: z.object({ id: z.string().regex(/^[\da-z]{26}$/) }),
  version: z.int().exactOptional(),
})

export type Item = z.infer<typeof ItemSchema>

export const FullItemSchema = z.intersection(
  ItemSchema,
  z.object({
    fields: z.array(FieldSchema).exactOptional(),
    files: z.array(FileSchema).exactOptional(),
    sections: z
      .array(z.object({ id: z.string().exactOptional(), label: z.string().exactOptional() }))
      .exactOptional(),
  }),
)

export type FullItem = z.infer<typeof FullItemSchema>

export const PatchSchema = z.array(
  z.object({
    op: z.enum(['add', 'remove', 'replace']),
    path: z
      .string()
      .meta({
        description:
          'An RFC6901 JSON Pointer pointing to the Item document, an Item Attribute, and Item Field by Field ID, or an Item Field Attribute',
        examples: ['/fields/06gnn2b95example10q91512p5/label'],
      }),
    value: z.object({}).exactOptional(),
  }),
)

export type Patch = z.infer<typeof PatchSchema>

export const ServiceDependencySchema = z
  .object({
    message: z
      .string()
      .meta({ description: 'Human-readable message for explaining the current state.' })
      .exactOptional(),
    service: z.string().exactOptional(),
    status: z.string().exactOptional(),
  })
  .meta({ description: 'The state of a registered server dependency.' })

export type ServiceDependency = z.infer<typeof ServiceDependencySchema>

export const VaultSchema = z.object({
  attributeVersion: z.int().meta({ description: 'The vault version' }).exactOptional(),
  contentVersion: z
    .int()
    .meta({ description: 'The version of the vault contents' })
    .exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z.string().exactOptional(),
  id: z
    .string()
    .regex(/^[\da-z]{26}$/)
    .exactOptional(),
  items: z.int().meta({ description: 'Number of active items in the vault' }).exactOptional(),
  name: z.string().exactOptional(),
  type: z.enum(['USER_CREATED', 'PERSONAL', 'EVERYONE', 'TRANSFER']).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type Vault = z.infer<typeof VaultSchema>

export const ConnectTokenSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getActivityHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(50)
      .meta({ examples: [10] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .meta({ examples: [50] })
      .exactOptional(),
  }),
  response: z.array(APIRequestSchema),
})

export const getHealthHandler = defineHandler({
  response: z.object({
    dependencies: z.array(ServiceDependencySchema).exactOptional(),
    name: z.string(),
    version: z.string().meta({ description: "The Connect server's version" }),
  }),
})

export const getHeartbeatHandler = defineHandler({})

export const getMetricsHandler = defineHandler({})

export const getVaultsHandler = defineHandler({
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['name eq "Some Vault Name"'] })
      .exactOptional(),
  }),
  response: z.array(VaultSchema),
})

export const getVaultsVaultUuidHandler = defineHandler({
  param: z.object({ vaultUuid: z.string().regex(/^[\da-z]{26}$/) }),
  response: VaultSchema,
})

export const getVaultsVaultUuidItemsHandler = defineHandler({
  param: z.object({ vaultUuid: z.string().regex(/^[\da-z]{26}$/) }),
  query: z.object({
    filter: z
      .string()
      .meta({ examples: ['title eq "Some Item Name"'] })
      .exactOptional(),
  }),
  response: z.array(ItemSchema),
})

export const postVaultsVaultUuidItemsHandler = defineHandler({
  param: z.object({ vaultUuid: z.string().regex(/^[\da-z]{26}$/) }),
  json: FullItemSchema,
  response: FullItemSchema,
})

export const getVaultsVaultUuidItemsItemUuidHandler = defineHandler({
  param: z.object({
    vaultUuid: z.string().regex(/^[\da-z]{26}$/),
    itemUuid: z.string().regex(/^[\da-z]{26}$/),
  }),
  response: FullItemSchema,
})

export const putVaultsVaultUuidItemsItemUuidHandler = defineHandler({
  param: z.object({
    vaultUuid: z.string().regex(/^[\da-z]{26}$/),
    itemUuid: z.string().regex(/^[\da-z]{26}$/),
  }),
  json: FullItemSchema,
  response: FullItemSchema,
})

export const deleteVaultsVaultUuidItemsItemUuidHandler = defineHandler({
  param: z.object({
    vaultUuid: z.string().regex(/^[\da-z]{26}$/),
    itemUuid: z.string().regex(/^[\da-z]{26}$/),
  }),
})

export const patchVaultsVaultUuidItemsItemUuidHandler = defineHandler({
  param: z.object({
    vaultUuid: z.string().regex(/^[\da-z]{26}$/),
    itemUuid: z.string().regex(/^[\da-z]{26}$/),
  }),
  json: PatchSchema,
  response: FullItemSchema,
})

export const getVaultsVaultUuidItemsItemUuidFilesHandler = defineHandler({
  param: z.object({ vaultUuid: z.uuid(), itemUuid: z.uuid() }),
  query: z.object({
    inline_files: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
  response: z.array(FileSchema),
})

export const getVaultsVaultUuidItemsItemUuidFilesFileUuidHandler = defineHandler({
  param: z.object({ vaultUuid: z.uuid(), itemUuid: z.uuid(), fileUuid: z.uuid() }),
  query: z.object({
    inline_files: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
  response: FileSchema,
})

export const getVaultsVaultUuidItemsItemUuidFilesFileUuidContentHandler = defineHandler({
  param: z.object({ vaultUuid: z.uuid(), itemUuid: z.uuid(), fileUuid: z.string() }),
})
