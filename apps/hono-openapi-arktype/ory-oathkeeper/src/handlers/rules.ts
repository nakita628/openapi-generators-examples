import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
          description: 'genericError',
        },
      },
      summary: 'List All Rules',
      tags: ['api'],
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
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
          content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
          description: 'genericError',
        },
        '500': {
          content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
          description: 'genericError',
        },
      },
      summary: 'Retrieve a Rule',
      tags: ['api'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
