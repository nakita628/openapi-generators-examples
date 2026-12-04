import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BaseEventActionSchema,
  ApiResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
  DefaultResponseResponse,
} from '../components'

export const eventactionsHandler = new Hono()
  .get(
    '/eventactions',
    describeRoute({
      tags: ['event manager'],
      summary: 'Get event actions',
      description: 'Returns an array with one or more event actions',
      operationId: 'get_event_actons',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(v.array(BaseEventActionSchema)) } },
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
      v.object({
        offset: v.pipe(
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
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/eventactions',
    describeRoute({
      tags: ['event manager'],
      summary: 'Add event action',
      operationId: 'add_event_action',
      description: 'Adds a new event actions',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              schema: { type: 'string' },
              description: 'URI of the newly created object',
            },
          },
          content: { 'application/json': { schema: resolver(BaseEventActionSchema) } },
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
      v.partial(
        v.object({
          confidential_data: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator('json', BaseEventActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eventactions/:name',
    describeRoute({
      tags: ['event manager'],
      summary: 'Find event actions by name',
      description: 'Returns the event action with the given name if it exists.',
      operationId: 'get_event_action_by_name',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(BaseEventActionSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          confidential_data: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/eventactions/:name',
    describeRoute({
      tags: ['event manager'],
      summary: 'Update event action',
      description: 'Updates an existing event action',
      operationId: 'update_event_action',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(ApiResponseSchema),
              example: { message: 'Event action updated' },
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
    validator('param', v.object({ name: v.string() })),
    validator('json', BaseEventActionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eventactions/:name',
    describeRoute({
      tags: ['event manager'],
      summary: 'Delete event action',
      description: 'Deletes an existing event action',
      operationId: 'delete_event_action',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(ApiResponseSchema),
              example: { message: 'Event action deleted' },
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
    validator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
