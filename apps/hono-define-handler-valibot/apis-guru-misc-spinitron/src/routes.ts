import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const LinkSchema = v.partial(v.object({ href: v.string() }))

export type Link = v.InferOutput<typeof LinkSchema>

export const PaginationSchema = v.partial(
  v.object({
    currentPage: v.pipe(v.number(), v.integer()),
    pageCount: v.pipe(v.number(), v.integer()),
    perPage: v.pipe(v.number(), v.integer()),
    totalCount: v.pipe(v.number(), v.integer()),
  }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const BaseIndexResponseSchema = v.partial(
  v.object({ _links: v.partial(v.object({ self: LinkSchema })), _meta: PaginationSchema }),
)

export type BaseIndexResponse = v.InferOutput<typeof BaseIndexResponseSchema>

export const ErrorSchema = v.partial(
  v.object({
    code: v.pipe(v.number(), v.integer()),
    message: v.string(),
    name: v.string(),
    status: v.pipe(v.number(), v.integer()),
    type: v.string(),
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const PersonaSchema = v.pipe(
  v.partial(
    v.object({
      _links: v.partial(v.object({ self: LinkSchema, shows: v.array(LinkSchema) })),
      bio: v.pipe(
        v.string(),
        v.description('HTML-formatted biography'),
        v.metadata({
          examples: [
            "<p>Besides DJ'ing industrial and experimental music since 1991, Deftly has performed in industrial ...",
          ],
        }),
      ),
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description("DJ/host's email address"),
        v.metadata({ examples: ['example@spinitron.com'] }),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2832] })),
      image: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://spinitron.com/images/Persona/28/2832-img_profile-original.jpg'],
        }),
      ),
      name: v.pipe(
        v.string(),
        v.description('On-air DJ/host name'),
        v.metadata({ examples: ['Deftly-D'] }),
      ),
      since: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Since what year has the DJ/host been at the station?'),
        v.metadata({ examples: [1991] }),
      ),
      website: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL to web site for the DJ/host'),
        v.metadata({ examples: ['https://spinitron.com/example/doesnt/exist'] }),
      ),
    }),
  ),
  v.description(
    'The `Persona` object describes a radio DJ/host. One person can have multiple personas',
  ),
)

export type Persona = v.InferOutput<typeof PersonaSchema>

export const PlaylistSchema = v.partial(
  v.object({
    _links: v.partial(
      v.object({ persona: LinkSchema, self: LinkSchema, show: LinkSchema, spins: LinkSchema }),
    ),
    automation: v.pipe(
      v.boolean(),
      v.description(
        'Was the playlist created playlists created by a radio station automation system?',
      ),
      v.metadata({ examples: [false] }),
    ),
    category: v.pipe(
      v.string(),
      v.description('Program/show category'),
      v.metadata({ examples: ['Music'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('HTML-formatted description of the playlist or program/show'),
      v.metadata({
        examples: ['It is a <em>cross-­cultural musical journey united in voices and rhythms</em>.'],
      }),
    ),
    duration: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Duration in seconds'),
      v.metadata({ examples: [3600] }),
    ),
    end: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('UTC datetime ISO-8601'),
      v.metadata({ examples: ['2018-03-30T14:00:00+0000'] }),
    ),
    episode_description: v.pipe(
      v.string(),
      v.description('HTML-formatted description of the episode'),
      v.metadata({ examples: ['<p>Episode description</p>'] }),
    ),
    episode_name: v.pipe(v.string(), v.description('Title of this episode of the program/show')),
    hide_dj: v.pipe(
      v.boolean(),
      v.description("Should the client application hide information about the playlist's DJ/host?"),
      v.metadata({ examples: [false] }),
    ),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [219992] })),
    image: v.pipe(
      v.pipe(v.string(), v.url()),
      v.metadata({ examples: ['https://spinitron.com/images/Show/44/4498/img_show-original.jpg'] }),
    ),
    persona_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2832] })),
    show_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4498] })),
    since: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Since what year has the program/show existed?'),
      v.metadata({ examples: [1999] }),
    ),
    start: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('UTC datetime ISO-8601'),
      v.metadata({ examples: ['2018-03-30T13:00:00+0000'] }),
    ),
    timezone: v.pipe(
      v.string(),
      v.description("Station's time zone"),
      v.metadata({ examples: ['America/Chicago'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('Program/show title'),
      v.metadata({ examples: ['Transworld Airwaves'] }),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('URL to web site for the playlist or program/show'),
    ),
  }),
)

export type Playlist = v.InferOutput<typeof PlaylistSchema>

export const ShowSchema = v.pipe(
  v.partial(
    v.object({
      _links: v.partial(
        v.object({ personas: v.array(LinkSchema), playlists: LinkSchema, self: LinkSchema }),
      ),
      category: v.pipe(
        v.string(),
        v.description('Program/show category'),
        v.metadata({ examples: ['Music'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('HTML-formatted description of the playlist or program/show'),
        v.metadata({
          examples: [
            '<p>Since 2001, <strong>The High Voltage Circumcision</strong> show has delivered a full spectrum barrage of dark hard and experimental music from industrial to noise to idm to ebm to bizarre to audio collage often with a side of live guests, social consciousness, interviews, twisted humor, studio experiments and left turns.</p>',
          ],
        }),
      ),
      duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Duration in seconds'),
        v.metadata({ examples: [10800] }),
      ),
      end: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('UTC datetime ISO-8601'),
        v.metadata({ examples: ['2018-04-03T02:00:00+0000'] }),
      ),
      hide_dj: v.pipe(
        v.boolean(),
        v.description("Should the client application hide information about the show's DJs/hosts?"),
        v.metadata({ examples: [false] }),
      ),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4498] })),
      image: v.pipe(
        v.pipe(v.string(), v.url()),
        v.metadata({
          examples: ['https://spinitron.com/images/Show/44/4498/img_show-original.jpg'],
        }),
      ),
      one_off: v.pipe(
        v.boolean(),
        v.description('Is the show a one-off in the schedule instead of repeating?'),
        v.metadata({ examples: [false] }),
      ),
      since: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Since what year has the program/show existed?'),
        v.metadata({ examples: [2001] }),
      ),
      start: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('UTC datetime ISO-8601'),
        v.metadata({ examples: ['2018-04-02T23:00:00+0000'] }),
      ),
      timezone: v.pipe(
        v.string(),
        v.description("Station's time zone"),
        v.metadata({ examples: ['America/Chicago'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('Program/show title'),
        v.metadata({ examples: ['Voidstar Productions’ High Voltage Circumcision Show'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL to web site for the program/show'),
        v.metadata({ examples: ['https://spinitron.com/example/doesnt/exist'] }),
      ),
    }),
  ),
  v.description(
    'A `Show` object describes one occurrence of a radio program. A result set may contain multiple occurrences of the same show with difference `start` and `end` values.',
  ),
)

export type Show = v.InferOutput<typeof ShowSchema>

export const SpinSchema = v.partial(
  v.object({
    _links: v.partial(v.object({ playlist: LinkSchema, self: LinkSchema })),
    artist: v.pipe(v.string(), v.metadata({ examples: ['The Beatles'] })),
    'artist-custom': v.pipe(
      v.string(),
      v.description("Station-specific custom field relating to the song's artist"),
    ),
    'catalog-number': v.pipe(
      v.string(),
      v.description("Reference number in the record label's catalog"),
      v.metadata({ examples: ['5C 006-04982'] }),
    ),
    classical: v.pipe(
      v.boolean(),
      v.description('Is the track\'s metadata schema "classical" rather than "popular"?'),
      v.metadata({ examples: [false] }),
    ),
    composer: v.pipe(v.string(), v.metadata({ examples: ['Lennon - McCartney'] })),
    conductor: v.pipe(
      v.string(),
      v.description('For classical music, conducor of the ensemble'),
      v.metadata({ examples: ['Herbert von Karajan'] }),
    ),
    duration: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Duration in seconds'),
      v.metadata({ examples: [199] }),
    ),
    end: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('UTC datetime ISO-8601'),
      v.metadata({ examples: ['2018-03-30T13:10:25+0000'] }),
    ),
    ensemble: v.pipe(
      v.string(),
      v.description('For classical music, orchestra, performing ensemble, choir, etc.'),
      v.metadata({ examples: ['Vienna Philharmonic Orchestra'] }),
    ),
    genre: v.pipe(v.string(), v.metadata({ examples: ['Pop'] })),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [8017277] })),
    image: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Cover art'),
      v.metadata({
        examples: [
          'https://is5-ssl.mzstatic.com/image/thumb/Music3/v4/ef/e8/67/efe8674e-467a-adfe-9f67-8d50860b4f1e/dj.sokyjuyt.jpg/170x170bb.jpg',
        ],
      }),
    ),
    isrc: v.pipe(v.string(), v.metadata({ examples: ['GBAYE9901218'] })),
    iswc: v.pipe(v.string(), v.metadata({ examples: ['T-010.434.166-3'] })),
    label: v.pipe(
      v.string(),
      v.description('Record label, i.e. publisher of the sound recording'),
      v.metadata({ examples: ['Apple Records'] }),
    ),
    'label-custom': v.pipe(
      v.string(),
      v.description('Station-specific custom field relating to the record label'),
    ),
    local: v.pipe(
      v.boolean(),
      v.description('Is the artist local to the station?'),
      v.metadata({ examples: [false] }),
    ),
    medium: v.pipe(
      v.string(),
      v.description('Media format in which the sound recording was reased'),
      v.metadata({ examples: ['7"'] }),
    ),
    new: v.pipe(
      v.boolean(),
      v.description('Is this a recent release?'),
      v.metadata({ examples: [false] }),
    ),
    note: v.pipe(
      v.string(),
      v.description('HTML-formatted DJ annotation of the spin, can include images etc.'),
      v.metadata({
        examples: [
          'B-side of the <strong>original</strong> 7" vinyl in the station\'s collection.',
        ],
      }),
    ),
    performers: v.pipe(
      v.string(),
      v.description('For classical music, featured performing artists, e.g. soloists'),
      v.metadata({ examples: ['Rohan DeSaram (cello), Marianne Schroeder (piano)'] }),
    ),
    playlist_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [336722] })),
    release: v.pipe(v.string(), v.metadata({ examples: ['All Together Now / Hey Bulldog'] })),
    'release-custom': v.pipe(
      v.string(),
      v.description('Station-specific custom field relating to the release'),
    ),
    released: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Year of initial release'),
      v.metadata({ examples: [1972] }),
    ),
    request: v.pipe(
      v.boolean(),
      v.description('Was the spin requested by a listener?'),
      v.metadata({ examples: [false] }),
    ),
    song: v.pipe(
      v.string(),
      v.description('Title of the song or track'),
      v.metadata({ examples: ['Hey Bulldog'] }),
    ),
    start: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('UTC datetime ISO-8601'),
      v.metadata({ examples: ['2018-03-30T13:07:08+0000'] }),
    ),
    timezone: v.pipe(
      v.string(),
      v.description("Station's time zone"),
      v.metadata({ examples: ['America/Chicago'] }),
    ),
    upc: v.pipe(
      v.string(),
      v.description('Universal Product Code of the release'),
      v.metadata({ examples: ['4006408126775'] }),
    ),
    va: v.pipe(
      v.boolean(),
      v.description('Is it a "Various Artists" release?'),
      v.metadata({ examples: [false] }),
    ),
    work: v.pipe(
      v.string(),
      v.description(
        'For classical music, the main compositional work the track (see `song` field) belongs to',
      ),
      v.metadata({ examples: ['The Marriage of Figaro'] }),
    ),
  }),
)

export type Spin = v.InferOutput<typeof SpinSchema>

export const ValidationErrorSchema = v.partial(v.object({ field: v.string(), message: v.string() }))

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const ExpandParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const FieldsParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const LimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
    ),
    '20',
  ),
  v.metadata({ default: 20 }),
)
export const PageParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 1 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(1),
)

export const AccessTokenSecurityScheme = { in: 'query', name: 'access-token', type: 'apiKey' }
export const HttpBearerSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getPersonasHandler = defineHandler({
  query: v.object({
    name: v.optional(v.string()),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: v.intersect([
    BaseIndexResponseSchema,
    v.partial(v.object({ items: v.array(PersonaSchema) })),
  ]),
})

export const getPersonasIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      expand: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PersonaSchema,
})

export const getPlaylistsHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    show_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    persona_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: v.intersect([
    BaseIndexResponseSchema,
    v.partial(v.object({ items: v.array(PlaylistSchema) })),
  ]),
})

export const getPlaylistsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      expand: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: PlaylistSchema,
})

export const getShowsHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: v.intersect([
    BaseIndexResponseSchema,
    v.partial(v.object({ items: v.array(ShowSchema) })),
  ]),
})

export const getShowsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      expand: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: ShowSchema,
})

export const getSpinsHandler = defineHandler({
  query: v.object({
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    playlist_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    show_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: v.intersect([
    BaseIndexResponseSchema,
    v.partial(v.object({ items: v.array(SpinSchema) })),
  ]),
})

export const postSpinsHandler = defineHandler({
  form: v.object({
    artist: v.string(),
    composer: v.optional(v.string()),
    duration: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    genre: v.optional(v.string()),
    isrc: v.optional(v.string()),
    label: v.optional(v.string()),
    live: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Only when automation params are configured with the "Pass through" mode.\nEnables "live assist" mode. Default mode is "full automation".\n',
        ),
      ),
    ),
    release: v.optional(v.string()),
    song: v.string(),
    start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: SpinSchema,
})

export const getSpinsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      expand: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: SpinSchema,
})
