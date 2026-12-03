import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const recommendationsHandler = new Hono()
  .get(
    '/recommendations/movies',
    tbValidator(
      'query',
      Type.Object({
        ignore_collected: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
        ignore_watchlisted: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/recommendations/movies/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recommendations/shows',
    tbValidator(
      'query',
      Type.Object({
        ignore_collected: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
        ignore_watchlisted: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/recommendations/shows/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
