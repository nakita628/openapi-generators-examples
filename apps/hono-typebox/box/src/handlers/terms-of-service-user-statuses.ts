import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const termsOfServiceUserStatusesHandler = new Hono()
  .get(
    '/terms_of_service_user_statuses',
    tbValidator(
      'query',
      Type.Object({ tos_id: Type.String(), user_id: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terms_of_service_user_statuses',
    tbValidator(
      'json',
      Type.Object({
        tos: Type.Object(
          {
            type: Type.Literal('terms_of_service', {
              description: 'The type of object.',
              examples: ['terms_of_service'],
            }),
            id: Type.String({ description: 'The ID of terms of service.', examples: ['1232132'] }),
          },
          { description: 'The terms of service to set the status for.' },
        ),
        user: Type.Object(
          {
            type: Type.Literal('user', { description: 'The type of object.', examples: ['user'] }),
            id: Type.String({ description: 'The ID of user.', examples: ['3423423'] }),
          },
          { description: 'The user to set the status for.' },
        ),
        is_accepted: Type.Boolean({
          description: 'Whether the user has accepted the terms.',
          examples: [true],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/terms_of_service_user_statuses/:terms_of_service_user_status_id',
    tbValidator('param', Type.Object({ terms_of_service_user_status_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        is_accepted: Type.Boolean({
          description: 'Whether the user has accepted the terms.',
          examples: [true],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
