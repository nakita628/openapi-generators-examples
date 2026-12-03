import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AvailableVendorsFilterSchema,
  EmailSchema,
  FilterVendorRequestSchema,
  UserSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        user_type: Type.Optional(
          Type.Union([Type.Literal('vendor'), Type.Literal('all')], { default: 'all' }),
        ),
        search: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    tbValidator(
      'query',
      Type.Object({
        notify: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/available-vendors',
    tbValidator(
      'query',
      Type.Object({ 'with[]': Type.Optional(Type.Array(Type.Literal('user'))) }),
    ),
    tbValidator('json', AvailableVendorsFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/filter',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        per_page: Type.Optional(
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
        order_by: Type.Optional(Type.String()),
        order: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', FilterVendorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/send-password-reminder', tbValidator('json', EmailSchema), (c) => { throw new Error('Not implemented') })
  .get('/users/tags', (c) => { throw new Error('Not implemented') })
