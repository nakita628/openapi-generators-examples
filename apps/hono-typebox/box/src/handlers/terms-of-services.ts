import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const termsOfServicesHandler = new Hono()
  .get(
    '/terms_of_services',
    tbValidator(
      'query',
      Type.Object({
        tos_type: Type.Optional(Type.Union([Type.Literal('external'), Type.Literal('managed')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terms_of_services',
    tbValidator(
      'json',
      Type.Object({
        status: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
          description: 'Whether this terms of service is active.',
          examples: ['enabled'],
        }),
        tos_type: Type.Optional(
          Type.Union([Type.Literal('external'), Type.Literal('managed')], {
            description: 'The type of user to set the terms of\nservice for.',
            examples: ['managed'],
          }),
        ),
        text: Type.String({
          description:
            'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
          examples: ['By collaborating on this file you are accepting...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/terms_of_services/:terms_of_service_id',
    tbValidator('param', Type.Object({ terms_of_service_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/terms_of_services/:terms_of_service_id',
    tbValidator('param', Type.Object({ terms_of_service_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        status: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
          description: 'Whether this terms of service is active.',
          examples: ['enabled'],
        }),
        text: Type.String({
          description:
            'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
          examples: ['By collaborating on this file you are accepting...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
