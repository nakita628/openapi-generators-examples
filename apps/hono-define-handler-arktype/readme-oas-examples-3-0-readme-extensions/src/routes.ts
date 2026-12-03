import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const TagSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
})

export type Tag = typeof TagSchema.infer

export const PetSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: 'string',
  photoUrls: 'string[]',
  'tags?': type(TagSchema).array(),
  'status?': type("'available' | 'pending' | 'sold'").describe('pet status in the store'),
})

export type Pet = typeof PetSchema.infer

export const PetstoreAuthSecurityScheme = {
  type: 'oauth2',
  flows: {
    implicit: {
      authorizationUrl: 'http://petstore.swagger.io/oauth/dialog',
      scopes: { 'write:pets': 'modify pets in your account', 'read:pets': 'read your pets' },
    },
  },
}

export const getXCodeSamplesHandler = defineHandler({})

export const postXCodeSamplesHandler = defineHandler({
  json: { '~standard': TagSchema['~standard'] },
})

export const postXHeadersHandler = defineHandler({})

export const patchXHeadersHandler = defineHandler({})

export const postXExplorerEnabledHandler = defineHandler({
  json: { '~standard': PetSchema['~standard'] },
})

export const patchXExplorerEnabledHandler = defineHandler({
  json: { '~standard': PetSchema['~standard'] },
})

export const getXSamplesLanguagesHandler = defineHandler({})

export const postXSamplesLanguagesHandler = defineHandler({})

export const postXProxyEnabledHandler = defineHandler({})

export const patchXProxyEnabledHandler = defineHandler({})

export const postXMetricsEnabledHandler = defineHandler({})

export const patchXMetricsEnabledHandler = defineHandler({})
