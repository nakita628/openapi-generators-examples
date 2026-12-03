import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const namesHandler = new Hono()
  .get(
    '/names/changes',
    describeRoute({
      description:
        'Search for information about geographical names which have changed most recently within a specified time window.  Changes may include status cupdates and metadata corrections.',
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search for names with metadata changes in a given period',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/decisions/recent',
    describeRoute({
      description:
        "Search for information about geographical names affected by naming 'decisions' made by the BC Geographical Names Office (naming authority) within the last X days.",
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search for names affected by recent naming decision',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/decisions/year',
    describeRoute({
      description:
        "Search for information about geographical names affected by naming 'decisions' made by the BC Geographical Names Office (naming authority) in a given year.",
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search for names affected by naming decisions in a given year',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/inside',
    describeRoute({
      description:
        'Search for information about geographical names that correspond to features within a geographic bounding box.  Various options and filter parameters are available to refine the search.',
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search in a geographic area',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/near',
    describeRoute({
      description:
        'Search for information about geographical names that correspond to features within a geographic area defined by a centre point and a radius.  Various options and filter parameters are available to refine the search.',
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search near to a geographic point',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/notOfficial/search',
    describeRoute({
      description:
        'Search for information about unofficial geographical names by the text of the name itself.  Various options and filter parameters are available to refine the search.',
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search by name, limit to unofficial names only',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/official/search',
    describeRoute({
      description:
        'Search for information about official geographical names by the text of the name itself.  Various options and filter parameters are available to refine the search.',
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search by name, limit to official names only',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/search',
    describeRoute({
      description:
        'Search for information about geographical names by the text of the name itself.  The response will include both official and unofficial names.  Various options and filter parameters are available to refine the search.',
      responses: {
        '200': { description: 'A list of names matching the search criteria' },
        '400': { description: 'A required parameter is missing or invalid' },
      },
      summary: 'Search by name',
      tags: ['search', 'name'],
    }),
    validator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/names/:nameId.:outputFormat',
    describeRoute({
      description: 'Get information about the geographical name with the specified nameId.',
      responses: {
        '200': { description: 'Information about the name with the specified nameId' },
        '404': {
          description:
            "The name with the given nameId doesn't exist, or the output format is invalid.",
        },
      },
      summary: 'Get a name by its nameId',
      tags: ['name'],
    }),
    validator(
      'param',
      type({
        nameId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        outputFormat: "'json' | 'xml' | 'kml' | 'csv' | 'html'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
