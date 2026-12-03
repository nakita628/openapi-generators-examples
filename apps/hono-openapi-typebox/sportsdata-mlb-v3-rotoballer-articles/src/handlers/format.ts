import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ArticleSchema } from '../components'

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

export const formatHandler = new Hono()
  .get(
    '/:format/RotoBallerArticles',
    describeRoute({
      operationId: 'RotoballerArticles',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '[\r\n  {\r\n    "ArticleID": 0,\r\n    "Title": "string",\r\n    "Source": "string",\r\n    "Updated": "string",\r\n    "Content": "string",\r\n    "Url": "string",\r\n    "TermsOfUse": "string",\r\n    "Author": "string",\r\n    "Players": [\r\n      {\r\n        "PlayerID": 0,\r\n        "Name": "string",\r\n        "TeamID": 0,\r\n        "Team": "string",\r\n        "Position": "string"\r\n      }\r\n    ]\r\n  }\r\n]',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ArticleSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'RotoBaller Articles',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RotoBallerArticlesByDate/:date',
    describeRoute({
      operationId: 'RotoballerArticlesByDate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '[\r\n  {\r\n    "ArticleID": 0,\r\n    "Title": "string",\r\n    "Source": "string",\r\n    "Updated": "string",\r\n    "Content": "string",\r\n    "Url": "string",\r\n    "TermsOfUse": "string",\r\n    "Author": "string",\r\n    "Players": [\r\n      {\r\n        "PlayerID": 0,\r\n        "Name": "string",\r\n        "TeamID": 0,\r\n        "Team": "string",\r\n        "Position": "string"\r\n      }\r\n    ]\r\n  }\r\n]',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ArticleSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'RotoBaller Articles By Date',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          date: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/RotoBallerArticlesByPlayerID/:playerid',
    describeRoute({
      operationId: 'RotoballerArticlesByPlayer',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '[\r\n  {\r\n    "ArticleID": 0,\r\n    "Title": "string",\r\n    "Source": "string",\r\n    "Updated": "string",\r\n    "Content": "string",\r\n    "Url": "string",\r\n    "TermsOfUse": "string",\r\n    "Author": "string",\r\n    "Players": [\r\n      {\r\n        "PlayerID": 0,\r\n        "Name": "string",\r\n        "TeamID": 0,\r\n        "Team": "string",\r\n        "Position": "string"\r\n      }\r\n    ]\r\n  }\r\n]',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ArticleSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'RotoBaller Articles By Player',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(
            Type.Union([Type.Literal('xml'), Type.Literal('json')], { default: 'xml' }),
          ),
          playerid: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
