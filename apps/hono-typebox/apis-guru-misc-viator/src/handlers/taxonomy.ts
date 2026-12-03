import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TopXSchema } from '../components'

export const taxonomyHandler = new Hono()
  .post(
    '/taxonomy/attractions',
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    tbValidator(
      'json',
      Type.Object({
        destId: Type.Optional(
          Type.Integer({
            description:
              '**unique numeric identifier** of the destination in which to search for attractions',
          }),
        ),
        sortOrder: Type.Optional(
          Type.Union(
            [
              Type.Literal('SEO_PUBLISHED_DATE_D'),
              Type.Literal('SEO_PUBLISHED_DATE_A'),
              Type.Literal('SEO_REVIEW_AVG_RATING_D'),
              Type.Literal('SEO_REVIEW_AVG_RATING_A'),
              Type.Literal('SEO_ALPHABETICAL'),
            ],
            {
              description:
                '**sort order** in which to return the results that is *one of*:\n  * `"SEO_PUBLISHED_DATE_D"`: publish date (descending)\n  * `"SEO_PUBLISHED_DATE_A"`: publish date (ascending)\n  * `"SEO_REVIEW_AVG_RATING_D"`: traveler rating (high→low)\n  * `"SEO_REVIEW_AVG_RATING_A"`: traveler rating (low→high)\n  * `"SEO_ALPHABETICAL"`: alphabetical (A→Z)\n',
            },
          ),
        ),
        topX: Type.Optional(TopXSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/taxonomy/categories',
    tbValidator(
      'query',
      Type.Object({
        destId: Type.Optional(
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
      }),
    ),
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/taxonomy/destinations',
    tbValidator('header', Type.Object({ 'accept-language': Type.String({ examples: ['en-US'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
