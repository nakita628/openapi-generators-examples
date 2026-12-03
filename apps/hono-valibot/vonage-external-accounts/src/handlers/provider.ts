import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const providerHandler = new Hono()
  .post(
    '/:provider/:external_id/applications',
    sValidator(
      'param',
      v.object({
        provider: v.picklist(['messenger', 'viber_service_msg', 'whatsapp']),
        external_id: v.string(),
      }),
    ),
    sValidator(
      'json',
      v.object({
        application: v.pipe(
          v.string(),
          v.description(
            'There is just one application allowed per an account. The application type must be type "messages". For more information please see [Application API Spec](https://developer.nexmo.com/api/application.v2)',
          ),
          v.metadata({ examples: ['applicationId'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:provider/:external_id/applications/:application_id',
    sValidator(
      'param',
      v.object({
        provider: v.picklist(['messenger', 'viber_service_msg', 'whatsapp']),
        external_id: v.string(),
        application_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
