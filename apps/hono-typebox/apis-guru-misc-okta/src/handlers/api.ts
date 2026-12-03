import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/v1/users',
    tbValidator('query', Type.Object({ q: Type.Optional(Type.String({ examples: ['user'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users',
    tbValidator(
      'query',
      Type.Object({ activate: Type.Optional(Type.String({ examples: ['false'] })) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        groupIds: Type.Optional(Type.Array(Type.String({ examples: ['{{groupId}}'] }))),
        profile: Type.Optional(
          Type.Object({
            email: Type.Optional(Type.String({ examples: ['isaac@{{email-suffix}}'] })),
            firstName: Type.Optional(Type.String({ examples: ['Isaac'] })),
            lastName: Type.Optional(Type.String({ examples: ['Brock'] })),
            login: Type.Optional(Type.String({ examples: ['isaac@{{email-suffix}}'] })),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/users/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/users/:userId',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        credentials: Type.Optional(
          Type.Object({
            recovery_question: Type.Optional(
              Type.Object({
                answer: Type.Optional(Type.String({ examples: ['Annie Oakley'] })),
                question: Type.Optional(
                  Type.String({ examples: ["Who's a major player in the cowboy scene?"] }),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:userId/appLinks',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/credentials/change_password',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        newPassword: Type.Optional(
          Type.Object({ value: Type.Optional(Type.String({ examples: ['uTVM,TPw55'] })) }),
        ),
        oldPassword: Type.Optional(
          Type.Object({ value: Type.Optional(Type.String({ examples: ['{{password}}'] })) }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/credentials/change_recovery_question',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        password: Type.Optional(
          Type.Object({ value: Type.Optional(Type.String({ examples: ['{{password}}'] })) }),
        ),
        recovery_question: Type.Optional(
          Type.Object({
            answer: Type.Optional(
              Type.String({ examples: ['My recovery credentials are updated'] }),
            ),
            question: Type.Optional(
              Type.String({ examples: ['What happens when I update my question'] }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/credentials/forgot_password',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ sendEmail: Type.Optional(Type.String({ examples: ['false'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users/:userId/groups',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/activate',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ sendEmail: Type.Optional(Type.String({ examples: ['false'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/deactivate',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/expire_password',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ tempPassword: Type.Optional(Type.String({ examples: ['true'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/reset_factors',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/reset_password',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ sendEmail: Type.Optional(Type.String({ examples: ['false'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/suspend',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/unlock',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users/:userId/lifecycle/unsuspend',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/users/:userId/sessions',
    tbValidator('param', Type.Object({ userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
