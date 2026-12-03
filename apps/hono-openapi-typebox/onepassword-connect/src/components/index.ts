import { Type, type Static } from 'typebox'

export const ErrorResponseSchema = Type.Object(
  {
    status: Type.Optional(Type.Integer({ description: 'HTTP Status Code' })),
    message: Type.Optional(Type.String({ description: 'A message detailing the error' })),
  },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const FileSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'ID of the file' })),
    name: Type.Optional(Type.String({ description: 'Name of the file' })),
    size: Type.Optional(Type.Integer({ description: 'Size in bytes of the file' })),
    content_path: Type.Optional(
      Type.String({
        description:
          'Path of the Connect API that can be used to download the contents of this file.',
        readOnly: true,
      }),
    ),
    section: Type.Optional(
      Type.Object(
        { id: Type.Optional(Type.String()) },
        { description: 'For files that are in a section, this field describes the section.' },
      ),
    ),
    content: Type.Optional(
      Type.String({
        description:
          'Base64-encoded contents of the file. Only set if size <= OP_MAX_INLINE_FILE_SIZE_KB kb and `inline_files` is set to `true`.',
      }),
    ),
  },
  {
    ref: 'File',
    examples: [
      {
        id: '6r65pjq33banznomn7q22sj44e',
        name: 'foo.txt',
        size: 35,
        content_path:
          'v1/vaults/ionaiwtdvgclrixbt6ztpqcxnq/items/p7eflcy7f5mk7vg6zrzf5rjjyu/files/6r65pjq33banznomn7q22sj44e/content',
        content: 'VGhlIGZ1dHVyZSBiZWxvbmdzIHRvIHRoZSBjdXJpb3VzLgo=',
      },
    ],
  },
)

export type File = Static<typeof FileSchema>

export const VaultSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ pattern: '^[\\da-z]{26}$' })),
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    attributeVersion: Type.Optional(Type.Integer({ description: 'The vault version' })),
    contentVersion: Type.Optional(
      Type.Integer({ description: 'The version of the vault contents' }),
    ),
    items: Type.Optional(Type.Integer({ description: 'Number of active items in the vault' })),
    type: Type.Optional(
      Type.Union([
        Type.Literal('USER_CREATED'),
        Type.Literal('PERSONAL'),
        Type.Literal('EVERYONE'),
        Type.Literal('TRANSFER'),
      ]),
    ),
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'Vault' },
)

export type Vault = Static<typeof VaultSchema>

export const GeneratorRecipeSchema = Type.Object(
  {
    length: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 64,
        description: 'Length of the generated value',
        default: 32,
      }),
    ),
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
  },
  {
    ref: 'GeneratorRecipe',
    description:
      'The recipe is used in conjunction with the "generate" property to set the character set used to generate a new secure value',
  },
)

export type GeneratorRecipe = Static<typeof GeneratorRecipeSchema>

export const ItemSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ pattern: '^[\\da-z]{26}$' })),
    title: Type.Optional(Type.String()),
    vault: Type.Object({ id: Type.String({ pattern: '^[\\da-z]{26}$' }) }),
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
    urls: Type.Optional(
      Type.Array(
        Type.Object({
          label: Type.Optional(Type.String()),
          primary: Type.Optional(Type.Boolean()),
          href: Type.String(),
        }),
        {
          examples: [
            [{ primary: true, href: 'https://example.com' }, { href: 'https://example.org' }],
          ],
        },
      ),
    ),
    favorite: Type.Optional(Type.Boolean({ default: false })),
    tags: Type.Optional(Type.Array(Type.String())),
    version: Type.Optional(Type.Integer()),
    state: Type.Optional(
      Type.Union([Type.Literal('ARCHIVED'), Type.Literal('DELETED')], { readOnly: true }),
    ),
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    lastEditedBy: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'Item' },
)

export type Item = Static<typeof ItemSchema>

export const FieldSchema = Type.Object(
  {
    id: Type.String(),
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
    label: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
    generate: Type.Optional(
      Type.Boolean({
        description: 'If value is not present then a new value should be generated for this field',
        default: false,
      }),
    ),
    recipe: Type.Optional(GeneratorRecipeSchema),
    entropy: Type.Optional(
      Type.Number({
        description: 'For fields with a purpose of `PASSWORD` this is the entropy of the value',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Field' },
)

export type Field = Static<typeof FieldSchema>

export const FullItemSchema = Type.Intersect(
  [
    ItemSchema,
    Type.Object({
      sections: Type.Optional(
        Type.Array(
          Type.Object({ id: Type.Optional(Type.String()), label: Type.Optional(Type.String()) }),
        ),
      ),
      fields: Type.Optional(Type.Array(FieldSchema)),
      files: Type.Optional(Type.Array(FileSchema)),
    }),
  ],
  { ref: 'FullItem' },
)

export type FullItem = Static<typeof FullItemSchema>

export const APIRequestSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The unique id used to identify a single request.',
      }),
    ),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which the request was processed by the server.',
        readOnly: true,
      }),
    ),
    action: Type.Optional(
      Type.Union([
        Type.Literal('READ'),
        Type.Literal('CREATE'),
        Type.Literal('UPDATE'),
        Type.Literal('DELETE'),
      ]),
    ),
    result: Type.Optional(Type.Union([Type.Literal('SUCCESS'), Type.Literal('DENY')])),
    actor: Type.Optional(
      Type.Object({
        id: Type.Optional(Type.String({ format: 'uuid' })),
        account: Type.Optional(Type.String()),
        jti: Type.Optional(Type.String()),
        userAgent: Type.Optional(Type.String()),
        requestIp: Type.Optional(Type.String()),
      }),
    ),
    resource: Type.Optional(
      Type.Object({
        type: Type.Optional(Type.Union([Type.Literal('ITEM'), Type.Literal('VAULT')])),
        vault: Type.Optional(
          Type.Object({ id: Type.Optional(Type.String({ pattern: '^[\\da-z]{26}$' })) }),
        ),
        item: Type.Optional(
          Type.Object({ id: Type.Optional(Type.String({ pattern: '^[\\da-z]{26}$' })) }),
        ),
        itemVersion: Type.Optional(Type.Integer()),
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
    service: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    message: Type.Optional(
      Type.String({ description: 'Human-readable message for explaining the current state.' }),
    ),
  },
  { ref: 'ServiceDependency', description: 'The state of a registered server dependency.' },
)

export type ServiceDependency = Static<typeof ServiceDependencySchema>

export const ConnectTokenSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
