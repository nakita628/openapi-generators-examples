import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  BetDelayedResponseSchema,
  BetPlacedResponseSchema,
  ComplexBetRequestBodySchema,
  ErrorsSchema,
  SingleBetRequestBodySchema,
} from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(BetPlacedResponseSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(BetDelayedResponseSchema)),
            },
          },
          description: 'Delayed',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
          description: 'Errors',
        },
      },
      summary: 'Places a multiple or a complex bet.',
      tags: ['Bets'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          exclude: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apikey: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
          apisecret: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
          apiticket: Schema.String.check(Schema.isPattern(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ComplexBetRequestBodySchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(BetPlacedResponseSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(BetDelayedResponseSchema)),
            },
          },
          description: 'Delayed',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
          description: 'Errors',
        },
      },
      summary: 'Places a single bet',
      tags: ['Bets'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          exclude: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apikey: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
          apisecret: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19,50}$/)),
          apiticket: Schema.String.check(Schema.isPattern(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/)),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SingleBetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
