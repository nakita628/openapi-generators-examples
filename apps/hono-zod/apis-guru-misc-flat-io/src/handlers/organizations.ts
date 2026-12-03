import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        role: z.enum(['user', 'teacher', 'admin']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(50)
          .exactOptional(),
        next: z.string().exactOptional(),
        previous: z.string().exactOptional(),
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
    sValidator('param', z.object({ invitation: z.string() })),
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
    sValidator('param', z.object({ credentials: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/users',
    sValidator(
      'query',
      z.object({
        sort: z.string().exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        next: z.string().exactOptional(),
        previous: z.string().exactOptional(),
        role: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['user', 'teacher', 'admin'])),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        group: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        noActiveLicense: z.stringbool().exactOptional(),
        licenseExpirationDate: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        onlyIds: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(25)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/organizations/users', sValidator('json', UserCreationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/organizations/users/count',
    sValidator(
      'query',
      z.object({
        role: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['user', 'teacher', 'admin'])),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        group: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        noActiveLicense: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/users/:user',
    sValidator('param', z.object({ user: z.string() })),
    sValidator('json', UserAdminUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/users/:user',
    sValidator('param', z.object({ user: z.string() })),
    sValidator('query', z.object({ convertToIndividual: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
