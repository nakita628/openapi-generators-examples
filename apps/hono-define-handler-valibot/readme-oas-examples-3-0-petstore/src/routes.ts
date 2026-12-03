import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const OrderSchema = v.object({
  id: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  petId: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  quantity: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  shipDate: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  status: v.optional(
    v.pipe(v.picklist(['placed', 'approved', 'delivered']), v.description('Order Status')),
  ),
  complete: v.optional(v.boolean(), false),
})

export type Order = v.InferOutput<typeof OrderSchema>

export const CategorySchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
  }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const UserSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    username: v.string(),
    firstName: v.string(),
    lastName: v.string(),
    email: v.string(),
    password: v.string(),
    phone: v.string(),
    userStatus: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('User Status'),
    ),
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const TagSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
  }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const PetSchema = v.object({
  id: v.pipe(
    v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      40n,
    ),
    v.metadata({ examples: [25], readOnly: true }),
  ),
  category: v.optional(CategorySchema),
  name: v.pipe(v.string(), v.metadata({ examples: ['doggie'] })),
  photoUrls: v.array(
    v.pipe(v.string(), v.metadata({ examples: ['https://example.com/photo.png'] })),
  ),
  tags: v.optional(v.array(TagSchema)),
  status: v.optional(
    v.pipe(v.picklist(['available', 'pending', 'sold']), v.description('pet status in the store')),
  ),
})

export type Pet = v.InferOutput<typeof PetSchema>

export const ApiResponseSchema = v.partial(
  v.object({
    code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    type: v.string(),
    message: v.string(),
  }),
)

export type ApiResponse = v.InferOutput<typeof ApiResponseSchema>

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
  content: { 'application/json': { schema: v.array(UserSchema) } },
  description: 'List of user object',
  required: true,
}

export const putPetHandler = defineHandler({ json: PetSchema })

export const postPetHandler = defineHandler({ json: PetSchema })

export const getPetFindByStatusHandler = defineHandler({
  query: v.object({
    status: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.optional(v.picklist(['available', 'pending', 'sold']), 'available')),
    ),
  }),
  response: v.array(PetSchema),
})

export const getPetFindByTagsHandler = defineHandler({
  query: v.object({
    tags: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: v.array(PetSchema),
})

export const getPetPetIdHandler = defineHandler({
  param: v.object({
    petId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: PetSchema,
})

export const postPetPetIdHandler = defineHandler({
  param: v.object({
    petId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Updated name of the pet')),
      status: v.pipe(v.string(), v.description('Updated status of the pet')),
    }),
  ),
})

export const deletePetPetIdHandler = defineHandler({
  param: v.object({
    petId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.partial(v.object({ api_key: v.string() })),
})

export const postPetPetIdUploadImageHandler = defineHandler({
  param: v.object({
    petId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  form: v.partial(
    v.object({
      additionalMetadata: v.pipe(v.string(), v.description('Additional data to pass to server')),
      file: v.pipe(v.file(), v.description('file to upload')),
    }),
  ),
  response: ApiResponseSchema,
})

export const getStoreInventoryHandler = defineHandler({
  response: v.record(
    v.string(),
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
})

export const postStoreOrderHandler = defineHandler({ json: OrderSchema, response: OrderSchema })

export const getStoreOrderOrderIdHandler = defineHandler({
  param: v.object({
    orderId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
      v.maxValue(10n),
    ),
  }),
  response: OrderSchema,
})

export const deleteStoreOrderOrderIdHandler = defineHandler({
  param: v.object({
    orderId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
    ),
  }),
})

export const postUserHandler = defineHandler({ json: UserSchema })

export const postUserCreateWithArrayHandler = defineHandler({ json: v.array(UserSchema) })

export const postUserCreateWithListHandler = defineHandler({ json: v.array(UserSchema) })

export const getUserLoginHandler = defineHandler({
  query: v.object({ username: v.string(), password: v.string() }),
  response: v.string(),
})

export const getUserLogoutHandler = defineHandler({})

export const getUserUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  response: UserSchema,
})

export const putUserUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  json: UserSchema,
})

export const deleteUserUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
})
