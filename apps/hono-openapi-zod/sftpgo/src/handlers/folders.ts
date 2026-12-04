import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BaseVirtualFolderSchema,
  ApiResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
  DefaultResponseResponse,
} from '../components'

export const foldersHandler = new Hono()
  .get(
    '/folders',
    describeRoute({
      tags: ['folders'],
      summary: 'Get folders',
      description: 'Returns an array with one or more folders',
      operationId: 'get_folders',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(z.array(BaseVirtualFolderSchema)) } },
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
    '/folders',
    describeRoute({
      tags: ['folders'],
      summary: 'Add folder',
      operationId: 'add_folder',
      description: 'Adds a new folder. A quota scan is required to update the used files/size',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              schema: { type: 'string' },
              description: 'URI of the newly created object',
            },
          },
          content: { 'application/json': { schema: resolver(BaseVirtualFolderSchema) } },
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
        confidential_data: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('json', BaseVirtualFolderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/:name',
    describeRoute({
      tags: ['folders'],
      summary: 'Find folders by name',
      description: 'Returns the folder with the given name if it exists.',
      operationId: 'get_folder_by_name',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(BaseVirtualFolderSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        confidential_data: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/folders/:name',
    describeRoute({
      tags: ['folders'],
      summary: 'Update folder',
      description: 'Updates an existing folder',
      operationId: 'update_folder',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(ApiResponseSchema),
              example: { message: 'Folder updated' },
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
    validator('param', z.object({ name: z.string() })),
    validator('json', BaseVirtualFolderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folders/:name',
    describeRoute({
      tags: ['folders'],
      summary: 'Delete folder',
      description:
        'Deletes an existing folder. A folder referenced by users or groups cannot be deleted, remove the references first',
      operationId: 'delete_folder',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(ApiResponseSchema),
              example: { message: 'User deleted' },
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
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
