import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
      z.object({
        outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
        fromDate: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        toDate: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        featureClass: z.string().default('*').exactOptional(),
        featureCategory: z.string().default('*').exactOptional(),
        featureType: z.string().default('*').exactOptional(),
        sortBy: z.enum(['name', 'featureType', 'decisionDate']).default('name').exactOptional(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(4269),
              z.literal(3005),
              z.literal(3857),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
        embed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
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
      z.object({
        outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
        days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(30),
        featureClass: z.string().default('*').exactOptional(),
        featureCategory: z.string().default('*').exactOptional(),
        featureType: z.string().default('*').exactOptional(),
        sortBy: z.enum(['name', 'featureType', 'decisionDate']).default('name').exactOptional(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(4269),
              z.literal(3005),
              z.literal(3857),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
        embed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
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
      z.object({
        outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        featureClass: z.string().default('*').exactOptional(),
        featureCategory: z.string().default('*').exactOptional(),
        featureType: z.string().default('*').exactOptional(),
        sortBy: z.enum(['name', 'featureType', 'decisionDate']).default('name').exactOptional(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(4269),
              z.literal(3005),
              z.literal(3857),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
        embed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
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
      z.object({
        outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
        bbox: z.string(),
        featureClass: z.string().default('*').exactOptional(),
        featureCategory: z.string().default('*').exactOptional(),
        featureType: z.string().default('*').exactOptional(),
        sortBy: z.enum(['name', 'featureType', 'decisionDate']).default('name').exactOptional(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(4269),
              z.literal(3005),
              z.literal(3857),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
        embed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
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
      z.object({
        outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
        featurePoint: z.string(),
        distance: z.string(),
        featureClass: z.string().default('*').exactOptional(),
        featureCategory: z.string().default('*').exactOptional(),
        featureType: z.string().default('*').exactOptional(),
        sortBy: z.enum(['name', 'featureType', 'decisionDate']).default('name').exactOptional(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(4269),
              z.literal(3005),
              z.literal(3857),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
        embed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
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
      z.object({
        outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
        name: z.string(),
        exactSpelling: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .exactOptional(),
        featureClass: z.string().default('*').exactOptional(),
        featureCategory: z.string().default('*').exactOptional(),
        featureType: z.string().default('*').exactOptional(),
        sortBy: z
          .enum(['relevance', 'name', 'featureType', 'decisionDate'])
          .default('relevance')
          .exactOptional(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(4269),
              z.literal(3005),
              z.literal(3857),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
        embed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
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
      z.object({
        outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
        name: z.string(),
        exactSpelling: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .exactOptional(),
        featureClass: z.string().default('*').exactOptional(),
        featureCategory: z.string().default('*').exactOptional(),
        featureType: z.string().default('*').exactOptional(),
        sortBy: z
          .enum(['relevance', 'name', 'featureType', 'decisionDate'])
          .default('relevance')
          .exactOptional(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(4269),
              z.literal(3005),
              z.literal(3857),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
        embed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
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
      z.object({
        outputFormat: z.enum(['json', 'xml', 'kml', 'csv']).default('json'),
        name: z.string(),
        exactSpelling: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .exactOptional(),
        featureClass: z.string().default('*').exactOptional(),
        featureCategory: z.string().default('*').exactOptional(),
        featureType: z.string().default('*').exactOptional(),
        sortBy: z
          .enum(['relevance', 'name', 'featureType', 'decisionDate'])
          .default('relevance')
          .exactOptional(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(4326),
              z.literal(4269),
              z.literal(3005),
              z.literal(3857),
              z.literal(26907),
              z.literal(26908),
              z.literal(26909),
              z.literal(26910),
              z.literal(26911),
            ]),
          )
          .default(4326)
          .exactOptional(),
        embed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
        outputStyle: z.enum(['summary', 'detail']).default('summary').exactOptional(),
        itemsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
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
      z.object({
        nameId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        outputFormat: z.enum(['json', 'xml', 'kml', 'csv', 'html']).default('json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
