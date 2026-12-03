import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.object({
        wine_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        vintage: v.optional(v.string()),
        color: v.optional(v.picklist(['red', 'white', 'pink'])),
        is_primeurs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        lwin: v.optional(v.string()),
        lwin_11: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        ordering: v.optional(v.picklist(['date', '-date', 'score', '-score']), '-date'),
      }),
    ),
    validator('header', v.partial(v.object({ authorization: v.string() }))),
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
      v.object({
        wine_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        vintage: v.optional(v.string()),
        color: v.optional(v.picklist(['red', 'white', 'pink'])),
        is_primeurs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        lwin: v.optional(v.string()),
        lwin_11: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        ordering: v.optional(v.picklist(['date', '-date', 'score', '-score']), '-date'),
      }),
    ),
    validator('header', v.partial(v.object({ authorization: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
