import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const searchHandler = new Hono().get(
  '/search',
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
      page: Type.Optional(
        Type.Object(
          {
            link: Type.Optional(
              Type.String({
                description:
                  'Results are returned in batches of approximately 15 companies. Use the page parameter to page through results.',
              }),
            ),
            page: Type.Unknown(),
          },
          { default: '0' },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
