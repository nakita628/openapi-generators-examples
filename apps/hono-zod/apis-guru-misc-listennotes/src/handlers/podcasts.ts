import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SubmitPodcastFormSchema } from '../components'

export const podcastsHandler = new Hono()
  .post(
    '/podcasts',
    sValidator('header', z.object({ 'x-listenapi-key': z.string() })),
    sValidator(
      'form',
      z.object({
        ids: z
          .string()
          .meta({
            description: 'Comma-separated list of podcast ids.',
            examples: [
              '3302bc71139541baa46ecb27dbf6071a,68faf62be97149c280ebcc25178aa731,37589a3e121e40debe4cef3d9638932a,9cf19c590ff0484d97b18b329fed0c6a',
            ],
          })
          .exactOptional(),
        itunes_ids: z
          .string()
          .meta({
            description: 'Comma-separated Apple Podcasts (iTunes) ids, e.g., 659155419',
            examples: ['1457514703,1386234384,659155419'],
          })
          .exactOptional(),
        next_episode_pub_date: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              "For latest episodes pagination. It's the value of **next_episode_pub_date** from the response of last request. If not specified, just return latest 15 episodes.\n",
            examples: [1557394247000],
          })
          .exactOptional(),
        rsses: z
          .string()
          .meta({
            description: 'Comma-separated rss urls.',
            examples: [
              'https://rss.art19.com/recode-decode,https://rss.art19.com/the-daily,https://www.npr.org/rss/podcast.php?id=510331,https://www.npr.org/rss/podcast.php?id=510331',
            ],
          })
          .exactOptional(),
        show_latest_episodes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .meta({
            description:
              'Whether or not to fetch up to 15 latest episodes from these podcasts, sorted by pub_date. 1 is yes, and 0 is no.\n',
            examples: [1],
          })
          .exactOptional(),
        spotify_ids: z
          .string()
          .meta({
            description: 'Comma-separated Spotify ids, e.g., 3DDfEsKDIDrTlnPOiG4ZF4',
            examples: ['3DDfEsKDIDrTlnPOiG4ZF4,4qDNe5Gvl1XxdLinUGEXrC,23NZCM4ik6o3UYkM473Itz'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/podcasts/submit',
    sValidator('header', z.object({ 'x-listenapi-key': z.string() })),
    sValidator('form', SubmitPodcastFormSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/podcasts/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        next_episode_pub_date: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.enum(['recent_first', 'oldest_first']).default('recent_first').exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-listenapi-key': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/podcasts/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ reason: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-listenapi-key': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/podcasts/:id/audience',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'x-listenapi-key': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/podcasts/:id/recommendations',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        safe_mode: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-listenapi-key': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
