import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { FileEntitySchema } from '../components'

export const foldersHandler = new Hono()
  .get(
    '/folders/:path',
    describeRoute({
      description: 'List Folders by path',
      operationId: 'FolderListForPath',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(FileEntitySchema)) } },
          description: 'A list of Folders objects.',
          'x-ms-summary': 'A list of Folders objects.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'List Folders by path',
      tags: ['folders'],
    }),
    validator('param', z.object({ path: z.string() })),
    validator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        preview_size: z.string().exactOptional(),
        search: z.string().exactOptional(),
        search_all: z.stringbool().exactOptional(),
        with_previews: z.stringbool().exactOptional(),
        with_priority_color: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders/:path',
    describeRoute({
      description: 'Create folder',
      operationId: 'PostFoldersPath',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(FileEntitySchema) } },
          description: 'The Folders object.',
          'x-ms-summary': 'The Folders object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Create folder',
      tags: ['folders'],
    }),
    validator('param', z.object({ path: z.string() })),
    validator(
      'form',
      z.object({
        mkdir_parents: z
          .stringbool()
          .meta({ description: 'Create parent directories if they do not exist?' })
          .exactOptional(),
        provided_mtime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'User provided modification time.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
