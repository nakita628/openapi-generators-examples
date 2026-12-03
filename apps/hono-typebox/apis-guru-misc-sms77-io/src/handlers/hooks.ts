import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const hooksHandler = new Hono()
  .get('/hooks', tbValidator('query', Type.Object({ action: Type.Literal('read') })), (c) => { throw new Error('Not implemented') })
  .post(
    '/hooks',
    tbValidator(
      'query',
      Type.Object({
        action: Type.Union([Type.Literal('subscribe'), Type.Literal('unsubscribe')]),
        id: Type.Optional(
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
        target_url: Type.Optional(Type.String()),
        event_type: Type.Optional(
          Type.Union([
            Type.Literal('all'),
            Type.Literal('sms_mo'),
            Type.Literal('dlr'),
            Type.Literal('voice_status'),
          ]),
        ),
        request_method: Type.Optional(
          Type.Union([Type.Literal('POST'), Type.Literal('JSON'), Type.Literal('GET')], {
            default: 'POST',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
