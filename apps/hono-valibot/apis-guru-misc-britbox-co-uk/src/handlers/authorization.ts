import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    sValidator('json', AccountTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authorization',
    sValidator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorization/device',
    sValidator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    sValidator('json', AccountTokenByCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorization/device/code',
    sValidator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    sValidator('json', DeviceRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorization/profile',
    sValidator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    sValidator('json', ProfileTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorization/refresh',
    sValidator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    sValidator('json', TokenRefreshRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorization/sso',
    sValidator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    sValidator('json', SingleSignOnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
