import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  APIKeySchema,
  ApiResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
  DefaultResponseResponse,
} from '../components'

export const apikeysHandler = new Hono()
  .get(
    '/apikeys',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['API keys'],
      summary: 'Get API keys',
      description:
        'Returns an array with one or more API keys. For security reasons hashed keys are omitted in the response',
      operationId: 'get_api_keys',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(z.array(APIKeySchema)) } },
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['ASC'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apikeys',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['API keys'],
      summary: 'Add API key',
      description: 'Adds a new API key',
      operationId: 'add_api_key',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            'X-Object-ID': {
              schema: { type: 'string' },
              description: 'ID for the new created API key',
            },
            Location: {
              schema: { type: 'string' },
              description: 'URI to retrieve the details for the new created API key',
            },
          },
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  mesage: z
                    .string()
                    .meta({
                      examples: [
                        'API key created. This is the only time the API key is visible, please save it.',
                      ],
                    })
                    .exactOptional(),
                  key: z.string().meta({ description: 'generated API key' }).exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('json', APIKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apikeys/:id',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['API keys'],
      summary: 'Find API key by id',
      description:
        'Returns the API key with the given id, if it exists. For security reasons the hashed key is omitted in the response',
      operationId: 'get_api_key_by_id',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(APIKeySchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apikeys/:id',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['API keys'],
      summary: 'Update API key',
      description:
        'Updates an existing API key. You cannot update the key itself, the creation date and the last use',
      operationId: 'update_api_key',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(ApiResponseSchema),
              example: { message: 'API key updated' },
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
    validator('param', z.object({ id: z.string() })),
    validator('json', APIKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apikeys/:id',
    describeRoute({
      security: [{ BearerAuth: [] }],
      tags: ['API keys'],
      summary: 'Delete API key',
      description: 'Deletes an existing API key',
      operationId: 'delete_api_key',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(ApiResponseSchema),
              example: { message: 'Admin deleted' },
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
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
