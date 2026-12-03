import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const OrderSchema = z.object({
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

export type Order = z.infer<typeof OrderSchema>

export const CategorySchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
})

export type Category = z.infer<typeof CategorySchema>

export const UserSchema = z.object({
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

export type User = z.infer<typeof UserSchema>

export const TagSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
})

export type Tag = z.infer<typeof TagSchema>

export const PetSchema = z.object({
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

export type Pet = z.infer<typeof PetSchema>

export const ApiResponseSchema = z.object({
  code: z.int32().exactOptional(),
  type: z.string().exactOptional(),
  message: z.string().exactOptional(),
})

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
  content: { 'application/json': { schema: PetSchema }, 'application/xml': { schema: PetSchema } },
  description: 'Pet object that needs to be added to the store',
  required: true,
}
export const UserArrayRequestBody = {
  content: { 'application/json': { schema: z.array(UserSchema) } },
  description: 'List of user object',
  required: true,
}

export const putPetHandler = defineHandler({ json: PetSchema })

export const postPetHandler = defineHandler({ json: PetSchema })

export const getPetFindByStatusHandler = defineHandler({
  query: z.object({
    status: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.enum(['available', 'pending', 'sold']).default('available')),
    ),
  }),
  response: z.array(PetSchema),
})

export const getPetFindByTagsHandler = defineHandler({
  query: z.object({
    tags: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: z.array(PetSchema),
})

export const getPetPetIdHandler = defineHandler({
  param: z.object({ petId: z.coerce.bigint().pipe(z.int64()) }),
  response: PetSchema,
})

export const postPetPetIdHandler = defineHandler({
  param: z.object({ petId: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({
    name: z.string().meta({ description: 'Updated name of the pet' }).exactOptional(),
    status: z.string().meta({ description: 'Updated status of the pet' }).exactOptional(),
  }),
})

export const deletePetPetIdHandler = defineHandler({
  param: z.object({ petId: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ api_key: z.string().exactOptional() }),
})

export const postPetPetIdUploadImageHandler = defineHandler({
  param: z.object({ petId: z.coerce.bigint().pipe(z.int64()) }),
  form: z.object({
    additionalMetadata: z
      .string()
      .meta({ description: 'Additional data to pass to server' })
      .exactOptional(),
    file: z.file().meta({ description: 'file to upload' }).exactOptional(),
  }),
  response: ApiResponseSchema,
})

export const getStoreInventoryHandler = defineHandler({ response: z.record(z.string(), z.int32()) })

export const postStoreOrderHandler = defineHandler({ json: OrderSchema, response: OrderSchema })

export const getStoreOrderOrderIdHandler = defineHandler({
  param: z.object({ orderId: z.coerce.bigint().pipe(z.int64().min(1n).max(10n)) }),
  response: OrderSchema,
})

export const deleteStoreOrderOrderIdHandler = defineHandler({
  param: z.object({ orderId: z.coerce.bigint().pipe(z.int64().min(1n)) }),
})

export const postUserHandler = defineHandler({ json: UserSchema })

export const postUserCreateWithArrayHandler = defineHandler({ json: z.array(UserSchema) })

export const postUserCreateWithListHandler = defineHandler({ json: z.array(UserSchema) })

export const getUserLoginHandler = defineHandler({
  query: z.object({ username: z.string(), password: z.string() }),
  response: z.string(),
})

export const getUserLogoutHandler = defineHandler({})

export const getUserUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  response: UserSchema,
})

export const putUserUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  json: UserSchema,
})

export const deleteUserUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
})
