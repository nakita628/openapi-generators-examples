import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const applicationsHandler = new Hono()
  .get(
    '/applications/:applicationId/authorizations',
    sValidator('param', type({ applicationId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/applications/:applicationId/logo',
    sValidator('param', type({ applicationId: 'string.uuid' })),
    sValidator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
