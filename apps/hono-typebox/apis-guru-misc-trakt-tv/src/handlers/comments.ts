import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const commentsHandler = new Hono()
  .post(
    '/comments',
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          comment: Type.Optional(Type.String()),
          movie: Type.Optional(
            Type.Object({
              ids: Type.Optional(
                Type.Object({
                  imdb: Type.Optional(Type.String()),
                  slug: Type.Optional(Type.String()),
                  tmdb: Type.Optional(Type.Number()),
                  trakt: Type.Optional(Type.Number()),
                }),
              ),
              title: Type.Optional(Type.String()),
              year: Type.Optional(Type.Number()),
            }),
          ),
          sharing: Type.Optional(
            Type.Object({
              medium: Type.Optional(Type.Boolean()),
              tumblr: Type.Optional(Type.Boolean()),
              twitter: Type.Optional(Type.Boolean()),
            }),
          ),
          spoiler: Type.Optional(Type.Boolean()),
        },
        {
          examples: [
            {
              comment: "Oh, I wasn't really listening.",
              movie: {
                ids: {
                  imdb: 'tt2015381',
                  slug: 'guardians-of-the-galaxy-2014',
                  tmdb: 118340,
                  trakt: 28,
                },
                title: 'Guardians of the Galaxy',
                year: 2014,
              },
              sharing: { medium: true, tumblr: false, twitter: true },
              spoiler: false,
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comments/recent/:comment_type/:type',
    tbValidator(
      'param',
      Type.Object({
        comment_type: Type.Union([
          Type.Literal('all'),
          Type.Literal('reviews'),
          Type.Literal('shouts'),
        ]),
        type: Type.Union([
          Type.Literal('all'),
          Type.Literal('movies'),
          Type.Literal('shows'),
          Type.Literal('seasons'),
          Type.Literal('episodes'),
          Type.Literal('lists'),
        ]),
      }),
    ),
    tbValidator('query', Type.Object({ include_replies: Type.Optional(Type.String()) })),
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
    '/comments/trending/:comment_type/:type',
    tbValidator(
      'param',
      Type.Object({
        comment_type: Type.Union([
          Type.Literal('all'),
          Type.Literal('reviews'),
          Type.Literal('shouts'),
        ]),
        type: Type.Union([
          Type.Literal('all'),
          Type.Literal('movies'),
          Type.Literal('shows'),
          Type.Literal('seasons'),
          Type.Literal('episodes'),
          Type.Literal('lists'),
        ]),
      }),
    ),
    tbValidator('query', Type.Object({ include_replies: Type.Optional(Type.String()) })),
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
    '/comments/updates/:comment_type/:type',
    tbValidator(
      'param',
      Type.Object({
        comment_type: Type.Union([
          Type.Literal('all'),
          Type.Literal('reviews'),
          Type.Literal('shouts'),
        ]),
        type: Type.Union([
          Type.Literal('all'),
          Type.Literal('movies'),
          Type.Literal('shows'),
          Type.Literal('seasons'),
          Type.Literal('episodes'),
          Type.Literal('lists'),
        ]),
      }),
    ),
    tbValidator('query', Type.Object({ include_replies: Type.Optional(Type.String()) })),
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
    '/comments/:id',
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
  .put(
    '/comments/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { comment: Type.Optional(Type.String()), spoiler: Type.Optional(Type.Boolean()) },
        {
          examples: [
            {
              comment:
                "Agreed, this show is awesome. AMC in general has awesome shows and I can't wait to see what they come up with next.",
              spoiler: false,
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/comments/:id',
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
    '/comments/:id/item',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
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
  .post(
    '/comments/:id/like',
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
  .delete(
    '/comments/:id/like',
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
    '/comments/:id/likes',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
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
    '/comments/:id/replies',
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
  .post(
    '/comments/:id/replies',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'trakt-api-version': Type.Optional(Type.String()),
        'trakt-api-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { comment: Type.Optional(Type.String()), spoiler: Type.Optional(Type.Boolean()) },
        { examples: [{ comment: "Couldn't agree more with your review!", spoiler: false }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
