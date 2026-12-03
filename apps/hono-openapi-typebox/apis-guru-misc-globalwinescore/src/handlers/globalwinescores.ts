import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          wine_id: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          vintage: Type.Optional(Type.String()),
          color: Type.Optional(
            Type.Union([Type.Literal('red'), Type.Literal('white'), Type.Literal('pink')]),
          ),
          is_primeurs: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          lwin: Type.Optional(Type.String()),
          lwin_11: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ordering: Type.Optional(
            Type.Union(
              [
                Type.Literal('date'),
                Type.Literal('-date'),
                Type.Literal('score'),
                Type.Literal('-score'),
              ],
              { default: '-date' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ authorization: Type.Optional(Type.String()) })),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          wine_id: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          vintage: Type.Optional(Type.String()),
          color: Type.Optional(
            Type.Union([Type.Literal('red'), Type.Literal('white'), Type.Literal('pink')]),
          ),
          is_primeurs: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          lwin: Type.Optional(Type.String()),
          lwin_11: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ordering: Type.Optional(
            Type.Union(
              [
                Type.Literal('date'),
                Type.Literal('-date'),
                Type.Literal('score'),
                Type.Literal('-score'),
              ],
              { default: '-date' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ authorization: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
