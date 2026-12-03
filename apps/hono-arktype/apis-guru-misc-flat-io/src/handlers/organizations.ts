import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  LtiCredentialsCreationSchema,
  OrganizationInvitationCreationSchema,
  UserAdminUpdateSchema,
  UserCreationSchema,
} from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/invitations',
    sValidator(
      'query',
      type({
        'role?': "'user' | 'teacher' | 'admin'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'next?': 'string',
        'previous?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/invitations',
    sValidator('json', OrganizationInvitationCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/invitations/:invitation',
    sValidator('param', type({ invitation: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organizations/lti/credentials', (c) => { throw new Error('Not implemented') })
  .post(
    '/organizations/lti/credentials',
    sValidator('json', LtiCredentialsCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/lti/credentials/:credentials',
    sValidator('param', type({ credentials: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/users',
    sValidator(
      'query',
      type({
        'sort?': 'string',
        'direction?': "'asc' | 'desc'",
        'next?': 'string',
        'previous?': 'string',
        'role?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'user' | 'teacher' | 'admin'").array(),
        ),
        'q?': 'string',
        'group?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'noActiveLicense?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'licenseExpirationDate?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'onlyIds?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/organizations/users', sValidator('json', UserCreationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/organizations/users/count',
    sValidator(
      'query',
      type({
        'role?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'user' | 'teacher' | 'admin'").array(),
        ),
        'q?': 'string',
        'group?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'noActiveLicense?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/users/:user',
    sValidator('param', type({ user: 'string' })),
    sValidator('json', UserAdminUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/users/:user',
    sValidator('param', type({ user: 'string' })),
    sValidator(
      'query',
      type({
        'convertToIndividual?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
