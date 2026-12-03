import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

export const getAssetHandler = defineHandler({
  query: {
    '~standard': type({
      'updatedAfter?': type('string').and(/date-time/),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getAssetAssetIdHandler = defineHandler({
  param: { '~standard': type({ assetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getAssetAssetIdContributorHandler = defineHandler({
  param: { '~standard': type({ assetId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getCatalogueHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getCatalogueCatalogueIdHandler = defineHandler({
  param: { '~standard': type({ catalogueId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getCatalogueCatalogueIdAssetHandler = defineHandler({
  param: { '~standard': type({ catalogueId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'title?': 'string',
      'start?': type('string').and(/date-time/),
      'end?': type('string').and(/date-time/),
      'updatedAfter?': type('string').and(/date-time/),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getCatalogueCatalogueIdAssetAssetIdHandler = defineHandler({
  param: { '~standard': type({ catalogueId: 'string', assetId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getChannelHandler = defineHandler({
  query: {
    '~standard': type({
      'platformId?': 'string',
      'regionId?': 'string',
      'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'date?': type('string').and(/date/),
      'scheduleStart?': type('string').and(/date-time/),
      'scheduleEnd?': type('string').and(/date-time/),
      'scheduleUpdatedSince?': type('string').and(/date-time/),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getChannelChannelIdHandler = defineHandler({
  param: { '~standard': type({ channelId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getContributorHandler = defineHandler({
  query: {
    '~standard': type({
      'updatedAfter?': type('string').and(/date-time/),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getContributorContributorIdHandler = defineHandler({
  param: { '~standard': type({ contributorId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getFeatureHandler = defineHandler({
  query: {
    '~standard': type({
      'type?': 'string',
      'date?': type('string').and(/date/),
      'start?': type('string').and(/date/),
      'end?': type('string').and(/date/),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getFeatureFeatureIdHandler = defineHandler({
  param: { '~standard': type({ featureId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getFeatureTypeHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getPlatformHandler = defineHandler({
  query: {
    '~standard': type({
      'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getPlatformPlatformIdHandler = defineHandler({
  param: { '~standard': type({ platformId: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getPlatformPlatformIdRegionHandler = defineHandler({
  param: { '~standard': type({ platformId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getScheduleHandler = defineHandler({
  query: {
    '~standard': type({
      channelId: 'string',
      start: type('string').and(/date-time/),
      'end?': type('string').and(/date-time/),
      'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})
