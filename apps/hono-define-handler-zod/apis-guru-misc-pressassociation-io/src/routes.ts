import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

export const getAssetHandler = defineHandler({
  query: z.object({
    updatedAfter: z
      .string()
      .regex(/date-time/)
      .default('2015-05-05T00:00:00.000Z')
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
    aliases: z.stringbool().default(true).exactOptional(),
  }),
  response: z.object({}),
})

export const getAssetAssetIdHandler = defineHandler({
  param: z.object({ assetId: z.string() }),
  query: z.object({ aliases: z.stringbool().default(true).exactOptional() }),
  response: z.object({}),
})

export const getAssetAssetIdContributorHandler = defineHandler({
  param: z.object({ assetId: z.string() }),
  query: z.object({ aliases: z.stringbool().default(true).exactOptional() }),
  response: z.object({}),
})

export const getCatalogueHandler = defineHandler({ response: z.object({}) })

export const getCatalogueCatalogueIdHandler = defineHandler({
  param: z.object({ catalogueId: z.string() }),
  response: z.object({}),
})

export const getCatalogueCatalogueIdAssetHandler = defineHandler({
  param: z.object({ catalogueId: z.string() }),
  query: z.object({
    title: z.string().exactOptional(),
    start: z
      .string()
      .regex(/date-time/)
      .default('2015-05-05T00:00:00')
      .exactOptional(),
    end: z
      .string()
      .regex(/date-time/)
      .default('2015-05-06T00:00:00')
      .exactOptional(),
    updatedAfter: z
      .string()
      .regex(/date-time/)
      .default('2015-05-06T00:00:00')
      .exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(500)
      .exactOptional(),
    aliases: z.stringbool().default(true).exactOptional(),
  }),
  response: z.object({}),
})

export const getCatalogueCatalogueIdAssetAssetIdHandler = defineHandler({
  param: z.object({ catalogueId: z.string(), assetId: z.string() }),
  response: z.object({}),
})

export const getChannelHandler = defineHandler({
  query: z.object({
    platformId: z.string().default('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3').exactOptional(),
    regionId: z.string().default('afa4f624-da9b-54ce-b514-570345dbbdce').exactOptional(),
    aliases: z.stringbool().default(true).exactOptional(),
    date: z.string().regex(/date/).default('2018-09-15').exactOptional(),
    scheduleStart: z
      .string()
      .regex(/date-time/)
      .default('2015-05-05T00:00:00')
      .exactOptional(),
    scheduleEnd: z
      .string()
      .regex(/date-time/)
      .default('2015-05-06T00:00:00')
      .exactOptional(),
    scheduleUpdatedSince: z
      .string()
      .regex(/date-time/)
      .default('2015-05-05T00:00:00')
      .exactOptional(),
  }),
  response: z.object({}),
})

export const getChannelChannelIdHandler = defineHandler({
  param: z.object({ channelId: z.string() }),
  query: z.object({ aliases: z.stringbool().default(true).exactOptional() }),
  response: z.object({}),
})

export const getContributorHandler = defineHandler({
  query: z.object({
    updatedAfter: z
      .string()
      .regex(/date-time/)
      .default('2015-05-05T00:00:00.000Z')
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .exactOptional(),
    aliases: z.stringbool().default(true).exactOptional(),
  }),
  response: z.object({}),
})

export const getContributorContributorIdHandler = defineHandler({
  param: z.object({ contributorId: z.string() }),
  query: z.object({ aliases: z.stringbool().default(true).exactOptional() }),
  response: z.object({}),
})

export const getFeatureHandler = defineHandler({
  query: z.object({
    type: z.string().default('netflix-monthly').exactOptional(),
    date: z.string().regex(/date/).default('2018-09-15').exactOptional(),
    start: z.string().regex(/date/).default('2018-09-15').exactOptional(),
    end: z.string().regex(/date/).default('2018-10-15').exactOptional(),
  }),
  response: z.object({}),
})

export const getFeatureFeatureIdHandler = defineHandler({
  param: z.object({ featureId: z.string() }),
  response: z.object({}),
})

export const getFeatureTypeHandler = defineHandler({ response: z.object({}) })

export const getPlatformHandler = defineHandler({
  query: z.object({ aliases: z.stringbool().default(true).exactOptional() }),
  response: z.object({}),
})

export const getPlatformPlatformIdHandler = defineHandler({
  param: z.object({ platformId: z.string().default('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3') }),
  response: z.object({}),
})

export const getPlatformPlatformIdRegionHandler = defineHandler({
  param: z.object({ platformId: z.string().default('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3') }),
  query: z.object({ aliases: z.stringbool().default(true).exactOptional() }),
  response: z.object({}),
})

export const getScheduleHandler = defineHandler({
  query: z.object({
    channelId: z.string(),
    start: z
      .string()
      .regex(/date-time/)
      .default('2015-05-05T00:00:00'),
    end: z
      .string()
      .regex(/date-time/)
      .default('2015-05-06T00:00:00')
      .exactOptional(),
    aliases: z.stringbool().default(true).exactOptional(),
  }),
  response: z.object({}),
})
