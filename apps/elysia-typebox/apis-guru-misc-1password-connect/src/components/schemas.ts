import { t } from 'elysia'

export const APIRequestSchema = t.Object(
  {
    action: t.Optional(t.UnionEnum(['READ', 'CREATE', 'UPDATE', 'DELETE'], { default: undefined })),
    actor: t.Optional(
      t.Object({
        account: t.Optional(t.String()),
        id: t.Optional(t.String({ format: 'uuid' })),
        jti: t.Optional(t.String()),
        requestIp: t.Optional(t.String()),
        userAgent: t.Optional(t.String()),
      }),
    ),
    requestId: t.Optional(
      t.String({ format: 'uuid', description: 'The unique id used to identify a single request.' }),
    ),
    resource: t.Optional(
      t.Object({
        item: t.Optional(t.Object({ id: t.Optional(t.String({ pattern: '^[\\da-z]{26}$' })) })),
        itemVersion: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        type: t.Optional(t.UnionEnum(['ITEM', 'VAULT'], { default: undefined })),
        vault: t.Optional(t.Object({ id: t.Optional(t.String({ pattern: '^[\\da-z]{26}$' })) })),
      }),
    ),
    result: t.Optional(t.UnionEnum(['SUCCESS', 'DENY'], { default: undefined })),
    timestamp: t.ReadonlyOptional(
      t.Date({
        description: 'The time at which the request was processed by the server.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Represents a request that was made to the API. Including what Token was used and what resource was accessed.',
  },
)

export const ErrorResponseSchema = t.Object({
  message: t.Optional(t.String({ description: 'A message detailing the error' })),
  status: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'HTTP Status Code' })),
})

export const GeneratorRecipeSchema = t.Object(
  {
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
    length: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 64,
        description: 'Length of the generated value',
        default: 32,
      }),
    ),
  },
  {
    description:
      'The recipe is used in conjunction with the "generate" property to set the character set used to generate a new secure value',
  },
)

export const FieldSchema = t.Object({
  entropy: t.ReadonlyOptional(
    t.Number({
      description: 'For fields with a purpose of `PASSWORD` this is the entropy of the value',
      readOnly: true,
    }),
  ),
  generate: t.Optional(
    t.Boolean({
      description: 'If value is not present then a new value should be generated for this field',
      default: false,
    }),
  ),
  id: t.String(),
  label: t.Optional(t.String()),
  purpose: t.Optional(
    t.UnionEnum(['', 'USERNAME', 'PASSWORD', 'NOTES'], {
      description:
        'Some item types, Login and Password, have fields used for autofill. This property indicates that purpose and is required for some item types.',
      default: undefined,
    }),
  ),
  recipe: t.Optional(GeneratorRecipeSchema),
  section: t.Optional(t.Object({ id: t.Optional(t.String()) })),
  type: t.UnionEnum(['STRING', 'EMAIL', 'CONCEALED', 'URL', 'TOTP', 'DATE', 'MONTH_YEAR', 'MENU'], {
    default: 'STRING',
  }),
  value: t.Optional(t.String()),
})

export const FileSchema = t.Object(
  {
    content: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Base64-encoded contents of the file. Only set if size <= OP_MAX_INLINE_FILE_SIZE_KB kb and `inline_files` is set to `true`.',
      }),
    ),
    content_path: t.ReadonlyOptional(
      t.String({
        description:
          'Path of the Connect API that can be used to download the contents of this file.',
        readOnly: true,
      }),
    ),
    id: t.Optional(t.String({ description: 'ID of the file' })),
    name: t.Optional(t.String({ description: 'Name of the file' })),
    section: t.Optional(
      t.Object(
        { id: t.Optional(t.String()) },
        { description: 'For files that are in a section, this field describes the section.' },
      ),
    ),
    size: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Size in bytes of the file' }),
    ),
  },
  {
    example: {
      content: 'VGhlIGZ1dHVyZSBiZWxvbmdzIHRvIHRoZSBjdXJpb3VzLgo=',
      content_path:
        'v1/vaults/ionaiwtdvgclrixbt6ztpqcxnq/items/p7eflcy7f5mk7vg6zrzf5rjjyu/files/6r65pjq33banznomn7q22sj44e/content',
      id: '6r65pjq33banznomn7q22sj44e',
      name: 'foo.txt',
      size: 35,
    },
  },
)

export const ItemSchema = t.Object({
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
  createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  favorite: t.Optional(t.Boolean({ default: false })),
  id: t.Optional(t.String({ pattern: '^[\\da-z]{26}$' })),
  lastEditedBy: t.ReadonlyOptional(t.String({ readOnly: true })),
  state: t.ReadonlyOptional(
    t.UnionEnum(['ARCHIVED', 'DELETED'], { readOnly: true, default: undefined }),
  ),
  tags: t.Optional(t.Array(t.String())),
  title: t.Optional(t.String()),
  updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  urls: t.Optional(
    t.Array(
      t.Object({
        href: t.String({ format: 'url' }),
        label: t.Optional(t.String()),
        primary: t.Optional(t.Boolean()),
      }),
      {
        example: [{ href: 'https://example.com', primary: true }, { href: 'https://example.org' }],
      },
    ),
  ),
  vault: t.Object({ id: t.String({ pattern: '^[\\da-z]{26}$' }) }),
  version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const FullItemSchema = t.Intersect([
  ItemSchema,
  t.Object({
    fields: t.Optional(t.Array(FieldSchema)),
    files: t.Optional(t.Array(FileSchema)),
    sections: t.Optional(
      t.Array(t.Object({ id: t.Optional(t.String()), label: t.Optional(t.String()) })),
    ),
  }),
])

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
    message: t.Optional(
      t.String({ description: 'Human-readable message for explaining the current state.' }),
    ),
    service: t.Optional(t.String()),
    status: t.Optional(t.String()),
  },
  { description: 'The state of a registered server dependency.' },
)

export const VaultSchema = t.Object({
  attributeVersion: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The vault version' }),
  ),
  contentVersion: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The version of the vault contents' }),
  ),
  createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
  description: t.Optional(t.String()),
  id: t.Optional(t.String({ pattern: '^[\\da-z]{26}$' })),
  items: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of active items in the vault' }),
  ),
  name: t.Optional(t.String()),
  type: t.Optional(
    t.UnionEnum(['USER_CREATED', 'PERSONAL', 'EVERYONE', 'TRANSFER'], { default: undefined }),
  ),
  updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
})
