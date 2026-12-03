import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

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
  name: v.pipe(v.string(), v.metadata({ examples: ['doggie'] })),
  photoUrls: v.array(v.string()),
  tags: v.optional(v.array(TagSchema)),
  status: v.optional(
    v.pipe(v.picklist(['available', 'pending', 'sold']), v.description('pet status in the store')),
  ),
})

export type Pet = v.InferOutput<typeof PetSchema>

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

export const postXCodeSamplesHandler = defineHandler({ json: TagSchema })

export const postXHeadersHandler = defineHandler({})

export const patchXHeadersHandler = defineHandler({})

export const postXExplorerEnabledHandler = defineHandler({ json: PetSchema })

export const patchXExplorerEnabledHandler = defineHandler({ json: PetSchema })

export const getXSamplesLanguagesHandler = defineHandler({})

export const postXSamplesLanguagesHandler = defineHandler({})

export const postXProxyEnabledHandler = defineHandler({})

export const patchXProxyEnabledHandler = defineHandler({})

export const postXMetricsEnabledHandler = defineHandler({})

export const patchXMetricsEnabledHandler = defineHandler({})
