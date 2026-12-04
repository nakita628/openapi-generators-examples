import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { GenericErrorSchema, RuleResponse, RulesResponse } from '../components'

export const rulesHandler = new Hono()
  .get(
    '/rules',
    describeRoute({
      description:
        'This method returns an array of all rules that are stored in the backend. This is useful if you want to get a full\nview of what rules you have currently in place.',
      operationId: 'listRules',
      responses: {
        '200': RulesResponse,
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'genericError',
        },
      },
      summary: 'List All Rules',
      tags: ['api'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rules/:id',
    describeRoute({
      description:
        'Use this method to retrieve a rule from the storage. If it does not exist you will receive a 404 error.',
      operationId: 'getRule',
      responses: {
        '200': RuleResponse,
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'genericError',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'genericError',
        },
      },
      summary: 'Retrieve a Rule',
      tags: ['api'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
