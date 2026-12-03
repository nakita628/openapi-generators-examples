import { Type, type Static } from 'typebox'

export const APIRequestSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union([
        Type.Literal('READ'),
        Type.Literal('CREATE'),
        Type.Literal('UPDATE'),
        Type.Literal('DELETE'),
      ]),
    ),
    actor: Type.Optional(
      Type.Object({
        account: Type.Optional(Type.String()),
        id: Type.Optional(Type.String({ format: 'uuid' })),
        jti: Type.Optional(Type.String()),
        requestIp: Type.Optional(Type.String()),
        userAgent: Type.Optional(Type.String()),
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The unique id used to identify a single request.',
      }),
    ),
    resource: Type.Optional(
      Type.Object({
        item: Type.Optional(
          Type.Object({ id: Type.Optional(Type.String({ pattern: '^[\\da-z]{26}$' })) }),
        ),
        itemVersion: Type.Optional(Type.Integer()),
        type: Type.Optional(Type.Union([Type.Literal('ITEM'), Type.Literal('VAULT')])),
        vault: Type.Optional(
          Type.Object({ id: Type.Optional(Type.String({ pattern: '^[\\da-z]{26}$' })) }),
        ),
      }),
    ),
    result: Type.Optional(Type.Union([Type.Literal('SUCCESS'), Type.Literal('DENY')])),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which the request was processed by the server.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'APIRequest',
    description:
      'Represents a request that was made to the API. Including what Token was used and what resource was accessed.',
  },
)

export type APIRequest = Static<typeof APIRequestSchema>

export const ErrorResponseSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ description: 'A message detailing the error' })),
    status: Type.Optional(Type.Integer({ description: 'HTTP Status Code' })),
  },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const GeneratorRecipeSchema = Type.Object(
  {
    characterSets: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('LETTERS'), Type.Literal('DIGITS'), Type.Literal('SYMBOLS')]),
        { uniqueItems: true },
      ),
    ),
    excludeCharacters: Type.Optional(
      Type.String({
        description: 'List of all characters that should be excluded from generated passwords.',
        examples: ['abc1'],
      }),
    ),
    length: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 64,
        description: 'Length of the generated value',
        default: 32,
      }),
    ),
  },
  {
    ref: 'GeneratorRecipe',
    description:
      'The recipe is used in conjunction with the "generate" property to set the character set used to generate a new secure value',
  },
)

export type GeneratorRecipe = Static<typeof GeneratorRecipeSchema>

export const FieldSchema = Type.Object(
  {
    entropy: Type.Optional(
      Type.Number({
        description: 'For fields with a purpose of `PASSWORD` this is the entropy of the value',
        readOnly: true,
      }),
    ),
    generate: Type.Optional(
      Type.Boolean({
        description: 'If value is not present then a new value should be generated for this field',
        default: false,
      }),
    ),
    id: Type.String(),
    label: Type.Optional(Type.String()),
    purpose: Type.Optional(
      Type.Union(
        [
          Type.Literal(''),
          Type.Literal('USERNAME'),
          Type.Literal('PASSWORD'),
          Type.Literal('NOTES'),
        ],
        {
          description:
            'Some item types, Login and Password, have fields used for autofill. This property indicates that purpose and is required for some item types.',
        },
      ),
    ),
    recipe: Type.Optional(GeneratorRecipeSchema),
    section: Type.Optional(Type.Object({ id: Type.Optional(Type.String()) })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('STRING'),
          Type.Literal('EMAIL'),
          Type.Literal('CONCEALED'),
          Type.Literal('URL'),
          Type.Literal('TOTP'),
          Type.Literal('DATE'),
          Type.Literal('MONTH_YEAR'),
          Type.Literal('MENU'),
        ],
        { default: 'STRING' },
      ),
    ),
    value: Type.Optional(Type.String()),
  },
  { ref: 'Field' },
)

export type Field = Static<typeof FieldSchema>

export const FileSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description:
          'Base64-encoded contents of the file. Only set if size <= OP_MAX_INLINE_FILE_SIZE_KB kb and `inline_files` is set to `true`.',
      }),
    ),
    content_path: Type.Optional(
      Type.String({
        description:
          'Path of the Connect API that can be used to download the contents of this file.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(Type.String({ description: 'ID of the file' })),
    name: Type.Optional(Type.String({ description: 'Name of the file' })),
    section: Type.Optional(
      Type.Object(
        { id: Type.Optional(Type.String()) },
        { description: 'For files that are in a section, this field describes the section.' },
      ),
    ),
    size: Type.Optional(Type.Integer({ description: 'Size in bytes of the file' })),
  },
  {
    ref: 'File',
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
  },
)

export type File = Static<typeof FileSchema>

export const ItemSchema = Type.Object(
  {
    category: Type.Union([
      Type.Literal('LOGIN'),
      Type.Literal('PASSWORD'),
      Type.Literal('API_CREDENTIAL'),
      Type.Literal('SERVER'),
      Type.Literal('DATABASE'),
      Type.Literal('CREDIT_CARD'),
      Type.Literal('MEMBERSHIP'),
      Type.Literal('PASSPORT'),
      Type.Literal('SOFTWARE_LICENSE'),
      Type.Literal('OUTDOOR_LICENSE'),
      Type.Literal('SECURE_NOTE'),
      Type.Literal('WIRELESS_ROUTER'),
      Type.Literal('BANK_ACCOUNT'),
      Type.Literal('DRIVER_LICENSE'),
      Type.Literal('IDENTITY'),
      Type.Literal('REWARD_PROGRAM'),
      Type.Literal('DOCUMENT'),
      Type.Literal('EMAIL_ACCOUNT'),
      Type.Literal('SOCIAL_SECURITY_NUMBER'),
      Type.Literal('MEDICAL_RECORD'),
      Type.Literal('SSH_KEY'),
      Type.Literal('CUSTOM'),
    ]),
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    favorite: Type.Optional(Type.Boolean({ default: false })),
    id: Type.Optional(Type.String({ pattern: '^[\\da-z]{26}$' })),
    lastEditedBy: Type.Optional(Type.String({ readOnly: true })),
    state: Type.Optional(
      Type.Union([Type.Literal('ARCHIVED'), Type.Literal('DELETED')], { readOnly: true }),
    ),
    tags: Type.Optional(Type.Array(Type.String())),
    title: Type.Optional(Type.String()),
    updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    urls: Type.Optional(
      Type.Array(
        Type.Object({
          href: Type.String(),
          label: Type.Optional(Type.String()),
          primary: Type.Optional(Type.Boolean()),
        }),
        {
          examples: [
            [{ href: 'https://example.com', primary: true }, { href: 'https://example.org' }],
          ],
        },
      ),
    ),
    vault: Type.Object({ id: Type.String({ pattern: '^[\\da-z]{26}$' }) }),
    version: Type.Optional(Type.Integer()),
  },
  { ref: 'Item' },
)

export type Item = Static<typeof ItemSchema>

export const FullItemSchema = Type.Intersect(
  [
    ItemSchema,
    Type.Object({
      fields: Type.Optional(Type.Array(FieldSchema)),
      files: Type.Optional(Type.Array(FileSchema)),
      sections: Type.Optional(
        Type.Array(
          Type.Object({ id: Type.Optional(Type.String()), label: Type.Optional(Type.String()) }),
        ),
      ),
    }),
  ],
  { ref: 'FullItem' },
)

export type FullItem = Static<typeof FullItemSchema>

export const PatchSchema = Type.Array(
  Type.Object({
    op: Type.Union([Type.Literal('add'), Type.Literal('remove'), Type.Literal('replace')]),
    path: Type.String({
      description:
        'An RFC6901 JSON Pointer pointing to the Item document, an Item Attribute, and Item Field by Field ID, or an Item Field Attribute',
      examples: ['/fields/06gnn2b95example10q91512p5/label'],
    }),
    value: Type.Optional(Type.Object({})),
  }),
  { ref: 'Patch' },
)

export type Patch = Static<typeof PatchSchema>

export const ServiceDependencySchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'Human-readable message for explaining the current state.' }),
    ),
    service: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
  },
  { ref: 'ServiceDependency', description: 'The state of a registered server dependency.' },
)

export type ServiceDependency = Static<typeof ServiceDependencySchema>

export const VaultSchema = Type.Object(
  {
    attributeVersion: Type.Optional(Type.Integer({ description: 'The vault version' })),
    contentVersion: Type.Optional(
      Type.Integer({ description: 'The version of the vault contents' }),
    ),
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ pattern: '^[\\da-z]{26}$' })),
    items: Type.Optional(Type.Integer({ description: 'Number of active items in the vault' })),
    name: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('USER_CREATED'),
        Type.Literal('PERSONAL'),
        Type.Literal('EVERYONE'),
        Type.Literal('TRANSFER'),
      ]),
    ),
    updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'Vault' },
)

export type Vault = Static<typeof VaultSchema>

export const ConnectTokenSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
