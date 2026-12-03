import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const OrderSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    petId: Type.Optional(Type.Integer()),
    quantity: Type.Optional(Type.Integer()),
    shipDate: Type.Optional(Type.String({ format: 'date-time' })),
    status: Type.Optional(
      Type.Union([Type.Literal('placed'), Type.Literal('approved'), Type.Literal('delivered')], {
        description: 'Order Status',
      }),
    ),
    complete: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'Order' },
)

export type Order = Static<typeof OrderSchema>

export const CategorySchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.Optional(Type.String()) },
  { ref: 'Category' },
)

export type Category = Static<typeof CategorySchema>

export const UserSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    username: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    password: Type.Optional(Type.String()),
    phone: Type.Optional(Type.String()),
    userStatus: Type.Optional(Type.Integer({ description: 'User Status' })),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const TagSchema = Type.Object(
  { id: Type.Optional(Type.Integer()), name: Type.Optional(Type.String()) },
  { ref: 'Tag' },
)

export type Tag = Static<typeof TagSchema>

export const PetSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ examples: [25], readOnly: true, default: 40 })),
    category: Type.Optional(CategorySchema),
    name: Type.String({ examples: ['doggie'] }),
    photoUrls: Type.Array(Type.String({ examples: ['https://example.com/photo.png'] })),
    tags: Type.Optional(Type.Array(TagSchema)),
    status: Type.Optional(
      Type.Union([Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')], {
        description: 'pet status in the store',
      }),
    ),
  },
  { ref: 'Pet' },
)

export type Pet = Static<typeof PetSchema>

export const ApiResponseSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    type: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
  },
  { ref: 'ApiResponse' },
)

export type ApiResponse = Static<typeof ApiResponseSchema>

export const PetstoreAuthSecurityScheme = {
  type: 'oauth2',
  flows: {
    implicit: {
      authorizationUrl: 'http://petstore.swagger.io/oauth/dialog',
      scopes: { 'write:pets': 'modify pets in your account', 'read:pets': 'read your pets' },
    },
  },
}
export const ApiKeySecurityScheme = { type: 'apiKey', name: 'api_key', in: 'header' }

export const PetRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PetSchema)) },
    'application/xml': { schema: resolver(toStandardSchemaV1(PetSchema)) },
  },
  description: 'Pet object that needs to be added to the store',
  required: true,
}
export const UserArrayRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))) } },
  description: 'List of user object',
  required: true,
}
