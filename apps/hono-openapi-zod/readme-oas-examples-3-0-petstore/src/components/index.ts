import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const OrderSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    petId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    quantity: z.int32().exactOptional(),
    shipDate: z.iso.datetime({ offset: true }).exactOptional(),
    status: z
      .enum(['placed', 'approved', 'delivered'])
      .meta({ description: 'Order Status' })
      .exactOptional(),
    complete: z.boolean().default(false).exactOptional(),
  })
  .meta({ ref: 'Order' })

export type Order = z.infer<typeof OrderSchema>

export const CategorySchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'Category' })

export type Category = z.infer<typeof CategorySchema>

export const UserSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    username: z.string().exactOptional(),
    firstName: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
    email: z.string().exactOptional(),
    password: z.string().exactOptional(),
    phone: z.string().exactOptional(),
    userStatus: z.int32().meta({ description: 'User Status' }).exactOptional(),
  })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const TagSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const PetSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(40n)
      .meta({ examples: [25], readOnly: true })
      .exactOptional(),
    category: CategorySchema.exactOptional(),
    name: z.string().meta({ examples: ['doggie'] }),
    photoUrls: z.array(z.string().meta({ examples: ['https://example.com/photo.png'] })),
    tags: z.array(TagSchema).exactOptional(),
    status: z
      .enum(['available', 'pending', 'sold'])
      .meta({ description: 'pet status in the store' })
      .exactOptional(),
  })
  .meta({ ref: 'Pet' })

export type Pet = z.infer<typeof PetSchema>

export const ApiResponseSchema = z
  .object({
    code: z.int32().exactOptional(),
    type: z.string().exactOptional(),
    message: z.string().exactOptional(),
  })
  .meta({ ref: 'ApiResponse' })

export type ApiResponse = z.infer<typeof ApiResponseSchema>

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
    'application/json': { schema: resolver(PetSchema) },
    'application/xml': { schema: resolver(PetSchema) },
  },
  description: 'Pet object that needs to be added to the store',
  required: true,
}
export const UserArrayRequestBody = {
  content: { 'application/json': { schema: resolver(z.array(UserSchema)) } },
  description: 'List of user object',
  required: true,
}
