import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const formatHandler = new Hono()
  .get(
    '/:format/PlayByPlay/:gameid',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        gameid: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/PlayByPlayDelta/:date/:minutes',
    tbValidator(
      'param',
      Type.Object({
        format: Type.Optional(
          Type.Union([Type.Literal('XML'), Type.Literal('JSON')], { default: 'XML' }),
        ),
        date: Type.String(),
        minutes: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
