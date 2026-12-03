import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const termsOfServiceUserStatusesHandler = new Hono()
  .get(
    '/terms_of_service_user_statuses',
    sValidator('query', z.object({ tos_id: z.string(), user_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terms_of_service_user_statuses',
    sValidator(
      'json',
      z.object({
        tos: z
          .object({
            type: z
              .literal('terms_of_service')
              .meta({ description: 'The type of object.', examples: ['terms_of_service'] }),
            id: z
              .string()
              .meta({ description: 'The ID of terms of service.', examples: ['1232132'] }),
          })
          .meta({ description: 'The terms of service to set the status for.' }),
        user: z
          .object({
            type: z
              .literal('user')
              .meta({ description: 'The type of object.', examples: ['user'] }),
            id: z.string().meta({ description: 'The ID of user.', examples: ['3423423'] }),
          })
          .meta({ description: 'The user to set the status for.' }),
        is_accepted: z
          .boolean()
          .meta({ description: 'Whether the user has accepted the terms.', examples: [true] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/terms_of_service_user_statuses/:terms_of_service_user_status_id',
    sValidator('param', z.object({ terms_of_service_user_status_id: z.string() })),
    sValidator(
      'json',
      z.object({
        is_accepted: z
          .boolean()
          .meta({ description: 'Whether the user has accepted the terms.', examples: [true] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
