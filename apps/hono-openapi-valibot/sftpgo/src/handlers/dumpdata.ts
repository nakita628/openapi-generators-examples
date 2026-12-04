import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DumpDataScopesSchema,
  BackupDataSchema,
  ApiResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  DefaultResponseResponse,
} from '../components'

export const dumpdataHandler = new Hono().get(
  '/dumpdata',
  describeRoute({
    tags: ['maintenance'],
    summary: 'Dump data',
    description:
      'Backups data as data provider independent JSON. The backup can be saved in a local file on the server, to avoid exposing sensitive data over the network, or returned as response body. The output of dumpdata can be used as input for loaddata',
    operationId: 'dumpdata',
    responses: {
      '200': {
        description: 'successful operation',
        content: {
          'application/json': { schema: resolver(v.union([ApiResponseSchema, BackupDataSchema])) },
        },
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
        'output-file': v.string(),
        'output-data': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
        indent: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
        scopes: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(DumpDataScopesSchema),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
