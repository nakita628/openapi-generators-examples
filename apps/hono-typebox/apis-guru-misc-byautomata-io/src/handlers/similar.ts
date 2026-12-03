import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const similarHandler = new Hono().get(
  '/similar',
  tbValidator(
    'query',
    Type.Object({
      link: Type.Object({
        link: Type.String({ description: 'Any company website. Ex. apple.com' }),
      }),
      page: Type.Optional(
        Type.Object(
          {
            link: Type.Optional(
              Type.String({
                description:
                  'Results are returned in batches of approximately 10 companies. Use the page parameter to page through results.',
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
