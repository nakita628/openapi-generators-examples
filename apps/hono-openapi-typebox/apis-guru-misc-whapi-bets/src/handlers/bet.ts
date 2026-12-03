import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BetDelayedResponseSchema,
  BetPlacedResponseSchema,
  ComplexBetRequestBodySchema,
  ErrorsSchema,
  SingleBetRequestBodySchema,
} from '../components'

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

export const betHandler = new Hono()
  .post(
    '/bet/complex',
    describeRoute({
      description: 'Places a multiple or a complex bet.',
      operationId: 'placeComplexBet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n "placedBets" : [\n {\n "id" : 51097,\n "number": 1,\n "receipt" : "O/0013333/0000109/F", \n "numLines" : 1, \n "totalStake" : 2.50, \n "placedDateTime" : "2015-12-12T00:11:00"\n }, \n {\n "id" : 51098, \n "number": 2,\n "receipt" : "O/0013333/0000109/F", \n "numLines" : 1, \n "totalStake" : 2.50, \n "placedDateTime" : "2015-12-12T00:11:00"\n }\n ]\n}\n',
                },
              },
              schema: resolver(toStandardSchemaV1(BetPlacedResponseSchema)),
            },
          },
          description: 'Success',
        },
        '202': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n "delayedBets" : [\n {\n "id" : 51097, \n "number" : 1, \n "delayedBetId" : "SL-I60Xjir9wr1MWpZf/XnHHycr7mSePgkYbY+aidjVII2AhfeWsWkuLucDnW0PWkJgmos0HO1zY6fMGbptVOezaicYUgKV",\n "delayPeriodSeconds" : 5\n }, \n {\n "id" : 51098, \n "number" : 2, \n "delayedBetId" : "SL-I60Xjir8wr1MWpZf/XnHHycr7mSePgkYbY+aidjVII2AhfeWsWkuLucDnW0PWkJgmos0HO1zY6fMGbptVOezaicYUgKV",\n "delayPeriodSeconds" : 5\n }\n ]\n}\n',
                },
              },
              schema: resolver(toStandardSchemaV1(BetDelayedResponseSchema)),
            },
          },
          description: 'Delayed',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorsSchema)) } },
          description: 'Errors',
        },
      },
      summary: 'Places a multiple or a complex bet.',
      tags: ['Bets'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.Array(Type.String())),
          include: Type.Optional(Type.Array(Type.String())),
          exclude: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          apikey: Type.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
          apisecret: Type.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
          apiticket: Type.String({ pattern: '^[a-zA-Z][a-zA-Z0-9-]{39,100}$' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ComplexBetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bet/single',
    describeRoute({
      description:
        'Places a single bet. When placing a single bet using live inplay bets, the system might generate a bet delay to allow a time margin to negate the effects of major changes (for example, goals) to the market. Note that the amount of bet delay will vary by category and event type. A delayedBetId will be recieved that can be used to resubmit the bet.',
      operationId: 'placeSingleBet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n "placedBets" : [\n {\n "id" : 51097,\n "receipt" : "O/0013333/0000109/F", \n "numLines" : 1, \n "totalStake" : 2.50, \n "placedDateTime" : "2015-12-12T00:11:00"\n }\n ]\n}\n',
                },
              },
              schema: resolver(toStandardSchemaV1(BetPlacedResponseSchema)),
            },
          },
          description: 'Success',
        },
        '202': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n "delayedBets" : [\n {\n "id" : 51097, \n "delayedBetId" : "SL-I60Xjir9wr1MWpZf/XnHHycr7mSePgkYbY+aidjVII2AhfeWsWkuLucDnW0PWkJgmos0HO1zY6fMGbptVOezaicYUgKV",\n "delayPeriodSeconds" : 5\n }\n ]\n}\n',
                },
              },
              schema: resolver(toStandardSchemaV1(BetDelayedResponseSchema)),
            },
          },
          description: 'Delayed',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorsSchema)) } },
          description: 'Errors',
        },
      },
      summary: 'Places a single bet',
      tags: ['Bets'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.Array(Type.String())),
          include: Type.Optional(Type.Array(Type.String())),
          exclude: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          apikey: Type.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
          apisecret: Type.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
          apiticket: Type.String({ pattern: '^[a-zA-Z][a-zA-Z0-9-]{39,100}$' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SingleBetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
