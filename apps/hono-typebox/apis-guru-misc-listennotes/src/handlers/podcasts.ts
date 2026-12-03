import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SubmitPodcastFormSchema } from '../components'

export const podcastsHandler = new Hono()
  .post(
    '/podcasts',
    tbValidator('header', Type.Object({ 'x-listenapi-key': Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        ids: Type.Optional(
          Type.String({
            description: 'Comma-separated list of podcast ids.',
            examples: [
              '3302bc71139541baa46ecb27dbf6071a,68faf62be97149c280ebcc25178aa731,37589a3e121e40debe4cef3d9638932a,9cf19c590ff0484d97b18b329fed0c6a',
            ],
          }),
        ),
        itunes_ids: Type.Optional(
          Type.String({
            description: 'Comma-separated Apple Podcasts (iTunes) ids, e.g., 659155419',
            examples: ['1457514703,1386234384,659155419'],
          }),
        ),
        next_episode_pub_date: Type.Optional(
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
        rsses: Type.Optional(
          Type.String({
            description: 'Comma-separated rss urls.',
            examples: [
              'https://rss.art19.com/recode-decode,https://rss.art19.com/the-daily,https://www.npr.org/rss/podcast.php?id=510331,https://www.npr.org/rss/podcast.php?id=510331',
            ],
          }),
        ),
        show_latest_episodes: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1)], {
            description:
              'Whether or not to fetch up to 15 latest episodes from these podcasts, sorted by pub_date. 1 is yes, and 0 is no.\n',
            examples: [1],
            default: 0,
          }),
        ),
        spotify_ids: Type.Optional(
          Type.String({
            description: 'Comma-separated Spotify ids, e.g., 3DDfEsKDIDrTlnPOiG4ZF4',
            examples: ['3DDfEsKDIDrTlnPOiG4ZF4,4qDNe5Gvl1XxdLinUGEXrC,23NZCM4ik6o3UYkM473Itz'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/podcasts/submit',
    tbValidator('header', Type.Object({ 'x-listenapi-key': Type.String() })),
    tbValidator('form', SubmitPodcastFormSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/podcasts/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        next_episode_pub_date: Type.Optional(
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
        sort: Type.Optional(
          Type.Union([Type.Literal('recent_first'), Type.Literal('oldest_first')], {
            default: 'recent_first',
          }),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-listenapi-key': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/podcasts/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ reason: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'x-listenapi-key': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/podcasts/:id/audience',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-listenapi-key': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/podcasts/:id/recommendations',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        safe_mode: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [0], default: 0 }),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-listenapi-key': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
