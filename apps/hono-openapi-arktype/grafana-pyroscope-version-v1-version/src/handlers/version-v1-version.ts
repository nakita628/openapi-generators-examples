import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConnectErrorSchema,
  VersionV1VersionRequestSchema,
  VersionV1VersionResponseSchema,
} from '../components'

export const versionV1VersionHandler = new Hono().post(
  '/version.v1.Version/Version',
  describeRoute({
    tags: ['version.v1.Version'],
    summary: 'Version',
    operationId: 'version.v1.Version.Version',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(VersionV1VersionResponseSchema) } },
      },
      default: {
        description: 'Error',
        content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    }),
  ),
  validator('json', VersionV1VersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
