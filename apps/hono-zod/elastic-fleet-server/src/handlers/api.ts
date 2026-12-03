import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  EnrollRequestSchema,
  CheckinRequestSchema,
  AckRequestSchema,
  UploadBeginRequestSchema,
  UploadCompleteRequestSchema,
  AuditUnenrollRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/status',
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string().exactOptional(),
        'elastic-api-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/enroll',
    sValidator(
      'header',
      z.object({
        'user-agent': z.string(),
        'x-request-id': z.string().exactOptional(),
        'elastic-api-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', EnrollRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/:id/checkin',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'accept-encoding': z.string().exactOptional(),
        'content-encoding': z.literal('gzip').exactOptional(),
        'user-agent': z.string(),
        'x-request-id': z.string().exactOptional(),
        'elastic-api-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', CheckinRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/:id/acks',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string().exactOptional(),
        'elastic-api-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', AckRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fleet/artifacts/:id/:sha2',
    sValidator('param', z.object({ id: z.string(), sha2: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string().exactOptional(),
        'elastic-api-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/uploads',
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string().exactOptional(),
        'elastic-api-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', UploadBeginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/fleet/uploads/:id/:chunkNum',
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] }),
        chunkNum: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [3] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-chunk-sha2': z
          .string()
          .meta({ examples: ['0c4a81b85a6b7ff00bde6c32e1e8be33b4b793b3b7b5cb03db93f77f7c9374d1'] }),
        'x-request-id': z.string().exactOptional(),
        'elastic-api-version': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/uploads/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ examples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] }) }),
    ),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string().exactOptional(),
        'elastic-api-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', UploadCompleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fleet/file/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ examples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        source: z
          .string()
          .meta({ examples: ['archive'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'elastic-api-version': z.string().exactOptional(),
        'x-request-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/agents/upgrades/:major.:minor.:patch/pgp-public-key',
    sValidator(
      'param',
      z.object({
        major: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        minor: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        patch: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'elastic-api-version': z.string().exactOptional(),
        'x-request-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/:id/audit/unenroll',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-request-id': z.string().exactOptional(),
        'elastic-api-version': z.string().exactOptional(),
      }),
    ),
    sValidator('json', AuditUnenrollRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
