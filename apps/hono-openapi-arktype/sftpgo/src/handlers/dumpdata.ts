import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          'application/json': { schema: resolver(type(ApiResponseSchema).or(BackupDataSchema)) },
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
    type({
      'output-file?': 'string',
      'output-data?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'indent?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'scopes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(DumpDataScopesSchema).array(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
