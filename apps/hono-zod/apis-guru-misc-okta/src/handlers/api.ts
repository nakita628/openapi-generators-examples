import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/v1/users',
    sValidator(
      'query',
      z.object({
        q: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users',
    sValidator(
      'query',
      z.object({
        activate: z
          .string()
          .meta({ examples: ['false'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        groupIds: z.array(z.string().meta({ examples: ['{{groupId}}'] })).exactOptional(),
        profile: z
          .object({
            email: z
              .string()
              .meta({ examples: ['isaac@{{email-suffix}}'] })
              .exactOptional(),
            firstName: z
              .string()
              .meta({ examples: ['Isaac'] })
              .exactOptional(),
            lastName: z
              .string()
              .meta({ examples: ['Brock'] })
              .exactOptional(),
            login: z
              .string()
              .meta({ examples: ['isaac@{{email-suffix}}'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/users/me', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/users/:userId', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/users/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'json',
      z.object({
        credentials: z
          .object({
            recovery_question: z
              .object({
                answer: z
                  .string()
                  .meta({ examples: ['Annie Oakley'] })
                  .exactOptional(),
                question: z
                  .string()
                  .meta({ examples: ["Who's a major player in the cowboy scene?"] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:userId/appLinks',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/credentials/change_password',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'json',
      z.object({
        newPassword: z
          .object({
            value: z
              .string()
              .meta({ examples: ['uTVM,TPw55'] })
              .exactOptional(),
          })
          .exactOptional(),
        oldPassword: z
          .object({
            value: z
              .string()
              .meta({ examples: ['{{password}}'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/credentials/change_recovery_question',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'json',
      z.object({
        password: z
          .object({
            value: z
              .string()
              .meta({ examples: ['{{password}}'] })
              .exactOptional(),
          })
          .exactOptional(),
        recovery_question: z
          .object({
            answer: z
              .string()
              .meta({ examples: ['My recovery credentials are updated'] })
              .exactOptional(),
            question: z
              .string()
              .meta({ examples: ['What happens when I update my question'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/credentials/forgot_password',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'query',
      z.object({
        sendEmail: z
          .string()
          .meta({ examples: ['false'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:userId/groups',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/activate',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'query',
      z.object({
        sendEmail: z
          .string()
          .meta({ examples: ['false'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/deactivate',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/expire_password',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'query',
      z.object({
        tempPassword: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/reset_factors',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/reset_password',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'query',
      z.object({
        sendEmail: z
          .string()
          .meta({ examples: ['false'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/suspend',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/unlock',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/unsuspend',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/:userId/sessions',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
