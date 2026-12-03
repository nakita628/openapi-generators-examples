import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ArticleSchema } from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ArticleSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'RotoBaller Articles',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ArticleSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'RotoBaller Articles By Date',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
          date: Schema.String,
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ArticleSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'RotoBaller Articles By Player',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
          playerid: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
