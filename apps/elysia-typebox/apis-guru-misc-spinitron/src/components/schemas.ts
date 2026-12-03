import { t } from 'elysia'

export const LinkSchema = t.Object({ href: t.Optional(t.String()) })

export const PaginationSchema = t.Object({
  currentPage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  pageCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  perPage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  totalCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const BaseIndexResponseSchema = t.Object({
  _links: t.Optional(t.Object({ self: t.Optional(LinkSchema) })),
  _meta: t.Optional(PaginationSchema),
})

export const ErrorSchema = t.Object({
  code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  message: t.Optional(t.String()),
  name: t.Optional(t.String()),
  status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  type: t.Optional(t.String()),
})

export const PersonaSchema = t.Object(
  {
    _links: t.Optional(
      t.Object({ self: t.Optional(LinkSchema), shows: t.Optional(t.Array(LinkSchema)) }),
    ),
    bio: t.Optional(
      t.String({
        example:
          "<p>Besides DJ'ing industrial and experimental music since 1991, Deftly has performed in industrial ...",
        description: 'HTML-formatted biography',
      }),
    ),
    email: t.Optional(
      t.String({
        format: 'email',
        example: 'example@spinitron.com',
        description: "DJ/host's email address",
      }),
    ),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2832 })),
    image: t.Optional(
      t.String({
        format: 'url',
        example: 'https://spinitron.com/images/Persona/28/2832-img_profile-original.jpg',
      }),
    ),
    name: t.Optional(t.String({ example: 'Deftly-D', description: 'On-air DJ/host name' })),
    since: t.Optional(
      t.Integer({
        format: 'year',
        maximum: 9007199254740991,
        example: 1991,
        description: 'Since what year has the DJ/host been at the station?',
      }),
    ),
    website: t.Optional(
      t.String({
        format: 'url',
        example: 'https://spinitron.com/example/doesnt/exist',
        description: 'URL to web site for the DJ/host',
      }),
    ),
  },
  {
    description:
      'The `Persona` object describes a radio DJ/host. One person can have multiple personas',
  },
)

export const PlaylistSchema = t.Object({
  _links: t.Optional(
    t.Object({
      persona: t.Optional(LinkSchema),
      self: t.Optional(LinkSchema),
      show: t.Optional(LinkSchema),
      spins: t.Optional(LinkSchema),
    }),
  ),
  automation: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Was the playlist created playlists created by a radio station automation system?',
    }),
  ),
  category: t.Optional(t.String({ example: 'Music', description: 'Program/show category' })),
  description: t.Optional(
    t.String({
      example: 'It is a <em>cross-­cultural musical journey united in voices and rhythms</em>.',
      description: 'HTML-formatted description of the playlist or program/show',
    }),
  ),
  duration: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 3600, description: 'Duration in seconds' }),
  ),
  end: t.Optional(
    t.Date({ example: '2018-03-30T14:00:00+0000', description: 'UTC datetime ISO-8601' }),
  ),
  episode_description: t.Optional(
    t.String({
      example: '<p>Episode description</p>',
      description: 'HTML-formatted description of the episode',
    }),
  ),
  episode_name: t.Optional(t.String({ description: 'Title of this episode of the program/show' })),
  hide_dj: t.Optional(
    t.Boolean({
      example: false,
      description: "Should the client application hide information about the playlist's DJ/host?",
    }),
  ),
  id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 219992 })),
  image: t.Optional(
    t.String({
      format: 'url',
      example: 'https://spinitron.com/images/Show/44/4498/img_show-original.jpg',
    }),
  ),
  persona_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2832 })),
  show_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4498 })),
  since: t.Optional(
    t.Integer({
      format: 'year',
      maximum: 9007199254740991,
      example: 1999,
      description: 'Since what year has the program/show existed?',
    }),
  ),
  start: t.Optional(
    t.Date({ example: '2018-03-30T13:00:00+0000', description: 'UTC datetime ISO-8601' }),
  ),
  timezone: t.Optional(
    t.String({ example: 'America/Chicago', description: "Station's time zone" }),
  ),
  title: t.Optional(
    t.String({ example: 'Transworld Airwaves', description: 'Program/show title' }),
  ),
  url: t.Optional(
    t.String({ format: 'url', description: 'URL to web site for the playlist or program/show' }),
  ),
})

export const ShowSchema = t.Object(
  {
    _links: t.Optional(
      t.Object({
        personas: t.Optional(t.Array(LinkSchema)),
        playlists: t.Optional(LinkSchema),
        self: t.Optional(LinkSchema),
      }),
    ),
    category: t.Optional(t.String({ example: 'Music', description: 'Program/show category' })),
    description: t.Optional(
      t.String({
        example:
          '<p>Since 2001, <strong>The High Voltage Circumcision</strong> show has delivered a full spectrum barrage of dark hard and experimental music from industrial to noise to idm to ebm to bizarre to audio collage often with a side of live guests, social consciousness, interviews, twisted humor, studio experiments and left turns.</p>',
        description: 'HTML-formatted description of the playlist or program/show',
      }),
    ),
    duration: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 10800, description: 'Duration in seconds' }),
    ),
    end: t.Optional(
      t.Date({ example: '2018-04-03T02:00:00+0000', description: 'UTC datetime ISO-8601' }),
    ),
    hide_dj: t.Optional(
      t.Boolean({
        example: false,
        description: "Should the client application hide information about the show's DJs/hosts?",
      }),
    ),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4498 })),
    image: t.Optional(
      t.String({
        format: 'url',
        example: 'https://spinitron.com/images/Show/44/4498/img_show-original.jpg',
      }),
    ),
    one_off: t.Optional(
      t.Boolean({
        example: false,
        description: 'Is the show a one-off in the schedule instead of repeating?',
      }),
    ),
    since: t.Optional(
      t.Integer({
        format: 'year',
        maximum: 9007199254740991,
        example: 2001,
        description: 'Since what year has the program/show existed?',
      }),
    ),
    start: t.Optional(
      t.Date({ example: '2018-04-02T23:00:00+0000', description: 'UTC datetime ISO-8601' }),
    ),
    timezone: t.Optional(
      t.String({ example: 'America/Chicago', description: "Station's time zone" }),
    ),
    title: t.Optional(
      t.String({
        example: 'Voidstar Productions’ High Voltage Circumcision Show',
        description: 'Program/show title',
      }),
    ),
    url: t.Optional(
      t.String({
        format: 'url',
        example: 'https://spinitron.com/example/doesnt/exist',
        description: 'URL to web site for the program/show',
      }),
    ),
  },
  {
    description:
      'A `Show` object describes one occurrence of a radio program. A result set may contain multiple occurrences of the same show with difference `start` and `end` values.',
  },
)

export const SpinSchema = t.Object({
  _links: t.Optional(t.Object({ playlist: t.Optional(LinkSchema), self: t.Optional(LinkSchema) })),
  artist: t.Optional(t.String({ example: 'The Beatles' })),
  'artist-custom': t.Optional(
    t.String({ description: "Station-specific custom field relating to the song's artist" }),
  ),
  'catalog-number': t.Optional(
    t.String({
      example: '5C 006-04982',
      description: "Reference number in the record label's catalog",
    }),
  ),
  classical: t.Optional(
    t.Boolean({
      example: false,
      description: 'Is the track\'s metadata schema "classical" rather than "popular"?',
    }),
  ),
  composer: t.Optional(t.String({ example: 'Lennon - McCartney' })),
  conductor: t.Optional(
    t.String({
      example: 'Herbert von Karajan',
      description: 'For classical music, conducor of the ensemble',
    }),
  ),
  duration: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 199, description: 'Duration in seconds' }),
  ),
  end: t.Optional(
    t.Date({ example: '2018-03-30T13:10:25+0000', description: 'UTC datetime ISO-8601' }),
  ),
  ensemble: t.Optional(
    t.String({
      example: 'Vienna Philharmonic Orchestra',
      description: 'For classical music, orchestra, performing ensemble, choir, etc.',
    }),
  ),
  genre: t.Optional(t.String({ example: 'Pop' })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 8017277 })),
  image: t.Optional(
    t.String({
      format: 'url',
      example:
        'https://is5-ssl.mzstatic.com/image/thumb/Music3/v4/ef/e8/67/efe8674e-467a-adfe-9f67-8d50860b4f1e/dj.sokyjuyt.jpg/170x170bb.jpg',
      description: 'Cover art',
    }),
  ),
  isrc: t.Optional(t.String({ example: 'GBAYE9901218' })),
  iswc: t.Optional(t.String({ example: 'T-010.434.166-3' })),
  label: t.Optional(
    t.String({
      example: 'Apple Records',
      description: 'Record label, i.e. publisher of the sound recording',
    }),
  ),
  'label-custom': t.Optional(
    t.String({ description: 'Station-specific custom field relating to the record label' }),
  ),
  local: t.Optional(
    t.Boolean({ example: false, description: 'Is the artist local to the station?' }),
  ),
  medium: t.Optional(
    t.String({
      example: '7"',
      description: 'Media format in which the sound recording was reased',
    }),
  ),
  new: t.Optional(t.Boolean({ example: false, description: 'Is this a recent release?' })),
  note: t.Optional(
    t.String({
      example: 'B-side of the <strong>original</strong> 7" vinyl in the station\'s collection.',
      description: 'HTML-formatted DJ annotation of the spin, can include images etc.',
    }),
  ),
  performers: t.Optional(
    t.String({
      example: 'Rohan DeSaram (cello), Marianne Schroeder (piano)',
      description: 'For classical music, featured performing artists, e.g. soloists',
    }),
  ),
  playlist_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 336722 })),
  release: t.Optional(t.String({ example: 'All Together Now / Hey Bulldog' })),
  'release-custom': t.Optional(
    t.String({ description: 'Station-specific custom field relating to the release' }),
  ),
  released: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1972, description: 'Year of initial release' }),
  ),
  request: t.Optional(
    t.Boolean({ example: false, description: 'Was the spin requested by a listener?' }),
  ),
  song: t.Optional(t.String({ example: 'Hey Bulldog', description: 'Title of the song or track' })),
  start: t.Optional(
    t.Date({ example: '2018-03-30T13:07:08+0000', description: 'UTC datetime ISO-8601' }),
  ),
  timezone: t.Optional(
    t.String({ example: 'America/Chicago', description: "Station's time zone" }),
  ),
  upc: t.Optional(
    t.String({ example: '4006408126775', description: 'Universal Product Code of the release' }),
  ),
  va: t.Optional(t.Boolean({ example: false, description: 'Is it a "Various Artists" release?' })),
  work: t.Optional(
    t.String({
      example: 'The Marriage of Figaro',
      description:
        'For classical music, the main compositional work the track (see `song` field) belongs to',
    }),
  ),
})

export const ValidationErrorSchema = t.Object({
  field: t.Optional(t.String()),
  message: t.Optional(t.String()),
})
