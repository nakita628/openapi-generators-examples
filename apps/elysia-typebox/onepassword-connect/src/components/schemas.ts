import { t } from 'elysia'

export const ErrorResponseSchema = t.Object({
  status: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'HTTP Status Code' })),
  message: t.Optional(t.String({ description: 'A message detailing the error' })),
})

export const FileSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'ID of the file' })),
    name: t.Optional(t.String({ description: 'Name of the file' })),
    size: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Size in bytes of the file' }),
    ),
    content_path: t.ReadonlyOptional(
      t.String({
        description:
          'Path of the Connect API that can be used to download the contents of this file.',
        readOnly: true,
      }),
    ),
    section: t.Optional(
      t.Object(
        { id: t.Optional(t.String()) },
        { description: 'For files that are in a section, this field describes the section.' },
      ),
    ),
    content: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Base64-encoded contents of the file. Only set if size <= OP_MAX_INLINE_FILE_SIZE_KB kb and `inline_files` is set to `true`.',
      }),
    ),
  },
  {
    example: {
      id: '6r65pjq33banznomn7q22sj44e',
      name: 'foo.txt',
      size: 35,
      content_path:
        'v1/vaults/ionaiwtdvgclrixbt6ztpqcxnq/items/p7eflcy7f5mk7vg6zrzf5rjjyu/files/6r65pjq33banznomn7q22sj44e/content',
      content: 'VGhlIGZ1dHVyZSBiZWxvbmdzIHRvIHRoZSBjdXJpb3VzLgo=',
    },
  },
)

export const VaultSchema = t.Object({
  id: t.Optional(t.String({ pattern: '^[\\da-z]{26}$' })),
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  attributeVersion: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The vault version' }),
  ),
  contentVersion: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The version of the vault contents' }),
  ),
  items: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of active items in the vault' }),
  ),
  type: t.Optional(
    t.UnionEnum(['USER_CREATED', 'PERSONAL', 'EVERYONE', 'TRANSFER'], { default: undefined }),
  ),
  createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
})

export const GeneratorRecipeSchema = t.Object(
  {
    length: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 64,
        description: 'Length of the generated value',
        default: 32,
      }),
    ),
    characterSets: t.Optional(
      t.Array(t.UnionEnum(['LETTERS', 'DIGITS', 'SYMBOLS'], { default: undefined }), {
        uniqueItems: true,
      }),
    ),
    excludeCharacters: t.Optional(
      t.String({
        example: 'abc1',
        description: 'List of all characters that should be excluded from generated passwords.',
      }),
    ),
  },
  {
    description:
      'The recipe is used in conjunction with the "generate" property to set the character set used to generate a new secure value',
  },
)

export const ItemSchema = t.Object({
  id: t.Optional(t.String({ pattern: '^[\\da-z]{26}$' })),
  title: t.Optional(t.String()),
  vault: t.Object({ id: t.String({ pattern: '^[\\da-z]{26}$' }) }),
  category: t.UnionEnum(
    [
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
    ],
    { default: undefined },
  ),
  urls: t.Optional(
    t.Array(
      t.Object({
        label: t.Optional(t.String()),
        primary: t.Optional(t.Boolean()),
        href: t.String({ format: 'url' }),
      }),
      {
        example: [{ primary: true, href: 'https://example.com' }, { href: 'https://example.org' }],
      },
    ),
  ),
  favorite: t.Optional(t.Boolean({ default: false })),
  tags: t.Optional(t.Array(t.String())),
  version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  state: t.ReadonlyOptional(
    t.UnionEnum(['ARCHIVED', 'DELETED'], { readOnly: true, default: undefined }),
  ),
  createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  lastEditedBy: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const FieldSchema = t.Object({
  id: t.String(),
  section: t.Optional(t.Object({ id: t.Optional(t.String()) })),
  type: t.UnionEnum(['STRING', 'EMAIL', 'CONCEALED', 'URL', 'TOTP', 'DATE', 'MONTH_YEAR', 'MENU'], {
    default: 'STRING',
  }),
  purpose: t.Optional(
    t.UnionEnum(['', 'USERNAME', 'PASSWORD', 'NOTES'], {
      description:
        'Some item types, Login and Password, have fields used for autofill. This property indicates that purpose and is required for some item types.',
      default: undefined,
    }),
  ),
  label: t.Optional(t.String()),
  value: t.Optional(t.String()),
  generate: t.Optional(
    t.Boolean({
      description: 'If value is not present then a new value should be generated for this field',
      default: false,
    }),
  ),
  recipe: t.Optional(GeneratorRecipeSchema),
  entropy: t.ReadonlyOptional(
    t.Number({
      description: 'For fields with a purpose of `PASSWORD` this is the entropy of the value',
      readOnly: true,
    }),
  ),
})

export const FullItemSchema = t.Intersect([
  ItemSchema,
  t.Object({
    sections: t.Optional(
      t.Array(t.Object({ id: t.Optional(t.String()), label: t.Optional(t.String()) })),
    ),
    fields: t.Optional(t.Array(FieldSchema)),
    files: t.Optional(t.Array(FileSchema)),
  }),
])

export const APIRequestSchema = t.Object(
  {
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'The unique id used to identify a single request.' }),
    ),
    timestamp: t.ReadonlyOptional(
      t.Date({
        description: 'The time at which the request was processed by the server.',
        readOnly: true,
      }),
    ),
    action: t.Optional(t.UnionEnum(['READ', 'CREATE', 'UPDATE', 'DELETE'], { default: undefined })),
    result: t.Optional(t.UnionEnum(['SUCCESS', 'DENY'], { default: undefined })),
    actor: t.Optional(
      t.Object({
        id: t.Optional(t.String({ format: 'uuid' })),
        account: t.Optional(t.String()),
        jti: t.Optional(t.String()),
        userAgent: t.Optional(t.String()),
        requestIp: t.Optional(t.String()),
      }),
    ),
    resource: t.Optional(
      t.Object({
        type: t.Optional(t.UnionEnum(['ITEM', 'VAULT'], { default: undefined })),
        vault: t.Optional(t.Object({ id: t.Optional(t.String({ pattern: '^[\\da-z]{26}$' })) })),
        item: t.Optional(t.Object({ id: t.Optional(t.String({ pattern: '^[\\da-z]{26}$' })) })),
        itemVersion: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  },
  {
    description:
      'Represents a request that was made to the API. Including what Token was used and what resource was accessed.',
  },
)

export const PatchSchema = t.Array(
  t.Object({
    op: t.UnionEnum(['add', 'remove', 'replace'], { default: undefined }),
    path: t.String({
      example: '/fields/06gnn2b95example10q91512p5/label',
      description:
        'An RFC6901 JSON Pointer pointing to the Item document, an Item Attribute, and Item Field by Field ID, or an Item Field Attribute',
    }),
    value: t.Optional(t.Object({})),
  }),
)

export const ServiceDependencySchema = t.Object(
  {
    service: t.Optional(t.String()),
    status: t.Optional(t.String()),
    message: t.Optional(
      t.String({ description: 'Human-readable message for explaining the current state.' }),
    ),
  },
  { description: 'The state of a registered server dependency.' },
)
