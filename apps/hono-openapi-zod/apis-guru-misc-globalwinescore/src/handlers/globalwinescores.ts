import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const globalwinescoresHandler = new Hono()
  .get(
    '/globalwinescores/',
    describeRoute({
      description: 'Returns all available GWS',
      operationId: 'listHistoricalGWS',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "count": 1,\n  "next": null,\n  "previous": null,\n  "results": [\n    {\n      "wine": "Petrus, Pomerol",\n      "wine_id": 114959,\n      "wine_slug": "petrus-pomerol",\n      "appellation": "Pomerol",\n      "appellation_slug": "pomerol",\n      "color": "Red",\n      "wine_type": "",\n      "regions": [\n        "Bordeaux"\n      ],\n      "country": "France",\n      "classification": null,\n      "vintage": "2000",\n      "date": "2016-05-12",\n      "is_primeurs": false,\n      "score": 99.02,\n      "confidence_index": "A+",\n      "journalist_count": 6,\n      "lwin": 1014033,\n      "lwin_11": 10140332000\n    }\n  ]\n}\n',
                },
              },
            },
            'application/xml': {
              examples: {
                response: {
                  value:
                    '<root>\n  <count>1</count>\n  <next/>\n  <previous/>\n  <results>\n    <list-item>\n      <wine>Petrus, Pomerol</wine>\n      <wine_id>114959</wine_id>\n      <wine_slug>petrus-pomerol</wine_slug>\n      <appellation>Pomerol</appellation>\n      <appellation_slug>pomerol</appellation_slug>\n      <color>Red</color>\n      <wine_type/>\n      <regions>\n        <list-item>Bordeaux</list-item>\n      </regions>\n      <country>France</country>\n      <classification/>\n      <vintage>2000</vintage>\n      <date>2016-05-12</date>\n      <is_primeurs>False</is_primeurs>\n      <score>99.02</score>\n      <confidence_index>A+</confidence_index>\n      <journalist_count>6</journalist_count>\n      <lwin>1014033</lwin>\n      <lwin_11>10140332000</lwin_11>\n    </list-item>\n  </results>\n</root>\n',
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'List all historical GWS',
      tags: ['GlobalWineScore'],
    }),
    validator(
      'query',
      z.object({
        wine_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        vintage: z.string().exactOptional(),
        color: z.enum(['red', 'white', 'pink']).exactOptional(),
        is_primeurs: z.stringbool().default(false).exactOptional(),
        lwin: z.string().exactOptional(),
        lwin_11: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        ordering: z.enum(['date', '-date', 'score', '-score']).default('-date').exactOptional(),
      }),
    ),
    validator('header', z.object({ authorization: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/globalwinescores/latest/',
    describeRoute({
      description: 'Returns the latest GWS available per wine/vintage.',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "count": 1,\n  "next": null,\n  "previous": null,\n  "results": [\n    {\n      "wine": "Petrus, Pomerol",\n      "wine_id": 114959,\n      "wine_slug": "petrus-pomerol",\n      "appellation": "Pomerol",\n      "appellation_slug": "pomerol",\n      "color": "Red",\n      "wine_type": "",\n      "regions": [\n        "Bordeaux"\n      ],\n      "country": "France",\n      "classification": null,\n      "vintage": "2000",\n      "date": "2016-05-12",\n      "is_primeurs": false,\n      "score": 99.02,\n      "confidence_index": "A+",\n      "journalist_count": 6,\n      "lwin": 1014033,\n      "lwin_11": 10140332000\n    }\n  ]\n}\n',
                },
              },
            },
            'application/xml': {
              examples: {
                response: {
                  value:
                    '<root>\n  <count>1</count>\n  <next/>\n  <previous/>\n  <results>\n    <list-item>\n      <wine>Petrus, Pomerol</wine>\n      <wine_id>114959</wine_id>\n      <wine_slug>petrus-pomerol</wine_slug>\n      <appellation>Pomerol</appellation>\n      <appellation_slug>pomerol</appellation_slug>\n      <color>Red</color>\n      <wine_type/>\n      <regions>\n        <list-item>Bordeaux</list-item>\n      </regions>\n      <country>France</country>\n      <classification/>\n      <vintage>2000</vintage>\n      <date>2016-05-12</date>\n      <is_primeurs>False</is_primeurs>\n      <score>99.02</score>\n      <confidence_index>A+</confidence_index>\n      <journalist_count>6</journalist_count>\n      <lwin>1014033</lwin>\n      <lwin_11>10140332000</lwin_11>\n    </list-item>\n  </results>\n</root>\n',
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'List all latest GWS',
      tags: ['GlobalWineScore'],
    }),
    validator(
      'query',
      z.object({
        wine_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        vintage: z.string().exactOptional(),
        color: z.enum(['red', 'white', 'pink']).exactOptional(),
        is_primeurs: z.stringbool().default(false).exactOptional(),
        lwin: z.string().exactOptional(),
        lwin_11: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        ordering: z.enum(['date', '-date', 'score', '-score']).default('-date').exactOptional(),
      }),
    ),
    validator('header', z.object({ authorization: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
