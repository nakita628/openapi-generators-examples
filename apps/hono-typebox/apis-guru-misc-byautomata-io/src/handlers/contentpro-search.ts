import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const contentproSearchHandler = new Hono().get(
  '/contentpro-search',
  tbValidator(
    'query',
    Type.Object({
      terms: Type.Object({
        link: Type.Optional(
          Type.String({
            description:
              'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
          }),
        ),
        terms: Type.Unknown(),
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
