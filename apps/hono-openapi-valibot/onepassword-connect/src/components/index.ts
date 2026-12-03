import * as v from 'valibot'

export const ErrorResponseSchema = v.pipe(
  v.partial(
    v.object({
      status: v.pipe(v.pipe(v.number(), v.integer()), v.description('HTTP Status Code')),
      message: v.pipe(v.string(), v.description('A message detailing the error')),
    }),
  ),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const FileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.description('ID of the file')),
        name: v.pipe(v.string(), v.description('Name of the file')),
        size: v.pipe(v.pipe(v.number(), v.integer()), v.description('Size in bytes of the file')),
        content_path: v.pipe(
          v.string(),
          v.description(
            'Path of the Connect API that can be used to download the contents of this file.',
          ),
          v.metadata({ readOnly: true }),
        ),
        section: v.pipe(
          v.partial(v.object({ id: v.string() })),
          v.description('For files that are in a section, this field describes the section.'),
        ),
        content: v.pipe(
          v.string(),
          v.description(
            'Base64-encoded contents of the file. Only set if size <= OP_MAX_INLINE_FILE_SIZE_KB kb and `inline_files` is set to `true`.',
          ),
        ),
      }),
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'File' }),
)

export type File = v.InferOutput<typeof FileSchema>

export const VaultSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
      name: v.string(),
      description: v.string(),
      attributeVersion: v.pipe(v.pipe(v.number(), v.integer()), v.description('The vault version')),
      contentVersion: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The version of the vault contents'),
      ),
      items: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of active items in the vault'),
      ),
      type: v.picklist(['USER_CREATED', 'PERSONAL', 'EVERYONE', 'TRANSFER']),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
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
  ),
  v.metadata({ ref: 'Vault' }),
)

export type Vault = v.InferOutput<typeof VaultSchema>

export const GeneratorRecipeSchema = v.pipe(
  v.pipe(
    v.object({
      length: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(64)), 32),
        v.description('Length of the generated value'),
      ),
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
    }),
    v.description(
      'The recipe is used in conjunction with the "generate" property to set the character set used to generate a new secure value',
    ),
  ),
  v.metadata({ ref: 'GeneratorRecipe' }),
)

export type GeneratorRecipe = v.InferOutput<typeof GeneratorRecipeSchema>

export const ItemSchema = v.pipe(
  v.object({
    id: v.optional(v.pipe(v.string(), v.regex(/^[\da-z]{26}$/))),
    title: v.optional(v.string()),
    vault: v.object({ id: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)) }),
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
    urls: v.optional(
      v.pipe(
        v.array(
          v.object({
            label: v.optional(v.string()),
            primary: v.optional(v.boolean()),
            href: v.pipe(v.string(), v.url()),
          }),
        ),
        v.metadata({
          examples: [
            [{ primary: true, href: 'https://example.com' }, { href: 'https://example.org' }],
          ],
        }),
      ),
    ),
    favorite: v.optional(v.boolean(), false),
    tags: v.optional(v.array(v.string())),
    version: v.optional(v.pipe(v.number(), v.integer())),
    state: v.optional(v.pipe(v.picklist(['ARCHIVED', 'DELETED']), v.metadata({ readOnly: true }))),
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
    lastEditedBy: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  }),
  v.metadata({ ref: 'Item' }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const FieldSchema = v.pipe(
  v.object({
    id: v.string(),
    section: v.optional(v.partial(v.object({ id: v.string() }))),
    type: v.optional(
      v.picklist(['STRING', 'EMAIL', 'CONCEALED', 'URL', 'TOTP', 'DATE', 'MONTH_YEAR', 'MENU']),
      'STRING',
    ),
    purpose: v.optional(
      v.pipe(
        v.picklist(['', 'USERNAME', 'PASSWORD', 'NOTES']),
        v.description(
          'Some item types, Login and Password, have fields used for autofill. This property indicates that purpose and is required for some item types.',
        ),
      ),
    ),
    label: v.optional(v.string()),
    value: v.optional(v.string()),
    generate: v.pipe(
      v.optional(v.boolean(), false),
      v.description('If value is not present then a new value should be generated for this field'),
    ),
    recipe: v.optional(GeneratorRecipeSchema),
    entropy: v.optional(
      v.pipe(
        v.number(),
        v.description('For fields with a purpose of `PASSWORD` this is the entropy of the value'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'Field' }),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const FullItemSchema = v.pipe(
  v.intersect([
    ItemSchema,
    v.partial(
      v.object({
        sections: v.array(v.partial(v.object({ id: v.string(), label: v.string() }))),
        fields: v.array(FieldSchema),
        files: v.array(FileSchema),
      }),
    ),
  ]),
  v.metadata({ ref: 'FullItem' }),
)

export type FullItem = v.InferOutput<typeof FullItemSchema>

export const APIRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        requestId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The unique id used to identify a single request.'),
        ),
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
        action: v.picklist(['READ', 'CREATE', 'UPDATE', 'DELETE']),
        result: v.picklist(['SUCCESS', 'DENY']),
        actor: v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            account: v.string(),
            jti: v.string(),
            userAgent: v.string(),
            requestIp: v.string(),
          }),
        ),
        resource: v.partial(
          v.object({
            type: v.picklist(['ITEM', 'VAULT']),
            vault: v.partial(v.object({ id: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)) })),
            item: v.partial(v.object({ id: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)) })),
            itemVersion: v.pipe(v.number(), v.integer()),
          }),
        ),
      }),
    ),
    v.description(
      'Represents a request that was made to the API. Including what Token was used and what resource was accessed.',
    ),
  ),
  v.metadata({ ref: 'APIRequest' }),
)

export type APIRequest = v.InferOutput<typeof APIRequestSchema>

export const PatchSchema = v.pipe(
  v.array(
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
  ),
  v.metadata({ ref: 'Patch' }),
)

export type Patch = v.InferOutput<typeof PatchSchema>

export const ServiceDependencySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        service: v.string(),
        status: v.string(),
        message: v.pipe(
          v.string(),
          v.description('Human-readable message for explaining the current state.'),
        ),
      }),
    ),
    v.description('The state of a registered server dependency.'),
  ),
  v.metadata({ ref: 'ServiceDependency' }),
)

export type ServiceDependency = v.InferOutput<typeof ServiceDependencySchema>

export const ConnectTokenSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
