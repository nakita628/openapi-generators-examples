import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PetSchema = v.partial(
  v.object({ name: v.string(), petType: v.picklist(['Cat', 'Dog']) }),
)

export type Pet = v.InferOutput<typeof PetSchema>

export const PetsSchema = v.array(PetSchema)

export type Pets = v.InferOutput<typeof PetsSchema>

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

export const TokenSchema = v.object({
  access_token: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  token_type: v.string(),
  expires_in: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export type Token = v.InferOutput<typeof TokenSchema>

export const UserSchema = v.partial(
  v.object({ id: v.number(), email: v.string(), name: v.string() }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserExample = {
  value: { id: 12343354, email: 'test@example.com', name: 'Test user name' },
}

export const getParameterExamplesParam1Param2Handler = defineHandler({
  param: v.object({ param1: v.string(), param2: v.string() }),
  response: UserSchema,
})

export const putParameterExamplesParam1Param2Handler = defineHandler({
  param: v.object({ param1: v.string(), param2: v.string() }),
  json: UserSchema,
  response: UserSchema,
})

export const patchParameterExamplesParam1Param2Handler = defineHandler({
  param: v.object({ param1: v.string(), param2: v.string() }),
  query: v.partial(v.object({ param3: v.string(), param4: v.string() })),
  header: v.object({ param5: v.string(), param6: v.optional(v.string()) }),
  json: UserSchema,
  response: UserSchema,
})

export const putRequestBodyHandler = defineHandler({ json: UserSchema, response: UserSchema })

export const postRequestBodyHandler = defineHandler({ json: UserSchema, response: UserSchema })

export const patchRequestBodyHandler = defineHandler({ json: UserSchema, response: UserSchema })

export const putRequestBodyPrimitiveExampleHandler = defineHandler({
  json: PetsSchema,
  response: PetsSchema,
})

export const postRequestBodyPrimitiveExampleHandler = defineHandler({
  json: v.string(),
  response: v.string(),
})

export const patchRequestBodyPrimitiveExampleHandler = defineHandler({
  json: PetSchema,
  response: PetSchema,
})

export const postRequestBodyMultiMediaTypesHandler = defineHandler({})

export const postRequestBodyFormDataExampleHandler = defineHandler({
  form: v.object({
    client_id: v.string(),
    client_secret: v.string(),
    scope: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
  }),
  response: TokenSchema,
})
