import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const OrderSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  petId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  quantity: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  shipDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['placed', 'approved', 'delivered']).annotate({ description: 'Order Status' }),
  ),
  complete: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type Order = Schema.Schema.Type<typeof OrderSchema>

export const CategorySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
})

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const UserSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  username: Schema.optionalKey(Schema.String),
  firstName: Schema.optionalKey(Schema.String),
  lastName: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
  phone: Schema.optionalKey(Schema.String),
  userStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'User Status' }),
  ),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const TagSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
})

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const PetSchema = Schema.Struct({
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(40n)))
    .annotate({ jsonSchemaExamples: [25], readOnly: true }),
  category: Schema.optionalKey(CategorySchema),
  name: Schema.String.annotate({ jsonSchemaExamples: ['doggie'] }),
  photoUrls: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/photo.png'] }),
  ),
  tags: Schema.optionalKey(Schema.Array(TagSchema)),
  status: Schema.optionalKey(
    Schema.Literals(['available', 'pending', 'sold']).annotate({
      description: 'pet status in the store',
    }),
  ),
})

export type Pet = Schema.Schema.Type<typeof PetSchema>

export const ApiResponseSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  type: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
})

export type ApiResponse = Schema.Schema.Type<typeof ApiResponseSchema>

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
  content: { 'application/json': { schema: Schema.Array(UserSchema) } },
  description: 'List of user object',
  required: true,
}

export const putPetHandler = defineHandler({ json: Schema.toStandardSchemaV1(PetSchema) })

export const postPetHandler = defineHandler({ json: Schema.toStandardSchemaV1(PetSchema) })

export const getPetFindByStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals(['available', 'pending', 'sold']).pipe(
              Schema.withDecodingDefaultType(Effect.succeed('available')),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PetSchema)),
})

export const getPetFindByTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tags: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PetSchema)),
})

export const getPetPetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      petId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PetSchema),
})

export const postPetPetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      petId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Updated name of the pet' })),
      status: Schema.optionalKey(
        Schema.String.annotate({ description: 'Updated status of the pet' }),
      ),
    }),
  ),
})

export const deletePetPetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      petId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.optionalKey(Schema.String) })),
})

export const postPetPetIdUploadImageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      petId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      additionalMetadata: Schema.optionalKey(
        Schema.String.annotate({ description: 'Additional data to pass to server' }),
      ),
      file: Schema.optionalKey(Schema.instanceOf(File).annotate({ description: 'file to upload' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getStoreInventoryHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
  ),
})

export const postStoreOrderHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OrderSchema),
  response: Schema.toStandardSchemaV1(OrderSchema),
})

export const getStoreOrderOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(10n),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrderSchema),
})

export const deleteStoreOrderOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orderId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ),
    }),
  ),
})

export const postUserHandler = defineHandler({ json: Schema.toStandardSchemaV1(UserSchema) })

export const postUserCreateWithArrayHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const postUserCreateWithListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getUserLoginHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, password: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getUserLogoutHandler = defineHandler({})

export const getUserUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const putUserUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  json: Schema.toStandardSchemaV1(UserSchema),
})

export const deleteUserUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
})
