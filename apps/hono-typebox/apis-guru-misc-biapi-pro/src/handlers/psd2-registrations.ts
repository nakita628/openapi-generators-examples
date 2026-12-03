import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const psd2RegistrationsHandler = new Hono()
  .get(
    '/psd2-registrations',
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/psd2-registrations/:id_psd2-registration',
    tbValidator(
      'param',
      Type.Object({
        'id_psd2-registration': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/psd2-registrations/:id_psd2registration/logs',
    tbValidator(
      'param',
      Type.Object({
        id_psd2registration: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        min_date: Type.Optional(Type.String({ format: 'date' })),
        max_date: Type.Optional(Type.String({ format: 'date' })),
        expand: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
