import { defineHandler } from 'hono/factory'
import * as z from 'zod'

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
    .exactOptional(),
  name: z.string().meta({ examples: ['doggie'] }),
  photoUrls: z.array(z.string()),
  tags: z.array(TagSchema).exactOptional(),
  status: z
    .enum(['available', 'pending', 'sold'])
    .meta({ description: 'pet status in the store' })
    .exactOptional(),
})

export type Pet = z.infer<typeof PetSchema>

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
