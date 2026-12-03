import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const providerHandler = new Hono()
  .post(
    '/:provider/:external_id/applications',
    tbValidator(
      'param',
      Type.Object({
        provider: Type.Union([
          Type.Literal('messenger'),
          Type.Literal('viber_service_msg'),
          Type.Literal('whatsapp'),
        ]),
        external_id: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        application: Type.String({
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
    tbValidator(
      'param',
      Type.Object({
        provider: Type.Union([
          Type.Literal('messenger'),
          Type.Literal('viber_service_msg'),
          Type.Literal('whatsapp'),
        ]),
        external_id: Type.String(),
        application_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
