import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const termsOfServicesHandler = new Hono()
  .get(
    '/terms_of_services',
    sValidator('query', z.object({ tos_type: z.enum(['external', 'managed']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terms_of_services',
    sValidator(
      'json',
      z.object({
        status: z
          .enum(['enabled', 'disabled'])
          .meta({ description: 'Whether this terms of service is active.', examples: ['enabled'] }),
        text: z
          .string()
          .meta({
            description:
              'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
            examples: ['By collaborating on this file you are accepting...'],
          }),
        tos_type: z
          .enum(['external', 'managed'])
          .meta({
            description: 'The type of user to set the terms of\nservice for.',
            examples: ['managed'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/terms_of_services/:terms_of_service_id',
    sValidator('param', z.object({ terms_of_service_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/terms_of_services/:terms_of_service_id',
    sValidator('param', z.object({ terms_of_service_id: z.string() })),
    sValidator(
      'json',
      z.object({
        status: z
          .enum(['enabled', 'disabled'])
          .meta({ description: 'Whether this terms of service is active.', examples: ['enabled'] }),
        text: z
          .string()
          .meta({
            description:
              'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
            examples: ['By collaborating on this file you are accepting...'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
