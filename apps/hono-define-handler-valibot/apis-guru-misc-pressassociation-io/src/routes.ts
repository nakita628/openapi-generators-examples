import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

export const getAssetHandler = defineHandler({
  query: v.object({
    updatedAfter: v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-05T00:00:00.000Z'),
    limit: v.pipe(
      v.optional(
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
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    aliases: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({}),
})

export const getAssetAssetIdHandler = defineHandler({
  param: v.object({ assetId: v.string() }),
  query: v.object({
    aliases: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({}),
})

export const getAssetAssetIdContributorHandler = defineHandler({
  param: v.object({ assetId: v.string() }),
  query: v.object({
    aliases: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({}),
})

export const getCatalogueHandler = defineHandler({ response: v.object({}) })

export const getCatalogueCatalogueIdHandler = defineHandler({
  param: v.object({ catalogueId: v.string() }),
  response: v.object({}),
})

export const getCatalogueCatalogueIdAssetHandler = defineHandler({
  param: v.object({ catalogueId: v.string() }),
  query: v.object({
    title: v.optional(v.string()),
    start: v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-05T00:00:00'),
    end: v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-06T00:00:00'),
    updatedAfter: v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-06T00:00:00'),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '500',
      ),
      v.metadata({ default: 500 }),
    ),
    aliases: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({}),
})

export const getCatalogueCatalogueIdAssetAssetIdHandler = defineHandler({
  param: v.object({ catalogueId: v.string(), assetId: v.string() }),
  response: v.object({}),
})

export const getChannelHandler = defineHandler({
  query: v.object({
    platformId: v.optional(v.string(), 'd3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3'),
    regionId: v.optional(v.string(), 'afa4f624-da9b-54ce-b514-570345dbbdce'),
    aliases: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    date: v.optional(v.pipe(v.string(), v.regex(/date/)), '2018-09-15'),
    scheduleStart: v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-05T00:00:00'),
    scheduleEnd: v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-06T00:00:00'),
    scheduleUpdatedSince: v.optional(
      v.pipe(v.string(), v.regex(/date-time/)),
      '2015-05-05T00:00:00',
    ),
  }),
  response: v.object({}),
})

export const getChannelChannelIdHandler = defineHandler({
  param: v.object({ channelId: v.string() }),
  query: v.object({
    aliases: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({}),
})

export const getContributorHandler = defineHandler({
  query: v.object({
    updatedAfter: v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-05T00:00:00.000Z'),
    limit: v.pipe(
      v.optional(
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
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    aliases: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({}),
})

export const getContributorContributorIdHandler = defineHandler({
  param: v.object({ contributorId: v.string() }),
  query: v.object({
    aliases: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({}),
})

export const getFeatureHandler = defineHandler({
  query: v.object({
    type: v.optional(v.string(), 'netflix-monthly'),
    date: v.optional(v.pipe(v.string(), v.regex(/date/)), '2018-09-15'),
    start: v.optional(v.pipe(v.string(), v.regex(/date/)), '2018-09-15'),
    end: v.optional(v.pipe(v.string(), v.regex(/date/)), '2018-10-15'),
  }),
  response: v.object({}),
})

export const getFeatureFeatureIdHandler = defineHandler({
  param: v.object({ featureId: v.string() }),
  response: v.object({}),
})

export const getFeatureTypeHandler = defineHandler({ response: v.object({}) })

export const getPlatformHandler = defineHandler({
  query: v.object({
    aliases: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({}),
})

export const getPlatformPlatformIdHandler = defineHandler({
  param: v.object({ platformId: v.optional(v.string(), 'd3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3') }),
  response: v.object({}),
})

export const getPlatformPlatformIdRegionHandler = defineHandler({
  param: v.object({ platformId: v.optional(v.string(), 'd3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3') }),
  query: v.object({
    aliases: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({}),
})

export const getScheduleHandler = defineHandler({
  query: v.object({
    channelId: v.string(),
    start: v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-05T00:00:00'),
    end: v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-06T00:00:00'),
    aliases: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({}),
})
