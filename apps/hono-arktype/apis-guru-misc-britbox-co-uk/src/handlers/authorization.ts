import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    sValidator('json', AccountTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authorization',
    sValidator(
      'query',
      type({
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorization/device',
    sValidator(
      'query',
      type({
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    sValidator('json', AccountTokenByCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorization/device/code',
    sValidator(
      'query',
      type({
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    sValidator('json', DeviceRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorization/profile',
    sValidator(
      'query',
      type({
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    sValidator('json', ProfileTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorization/refresh',
    sValidator(
      'query',
      type({
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    sValidator('json', TokenRefreshRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorization/sso',
    sValidator(
      'query',
      type({
        'ff?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
        'lang?': 'string',
      }),
    ),
    sValidator('json', SingleSignOnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
