import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const LinkSchema = Type.Object({ href: Type.Optional(Type.String()) }, { ref: 'Link' })

export type Link = Static<typeof LinkSchema>

export const PaginationSchema = Type.Object(
  {
    currentPage: Type.Optional(Type.Integer()),
    pageCount: Type.Optional(Type.Integer()),
    perPage: Type.Optional(Type.Integer()),
    totalCount: Type.Optional(Type.Integer()),
  },
  { ref: 'Pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const BaseIndexResponseSchema = Type.Object(
  {
    _links: Type.Optional(Type.Object({ self: Type.Optional(LinkSchema) })),
    _meta: Type.Optional(PaginationSchema),
  },
  { ref: 'BaseIndexResponse' },
)

export type BaseIndexResponse = Static<typeof BaseIndexResponseSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    message: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    status: Type.Optional(Type.Integer()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const PersonaSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Object({
        self: Type.Optional(LinkSchema),
        shows: Type.Optional(Type.Array(LinkSchema)),
      }),
    ),
    bio: Type.Optional(
      Type.String({
        description: 'HTML-formatted biography',
        examples: [
          "<p>Besides DJ'ing industrial and experimental music since 1991, Deftly has performed in industrial ...",
        ],
      }),
    ),
    email: Type.Optional(
      Type.String({
        format: 'email',
        description: "DJ/host's email address",
        examples: ['example@spinitron.com'],
      }),
    ),
    id: Type.Optional(Type.Integer({ examples: [2832] })),
    image: Type.Optional(
      Type.String({
        examples: ['https://spinitron.com/images/Persona/28/2832-img_profile-original.jpg'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'On-air DJ/host name', examples: ['Deftly-D'] }),
    ),
    since: Type.Optional(
      Type.Integer({
        description: 'Since what year has the DJ/host been at the station?',
        examples: [1991],
      }),
    ),
    website: Type.Optional(
      Type.String({
        description: 'URL to web site for the DJ/host',
        examples: ['https://spinitron.com/example/doesnt/exist'],
      }),
    ),
  },
  {
    ref: 'Persona',
    description:
      'The `Persona` object describes a radio DJ/host. One person can have multiple personas',
  },
)

export type Persona = Static<typeof PersonaSchema>

export const PlaylistSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Object({
        persona: Type.Optional(LinkSchema),
        self: Type.Optional(LinkSchema),
        show: Type.Optional(LinkSchema),
        spins: Type.Optional(LinkSchema),
      }),
    ),
    automation: Type.Optional(
      Type.Boolean({
        description:
          'Was the playlist created playlists created by a radio station automation system?',
        examples: [false],
      }),
    ),
    category: Type.Optional(
      Type.String({ description: 'Program/show category', examples: ['Music'] }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'HTML-formatted description of the playlist or program/show',
        examples: ['It is a <em>cross-­cultural musical journey united in voices and rhythms</em>.'],
      }),
    ),
    duration: Type.Optional(Type.Integer({ description: 'Duration in seconds', examples: [3600] })),
    end: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'UTC datetime ISO-8601',
        examples: ['2018-03-30T14:00:00+0000'],
      }),
    ),
    episode_description: Type.Optional(
      Type.String({
        description: 'HTML-formatted description of the episode',
        examples: ['<p>Episode description</p>'],
      }),
    ),
    episode_name: Type.Optional(
      Type.String({ description: 'Title of this episode of the program/show' }),
    ),
    hide_dj: Type.Optional(
      Type.Boolean({
        description: "Should the client application hide information about the playlist's DJ/host?",
        examples: [false],
      }),
    ),
    id: Type.Optional(Type.Integer({ examples: [219992] })),
    image: Type.Optional(
      Type.String({
        examples: ['https://spinitron.com/images/Show/44/4498/img_show-original.jpg'],
      }),
    ),
    persona_id: Type.Optional(Type.Integer({ examples: [2832] })),
    show_id: Type.Optional(Type.Integer({ examples: [4498] })),
    since: Type.Optional(
      Type.Integer({
        description: 'Since what year has the program/show existed?',
        examples: [1999],
      }),
    ),
    start: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'UTC datetime ISO-8601',
        examples: ['2018-03-30T13:00:00+0000'],
      }),
    ),
    timezone: Type.Optional(
      Type.String({ description: "Station's time zone", examples: ['America/Chicago'] }),
    ),
    title: Type.Optional(
      Type.String({ description: 'Program/show title', examples: ['Transworld Airwaves'] }),
    ),
    url: Type.Optional(
      Type.String({ description: 'URL to web site for the playlist or program/show' }),
    ),
  },
  { ref: 'Playlist' },
)

export type Playlist = Static<typeof PlaylistSchema>

export const ShowSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Object({
        personas: Type.Optional(Type.Array(LinkSchema)),
        playlists: Type.Optional(LinkSchema),
        self: Type.Optional(LinkSchema),
      }),
    ),
    category: Type.Optional(
      Type.String({ description: 'Program/show category', examples: ['Music'] }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'HTML-formatted description of the playlist or program/show',
        examples: [
          '<p>Since 2001, <strong>The High Voltage Circumcision</strong> show has delivered a full spectrum barrage of dark hard and experimental music from industrial to noise to idm to ebm to bizarre to audio collage often with a side of live guests, social consciousness, interviews, twisted humor, studio experiments and left turns.</p>',
        ],
      }),
    ),
    duration: Type.Optional(
      Type.Integer({ description: 'Duration in seconds', examples: [10800] }),
    ),
    end: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'UTC datetime ISO-8601',
        examples: ['2018-04-03T02:00:00+0000'],
      }),
    ),
    hide_dj: Type.Optional(
      Type.Boolean({
        description: "Should the client application hide information about the show's DJs/hosts?",
        examples: [false],
      }),
    ),
    id: Type.Optional(Type.Integer({ examples: [4498] })),
    image: Type.Optional(
      Type.String({
        examples: ['https://spinitron.com/images/Show/44/4498/img_show-original.jpg'],
      }),
    ),
    one_off: Type.Optional(
      Type.Boolean({
        description: 'Is the show a one-off in the schedule instead of repeating?',
        examples: [false],
      }),
    ),
    since: Type.Optional(
      Type.Integer({
        description: 'Since what year has the program/show existed?',
        examples: [2001],
      }),
    ),
    start: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'UTC datetime ISO-8601',
        examples: ['2018-04-02T23:00:00+0000'],
      }),
    ),
    timezone: Type.Optional(
      Type.String({ description: "Station's time zone", examples: ['America/Chicago'] }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'Program/show title',
        examples: ['Voidstar Productions’ High Voltage Circumcision Show'],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'URL to web site for the program/show',
        examples: ['https://spinitron.com/example/doesnt/exist'],
      }),
    ),
  },
  {
    ref: 'Show',
    description:
      'A `Show` object describes one occurrence of a radio program. A result set may contain multiple occurrences of the same show with difference `start` and `end` values.',
  },
)

export type Show = Static<typeof ShowSchema>

export const SpinSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Object({ playlist: Type.Optional(LinkSchema), self: Type.Optional(LinkSchema) }),
    ),
    artist: Type.Optional(Type.String({ examples: ['The Beatles'] })),
    'artist-custom': Type.Optional(
      Type.String({ description: "Station-specific custom field relating to the song's artist" }),
    ),
    'catalog-number': Type.Optional(
      Type.String({
        description: "Reference number in the record label's catalog",
        examples: ['5C 006-04982'],
      }),
    ),
    classical: Type.Optional(
      Type.Boolean({
        description: 'Is the track\'s metadata schema "classical" rather than "popular"?',
        examples: [false],
      }),
    ),
    composer: Type.Optional(Type.String({ examples: ['Lennon - McCartney'] })),
    conductor: Type.Optional(
      Type.String({
        description: 'For classical music, conducor of the ensemble',
        examples: ['Herbert von Karajan'],
      }),
    ),
    duration: Type.Optional(Type.Integer({ description: 'Duration in seconds', examples: [199] })),
    end: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'UTC datetime ISO-8601',
        examples: ['2018-03-30T13:10:25+0000'],
      }),
    ),
    ensemble: Type.Optional(
      Type.String({
        description: 'For classical music, orchestra, performing ensemble, choir, etc.',
        examples: ['Vienna Philharmonic Orchestra'],
      }),
    ),
    genre: Type.Optional(Type.String({ examples: ['Pop'] })),
    id: Type.Optional(Type.Integer({ examples: [8017277] })),
    image: Type.Optional(
      Type.String({
        description: 'Cover art',
        examples: [
          'https://is5-ssl.mzstatic.com/image/thumb/Music3/v4/ef/e8/67/efe8674e-467a-adfe-9f67-8d50860b4f1e/dj.sokyjuyt.jpg/170x170bb.jpg',
        ],
      }),
    ),
    isrc: Type.Optional(Type.String({ examples: ['GBAYE9901218'] })),
    iswc: Type.Optional(Type.String({ examples: ['T-010.434.166-3'] })),
    label: Type.Optional(
      Type.String({
        description: 'Record label, i.e. publisher of the sound recording',
        examples: ['Apple Records'],
      }),
    ),
    'label-custom': Type.Optional(
      Type.String({ description: 'Station-specific custom field relating to the record label' }),
    ),
    local: Type.Optional(
      Type.Boolean({ description: 'Is the artist local to the station?', examples: [false] }),
    ),
    medium: Type.Optional(
      Type.String({
        description: 'Media format in which the sound recording was reased',
        examples: ['7"'],
      }),
    ),
    new: Type.Optional(
      Type.Boolean({ description: 'Is this a recent release?', examples: [false] }),
    ),
    note: Type.Optional(
      Type.String({
        description: 'HTML-formatted DJ annotation of the spin, can include images etc.',
        examples: [
          'B-side of the <strong>original</strong> 7" vinyl in the station\'s collection.',
        ],
      }),
    ),
    performers: Type.Optional(
      Type.String({
        description: 'For classical music, featured performing artists, e.g. soloists',
        examples: ['Rohan DeSaram (cello), Marianne Schroeder (piano)'],
      }),
    ),
    playlist_id: Type.Optional(Type.Integer({ examples: [336722] })),
    release: Type.Optional(Type.String({ examples: ['All Together Now / Hey Bulldog'] })),
    'release-custom': Type.Optional(
      Type.String({ description: 'Station-specific custom field relating to the release' }),
    ),
    released: Type.Optional(
      Type.Integer({ description: 'Year of initial release', examples: [1972] }),
    ),
    request: Type.Optional(
      Type.Boolean({ description: 'Was the spin requested by a listener?', examples: [false] }),
    ),
    song: Type.Optional(
      Type.String({ description: 'Title of the song or track', examples: ['Hey Bulldog'] }),
    ),
    start: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'UTC datetime ISO-8601',
        examples: ['2018-03-30T13:07:08+0000'],
      }),
    ),
    timezone: Type.Optional(
      Type.String({ description: "Station's time zone", examples: ['America/Chicago'] }),
    ),
    upc: Type.Optional(
      Type.String({
        description: 'Universal Product Code of the release',
        examples: ['4006408126775'],
      }),
    ),
    va: Type.Optional(
      Type.Boolean({ description: 'Is it a "Various Artists" release?', examples: [false] }),
    ),
    work: Type.Optional(
      Type.String({
        description:
          'For classical music, the main compositional work the track (see `song` field) belongs to',
        examples: ['The Marriage of Figaro'],
      }),
    ),
  },
  { ref: 'Spin' },
)

export type Spin = Static<typeof SpinSchema>

export const ValidationErrorSchema = Type.Object(
  { field: Type.Optional(Type.String()), message: Type.Optional(Type.String()) },
  { ref: 'ValidationError' },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const ExpandParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 1,
          () => 'must be >= 1',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PageParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 1,
        () => 'must be >= 1',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)

export const AccessTokenSecurityScheme = { in: 'query', name: 'access-token', type: 'apiKey' }
export const HttpBearerSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
