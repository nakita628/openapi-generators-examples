import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getFeatureCategoriesHandler = defineHandler({
  query: { '~standard': type({ outputFormat: "'json' | 'xml'" })['~standard'] },
})

export const getFeatureClassesHandler = defineHandler({
  query: { '~standard': type({ outputFormat: "'json' | 'xml'" })['~standard'] },
})

export const getFeatureTypesHandler = defineHandler({
  query: { '~standard': type({ outputFormat: "'json' | 'xml'" })['~standard'] },
})

export const getFeaturesFeatureIdHandler = defineHandler({
  param: {
    '~standard': type({
      featureId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getNameAuthoritiesHandler = defineHandler({
  query: { '~standard': type({ outputFormat: "'json' | 'xml'" })['~standard'] },
})

export const getNamesChangesHandler = defineHandler({
  query: {
    '~standard': type({
      outputFormat: "'json' | 'xml' | 'kml' | 'csv'",
      fromDate: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      toDate: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'featureClass?': 'string',
      'featureCategory?': 'string',
      'featureType?': 'string',
      'sortBy?': "'name' | 'featureType' | 'decisionDate'",
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'embed?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'outputStyle?': "'summary' | 'detail'",
      'itemsPerPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getNamesDecisionsRecentHandler = defineHandler({
  query: {
    '~standard': type({
      outputFormat: "'json' | 'xml' | 'kml' | 'csv'",
      days: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'featureClass?': 'string',
      'featureCategory?': 'string',
      'featureType?': 'string',
      'sortBy?': "'name' | 'featureType' | 'decisionDate'",
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'embed?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'outputStyle?': "'summary' | 'detail'",
      'itemsPerPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getNamesDecisionsYearHandler = defineHandler({
  query: {
    '~standard': type({
      outputFormat: "'json' | 'xml' | 'kml' | 'csv'",
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'featureClass?': 'string',
      'featureCategory?': 'string',
      'featureType?': 'string',
      'sortBy?': "'name' | 'featureType' | 'decisionDate'",
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'embed?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'outputStyle?': "'summary' | 'detail'",
      'itemsPerPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getNamesInsideHandler = defineHandler({
  query: {
    '~standard': type({
      outputFormat: "'json' | 'xml' | 'kml' | 'csv'",
      bbox: 'string',
      'featureClass?': 'string',
      'featureCategory?': 'string',
      'featureType?': 'string',
      'sortBy?': "'name' | 'featureType' | 'decisionDate'",
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'embed?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'outputStyle?': "'summary' | 'detail'",
      'itemsPerPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getNamesNearHandler = defineHandler({
  query: {
    '~standard': type({
      outputFormat: "'json' | 'xml' | 'kml' | 'csv'",
      featurePoint: 'string',
      distance: 'string',
      'featureClass?': 'string',
      'featureCategory?': 'string',
      'featureType?': 'string',
      'sortBy?': "'name' | 'featureType' | 'decisionDate'",
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'embed?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'outputStyle?': "'summary' | 'detail'",
      'itemsPerPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getNamesNotOfficialSearchHandler = defineHandler({
  query: {
    '~standard': type({
      outputFormat: "'json' | 'xml' | 'kml' | 'csv'",
      name: 'string',
      'exactSpelling?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'featureClass?': 'string',
      'featureCategory?': 'string',
      'featureType?': 'string',
      'sortBy?': "'relevance' | 'name' | 'featureType' | 'decisionDate'",
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'embed?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'outputStyle?': "'summary' | 'detail'",
      'itemsPerPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getNamesOfficialSearchHandler = defineHandler({
  query: {
    '~standard': type({
      outputFormat: "'json' | 'xml' | 'kml' | 'csv'",
      name: 'string',
      'exactSpelling?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'featureClass?': 'string',
      'featureCategory?': 'string',
      'featureType?': 'string',
      'sortBy?': "'relevance' | 'name' | 'featureType' | 'decisionDate'",
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'embed?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'outputStyle?': "'summary' | 'detail'",
      'itemsPerPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getNamesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      outputFormat: "'json' | 'xml' | 'kml' | 'csv'",
      name: 'string',
      'exactSpelling?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'featureClass?': 'string',
      'featureCategory?': 'string',
      'featureType?': 'string',
      'sortBy?': "'relevance' | 'name' | 'featureType' | 'decisionDate'",
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'embed?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'outputStyle?': "'summary' | 'detail'",
      'itemsPerPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'startIndex?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getNamesNameIdOutputFormatHandler = defineHandler({
  param: {
    '~standard': type({
      nameId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      outputFormat: "'json' | 'xml' | 'kml' | 'csv' | 'html'",
    })['~standard'],
  },
})
