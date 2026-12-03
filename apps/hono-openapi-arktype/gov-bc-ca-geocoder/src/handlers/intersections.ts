import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const intersectionsHandler = new Hono()
  .get(
    '/intersections/near.:outputFormat',
    describeRoute({
      description: 'Represents intersections near a given point',
      responses: {
        '200': {
          description:
            'A list of selected intersections near a given point. Each intersection is in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#intersection-address-representation" target="_blank">Intersection Address Representation</a>',
        },
      },
      summary: 'Find intersections near to a geographic point',
      tags: ['intersections'],
    }),
    validator(
      'param',
      type({ outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'" }),
    ),
    validator(
      'query',
      type({
        point: 'string',
        'maxDistance?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        outputSRS: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'minDegree?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'maxDegree?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/intersections/nearest.:outputFormat',
    describeRoute({
      description: 'Represents the closest intersection to a given point',
      responses: {
        '200': {
          description:
            'The nearest intersection in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#intersection-address-representation" target="_blank">Intersection Address Representation</a>',
        },
      },
      summary: 'Find nearest intersection to a geographic point',
      tags: ['intersections'],
    }),
    validator(
      'param',
      type({ outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'" }),
    ),
    validator(
      'query',
      type({
        point: 'string',
        'maxDistance?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'outputSRS?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
        'minDegree?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'maxDegree?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/intersections/within.:outputFormat',
    describeRoute({
      description: 'Represents all intersections within a given area',
      responses: {
        '200': {
          description:
            'A list of selected intersections within the given area. Each intersection is in Each intersection is in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#intersection-address-representation" target="_blank">Intersection Address Representation</a>',
        },
      },
      summary: 'Find intersections in a geographic area',
      tags: ['intersections'],
    }),
    validator(
      'param',
      type({ outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'" }),
    ),
    validator(
      'query',
      type({
        bbox: 'string',
        'outputSRS?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
        'maxResults?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'minDegree?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'maxDegree?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/intersections/:intersectionID.:outputFormat',
    describeRoute({
      description: 'Represents a individual intersection',
      responses: {
        '200': {
          description:
            'The Intersection with the requested intersectionID in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#intersection-address-representation" target="_blank">Intersection Address Representation</a>',
        },
      },
      summary: 'Get an intersection by its unique ID',
      tags: ['intersections'],
    }),
    validator(
      'param',
      type({
        intersectionID: 'string',
        outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
      }),
    ),
    validator(
      'query',
      type({
        'outputSRS?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
