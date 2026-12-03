import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/v1/users',
    sValidator(
      'query',
      v.partial(v.object({ q: v.pipe(v.string(), v.metadata({ examples: ['user'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users',
    sValidator(
      'query',
      v.partial(v.object({ activate: v.pipe(v.string(), v.metadata({ examples: ['false'] })) })),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          groupIds: v.array(v.pipe(v.string(), v.metadata({ examples: ['{{groupId}}'] }))),
          profile: v.partial(
            v.object({
              email: v.pipe(v.string(), v.metadata({ examples: ['isaac@{{email-suffix}}'] })),
              firstName: v.pipe(v.string(), v.metadata({ examples: ['Isaac'] })),
              lastName: v.pipe(v.string(), v.metadata({ examples: ['Brock'] })),
              login: v.pipe(v.string(), v.metadata({ examples: ['isaac@{{email-suffix}}'] })),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/users/me', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/users/:userId', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/users/:userId',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          credentials: v.partial(
            v.object({
              recovery_question: v.partial(
                v.object({
                  answer: v.pipe(v.string(), v.metadata({ examples: ['Annie Oakley'] })),
                  question: v.pipe(
                    v.string(),
                    v.metadata({ examples: ["Who's a major player in the cowboy scene?"] }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:userId/appLinks',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/credentials/change_password',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          newPassword: v.partial(
            v.object({ value: v.pipe(v.string(), v.metadata({ examples: ['uTVM,TPw55'] })) }),
          ),
          oldPassword: v.partial(
            v.object({ value: v.pipe(v.string(), v.metadata({ examples: ['{{password}}'] })) }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/credentials/change_recovery_question',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          password: v.partial(
            v.object({ value: v.pipe(v.string(), v.metadata({ examples: ['{{password}}'] })) }),
          ),
          recovery_question: v.partial(
            v.object({
              answer: v.pipe(
                v.string(),
                v.metadata({ examples: ['My recovery credentials are updated'] }),
              ),
              question: v.pipe(
                v.string(),
                v.metadata({ examples: ['What happens when I update my question'] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/credentials/forgot_password',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ sendEmail: v.pipe(v.string(), v.metadata({ examples: ['false'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:userId/groups',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/activate',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ sendEmail: v.pipe(v.string(), v.metadata({ examples: ['false'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/deactivate',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/expire_password',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ tempPassword: v.pipe(v.string(), v.metadata({ examples: ['true'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/reset_factors',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/reset_password',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ sendEmail: v.pipe(v.string(), v.metadata({ examples: ['false'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/suspend',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/unlock',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/unsuspend',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/:userId/sessions',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
