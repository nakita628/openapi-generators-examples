import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SubmitPodcastFormSchema } from '../components'

export const podcastsHandler = new Hono()
  .post(
    '/podcasts',
    sValidator('header', v.object({ 'x-listenapi-key': v.string() })),
    sValidator(
      'form',
      v.object({
        ids: v.optional(
          v.pipe(
            v.string(),
            v.description('Comma-separated list of podcast ids.'),
            v.metadata({
              examples: [
                '3302bc71139541baa46ecb27dbf6071a,68faf62be97149c280ebcc25178aa731,37589a3e121e40debe4cef3d9638932a,9cf19c590ff0484d97b18b329fed0c6a',
              ],
            }),
          ),
        ),
        itunes_ids: v.optional(
          v.pipe(
            v.string(),
            v.description('Comma-separated Apple Podcasts (iTunes) ids, e.g., 659155419'),
            v.metadata({ examples: ['1457514703,1386234384,659155419'] }),
          ),
        ),
        next_episode_pub_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              "For latest episodes pagination. It's the value of **next_episode_pub_date** from the response of last request. If not specified, just return latest 15 episodes.\n",
            ),
            v.metadata({ examples: [1557394247000] }),
          ),
        ),
        rsses: v.optional(
          v.pipe(
            v.string(),
            v.description('Comma-separated rss urls.'),
            v.metadata({
              examples: [
                'https://rss.art19.com/recode-decode,https://rss.art19.com/the-daily,https://www.npr.org/rss/podcast.php?id=510331,https://www.npr.org/rss/podcast.php?id=510331',
              ],
            }),
          ),
        ),
        show_latest_episodes: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            '0',
          ),
          v.description(
            'Whether or not to fetch up to 15 latest episodes from these podcasts, sorted by pub_date. 1 is yes, and 0 is no.\n',
          ),
          v.metadata({ examples: [1], default: 0 }),
        ),
        spotify_ids: v.optional(
          v.pipe(
            v.string(),
            v.description('Comma-separated Spotify ids, e.g., 3DDfEsKDIDrTlnPOiG4ZF4'),
            v.metadata({
              examples: ['3DDfEsKDIDrTlnPOiG4ZF4,4qDNe5Gvl1XxdLinUGEXrC,23NZCM4ik6o3UYkM473Itz'],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/podcasts/submit',
    sValidator('header', v.object({ 'x-listenapi-key': v.string() })),
    sValidator('form', SubmitPodcastFormSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/podcasts/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        next_episode_pub_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.picklist(['recent_first', 'oldest_first']), 'recent_first'),
      }),
    ),
    sValidator('header', v.object({ 'x-listenapi-key': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/podcasts/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ reason: v.string() }))),
    sValidator('header', v.object({ 'x-listenapi-key': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/podcasts/:id/audience',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('header', v.object({ 'x-listenapi-key': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/podcasts/:id/recommendations',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        safe_mode: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            '0',
          ),
          v.metadata({ examples: [0], default: 0 }),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-listenapi-key': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
