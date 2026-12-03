import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sectionFormatHandler = new Hono().get(
  '/:section.:format',
  tbValidator(
    'param',
    Type.Object({
      section: Type.Union([
        Type.Literal('home'),
        Type.Literal('opinion'),
        Type.Literal('world'),
        Type.Literal('national'),
        Type.Literal('politics'),
        Type.Literal('upshot'),
        Type.Literal('nyregion'),
        Type.Literal('business'),
        Type.Literal('technology'),
        Type.Literal('science'),
        Type.Literal('health'),
        Type.Literal('sports'),
        Type.Literal('arts'),
        Type.Literal('books'),
        Type.Literal('movies'),
        Type.Literal('theater'),
        Type.Literal('sundayreview'),
        Type.Literal('fashion'),
        Type.Literal('tmagazine'),
        Type.Literal('food'),
        Type.Literal('travel'),
        Type.Literal('magazine'),
        Type.Literal('realestate'),
        Type.Literal('automobiles'),
        Type.Literal('obituaries'),
        Type.Literal('insider'),
      ]),
      format: Type.Union([Type.Literal('json'), Type.Literal('jsonp')]),
    }),
  ),
  tbValidator('query', Type.Object({ callback: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
