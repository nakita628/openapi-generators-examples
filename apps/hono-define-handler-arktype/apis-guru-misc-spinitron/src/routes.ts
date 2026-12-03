import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const LinkSchema = type({ 'href?': 'string' })

export type Link = typeof LinkSchema.infer

export const PaginationSchema = type({
  'currentPage?': 'number.integer',
  'pageCount?': 'number.integer',
  'perPage?': 'number.integer',
  'totalCount?': 'number.integer',
})

export type Pagination = typeof PaginationSchema.infer

export const BaseIndexResponseSchema = type({
  '_links?': type({ 'self?': LinkSchema }),
  '_meta?': PaginationSchema,
})

export type BaseIndexResponse = typeof BaseIndexResponseSchema.infer

export const ErrorSchema = type({
  'code?': 'number.integer',
  'message?': 'string',
  'name?': 'string',
  'status?': 'number.integer',
  'type?': 'string',
})

export type Error = typeof ErrorSchema.infer

export const PersonaSchema = type({
  '_links?': type({ 'self?': LinkSchema, 'shows?': type(LinkSchema).array() }),
  'bio?': type('string').describe('HTML-formatted biography'),
  'email?': type('string.email').describe("DJ/host's email address"),
  'id?': 'number.integer',
  'image?': 'string.url',
  'name?': type('string').describe('On-air DJ/host name'),
  'since?': type('number.integer').describe('Since what year has the DJ/host been at the station?'),
  'website?': type('string.url').describe('URL to web site for the DJ/host'),
}).describe('The `Persona` object describes a radio DJ/host. One person can have multiple personas')

export type Persona = typeof PersonaSchema.infer

export const PlaylistSchema = type({
  '_links?': type({
    'persona?': LinkSchema,
    'self?': LinkSchema,
    'show?': LinkSchema,
    'spins?': LinkSchema,
  }),
  'automation?': type('boolean').describe(
    'Was the playlist created playlists created by a radio station automation system?',
  ),
  'category?': type('string').describe('Program/show category'),
  'description?': type('string').describe(
    'HTML-formatted description of the playlist or program/show',
  ),
  'duration?': type('number.integer').describe('Duration in seconds'),
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UTC datetime ISO-8601'),
  'episode_description?': type('string').describe('HTML-formatted description of the episode'),
  'episode_name?': type('string').describe('Title of this episode of the program/show'),
  'hide_dj?': type('boolean').describe(
    "Should the client application hide information about the playlist's DJ/host?",
  ),
  'id?': 'number.integer',
  'image?': 'string.url',
  'persona_id?': 'number.integer',
  'show_id?': 'number.integer',
  'since?': type('number.integer').describe('Since what year has the program/show existed?'),
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UTC datetime ISO-8601'),
  'timezone?': type('string').describe("Station's time zone"),
  'title?': type('string').describe('Program/show title'),
  'url?': type('string.url').describe('URL to web site for the playlist or program/show'),
})

export type Playlist = typeof PlaylistSchema.infer

export const ShowSchema = type({
  '_links?': type({
    'personas?': type(LinkSchema).array(),
    'playlists?': LinkSchema,
    'self?': LinkSchema,
  }),
  'category?': type('string').describe('Program/show category'),
  'description?': type('string').describe(
    'HTML-formatted description of the playlist or program/show',
  ),
  'duration?': type('number.integer').describe('Duration in seconds'),
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UTC datetime ISO-8601'),
  'hide_dj?': type('boolean').describe(
    "Should the client application hide information about the show's DJs/hosts?",
  ),
  'id?': 'number.integer',
  'image?': 'string.url',
  'one_off?': type('boolean').describe(
    'Is the show a one-off in the schedule instead of repeating?',
  ),
  'since?': type('number.integer').describe('Since what year has the program/show existed?'),
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UTC datetime ISO-8601'),
  'timezone?': type('string').describe("Station's time zone"),
  'title?': type('string').describe('Program/show title'),
  'url?': type('string.url').describe('URL to web site for the program/show'),
}).describe(
  'A `Show` object describes one occurrence of a radio program. A result set may contain multiple occurrences of the same show with difference `start` and `end` values.',
)

export type Show = typeof ShowSchema.infer

export const SpinSchema = type({
  '_links?': type({ 'playlist?': LinkSchema, 'self?': LinkSchema }),
  'artist?': 'string',
  'artist-custom?': type('string').describe(
    "Station-specific custom field relating to the song's artist",
  ),
  'catalog-number?': type('string').describe("Reference number in the record label's catalog"),
  'classical?': type('boolean').describe(
    'Is the track\'s metadata schema "classical" rather than "popular"?',
  ),
  'composer?': 'string',
  'conductor?': type('string').describe('For classical music, conducor of the ensemble'),
  'duration?': type('number.integer').describe('Duration in seconds'),
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UTC datetime ISO-8601'),
  'ensemble?': type('string').describe(
    'For classical music, orchestra, performing ensemble, choir, etc.',
  ),
  'genre?': 'string',
  'id?': 'number.integer',
  'image?': type('string.url').describe('Cover art'),
  'isrc?': 'string',
  'iswc?': 'string',
  'label?': type('string').describe('Record label, i.e. publisher of the sound recording'),
  'label-custom?': type('string').describe(
    'Station-specific custom field relating to the record label',
  ),
  'local?': type('boolean').describe('Is the artist local to the station?'),
  'medium?': type('string').describe('Media format in which the sound recording was reased'),
  'new?': type('boolean').describe('Is this a recent release?'),
  'note?': type('string').describe(
    'HTML-formatted DJ annotation of the spin, can include images etc.',
  ),
  'performers?': type('string').describe(
    'For classical music, featured performing artists, e.g. soloists',
  ),
  'playlist_id?': 'number.integer',
  'release?': 'string',
  'release-custom?': type('string').describe(
    'Station-specific custom field relating to the release',
  ),
  'released?': type('number.integer').describe('Year of initial release'),
  'request?': type('boolean').describe('Was the spin requested by a listener?'),
  'song?': type('string').describe('Title of the song or track'),
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UTC datetime ISO-8601'),
  'timezone?': type('string').describe("Station's time zone"),
  'upc?': type('string').describe('Universal Product Code of the release'),
  'va?': type('boolean').describe('Is it a "Various Artists" release?'),
  'work?': type('string').describe(
    'For classical music, the main compositional work the track (see `song` field) belongs to',
  ),
})

export type Spin = typeof SpinSchema.infer

export const ValidationErrorSchema = type({ 'field?': 'string', 'message?': 'string' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const ExpandParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const FieldsParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1')
export const PageParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1')

export const AccessTokenSecurityScheme = { in: 'query', name: 'access-token', type: 'apiKey' }
export const HttpBearerSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getPersonasHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type(BaseIndexResponseSchema).and(type({ 'items?': type(PersonaSchema).array() }))[
      '~standard'
    ],
  },
})

export const getPersonasIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PersonaSchema['~standard'] },
})

export const getPlaylistsHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'show_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'persona_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type(BaseIndexResponseSchema).and(
      type({ 'items?': type(PlaylistSchema).array() }),
    )['~standard'],
  },
})

export const getPlaylistsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': PlaylistSchema['~standard'] },
})

export const getShowsHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type(BaseIndexResponseSchema).and(type({ 'items?': type(ShowSchema).array() }))[
      '~standard'
    ],
  },
})

export const getShowsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': ShowSchema['~standard'] },
})

export const getSpinsHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'playlist_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'show_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type(BaseIndexResponseSchema).and(type({ 'items?': type(SpinSchema).array() }))[
      '~standard'
    ],
  },
})

export const postSpinsHandler = defineHandler({
  form: {
    '~standard': type({
      artist: 'string',
      'composer?': 'string',
      'duration?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'genre?': 'string',
      'isrc?': 'string',
      'label?': 'string',
      'live?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Only when automation params are configured with the "Pass through" mode.\nEnables "live assist" mode. Default mode is "full automation".\n',
        ),
      'release?': 'string',
      song: 'string',
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': SpinSchema['~standard'] },
})

export const getSpinsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': SpinSchema['~standard'] },
})
