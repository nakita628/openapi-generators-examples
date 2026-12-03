import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const v1Handler = new Hono()
  .get(
    '/v1/verification/result',
    tbValidator(
      'query',
      Type.Object({
        tran_id: Type.String(),
        key: Type.String(),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        otp: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/verification/send',
    tbValidator(
      'query',
      Type.Object({
        country_code: Type.Optional(Type.String()),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        tel: Type.String(),
        key: Type.String(),
        mesg: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
