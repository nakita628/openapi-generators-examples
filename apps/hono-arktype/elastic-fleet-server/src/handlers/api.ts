import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('header', type({ 'x-request-id?': 'string', 'elastic-api-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/enroll',
    sValidator(
      'header',
      type({ 'user-agent': 'string', 'x-request-id?': 'string', 'elastic-api-version?': 'string' }),
    ),
    sValidator('json', EnrollRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/:id/checkin',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'header',
      type({
        'accept-encoding?': 'string',
        'content-encoding?': "'gzip'",
        'user-agent': 'string',
        'x-request-id?': 'string',
        'elastic-api-version?': 'string',
      }),
    ),
    sValidator('json', CheckinRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/:id/acks',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-request-id?': 'string', 'elastic-api-version?': 'string' })),
    sValidator('json', AckRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fleet/artifacts/:id/:sha2',
    sValidator('param', type({ id: 'string', sha2: 'string' })),
    sValidator('header', type({ 'x-request-id?': 'string', 'elastic-api-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/uploads',
    sValidator('header', type({ 'x-request-id?': 'string', 'elastic-api-version?': 'string' })),
    sValidator('json', UploadBeginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/fleet/uploads/:id/:chunkNum',
    sValidator(
      'param',
      type({
        id: 'string',
        chunkNum: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-chunk-sha2': 'string',
        'x-request-id?': 'string',
        'elastic-api-version?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/uploads/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-request-id?': 'string', 'elastic-api-version?': 'string' })),
    sValidator('json', UploadCompleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fleet/file/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'source?': 'string' })),
    sValidator('header', type({ 'elastic-api-version?': 'string', 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/agents/upgrades/:major.:minor.:patch/pgp-public-key',
    sValidator(
      'param',
      type({
        major: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        minor: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        patch: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'elastic-api-version?': 'string', 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/:id/audit/unenroll',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'x-request-id?': 'string', 'elastic-api-version?': 'string' })),
    sValidator('json', AuditUnenrollRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
