import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { VersionV1VersionRequestSchema } from '../components'

export const versionV1VersionHandler = new Hono().post(
  '/version.v1.Version/Version',
  sValidator(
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
  sValidator('json', VersionV1VersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
