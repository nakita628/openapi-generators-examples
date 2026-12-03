import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const providerHandler = new Hono()
  .post(
    '/:provider/:external_id/applications',
    sValidator(
      'param',
      z.object({
        provider: z.enum(['messenger', 'viber_service_msg', 'whatsapp']),
        external_id: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        application: z
          .string()
          .meta({
            description:
              'There is just one application allowed per an account. The application type must be type "messages". For more information please see [Application API Spec](https://developer.nexmo.com/api/application.v2)',
            examples: ['applicationId'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:provider/:external_id/applications/:application_id',
    sValidator(
      'param',
      z.object({
        provider: z.enum(['messenger', 'viber_service_msg', 'whatsapp']),
        external_id: z.string(),
        application_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
