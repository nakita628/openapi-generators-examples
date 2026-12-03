import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const pullrequestsHandler = new Hono().get(
  '/pullrequests/:selected_user',
  tbValidator('param', Type.Object({ selected_user: Type.String() })),
  tbValidator(
    'query',
    Type.Object({
      state: Type.Optional(
        Type.Union([
          Type.Literal('OPEN'),
          Type.Literal('MERGED'),
          Type.Literal('DECLINED'),
          Type.Literal('SUPERSEDED'),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
