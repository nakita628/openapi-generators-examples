import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const searchHandler = new Hono()
  .get(
    '/search/:id_type/:id',
    tbValidator(
      'param',
      Type.Object({
        id_type: Type.Union([
          Type.Literal('trakt'),
          Type.Literal('imdb'),
          Type.Literal('tmdb'),
          Type.Literal('tvdb'),
        ]),
        id: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([
            Type.Literal('movie'),
            Type.Literal('show'),
            Type.Literal('episode'),
            Type.Literal('person'),
            Type.Literal('list'),
          ]),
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
  .get(
    '/search/:type',
    tbValidator(
      'param',
      Type.Object({
        type: Type.Union([
          Type.Literal('movie'),
          Type.Literal('show'),
          Type.Literal('episode'),
          Type.Literal('person'),
          Type.Literal('list'),
        ]),
      }),
    ),
    tbValidator('query', Type.Object({ query: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Literal('title'),
        Type.Literal('tagline'),
        Type.Literal('overview'),
        Type.Literal('people'),
        Type.Literal('translations'),
        Type.Literal('aliases'),
        Type.Literal('name'),
        Type.Literal('biography'),
        Type.Literal('description'),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
