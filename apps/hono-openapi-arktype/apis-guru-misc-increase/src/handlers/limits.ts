import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateALimitParametersSchema,
  ErrorSchema,
  LimitSchema,
  LimitListSchema,
  UpdateALimitParametersSchema,
} from '../components'

export const limitsHandler = new Hono()
  .get(
    '/limits',
    describeRoute({
      operationId: 'list_limits',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LimitListSchema) } },
          description: 'Limit List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List Limits',
    }),
    validator(
      'query',
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0')
          .describe(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
        'model_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('The model to retrieve limits for.'),
        'status?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('The status to retrieve limits for.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/limits',
    describeRoute({
      operationId: 'create_a_limit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LimitSchema) } },
          description: 'Limit',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Create a Limit',
    }),
    validator('json', CreateALimitParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/limits/:limit_id',
    describeRoute({
      operationId: 'retrieve_a_limit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LimitSchema) } },
          description: 'Limit',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Limit',
    }),
    validator(
      'param',
      type({ limit_id: type('string').describe('The identifier of the Limit to retrieve.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/limits/:limit_id',
    describeRoute({
      operationId: 'update_a_limit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LimitSchema) } },
          description: 'Limit',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Update a Limit',
    }),
    validator('param', type({ limit_id: type('string').describe('The limit to update.') })),
    validator('json', UpdateALimitParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
