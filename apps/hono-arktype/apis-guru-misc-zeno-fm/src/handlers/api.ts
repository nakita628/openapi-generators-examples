import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PodcastSearchParamsSchema, StationSearchParamsSchema } from '../components'

export const apiHandler = new Hono()
  .get('/api/v2/podcasts/categories', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/podcasts/countries', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/podcasts/create',
    sValidator(
      'form',
      type({
        file_logo: 'File',
        podcast: type({
          'author?': 'string',
          'block?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          categories: type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
          'copyright?': 'string',
          'country?': 'string',
          description: 'string',
          'explicit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'image?': 'string',
          'key?': 'string',
          'keywords?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
          language: 'string',
          'link?': 'string',
          'ownerEmail?': 'string',
          'ownerName?': 'string',
          'showType?': 'string',
          'subtitle?': 'string',
          summary: 'string',
          title: 'string',
        }).describe('Podcast model'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/podcasts/languages', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/podcasts/search', sValidator('json', PodcastSearchParamsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/podcasts/:podcastKey',
    sValidator('param', type({ podcastKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/podcasts/:podcastKey',
    sValidator('param', type({ podcastKey: 'string' })),
    sValidator(
      'form',
      type({
        'file_logo?': 'File',
        podcast: type({
          'author?': 'string',
          'block?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          categories: type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
          'copyright?': 'string',
          'country?': 'string',
          description: 'string',
          'explicit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'image?': 'string',
          'key?': 'string',
          'keywords?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
          language: 'string',
          'link?': 'string',
          'ownerEmail?': 'string',
          'ownerName?': 'string',
          'showType?': 'string',
          'subtitle?': 'string',
          summary: 'string',
          title: 'string',
        }).describe('Podcast model'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/podcasts/:podcastKey',
    sValidator('param', type({ podcastKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/podcasts/:podcastKey/episodes',
    sValidator('param', type({ podcastKey: 'string' })),
    sValidator('query', type({ 'limit?': 'string', 'offset?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/podcasts/:podcastKey/episodes/create',
    sValidator('param', type({ podcastKey: 'string' })),
    sValidator(
      'form',
      type({
        episode: type({
          'author?': 'string',
          'block?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          description: 'string',
          'duration?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'episode?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'episodeType?': 'string',
          'explicit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'fileUrl?': 'string',
          'image?': 'string',
          'key?': 'string',
          'link?': 'string',
          publishDate: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'season?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'size?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'subtitle?': 'string',
          summary: 'string',
          'tags?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
          title: 'string',
        }).describe('PodcastEpisode model'),
        file_logo: 'File',
        file_media: 'File',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/podcasts/:podcastKey/episodes/:episodeKey',
    sValidator('param', type({ podcastKey: 'string', episodeKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/podcasts/:podcastKey/episodes/:episodeKey',
    sValidator('param', type({ podcastKey: 'string', episodeKey: 'string' })),
    sValidator(
      'form',
      type({
        episode: type({
          'author?': 'string',
          'block?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          description: 'string',
          'duration?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'episode?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'episodeType?': 'string',
          'explicit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'fileUrl?': 'string',
          'image?': 'string',
          'key?': 'string',
          'link?': 'string',
          publishDate: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'season?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'size?': type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
          'subtitle?': 'string',
          summary: 'string',
          'tags?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          ),
          title: 'string',
        }).describe('PodcastEpisode model'),
        'file_logo?': 'File',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/podcasts/:podcastKey/episodes/:episodeKey',
    sValidator('param', type({ podcastKey: 'string', episodeKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/stations/countries', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/stations/genres', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/stations/languages', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/stations/list',
    sValidator('query', type({ 'page?': 'string', 'hitsPerPage?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/stations/search', sValidator('json', StationSearchParamsSchema), (c) => { throw new Error('Not implemented') })
