import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpAppsFederationApiV1SharedSecretHandler = defineHandler({
  query: z.object({ url: z.string(), token: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ sharedSecret: z.string() }) }),
  }),
})

export const postOcsV2PhpAppsFederationApiV1RequestSharedSecretHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    url: z.string().meta({ description: 'URL of the server' }),
    token: z.string().meta({ description: 'Token of the server' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const getOcsV2PhpCloudSharedSecretHandler = defineHandler({
  query: z.object({ url: z.string(), token: z.string() }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ sharedSecret: z.string() }) }),
  }),
})

export const postOcsV2PhpCloudSharedSecretHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    url: z.string().meta({ description: 'URL of the server' }),
    token: z.string().meta({ description: 'Token of the server' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const getOcsV2PhpAppsFederationTrustedServersHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.array(
        z.object({
          id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          status: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          url: z.string(),
        }),
      ),
    }),
  }),
})

export const postOcsV2PhpAppsFederationTrustedServersHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ url: z.string().meta({ description: 'The URL of the server to add' }) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        message: z.string(),
        url: z.string(),
      }),
    }),
  }),
})

export const deleteOcsV2PhpAppsFederationTrustedServersIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    }),
  }),
})
