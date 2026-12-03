import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(v.object({ 'x-request-id': v.string(), 'elastic-api-version': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/enroll',
    sValidator(
      'header',
      v.object({
        'user-agent': v.string(),
        'x-request-id': v.optional(v.string()),
        'elastic-api-version': v.optional(v.string()),
      }),
    ),
    sValidator('json', EnrollRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/:id/checkin',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        'accept-encoding': v.optional(v.string()),
        'content-encoding': v.optional(v.literal('gzip')),
        'user-agent': v.string(),
        'x-request-id': v.optional(v.string()),
        'elastic-api-version': v.optional(v.string()),
      }),
    ),
    sValidator('json', CheckinRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/:id/acks',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.string(), 'elastic-api-version': v.string() })),
    ),
    sValidator('json', AckRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fleet/artifacts/:id/:sha2',
    sValidator('param', v.object({ id: v.string(), sha2: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.string(), 'elastic-api-version': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/uploads',
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.string(), 'elastic-api-version': v.string() })),
    ),
    sValidator('json', UploadBeginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/fleet/uploads/:id/:chunkNum',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] })),
        chunkNum: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [3] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-chunk-sha2': v.pipe(
          v.string(),
          v.metadata({
            examples: ['0c4a81b85a6b7ff00bde6c32e1e8be33b4b793b3b7b5cb03db93f77f7c9374d1'],
          }),
        ),
        'x-request-id': v.optional(v.string()),
        'elastic-api-version': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/uploads/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] })),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.string(), 'elastic-api-version': v.string() })),
    ),
    sValidator('json', UploadCompleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fleet/file/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ source: v.pipe(v.string(), v.metadata({ examples: ['archive'] })) })),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'elastic-api-version': v.string(), 'x-request-id': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/agents/upgrades/:major.:minor.:patch/pgp-public-key',
    sValidator(
      'param',
      v.object({
        major: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        minor: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        patch: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(v.object({ 'elastic-api-version': v.string(), 'x-request-id': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/:id/audit/unenroll',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'x-request-id': v.string(), 'elastic-api-version': v.string() })),
    ),
    sValidator('json', AuditUnenrollRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
