import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EpisodeVoteSchema, MarkedEpisodeSchema, ShowVoteSchema, TagSchema } from '../components'

export const userHandler = new Hono()
  .get(
    '/user/episodes',
    sValidator(
      'query',
      z.object({
        show_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/episodes/:episode_id',
    sValidator(
      'param',
      z.object({
        episode_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/episodes/:episode_id',
    sValidator(
      'param',
      z.object({
        episode_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', MarkedEpisodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/episodes/:episode_id',
    sValidator(
      'param',
      z.object({
        episode_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/follows/networks',
    sValidator('query', z.object({ embed: z.literal('network').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/follows/networks/:network_id',
    sValidator(
      'param',
      z.object({
        network_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/follows/networks/:network_id',
    sValidator(
      'param',
      z.object({
        network_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/follows/networks/:network_id',
    sValidator(
      'param',
      z.object({
        network_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/follows/people',
    sValidator('query', z.object({ embed: z.literal('person').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/follows/people/:person_id',
    sValidator(
      'param',
      z.object({
        person_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/follows/people/:person_id',
    sValidator(
      'param',
      z.object({
        person_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/follows/people/:person_id',
    sValidator(
      'param',
      z.object({
        person_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/follows/shows',
    sValidator('query', z.object({ embed: z.literal('show').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/follows/shows/:show_id',
    sValidator(
      'param',
      z.object({
        show_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/follows/shows/:show_id',
    sValidator(
      'param',
      z.object({
        show_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/follows/shows/:show_id',
    sValidator(
      'param',
      z.object({
        show_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/follows/webchannels',
    sValidator('query', z.object({ embed: z.literal('webchannel').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/follows/webchannels/:webchannel_id',
    sValidator(
      'param',
      z.object({
        webchannel_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/follows/webchannels/:webchannel_id',
    sValidator(
      'param',
      z.object({
        webchannel_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/follows/webchannels/:webchannel_id',
    sValidator(
      'param',
      z.object({
        webchannel_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/tags', (c) => { throw new Error('Not implemented') })
  .post('/user/tags', sValidator('json', TagSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/user/tags/:tag_id',
    sValidator(
      'param',
      z.object({
        tag_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/tags/:tag_id',
    sValidator(
      'param',
      z.object({
        tag_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/tags/:tag_id/shows',
    sValidator(
      'param',
      z.object({
        tag_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ embed: z.literal('show').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/tags/:tag_id/shows/:show_id',
    sValidator(
      'param',
      z.object({
        tag_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        show_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/tags/:tag_id/shows/:show_id',
    sValidator(
      'param',
      z.object({
        tag_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        show_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/votes/episodes', (c) => { throw new Error('Not implemented') })
  .get(
    '/user/votes/episodes/:episode_id',
    sValidator(
      'param',
      z.object({
        episode_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/votes/episodes/:episode_id',
    sValidator(
      'param',
      z.object({
        episode_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', EpisodeVoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/votes/episodes/:episode_id',
    sValidator(
      'param',
      z.object({
        episode_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/votes/shows',
    sValidator('query', z.object({ embed: z.literal('show').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/votes/shows/:show_id',
    sValidator(
      'param',
      z.object({
        show_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/votes/shows/:show_id',
    sValidator(
      'param',
      z.object({
        show_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', ShowVoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/votes/shows/:show_id',
    sValidator(
      'param',
      z.object({
        show_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
