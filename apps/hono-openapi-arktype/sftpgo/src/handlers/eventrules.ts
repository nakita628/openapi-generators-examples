import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EventRuleSchema,
  EventRuleMinimalSchema,
  ApiResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
  DefaultResponseResponse,
} from '../components'

export const eventrulesHandler = new Hono()
  .get(
    '/eventrules',
    describeRoute({
      tags: ['event manager'],
      summary: 'Get event rules',
      description: 'Returns an array with one or more event rules',
      operationId: 'get_event_rules',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(type(EventRuleSchema).array()) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'order?': "'ASC' | 'DESC'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventrules',
    describeRoute({
      tags: ['event manager'],
      summary: 'Add event rule',
      operationId: 'add_event_rule',
      description: 'Adds a new event rule',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              schema: { type: 'string' },
              description: 'URI of the newly created object',
            },
          },
          content: { 'application/json': { schema: resolver(EventRuleSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'confidential_data?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', EventRuleMinimalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eventrules/:name',
    describeRoute({
      tags: ['event manager'],
      summary: 'Find event rules by name',
      description: 'Returns the event rule with the given name if it exists.',
      operationId: 'get_event_rile_by_name',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(EventRuleSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        'confidential_data?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/eventrules/:name',
    describeRoute({
      tags: ['event manager'],
      summary: 'Update event rule',
      description: 'Updates an existing event rule',
      operationId: 'update_event_rule',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(ApiResponseSchema),
              example: { message: 'Event rules updated' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', type({ name: 'string' })),
    validator('json', EventRuleMinimalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eventrules/:name',
    describeRoute({
      tags: ['event manager'],
      summary: 'Delete event rule',
      description: 'Deletes an existing event rule',
      operationId: 'delete_event_rule',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(ApiResponseSchema),
              example: { message: 'Event rules deleted' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventrules/run/:name',
    describeRoute({
      tags: ['event manager'],
      summary: 'Run an on-demand event rule',
      description:
        "The rule's actions will run in background. SFTPGo will not monitor any concurrency and such. If you want to be notified at the end of the execution please add an appropriate action",
      operationId: 'run_event_rule',
      responses: {
        '202': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(ApiResponseSchema),
              example: { message: 'Event rule started' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
