import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PetSchema = z.object({
  name: z.string().exactOptional(),
  petType: z.enum(['Cat', 'Dog']).exactOptional(),
})

export type Pet = z.infer<typeof PetSchema>

export const PetsSchema = z.array(PetSchema)

export type Pets = z.infer<typeof PetsSchema>

export const TagSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
})

export type Tag = z.infer<typeof TagSchema>

export const TokenSchema = z.object({
  access_token: z.int32(),
  token_type: z.string(),
  expires_in: z.int32(),
})

export type Token = z.infer<typeof TokenSchema>

export const UserSchema = z.object({
  id: z.number().exactOptional(),
  email: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const UserExample = {
  value: { id: 12343354, email: 'test@example.com', name: 'Test user name' },
}

export const getParameterExamplesParam1Param2Handler = defineHandler({
  param: z.object({ param1: z.string(), param2: z.string() }),
  response: UserSchema,
})

export const putParameterExamplesParam1Param2Handler = defineHandler({
  param: z.object({ param1: z.string(), param2: z.string() }),
  json: UserSchema,
  response: UserSchema,
})

export const patchParameterExamplesParam1Param2Handler = defineHandler({
  param: z.object({ param1: z.string(), param2: z.string() }),
  query: z.object({ param3: z.string().exactOptional(), param4: z.string().exactOptional() }),
  header: z.object({ param5: z.string(), param6: z.string().exactOptional() }),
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
  json: z.string(),
  response: z.string(),
})

export const patchRequestBodyPrimitiveExampleHandler = defineHandler({
  json: PetSchema,
  response: PetSchema,
})

export const postRequestBodyMultiMediaTypesHandler = defineHandler({})

export const postRequestBodyFormDataExampleHandler = defineHandler({
  form: z.object({
    client_id: z.string(),
    client_secret: z.string(),
    scope: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: TokenSchema,
})
