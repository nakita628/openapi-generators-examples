import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const providerHandler = new Hono()
  .post(
    '/:provider/:external_id/applications',
    sValidator(
      'param',
      type({ provider: "'messenger' | 'viber_service_msg' | 'whatsapp'", external_id: 'string' }),
    ),
    sValidator(
      'json',
      type({
        application: type('string').describe(
          'There is just one application allowed per an account. The application type must be type "messages". For more information please see [Application API Spec](https://developer.nexmo.com/api/application.v2)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:provider/:external_id/applications/:application_id',
    sValidator(
      'param',
      type({
        provider: "'messenger' | 'viber_service_msg' | 'whatsapp'",
        external_id: 'string',
        application_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
