import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UsersSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        groupBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        backlink: z.stringbool().default(true).exactOptional(),
        meta: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['total_count', 'filter_count'])),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users', sValidator('json', UsersSchema), (c) => { throw new Error('Not implemented') })
  .delete('/users', (c) => { throw new Error('Not implemented') })
  .patch(
    '/users',
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ data: UsersSchema.exactOptional(), keys: z.array(z.string()).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:id',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', UsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/tfa/disable',
    sValidator(
      'param',
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/invite',
    sValidator(
      'json',
      z.object({
        email: z
          .string()
          .meta({
            description: 'Email address or array of email addresses of the to-be-invited user(s).',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/invite/accept',
    sValidator(
      'json',
      z.object({
        token: z
          .string()
          .meta({ description: 'Accept invite token.', examples: ['eyJh...KmUk'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'Password of the user.', examples: ['d1r3ctu5'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me',
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/users/me', (c) => { throw new Error('Not implemented') })
  .post('/users/me/tfa/disable', (c) => { throw new Error('Not implemented') })
  .post(
    '/users/me/tfa/enable',
    sValidator(
      'json',
      z.object({
        secret: z
          .string()
          .meta({
            description: 'The secret from the tfa/generate endpoint.',
            examples: ['JBSWY3DPEHPK3PXP'],
          }),
        otp: z
          .string()
          .meta({
            description: "One-time-password from the user's authenticator app.",
            examples: ['123456'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/tfa/generate',
    sValidator(
      'json',
      z.object({
        password: z
          .string()
          .meta({
            description:
              "The user's current password. Required when using the default authentication provider.",
            examples: ['password'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/me/track/page',
    sValidator(
      'json',
      z.object({
        last_page: z
          .string()
          .meta({ description: 'Path of the page you used last.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/register',
    sValidator(
      'json',
      z.object({
        email: z
          .email()
          .meta({ description: 'Email address of the new user.', examples: ['user@example.com'] }),
        password: z
          .string()
          .meta({ description: 'Password for the new user.', examples: ['password'] }),
        first_name: z
          .string()
          .meta({ description: 'First name of the new user.', examples: ['Jane'] })
          .exactOptional(),
        last_name: z
          .string()
          .meta({ description: 'Last name of the new user.', examples: ['Doe'] })
          .exactOptional(),
        verification_url: z
          .url()
          .meta({
            description: 'Custom URL for the email verification link.',
            examples: ['https://example.com/verify'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/register/verify-email',
    sValidator('query', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
