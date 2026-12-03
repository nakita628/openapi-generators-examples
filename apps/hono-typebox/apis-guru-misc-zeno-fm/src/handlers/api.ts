import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PodcastSearchParamsSchema, StationSearchParamsSchema } from '../components'

export const apiHandler = new Hono()
  .get('/api/v2/podcasts/categories', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/podcasts/countries', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v2/podcasts/create',
    tbValidator(
      'form',
      Type.Object({
        file_logo: Type.String(),
        podcast: Type.Object(
          {
            author: Type.Optional(Type.String()),
            block: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            categories: Type.Array(Type.String(), { uniqueItems: true }),
            copyright: Type.Optional(Type.String()),
            country: Type.Optional(Type.String()),
            description: Type.String(),
            explicit: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            image: Type.Optional(Type.String()),
            key: Type.Optional(Type.String()),
            keywords: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
            language: Type.String(),
            link: Type.Optional(Type.String()),
            ownerEmail: Type.Optional(Type.String()),
            ownerName: Type.Optional(Type.String()),
            showType: Type.Optional(Type.String()),
            subtitle: Type.Optional(Type.String()),
            summary: Type.String(),
            title: Type.String(),
          },
          { description: 'Podcast model' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/podcasts/languages', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/podcasts/search', tbValidator('json', PodcastSearchParamsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/podcasts/:podcastKey',
    tbValidator('param', Type.Object({ podcastKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/podcasts/:podcastKey',
    tbValidator('param', Type.Object({ podcastKey: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        file_logo: Type.Optional(Type.String()),
        podcast: Type.Object(
          {
            author: Type.Optional(Type.String()),
            block: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            categories: Type.Array(Type.String(), { uniqueItems: true }),
            copyright: Type.Optional(Type.String()),
            country: Type.Optional(Type.String()),
            description: Type.String(),
            explicit: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            image: Type.Optional(Type.String()),
            key: Type.Optional(Type.String()),
            keywords: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
            language: Type.String(),
            link: Type.Optional(Type.String()),
            ownerEmail: Type.Optional(Type.String()),
            ownerName: Type.Optional(Type.String()),
            showType: Type.Optional(Type.String()),
            subtitle: Type.Optional(Type.String()),
            summary: Type.String(),
            title: Type.String(),
          },
          { description: 'Podcast model' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/podcasts/:podcastKey',
    tbValidator('param', Type.Object({ podcastKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/podcasts/:podcastKey/episodes',
    tbValidator('param', Type.Object({ podcastKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(Type.String({ default: '10' })),
        offset: Type.Optional(Type.String({ default: '0' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/podcasts/:podcastKey/episodes/create',
    tbValidator('param', Type.Object({ podcastKey: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        episode: Type.Object(
          {
            author: Type.Optional(Type.String()),
            block: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            description: Type.String(),
            duration: Type.Optional(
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
            episode: Type.Optional(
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
            episodeType: Type.Optional(Type.String()),
            explicit: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            fileUrl: Type.Optional(Type.String()),
            image: Type.Optional(Type.String()),
            key: Type.Optional(Type.String()),
            link: Type.Optional(Type.String()),
            publishDate: Type.String({ format: 'date-time' }),
            season: Type.Optional(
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
            size: Type.Optional(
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
            subtitle: Type.Optional(Type.String()),
            summary: Type.String(),
            tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
            title: Type.String(),
          },
          { description: 'PodcastEpisode model' },
        ),
        file_logo: Type.String(),
        file_media: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/podcasts/:podcastKey/episodes/:episodeKey',
    tbValidator('param', Type.Object({ podcastKey: Type.String(), episodeKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/podcasts/:podcastKey/episodes/:episodeKey',
    tbValidator('param', Type.Object({ podcastKey: Type.String(), episodeKey: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        episode: Type.Object(
          {
            author: Type.Optional(Type.String()),
            block: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            description: Type.String(),
            duration: Type.Optional(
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
            episode: Type.Optional(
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
            episodeType: Type.Optional(Type.String()),
            explicit: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            fileUrl: Type.Optional(Type.String()),
            image: Type.Optional(Type.String()),
            key: Type.Optional(Type.String()),
            link: Type.Optional(Type.String()),
            publishDate: Type.String({ format: 'date-time' }),
            season: Type.Optional(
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
            size: Type.Optional(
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
            subtitle: Type.Optional(Type.String()),
            summary: Type.String(),
            tags: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
            title: Type.String(),
          },
          { description: 'PodcastEpisode model' },
        ),
        file_logo: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/podcasts/:podcastKey/episodes/:episodeKey',
    tbValidator('param', Type.Object({ podcastKey: Type.String(), episodeKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/stations/countries', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/stations/genres', (c) => { throw new Error('Not implemented') })
  .get('/api/v2/stations/languages', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/stations/list',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(Type.String({ default: '1' })),
        hitsPerPage: Type.Optional(Type.String({ default: '10' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v2/stations/search', tbValidator('json', StationSearchParamsSchema), (c) => { throw new Error('Not implemented') })
