import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const LinkSchema = z.object({ href: z.string().exactOptional() })

export type Link = z.infer<typeof LinkSchema>

export const PaginationSchema = z.object({
  currentPage: z.int().exactOptional(),
  pageCount: z.int().exactOptional(),
  perPage: z.int().exactOptional(),
  totalCount: z.int().exactOptional(),
})

export type Pagination = z.infer<typeof PaginationSchema>

export const BaseIndexResponseSchema = z.object({
  _links: z.object({ self: LinkSchema.exactOptional() }).exactOptional(),
  _meta: PaginationSchema.exactOptional(),
})

export type BaseIndexResponse = z.infer<typeof BaseIndexResponseSchema>

export const ErrorSchema = z.object({
  code: z.int().exactOptional(),
  message: z.string().exactOptional(),
  name: z.string().exactOptional(),
  status: z.int().exactOptional(),
  type: z.string().exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const PersonaSchema = z
  .object({
    _links: z
      .object({ self: LinkSchema.exactOptional(), shows: z.array(LinkSchema).exactOptional() })
      .exactOptional(),
    bio: z
      .string()
      .meta({
        description: 'HTML-formatted biography',
        examples: [
          "<p>Besides DJ'ing industrial and experimental music since 1991, Deftly has performed in industrial ...",
        ],
      })
      .exactOptional(),
    email: z
      .email()
      .meta({ description: "DJ/host's email address", examples: ['example@spinitron.com'] })
      .exactOptional(),
    id: z
      .int()
      .meta({ examples: [2832] })
      .exactOptional(),
    image: z
      .url()
      .meta({ examples: ['https://spinitron.com/images/Persona/28/2832-img_profile-original.jpg'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'On-air DJ/host name', examples: ['Deftly-D'] })
      .exactOptional(),
    since: z
      .int()
      .meta({
        description: 'Since what year has the DJ/host been at the station?',
        examples: [1991],
      })
      .exactOptional(),
    website: z
      .url()
      .meta({
        description: 'URL to web site for the DJ/host',
        examples: ['https://spinitron.com/example/doesnt/exist'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Persona` object describes a radio DJ/host. One person can have multiple personas',
  })

export type Persona = z.infer<typeof PersonaSchema>

export const PlaylistSchema = z.object({
  _links: z
    .object({
      persona: LinkSchema.exactOptional(),
      self: LinkSchema.exactOptional(),
      show: LinkSchema.exactOptional(),
      spins: LinkSchema.exactOptional(),
    })
    .exactOptional(),
  automation: z
    .boolean()
    .meta({
      description:
        'Was the playlist created playlists created by a radio station automation system?',
      examples: [false],
    })
    .exactOptional(),
  category: z
    .string()
    .meta({ description: 'Program/show category', examples: ['Music'] })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'HTML-formatted description of the playlist or program/show',
      examples: ['It is a <em>cross-­cultural musical journey united in voices and rhythms</em>.'],
    })
    .exactOptional(),
  duration: z
    .int()
    .meta({ description: 'Duration in seconds', examples: [3600] })
    .exactOptional(),
  end: z.iso
    .datetime({ offset: true })
    .meta({ description: 'UTC datetime ISO-8601', examples: ['2018-03-30T14:00:00+0000'] })
    .exactOptional(),
  episode_description: z
    .string()
    .meta({
      description: 'HTML-formatted description of the episode',
      examples: ['<p>Episode description</p>'],
    })
    .exactOptional(),
  episode_name: z
    .string()
    .meta({ description: 'Title of this episode of the program/show' })
    .exactOptional(),
  hide_dj: z
    .boolean()
    .meta({
      description: "Should the client application hide information about the playlist's DJ/host?",
      examples: [false],
    })
    .exactOptional(),
  id: z
    .int()
    .meta({ examples: [219992] })
    .exactOptional(),
  image: z
    .url()
    .meta({ examples: ['https://spinitron.com/images/Show/44/4498/img_show-original.jpg'] })
    .exactOptional(),
  persona_id: z
    .int()
    .meta({ examples: [2832] })
    .exactOptional(),
  show_id: z
    .int()
    .meta({ examples: [4498] })
    .exactOptional(),
  since: z
    .int()
    .meta({ description: 'Since what year has the program/show existed?', examples: [1999] })
    .exactOptional(),
  start: z.iso
    .datetime({ offset: true })
    .meta({ description: 'UTC datetime ISO-8601', examples: ['2018-03-30T13:00:00+0000'] })
    .exactOptional(),
  timezone: z
    .string()
    .meta({ description: "Station's time zone", examples: ['America/Chicago'] })
    .exactOptional(),
  title: z
    .string()
    .meta({ description: 'Program/show title', examples: ['Transworld Airwaves'] })
    .exactOptional(),
  url: z
    .url()
    .meta({ description: 'URL to web site for the playlist or program/show' })
    .exactOptional(),
})

export type Playlist = z.infer<typeof PlaylistSchema>

export const ShowSchema = z
  .object({
    _links: z
      .object({
        personas: z.array(LinkSchema).exactOptional(),
        playlists: LinkSchema.exactOptional(),
        self: LinkSchema.exactOptional(),
      })
      .exactOptional(),
    category: z
      .string()
      .meta({ description: 'Program/show category', examples: ['Music'] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'HTML-formatted description of the playlist or program/show',
        examples: [
          '<p>Since 2001, <strong>The High Voltage Circumcision</strong> show has delivered a full spectrum barrage of dark hard and experimental music from industrial to noise to idm to ebm to bizarre to audio collage often with a side of live guests, social consciousness, interviews, twisted humor, studio experiments and left turns.</p>',
        ],
      })
      .exactOptional(),
    duration: z
      .int()
      .meta({ description: 'Duration in seconds', examples: [10800] })
      .exactOptional(),
    end: z.iso
      .datetime({ offset: true })
      .meta({ description: 'UTC datetime ISO-8601', examples: ['2018-04-03T02:00:00+0000'] })
      .exactOptional(),
    hide_dj: z
      .boolean()
      .meta({
        description: "Should the client application hide information about the show's DJs/hosts?",
        examples: [false],
      })
      .exactOptional(),
    id: z
      .int()
      .meta({ examples: [4498] })
      .exactOptional(),
    image: z
      .url()
      .meta({ examples: ['https://spinitron.com/images/Show/44/4498/img_show-original.jpg'] })
      .exactOptional(),
    one_off: z
      .boolean()
      .meta({
        description: 'Is the show a one-off in the schedule instead of repeating?',
        examples: [false],
      })
      .exactOptional(),
    since: z
      .int()
      .meta({ description: 'Since what year has the program/show existed?', examples: [2001] })
      .exactOptional(),
    start: z.iso
      .datetime({ offset: true })
      .meta({ description: 'UTC datetime ISO-8601', examples: ['2018-04-02T23:00:00+0000'] })
      .exactOptional(),
    timezone: z
      .string()
      .meta({ description: "Station's time zone", examples: ['America/Chicago'] })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'Program/show title',
        examples: ['Voidstar Productions’ High Voltage Circumcision Show'],
      })
      .exactOptional(),
    url: z
      .url()
      .meta({
        description: 'URL to web site for the program/show',
        examples: ['https://spinitron.com/example/doesnt/exist'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A `Show` object describes one occurrence of a radio program. A result set may contain multiple occurrences of the same show with difference `start` and `end` values.',
  })

export type Show = z.infer<typeof ShowSchema>

export const SpinSchema = z.object({
  _links: z
    .object({ playlist: LinkSchema.exactOptional(), self: LinkSchema.exactOptional() })
    .exactOptional(),
  artist: z
    .string()
    .meta({ examples: ['The Beatles'] })
    .exactOptional(),
  'artist-custom': z
    .string()
    .meta({ description: "Station-specific custom field relating to the song's artist" })
    .exactOptional(),
  'catalog-number': z
    .string()
    .meta({
      description: "Reference number in the record label's catalog",
      examples: ['5C 006-04982'],
    })
    .exactOptional(),
  classical: z
    .boolean()
    .meta({
      description: 'Is the track\'s metadata schema "classical" rather than "popular"?',
      examples: [false],
    })
    .exactOptional(),
  composer: z
    .string()
    .meta({ examples: ['Lennon - McCartney'] })
    .exactOptional(),
  conductor: z
    .string()
    .meta({
      description: 'For classical music, conducor of the ensemble',
      examples: ['Herbert von Karajan'],
    })
    .exactOptional(),
  duration: z
    .int()
    .meta({ description: 'Duration in seconds', examples: [199] })
    .exactOptional(),
  end: z.iso
    .datetime({ offset: true })
    .meta({ description: 'UTC datetime ISO-8601', examples: ['2018-03-30T13:10:25+0000'] })
    .exactOptional(),
  ensemble: z
    .string()
    .meta({
      description: 'For classical music, orchestra, performing ensemble, choir, etc.',
      examples: ['Vienna Philharmonic Orchestra'],
    })
    .exactOptional(),
  genre: z
    .string()
    .meta({ examples: ['Pop'] })
    .exactOptional(),
  id: z
    .int()
    .meta({ examples: [8017277] })
    .exactOptional(),
  image: z
    .url()
    .meta({
      description: 'Cover art',
      examples: [
        'https://is5-ssl.mzstatic.com/image/thumb/Music3/v4/ef/e8/67/efe8674e-467a-adfe-9f67-8d50860b4f1e/dj.sokyjuyt.jpg/170x170bb.jpg',
      ],
    })
    .exactOptional(),
  isrc: z
    .string()
    .meta({ examples: ['GBAYE9901218'] })
    .exactOptional(),
  iswc: z
    .string()
    .meta({ examples: ['T-010.434.166-3'] })
    .exactOptional(),
  label: z
    .string()
    .meta({
      description: 'Record label, i.e. publisher of the sound recording',
      examples: ['Apple Records'],
    })
    .exactOptional(),
  'label-custom': z
    .string()
    .meta({ description: 'Station-specific custom field relating to the record label' })
    .exactOptional(),
  local: z
    .boolean()
    .meta({ description: 'Is the artist local to the station?', examples: [false] })
    .exactOptional(),
  medium: z
    .string()
    .meta({ description: 'Media format in which the sound recording was reased', examples: ['7"'] })
    .exactOptional(),
  new: z
    .boolean()
    .meta({ description: 'Is this a recent release?', examples: [false] })
    .exactOptional(),
  note: z
    .string()
    .meta({
      description: 'HTML-formatted DJ annotation of the spin, can include images etc.',
      examples: ['B-side of the <strong>original</strong> 7" vinyl in the station\'s collection.'],
    })
    .exactOptional(),
  performers: z
    .string()
    .meta({
      description: 'For classical music, featured performing artists, e.g. soloists',
      examples: ['Rohan DeSaram (cello), Marianne Schroeder (piano)'],
    })
    .exactOptional(),
  playlist_id: z
    .int()
    .meta({ examples: [336722] })
    .exactOptional(),
  release: z
    .string()
    .meta({ examples: ['All Together Now / Hey Bulldog'] })
    .exactOptional(),
  'release-custom': z
    .string()
    .meta({ description: 'Station-specific custom field relating to the release' })
    .exactOptional(),
  released: z
    .int()
    .meta({ description: 'Year of initial release', examples: [1972] })
    .exactOptional(),
  request: z
    .boolean()
    .meta({ description: 'Was the spin requested by a listener?', examples: [false] })
    .exactOptional(),
  song: z
    .string()
    .meta({ description: 'Title of the song or track', examples: ['Hey Bulldog'] })
    .exactOptional(),
  start: z.iso
    .datetime({ offset: true })
    .meta({ description: 'UTC datetime ISO-8601', examples: ['2018-03-30T13:07:08+0000'] })
    .exactOptional(),
  timezone: z
    .string()
    .meta({ description: "Station's time zone", examples: ['America/Chicago'] })
    .exactOptional(),
  upc: z
    .string()
    .meta({ description: 'Universal Product Code of the release', examples: ['4006408126775'] })
    .exactOptional(),
  va: z
    .boolean()
    .meta({ description: 'Is it a "Various Artists" release?', examples: [false] })
    .exactOptional(),
  work: z
    .string()
    .meta({
      description:
        'For classical music, the main compositional work the track (see `song` field) belongs to',
      examples: ['The Marriage of Figaro'],
    })
    .exactOptional(),
})

export type Spin = z.infer<typeof SpinSchema>

export const ValidationErrorSchema = z.object({
  field: z.string().exactOptional(),
  message: z.string().exactOptional(),
})

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const ExpandParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const FieldsParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1),
  )
  .default(20)
export const PageParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(1),
)

export const AccessTokenSecurityScheme = { in: 'query', name: 'access-token', type: 'apiKey' }
export const HttpBearerSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getPersonasHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(20)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    BaseIndexResponseSchema,
    z.object({ items: z.array(PersonaSchema).exactOptional() }),
  ),
})

export const getPersonasIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PersonaSchema,
})

export const getPlaylistsHandler = defineHandler({
  query: z.object({
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    show_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    persona_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(20)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    BaseIndexResponseSchema,
    z.object({ items: z.array(PlaylistSchema).exactOptional() }),
  ),
})

export const getPlaylistsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: PlaylistSchema,
})

export const getShowsHandler = defineHandler({
  query: z.object({
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(20)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    BaseIndexResponseSchema,
    z.object({ items: z.array(ShowSchema).exactOptional() }),
  ),
})

export const getShowsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: ShowSchema,
})

export const getSpinsHandler = defineHandler({
  query: z.object({
    start: z.iso.datetime({ offset: true }).exactOptional(),
    end: z.iso.datetime({ offset: true }).exactOptional(),
    playlist_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    show_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(20)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    BaseIndexResponseSchema,
    z.object({ items: z.array(SpinSchema).exactOptional() }),
  ),
})

export const postSpinsHandler = defineHandler({
  form: z.object({
    artist: z.string(),
    composer: z.string().exactOptional(),
    duration: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    genre: z.string().exactOptional(),
    isrc: z.string().exactOptional(),
    label: z.string().exactOptional(),
    live: z
      .stringbool()
      .meta({
        description:
          'Only when automation params are configured with the "Pass through" mode.\nEnables "live assist" mode. Default mode is "full automation".\n',
      })
      .exactOptional(),
    release: z.string().exactOptional(),
    song: z.string(),
    start: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: SpinSchema,
})

export const getSpinsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: SpinSchema,
})
