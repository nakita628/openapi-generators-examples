import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AccountTokenByCodeRequestSchema,
  AccountTokenRequestSchema,
  DeviceRegistrationRequestSchema,
  ProfileTokenRequestSchema,
  SingleSignOnRequestSchema,
  TokenRefreshRequestSchema,
} from '../components'

export const authorizationHandler = new Hono()
  .post(
    '/authorization',
    sValidator(
      'query',
      z.object({
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    sValidator('json', AccountTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authorization',
    sValidator(
      'query',
      z.object({
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorization/device',
    sValidator(
      'query',
      z.object({
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    sValidator('json', AccountTokenByCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorization/device/code',
    sValidator(
      'query',
      z.object({
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    sValidator('json', DeviceRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorization/profile',
    sValidator(
      'query',
      z.object({
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    sValidator('json', ProfileTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorization/refresh',
    sValidator(
      'query',
      z.object({
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    sValidator('json', TokenRefreshRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorization/sso',
    sValidator(
      'query',
      z.object({
        ff: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          )
          .exactOptional(),
        lang: z.string().exactOptional(),
      }),
    ),
    sValidator('json', SingleSignOnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
