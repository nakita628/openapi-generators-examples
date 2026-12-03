import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const termsOfServiceUserStatusesHandler = new Hono()
  .get(
    '/terms_of_service_user_statuses',
    sValidator('query', v.object({ tos_id: v.string(), user_id: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terms_of_service_user_statuses',
    sValidator(
      'json',
      v.object({
        tos: v.pipe(
          v.object({
            type: v.pipe(
              v.literal('terms_of_service'),
              v.description('The type of object.'),
              v.metadata({ examples: ['terms_of_service'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The ID of terms of service.'),
              v.metadata({ examples: ['1232132'] }),
            ),
          }),
          v.description('The terms of service to set the status for.'),
        ),
        user: v.pipe(
          v.object({
            type: v.pipe(
              v.literal('user'),
              v.description('The type of object.'),
              v.metadata({ examples: ['user'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The ID of user.'),
              v.metadata({ examples: ['3423423'] }),
            ),
          }),
          v.description('The user to set the status for.'),
        ),
        is_accepted: v.pipe(
          v.boolean(),
          v.description('Whether the user has accepted the terms.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/terms_of_service_user_statuses/:terms_of_service_user_status_id',
    sValidator('param', v.object({ terms_of_service_user_status_id: v.string() })),
    sValidator(
      'json',
      v.object({
        is_accepted: v.pipe(
          v.boolean(),
          v.description('Whether the user has accepted the terms.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
