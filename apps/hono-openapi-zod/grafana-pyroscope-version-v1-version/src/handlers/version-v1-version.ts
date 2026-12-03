import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'connect-protocol-version': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.literal(1),
        )
        .meta({ description: 'Define the version of the Connect protocol' }),
      'connect-timeout-ms': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Define the timeout, in ms' })
        .exactOptional(),
    }),
  ),
  validator('json', VersionV1VersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
