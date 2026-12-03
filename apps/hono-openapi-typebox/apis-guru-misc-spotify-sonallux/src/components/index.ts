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

export const ExternalUrlObjectSchema = Type.Object(
  {
    spotify: Type.Optional(
      Type.String({
        description:
          'The [Spotify URL](/documentation/web-api/#spotify-uris-and-ids) for the object.\n',
      }),
    ),
  },
  { ref: 'ExternalUrlObject' },
)

export type ExternalUrlObject = Static<typeof ExternalUrlObjectSchema>

export const ImageObjectSchema = Type.Object(
  {
    height: Type.Union([
      Type.Integer({ description: 'The image height in pixels.\n', examples: [300] }),
      Type.Null(),
    ]),
    url: Type.String({
      description: 'The source URL of the image.\n',
      examples: ['https://i.scdn.co/image/ab67616d00001e02ff9ca10b55ce82ae553c8228\n'],
    }),
    width: Type.Union([
      Type.Integer({ description: 'The image width in pixels.\n', examples: [300] }),
      Type.Null(),
    ]),
  },
  { ref: 'ImageObject' },
)

export type ImageObject = Static<typeof ImageObjectSchema>

export const AlbumRestrictionObjectSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.Union([Type.Literal('market'), Type.Literal('product'), Type.Literal('explicit')], {
        description:
          "The reason for the restriction. Albums may be restricted if the content is not available in a given market, to the user's subscription type, or when the user's account is set to not play explicit content.\nAdditional reasons may be added in the future.\n",
      }),
    ),
  },
  { ref: 'AlbumRestrictionObject' },
)

export type AlbumRestrictionObject = Static<typeof AlbumRestrictionObjectSchema>

export const AlbumBaseSchema = Type.Object(
  {
    album_type: Type.Union(
      [Type.Literal('album'), Type.Literal('single'), Type.Literal('compilation')],
      { description: 'The type of the album.\n', examples: ['compilation'] },
    ),
    available_markets: Type.Array(Type.String(), {
      description:
        'The markets in which the album is available: [ISO 3166-1 alpha-2 country codes](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2). _**NOTE**: an album is considered available in a market when at least 1 of its tracks is available in that market._\n',
      examples: [['CA', 'BR', 'IT']],
    }),
    external_urls: ExternalUrlObjectSchema,
    href: Type.String({
      description: 'A link to the Web API endpoint providing full details of the album.\n',
    }),
    id: Type.String({
      description:
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the album.\n',
      examples: ['2up3OPMp9Tb4dAKM2erWXQ'],
    }),
    images: Type.Array(ImageObjectSchema, {
      description: 'The cover art for the album in various sizes, widest first.\n',
    }),
    name: Type.String({
      description:
        'The name of the album. In case of an album takedown, the value may be an empty string.\n',
    }),
    release_date: Type.String({
      description: 'The date the album was first released.\n',
      examples: ['1981-12'],
    }),
    release_date_precision: Type.Union(
      [Type.Literal('year'), Type.Literal('month'), Type.Literal('day')],
      {
        description: 'The precision with which `release_date` value is known.\n',
        examples: ['year'],
      },
    ),
    restrictions: Type.Optional(AlbumRestrictionObjectSchema),
    total_tracks: Type.Integer({
      description: 'The number of tracks in the album.',
      examples: [9],
    }),
    type: Type.Literal('album', { description: 'The object type.\n' }),
    uri: Type.String({
      description:
        'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the album.\n',
      examples: ['spotify:album:2up3OPMp9Tb4dAKM2erWXQ'],
    }),
  },
  { ref: 'AlbumBase' },
)

export type AlbumBase = Static<typeof AlbumBaseSchema>

export const SimplifiedArtistObjectSchema = Type.Object(
  {
    external_urls: Type.Optional(ExternalUrlObjectSchema),
    href: Type.Optional(
      Type.String({
        description: 'A link to the Web API endpoint providing full details of the artist.\n',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the artist.\n',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the artist.\n' })),
    type: Type.Optional(Type.Literal('artist', { description: 'The object type.\n' })),
    uri: Type.Optional(
      Type.String({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the artist.\n',
      }),
    ),
  },
  { ref: 'SimplifiedArtistObject' },
)

export type SimplifiedArtistObject = Static<typeof SimplifiedArtistObjectSchema>

export const CopyrightObjectSchema = Type.Object(
  {
    text: Type.Optional(Type.String({ description: 'The copyright text for this content.\n' })),
    type: Type.Optional(
      Type.String({
        description:
          'The type of copyright: `C` = the copyright, `P` = the sound recording (performance) copyright.\n',
      }),
    ),
  },
  { ref: 'CopyrightObject' },
)

export type CopyrightObject = Static<typeof CopyrightObjectSchema>

export const ExternalIdObjectSchema = Type.Object(
  {
    ean: Type.Optional(
      Type.String({
        description:
          '[International Article Number](http://en.wikipedia.org/wiki/International_Article_Number_%28EAN%29)\n',
      }),
    ),
    isrc: Type.Optional(
      Type.String({
        description:
          '[International Standard Recording Code](http://en.wikipedia.org/wiki/International_Standard_Recording_Code)\n',
      }),
    ),
    upc: Type.Optional(
      Type.String({
        description:
          '[Universal Product Code](http://en.wikipedia.org/wiki/Universal_Product_Code)\n',
      }),
    ),
  },
  { ref: 'ExternalIdObject' },
)

export type ExternalIdObject = Static<typeof ExternalIdObjectSchema>

export const PagingObjectSchema = Type.Object(
  {
    href: Type.String({
      description: 'A link to the Web API endpoint returning the full result of the request\n',
      examples: ['https://api.spotify.com/v1/me/shows?offset=0&limit=20\n'],
    }),
    limit: Type.Integer({
      description:
        'The maximum number of items in the response (as set in the query or by default).\n',
      examples: [20],
    }),
    next: Type.Union([
      Type.String({
        description: 'URL to the next page of items. ( `null` if none)\n',
        examples: ['https://api.spotify.com/v1/me/shows?offset=1&limit=1'],
      }),
      Type.Null(),
    ]),
    offset: Type.Integer({
      description: 'The offset of the items returned (as set in the query or by default)\n',
      examples: [0],
    }),
    previous: Type.Union([
      Type.String({
        description: 'URL to the previous page of items. ( `null` if none)\n',
        examples: ['https://api.spotify.com/v1/me/shows?offset=1&limit=1'],
      }),
      Type.Null(),
    ]),
    total: Type.Integer({
      description: 'The total number of items available to return.\n',
      examples: [4],
    }),
    items: Type.Unknown(),
  },
  { ref: 'PagingObject' },
)

export type PagingObject = Static<typeof PagingObjectSchema>

export const LinkedTrackObjectSchema = Type.Object(
  {
    external_urls: Type.Optional(ExternalUrlObjectSchema),
    href: Type.Optional(
      Type.String({
        description: 'A link to the Web API endpoint providing full details of the track.\n',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the track.\n',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'The object type: "track".\n' })),
    uri: Type.Optional(
      Type.String({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the track.\n',
      }),
    ),
  },
  { ref: 'LinkedTrackObject' },
)

export type LinkedTrackObject = Static<typeof LinkedTrackObjectSchema>

export const TrackRestrictionObjectSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.String({
        description:
          "The reason for the restriction. Supported values:\n- `market` - The content item is not available in the given market.\n- `product` - The content item is not available for the user's subscription type.\n- `explicit` - The content item is explicit and the user's account is set to not play explicit content.\n\nAdditional reasons may be added in the future.\n**Note**: If you use this field, make sure that your application safely handles unknown values.\n",
      }),
    ),
  },
  { ref: 'TrackRestrictionObject' },
)

export type TrackRestrictionObject = Static<typeof TrackRestrictionObjectSchema>

export const SimplifiedTrackObjectSchema = Type.Object(
  {
    artists: Type.Optional(
      Type.Array(SimplifiedArtistObjectSchema, {
        description:
          'The artists who performed the track. Each artist object includes a link in `href` to more detailed information about the artist.',
      }),
    ),
    available_markets: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of the countries in which the track can be played, identified by their [ISO 3166-1 alpha-2](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.\n',
      }),
    ),
    disc_number: Type.Optional(
      Type.Integer({
        description:
          'The disc number (usually `1` unless the album consists of more than one disc).',
      }),
    ),
    duration_ms: Type.Optional(Type.Integer({ description: 'The track length in milliseconds.' })),
    explicit: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not the track has explicit lyrics ( `true` = yes it does; `false` = no it does not OR unknown).',
      }),
    ),
    external_urls: Type.Optional(ExternalUrlObjectSchema),
    href: Type.Optional(
      Type.String({
        description: 'A link to the Web API endpoint providing full details of the track.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the track.\n',
      }),
    ),
    is_local: Type.Optional(
      Type.Boolean({ description: 'Whether or not the track is from a local file.\n' }),
    ),
    is_playable: Type.Optional(
      Type.Boolean({
        description:
          'Part of the response when [Track Relinking](/documentation/general/guides/track-relinking-guide/) is applied. If `true`, the track is playable in the given market. Otherwise `false`.\n',
      }),
    ),
    linked_from: Type.Optional(LinkedTrackObjectSchema),
    name: Type.Optional(Type.String({ description: 'The name of the track.' })),
    preview_url: Type.Optional(
      Type.String({ description: 'A URL to a 30 second preview (MP3 format) of the track.\n' }),
    ),
    restrictions: Type.Optional(TrackRestrictionObjectSchema),
    track_number: Type.Optional(
      Type.Integer({
        description:
          'The number of the track. If an album has several discs, the track number is the number on the specified disc.\n',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'The object type: "track".\n' })),
    uri: Type.Optional(
      Type.String({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the track.\n',
      }),
    ),
  },
  { ref: 'SimplifiedTrackObject' },
)

export type SimplifiedTrackObject = Static<typeof SimplifiedTrackObjectSchema>

export const PagingSimplifiedTrackObjectSchema = Type.Intersect(
  [
    PagingObjectSchema,
    Type.Object({ items: Type.Optional(Type.Array(SimplifiedTrackObjectSchema)) }),
  ],
  { ref: 'PagingSimplifiedTrackObject' },
)

export type PagingSimplifiedTrackObject = Static<typeof PagingSimplifiedTrackObjectSchema>

export const AlbumObjectSchema = Type.Intersect(
  [
    AlbumBaseSchema,
    Type.Object({
      artists: Type.Optional(
        Type.Array(SimplifiedArtistObjectSchema, {
          description:
            'The artists of the album. Each artist object includes a link in `href` to more detailed information about the artist.\n',
        }),
      ),
      copyrights: Type.Optional(
        Type.Array(CopyrightObjectSchema, {
          description: 'The copyright statements of the album.',
        }),
      ),
      external_ids: Type.Optional(ExternalIdObjectSchema),
      genres: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'A list of the genres used to classify the album. (If not yet classified, the array is empty.)',
        }),
      ),
      label: Type.Optional(Type.String({ description: 'The label for the album.' })),
      popularity: Type.Optional(
        Type.Integer({
          description:
            "The popularity of the album, with 100 being the most popular. The popularity is calculated from the popularity of the album's individual tracks.",
        }),
      ),
      tracks: Type.Optional(PagingSimplifiedTrackObjectSchema),
    }),
  ],
  { ref: 'AlbumObject' },
)

export type AlbumObject = Static<typeof AlbumObjectSchema>

export const FollowersObjectSchema = Type.Object(
  {
    href: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'This will always be set to null, as the Web API does not support it at the moment.\n',
        }),
        Type.Null(),
      ]),
    ),
    total: Type.Optional(Type.Integer({ description: 'The total number of followers.\n' })),
  },
  { ref: 'FollowersObject' },
)

export type FollowersObject = Static<typeof FollowersObjectSchema>

export const ArtistObjectSchema = Type.Object(
  {
    external_urls: Type.Optional(ExternalUrlObjectSchema),
    followers: Type.Optional(FollowersObjectSchema),
    genres: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of the genres the artist is associated with. If not yet classified, the array is empty.\n',
        examples: [['Prog rock', 'Grunge']],
      }),
    ),
    href: Type.Optional(
      Type.String({
        description: 'A link to the Web API endpoint providing full details of the artist.\n',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the artist.\n',
      }),
    ),
    images: Type.Optional(
      Type.Array(ImageObjectSchema, {
        description: 'Images of the artist in various sizes, widest first.\n',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the artist.\n' })),
    popularity: Type.Optional(
      Type.Integer({
        description:
          "The popularity of the artist. The value will be between 0 and 100, with 100 being the most popular. The artist's popularity is calculated from the popularity of all the artist's tracks.\n",
      }),
    ),
    type: Type.Optional(Type.Literal('artist', { description: 'The object type.\n' })),
    uri: Type.Optional(
      Type.String({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the artist.\n',
      }),
    ),
  },
  { ref: 'ArtistObject' },
)

export type ArtistObject = Static<typeof ArtistObjectSchema>

export const TimeIntervalObjectSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description: 'The confidence, from 0.0 to 1.0, of the reliability of the interval.',
        examples: [0.925],
      }),
    ),
    duration: Type.Optional(
      Type.Number({
        description: 'The duration (in seconds) of the time interval.',
        examples: [2.18749],
      }),
    ),
    start: Type.Optional(
      Type.Number({
        description: 'The starting point (in seconds) of the time interval.',
        examples: [0.49567],
      }),
    ),
  },
  { ref: 'TimeIntervalObject' },
)

export type TimeIntervalObject = Static<typeof TimeIntervalObjectSchema>

export const TimeSignatureSchema = Type.Integer({
  ref: 'TimeSignature',
  minimum: 3,
  maximum: 7,
  description:
    'An estimated time signature. The time signature (meter) is a notational convention to specify how many beats are in each bar (or measure). The time signature ranges from 3 to 7 indicating time signatures of "3/4", to "7/4".',
  examples: [4],
})

export type TimeSignature = Static<typeof TimeSignatureSchema>

export const SectionObjectSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description:
          'The confidence, from 0.0 to 1.0, of the reliability of the section\'s "designation".',
        examples: [1],
      }),
    ),
    duration: Type.Optional(
      Type.Number({
        description: 'The duration (in seconds) of the section.',
        examples: [6.97092],
      }),
    ),
    key: Type.Optional(
      Type.Integer({
        description:
          'The estimated overall key of the section. The values in this field ranging from 0 to 11 mapping to pitches using standard Pitch Class notation (E.g. 0 = C, 1 = C♯/D♭, 2 = D, and so on). If no key was detected, the value is -1.',
        examples: [9],
      }),
    ),
    key_confidence: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description:
          'The confidence, from 0.0 to 1.0, of the reliability of the key. Songs with many key changes may correspond to low values in this field.',
        examples: [0.297],
      }),
    ),
    loudness: Type.Optional(
      Type.Number({
        description:
          'The overall loudness of the section in decibels (dB). Loudness values are useful for comparing relative loudness of sections within tracks.',
        examples: [-14.938],
      }),
    ),
    mode: Type.Optional(
      Type.Union([Type.Literal(-1), Type.Literal(0), Type.Literal(1)], {
        description:
          'Indicates the modality (major or minor) of a section, the type of scale from which its melodic content is derived. This field will contain a 0 for "minor", a 1 for "major", or a -1 for no result. Note that the major key (e.g. C major) could more likely be confused with the minor key at 3 semitones lower (e.g. A minor) as both keys carry the same pitches.',
      }),
    ),
    mode_confidence: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description: 'The confidence, from 0.0 to 1.0, of the reliability of the `mode`.',
        examples: [0.471],
      }),
    ),
    start: Type.Optional(
      Type.Number({
        description: 'The starting point (in seconds) of the section.',
        examples: [0],
      }),
    ),
    tempo: Type.Optional(
      Type.Number({
        description:
          'The overall estimated tempo of the section in beats per minute (BPM). In musical terminology, tempo is the speed or pace of a given piece and derives directly from the average beat duration.',
        examples: [113.178],
      }),
    ),
    tempo_confidence: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description:
          "The confidence, from 0.0 to 1.0, of the reliability of the tempo. Some tracks contain tempo changes or sounds which don't contain tempo (like pure speech) which would correspond to a low value in this field.",
        examples: [0.647],
      }),
    ),
    time_signature: Type.Optional(TimeSignatureSchema),
    time_signature_confidence: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description:
          'The confidence, from 0.0 to 1.0, of the reliability of the `time_signature`. Sections with time signature changes may correspond to low values in this field.',
        examples: [1],
      }),
    ),
  },
  { ref: 'SectionObject' },
)

export type SectionObject = Static<typeof SectionObjectSchema>

export const SegmentObjectSchema = Type.Object(
  {
    confidence: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description:
          'The confidence, from 0.0 to 1.0, of the reliability of the segmentation. Segments of the song which are difficult to logically segment (e.g: noise) may correspond to low values in this field.\n',
        examples: [0.435],
      }),
    ),
    duration: Type.Optional(
      Type.Number({
        description: 'The duration (in seconds) of the segment.',
        examples: [0.19891],
      }),
    ),
    loudness_end: Type.Optional(
      Type.Number({
        description:
          'The offset loudness of the segment in decibels (dB). This value should be equivalent to the loudness_start of the following segment.',
        examples: [0],
      }),
    ),
    loudness_max: Type.Optional(
      Type.Number({
        description:
          'The peak loudness of the segment in decibels (dB). Combined with `loudness_start` and `loudness_max_time`, these components can be used to describe the "attack" of the segment.',
        examples: [-14.25],
      }),
    ),
    loudness_max_time: Type.Optional(
      Type.Number({
        description:
          'The segment-relative offset of the segment peak loudness in seconds. Combined with `loudness_start` and `loudness_max`, these components can be used to desctibe the "attack" of the segment.',
        examples: [0.07305],
      }),
    ),
    loudness_start: Type.Optional(
      Type.Number({
        description:
          'The onset loudness of the segment in decibels (dB). Combined with `loudness_max` and `loudness_max_time`, these components can be used to describe the "attack" of the segment.',
        examples: [-23.053],
      }),
    ),
    pitches: Type.Optional(
      Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
        description:
          'Pitch content is given by a “chroma” vector, corresponding to the 12 pitch classes C, C#, D to B, with values ranging from 0 to 1 that describe the relative dominance of every pitch in the chromatic scale. For example a C Major chord would likely be represented by large values of C, E and G (i.e. classes 0, 4, and 7).\n\nVectors are normalized to 1 by their strongest dimension, therefore noisy sounds are likely represented by values that are all close to 1, while pure tones are described by one value at 1 (the pitch) and others near 0.\nAs can be seen below, the 12 vector indices are a combination of low-power spectrum values at their respective pitch frequencies.\n![pitch vector](https://developer.spotify.com/assets/audio/Pitch_vector.png)\n',
        examples: [[0.212, 0.141, 0.294]],
      }),
    ),
    start: Type.Optional(
      Type.Number({
        description: 'The starting point (in seconds) of the segment.',
        examples: [0.70154],
      }),
    ),
    timbre: Type.Optional(
      Type.Array(Type.Number(), {
        description:
          'Timbre is the quality of a musical note or sound that distinguishes different types of musical instruments, or voices. It is a complex notion also referred to as sound color, texture, or tone quality, and is derived from the shape of a segment’s spectro-temporal surface, independently of pitch and loudness. The timbre feature is a vector that includes 12 unbounded values roughly centered around 0. Those values are high level abstractions of the spectral surface, ordered by degree of importance.\n\nFor completeness however, the first dimension represents the average loudness of the segment; second emphasizes brightness; third is more closely correlated to the flatness of a sound; fourth to sounds with a stronger attack; etc. See an image below representing the 12 basis functions (i.e. template segments).\n![timbre basis functions](https://developer.spotify.com/assets/audio/Timbre_basis_functions.png)\n\nThe actual timbre of the segment is best described as a linear combination of these 12 basis functions weighted by the coefficient values: timbre = c1 x b1 + c2 x b2 + ... + c12 x b12, where c1 to c12 represent the 12 coefficients and b1 to b12 the 12 basis functions as displayed below. Timbre vectors are best used in comparison with each other.\n',
        examples: [[42.115, 64.373, -0.233]],
      }),
    ),
  },
  { ref: 'SegmentObject' },
)

export type SegmentObject = Static<typeof SegmentObjectSchema>

export const KeySchema = Type.Integer({
  ref: 'Key',
  minimum: -1,
  maximum: 11,
  description:
    'The key the track is in. Integers map to pitches using standard [Pitch Class notation](https://en.wikipedia.org/wiki/Pitch_class). E.g. 0 = C, 1 = C♯/D♭, 2 = D, and so on. If no key was detected, the value is -1.\n',
  examples: [9],
})

export type Key = Static<typeof KeySchema>

export const LoudnessSchema = Type.Number({
  ref: 'Loudness',
  description:
    'The overall loudness of a track in decibels (dB). Loudness values are averaged across the entire track and are useful for comparing relative loudness of tracks. Loudness is the quality of a sound that is the primary psychological correlate of physical strength (amplitude). Values typically range between -60 and 0 db.\n',
  examples: [-5.883],
})

export type Loudness = Static<typeof LoudnessSchema>

export const ModeSchema = Type.Integer({
  ref: 'Mode',
  description:
    'Mode indicates the modality (major or minor) of a track, the type of scale from which its melodic content is derived. Major is represented by 1 and minor is 0.\n',
  examples: [0],
})

export type Mode = Static<typeof ModeSchema>

export const TempoSchema = Type.Number({
  ref: 'Tempo',
  description:
    'The overall estimated tempo of a track in beats per minute (BPM). In musical terminology, tempo is the speed or pace of a given piece and derives directly from the average beat duration.\n',
  examples: [118.211],
})

export type Tempo = Static<typeof TempoSchema>

export const AudioAnalysisObjectSchema = Type.Object(
  {
    bars: Type.Optional(
      Type.Array(TimeIntervalObjectSchema, {
        description:
          'The time intervals of the bars throughout the track. A bar (or measure) is a segment of time defined as a given number of beats.',
      }),
    ),
    beats: Type.Optional(
      Type.Array(TimeIntervalObjectSchema, {
        description:
          'The time intervals of beats throughout the track. A beat is the basic time unit of a piece of music; for example, each tick of a metronome. Beats are typically multiples of tatums.',
      }),
    ),
    meta: Type.Optional(
      Type.Object({
        analysis_time: Type.Optional(
          Type.Number({
            description: 'The amount of time taken to analyze this track.',
            examples: [6.93906],
          }),
        ),
        analyzer_version: Type.Optional(
          Type.String({
            description: 'The version of the Analyzer used to analyze this track.',
            examples: ['4.0.0'],
          }),
        ),
        detailed_status: Type.Optional(
          Type.String({
            description:
              'A detailed status code for this track. If analysis data is missing, this code may explain why.',
            examples: ['OK'],
          }),
        ),
        input_process: Type.Optional(
          Type.String({
            description: "The method used to read the track's audio data.",
            examples: ['libvorbisfile L+R 44100->22050'],
          }),
        ),
        platform: Type.Optional(
          Type.String({
            description: "The platform used to read the track's audio data.",
            examples: ['Linux'],
          }),
        ),
        status_code: Type.Optional(
          Type.Integer({
            description:
              'The return code of the analyzer process. 0 if successful, 1 if any errors occurred.',
            examples: [0],
          }),
        ),
        timestamp: Type.Optional(
          Type.Integer({
            description: 'The Unix timestamp (in seconds) at which this track was analyzed.',
            examples: [1495193577],
          }),
        ),
      }),
    ),
    sections: Type.Optional(
      Type.Array(SectionObjectSchema, {
        description:
          'Sections are defined by large variations in rhythm or timbre, e.g. chorus, verse, bridge, guitar solo, etc. Each section contains its own descriptions of tempo, key, mode, time_signature, and loudness.',
      }),
    ),
    segments: Type.Optional(
      Type.Array(SegmentObjectSchema, {
        description: 'Each segment contains a roughly conisistent sound throughout its duration.',
      }),
    ),
    tatums: Type.Optional(
      Type.Array(TimeIntervalObjectSchema, {
        description:
          'A tatum represents the lowest regular pulse train that a listener intuitively infers from the timing of perceived musical events (segments).',
      }),
    ),
    track: Type.Optional(
      Type.Object({
        analysis_channels: Type.Optional(
          Type.Integer({
            description:
              'The number of channels used for analysis. If 1, all channels are summed together to mono before analysis.',
            examples: [1],
          }),
        ),
        analysis_sample_rate: Type.Optional(
          Type.Integer({
            description:
              'The sample rate used to decode and analyze this track. May differ from the actual sample rate of this track available on Spotify.',
            examples: [22050],
          }),
        ),
        code_version: Type.Optional(
          Type.Number({
            description:
              'A version number for the Echo Nest Musical Fingerprint format used in the codestring field.',
            examples: [3.15],
          }),
        ),
        codestring: Type.Optional(
          Type.String({
            description:
              'An [Echo Nest Musical Fingerprint (ENMFP)](https://academiccommons.columbia.edu/doi/10.7916/D8Q248M4) codestring for this track.',
          }),
        ),
        duration: Type.Optional(
          Type.Number({ description: 'Length of the track in seconds.', examples: [207.95985] }),
        ),
        echoprint_version: Type.Optional(
          Type.Number({
            description:
              'A version number for the EchoPrint format used in the echoprintstring field.',
            examples: [4.15],
          }),
        ),
        echoprintstring: Type.Optional(
          Type.String({
            description:
              'An [EchoPrint](https://github.com/spotify/echoprint-codegen) codestring for this track.',
          }),
        ),
        end_of_fade_in: Type.Optional(
          Type.Number({
            description:
              "The time, in seconds, at which the track's fade-in period ends. If the track has no fade-in, this will be 0.0.",
            examples: [0],
          }),
        ),
        key: Type.Optional(KeySchema),
        key_confidence: Type.Optional(
          Type.Number({
            minimum: 0,
            maximum: 1,
            description: 'The confidence, from 0.0 to 1.0, of the reliability of the `key`.',
            examples: [0.408],
          }),
        ),
        loudness: Type.Optional(LoudnessSchema),
        mode: Type.Optional(ModeSchema),
        mode_confidence: Type.Optional(
          Type.Number({
            minimum: 0,
            maximum: 1,
            description: 'The confidence, from 0.0 to 1.0, of the reliability of the `mode`.',
            examples: [0.485],
          }),
        ),
        num_samples: Type.Optional(
          Type.Integer({
            description:
              'The exact number of audio samples analyzed from this track. See also `analysis_sample_rate`.',
            examples: [4585515],
          }),
        ),
        offset_seconds: Type.Optional(
          Type.Integer({
            description:
              'An offset to the start of the region of the track that was analyzed. (As the entire track is analyzed, this should always be 0.)',
            examples: [0],
          }),
        ),
        rhythm_version: Type.Optional(
          Type.Number({
            description: 'A version number for the Rhythmstring used in the rhythmstring field.',
            examples: [1],
          }),
        ),
        rhythmstring: Type.Optional(
          Type.String({
            description:
              'A Rhythmstring for this track. The format of this string is similar to the Synchstring.',
          }),
        ),
        sample_md5: Type.Optional(
          Type.String({ description: 'This field will always contain the empty string.' }),
        ),
        start_of_fade_out: Type.Optional(
          Type.Number({
            description:
              "The time, in seconds, at which the track's fade-out period starts. If the track has no fade-out, this should match the track's length.",
            examples: [201.13705],
          }),
        ),
        synch_version: Type.Optional(
          Type.Number({
            description: 'A version number for the Synchstring used in the synchstring field.',
            examples: [1],
          }),
        ),
        synchstring: Type.Optional(
          Type.String({
            description: 'A [Synchstring](https://github.com/echonest/synchdata) for this track.',
          }),
        ),
        tempo: Type.Optional(TempoSchema),
        tempo_confidence: Type.Optional(
          Type.Number({
            minimum: 0,
            maximum: 1,
            description: 'The confidence, from 0.0 to 1.0, of the reliability of the `tempo`.',
            examples: [0.73],
          }),
        ),
        time_signature: Type.Optional(TimeSignatureSchema),
        time_signature_confidence: Type.Optional(
          Type.Number({
            minimum: 0,
            maximum: 1,
            description:
              'The confidence, from 0.0 to 1.0, of the reliability of the `time_signature`.',
            examples: [0.994],
          }),
        ),
        window_seconds: Type.Optional(
          Type.Integer({
            description:
              'The length of the region of the track was analyzed, if a subset of the track was analyzed. (As the entire track is analyzed, this should always be 0.)',
            examples: [0],
          }),
        ),
      }),
    ),
  },
  { ref: 'AudioAnalysisObject' },
)

export type AudioAnalysisObject = Static<typeof AudioAnalysisObjectSchema>

export const AudioFeaturesObjectSchema = Type.Object(
  {
    acousticness: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description:
          'A confidence measure from 0.0 to 1.0 of whether the track is acoustic. 1.0 represents high confidence the track is acoustic.\n',
        examples: [0.00242],
      }),
    ),
    analysis_url: Type.Optional(
      Type.String({
        description:
          'A URL to access the full audio analysis of this track. An access token is required to access this data.\n',
        examples: ['https://api.spotify.com/v1/audio-analysis/2takcwOaAZWiXQijPHIx7B\n'],
      }),
    ),
    danceability: Type.Optional(
      Type.Number({
        description:
          'Danceability describes how suitable a track is for dancing based on a combination of musical elements including tempo, rhythm stability, beat strength, and overall regularity. A value of 0.0 is least danceable and 1.0 is most danceable.\n',
        examples: [0.585],
      }),
    ),
    duration_ms: Type.Optional(
      Type.Integer({
        description: 'The duration of the track in milliseconds.\n',
        examples: [237040],
      }),
    ),
    energy: Type.Optional(
      Type.Number({
        description:
          'Energy is a measure from 0.0 to 1.0 and represents a perceptual measure of intensity and activity. Typically, energetic tracks feel fast, loud, and noisy. For example, death metal has high energy, while a Bach prelude scores low on the scale. Perceptual features contributing to this attribute include dynamic range, perceived loudness, timbre, onset rate, and general entropy.\n',
        examples: [0.842],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The Spotify ID for the track.\n',
        examples: ['2takcwOaAZWiXQijPHIx7B'],
      }),
    ),
    instrumentalness: Type.Optional(
      Type.Number({
        description:
          'Predicts whether a track contains no vocals. "Ooh" and "aah" sounds are treated as instrumental in this context. Rap or spoken word tracks are clearly "vocal". The closer the instrumentalness value is to 1.0, the greater likelihood the track contains no vocal content. Values above 0.5 are intended to represent instrumental tracks, but confidence is higher as the value approaches 1.0.\n',
        examples: [0.00686],
      }),
    ),
    key: Type.Optional(KeySchema),
    liveness: Type.Optional(
      Type.Number({
        description:
          'Detects the presence of an audience in the recording. Higher liveness values represent an increased probability that the track was performed live. A value above 0.8 provides strong likelihood that the track is live.\n',
        examples: [0.0866],
      }),
    ),
    loudness: Type.Optional(LoudnessSchema),
    mode: Type.Optional(ModeSchema),
    speechiness: Type.Optional(
      Type.Number({
        description:
          'Speechiness detects the presence of spoken words in a track. The more exclusively speech-like the recording (e.g. talk show, audio book, poetry), the closer to 1.0 the attribute value. Values above 0.66 describe tracks that are probably made entirely of spoken words. Values between 0.33 and 0.66 describe tracks that may contain both music and speech, either in sections or layered, including such cases as rap music. Values below 0.33 most likely represent music and other non-speech-like tracks.\n',
        examples: [0.0556],
      }),
    ),
    tempo: Type.Optional(TempoSchema),
    time_signature: Type.Optional(TimeSignatureSchema),
    track_href: Type.Optional(
      Type.String({
        description: 'A link to the Web API endpoint providing full details of the track.\n',
        examples: ['https://api.spotify.com/v1/tracks/2takcwOaAZWiXQijPHIx7B\n'],
      }),
    ),
    type: Type.Optional(Type.Literal('audio_features', { description: 'The object type.\n' })),
    uri: Type.Optional(
      Type.String({
        description: 'The Spotify URI for the track.\n',
        examples: ['spotify:track:2takcwOaAZWiXQijPHIx7B'],
      }),
    ),
    valence: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description:
          'A measure from 0.0 to 1.0 describing the musical positiveness conveyed by a track. Tracks with high valence sound more positive (e.g. happy, cheerful, euphoric), while tracks with low valence sound more negative (e.g. sad, depressed, angry).\n',
        examples: [0.428],
      }),
    ),
  },
  { ref: 'AudioFeaturesObject' },
)

export type AudioFeaturesObject = Static<typeof AudioFeaturesObjectSchema>

export const AuthorObjectSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'The name of the author.\n' })) },
  { ref: 'AuthorObject' },
)

export type AuthorObject = Static<typeof AuthorObjectSchema>

export const NarratorObjectSchema = Type.Object(
  { name: Type.Optional(Type.String({ description: 'The name of the Narrator.\n' })) },
  { ref: 'NarratorObject' },
)

export type NarratorObject = Static<typeof NarratorObjectSchema>

export const AudiobookBaseSchema = Type.Object(
  {
    authors: Type.Array(AuthorObjectSchema, { description: 'The author(s) for the audiobook.\n' }),
    available_markets: Type.Array(Type.String(), {
      description:
        'A list of the countries in which the audiobook can be played, identified by their [ISO 3166-1 alpha-2](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.\n',
    }),
    copyrights: Type.Array(CopyrightObjectSchema, {
      description: 'The copyright statements of the audiobook.\n',
    }),
    description: Type.String({
      description:
        'A description of the audiobook. HTML tags are stripped away from this field, use `html_description` field in case HTML tags are needed.\n',
    }),
    edition: Type.Optional(
      Type.String({ description: 'The edition of the audiobook.\n', examples: ['Unabridged'] }),
    ),
    explicit: Type.Boolean({
      description:
        'Whether or not the audiobook has explicit content (true = yes it does; false = no it does not OR unknown).\n',
    }),
    external_urls: ExternalUrlObjectSchema,
    href: Type.String({
      description: 'A link to the Web API endpoint providing full details of the audiobook.\n',
    }),
    html_description: Type.String({
      description: 'A description of the audiobook. This field may contain HTML tags.\n',
    }),
    id: Type.String({
      description:
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the audiobook.\n',
    }),
    images: Type.Array(ImageObjectSchema, {
      description: 'The cover art for the audiobook in various sizes, widest first.\n',
    }),
    languages: Type.Array(Type.String(), {
      description:
        'A list of the languages used in the audiobook, identified by their [ISO 639](https://en.wikipedia.org/wiki/ISO_639) code.\n',
    }),
    media_type: Type.String({ description: 'The media type of the audiobook.\n' }),
    name: Type.String({ description: 'The name of the audiobook.\n' }),
    narrators: Type.Array(NarratorObjectSchema, {
      description: 'The narrator(s) for the audiobook.\n',
    }),
    publisher: Type.String({ description: 'The publisher of the audiobook.\n' }),
    total_chapters: Type.Integer({ description: 'The number of chapters in this audiobook.\n' }),
    type: Type.Literal('audiobook', { description: 'The object type.\n' }),
    uri: Type.String({
      description:
        'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the audiobook.\n',
    }),
  },
  { ref: 'AudiobookBase' },
)

export type AudiobookBase = Static<typeof AudiobookBaseSchema>

export const ChapterRestrictionObjectSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.String({
        description:
          "The reason for the restriction. Supported values:\n- `market` - The content item is not available in the given market.\n- `product` - The content item is not available for the user's subscription type.\n- `explicit` - The content item is explicit and the user's account is set to not play explicit content.\n- `payment_required` - Payment is required to play the content item.\n\nAdditional reasons may be added in the future.\n**Note**: If you use this field, make sure that your application safely handles unknown values.\n",
      }),
    ),
  },
  { ref: 'ChapterRestrictionObject' },
)

export type ChapterRestrictionObject = Static<typeof ChapterRestrictionObjectSchema>

export const ResumePointObjectSchema = Type.Object(
  {
    fully_played: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the episode has been fully played by the user.\n',
      }),
    ),
    resume_position_ms: Type.Optional(
      Type.Integer({
        description: "The user's most recent position in the episode in milliseconds.\n",
      }),
    ),
  },
  { ref: 'ResumePointObject' },
)

export type ResumePointObject = Static<typeof ResumePointObjectSchema>

export const ChapterBaseSchema = Type.Object(
  {
    audio_preview_url: Type.String({
      description:
        'A URL to a 30 second preview (MP3 format) of the episode. `null` if not available.\n',
      examples: ['https://p.scdn.co/mp3-preview/2f37da1d4221f40b9d1a98cd191f4d6f1646ad17'],
    }),
    available_markets: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of the countries in which the chapter can be played, identified by their [ISO 3166-1 alpha-2](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.\n',
      }),
    ),
    chapter_number: Type.Integer({ description: 'The number of the chapter\n', examples: [1] }),
    description: Type.String({
      description:
        'A description of the episode. HTML tags are stripped away from this field, use `html_description` field in case HTML tags are needed.\n',
      examples: [
        'A Spotify podcast sharing fresh insights on important topics of the moment—in a way only Spotify can. You’ll hear from experts in the music, podcast and tech industries as we discover and uncover stories about our work and the world around us.\n',
      ],
    }),
    duration_ms: Type.Integer({
      description: 'The episode length in milliseconds.\n',
      examples: [1686230],
    }),
    explicit: Type.Boolean({
      description:
        'Whether or not the episode has explicit content (true = yes it does; false = no it does not OR unknown).\n',
    }),
    external_urls: ExternalUrlObjectSchema,
    href: Type.String({
      description: 'A link to the Web API endpoint providing full details of the episode.\n',
      examples: ['https://api.spotify.com/v1/episodes/5Xt5DXGzch68nYYamXrNxZ'],
    }),
    html_description: Type.String({
      description: 'A description of the episode. This field may contain HTML tags.\n',
      examples: [
        '<p>A Spotify podcast sharing fresh insights on important topics of the moment—in a way only Spotify can. You’ll hear from experts in the music, podcast and tech industries as we discover and uncover stories about our work and the world around us.</p>\n',
      ],
    }),
    id: Type.String({
      description:
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the episode.\n',
      examples: ['5Xt5DXGzch68nYYamXrNxZ'],
    }),
    images: Type.Array(ImageObjectSchema, {
      description: 'The cover art for the episode in various sizes, widest first.\n',
    }),
    is_playable: Type.Boolean({
      description: 'True if the episode is playable in the given market. Otherwise false.\n',
    }),
    languages: Type.Array(Type.String(), {
      description:
        'A list of the languages used in the episode, identified by their [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639) code.\n',
      examples: [['fr', 'en']],
    }),
    name: Type.String({
      description: 'The name of the episode.\n',
      examples: ['Starting Your Own Podcast: Tips, Tricks, and Advice From Anchor Creators\n'],
    }),
    release_date: Type.String({
      description:
        'The date the episode was first released, for example `"1981-12-15"`. Depending on the precision, it might be shown as `"1981"` or `"1981-12"`.\n',
      examples: ['1981-12-15'],
    }),
    release_date_precision: Type.Union(
      [Type.Literal('year'), Type.Literal('month'), Type.Literal('day')],
      {
        description: 'The precision with which `release_date` value is known.\n',
        examples: ['day'],
      },
    ),
    restrictions: Type.Optional(ChapterRestrictionObjectSchema),
    resume_point: ResumePointObjectSchema,
    type: Type.Literal('episode', { description: 'The object type.\n' }),
    uri: Type.String({
      description:
        'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the episode.\n',
      examples: ['spotify:episode:0zLhl3WsOCQHbe1BPTiHgr'],
    }),
  },
  { ref: 'ChapterBase' },
)

export type ChapterBase = Static<typeof ChapterBaseSchema>

export const SimplifiedChapterObjectSchema = ChapterBaseSchema

export type SimplifiedChapterObject = Static<typeof SimplifiedChapterObjectSchema>

export const PagingSimplifiedChapterObjectSchema = Type.Intersect(
  [
    PagingObjectSchema,
    Type.Object({ items: Type.Optional(Type.Array(SimplifiedChapterObjectSchema)) }),
  ],
  { ref: 'PagingSimplifiedChapterObject' },
)

export type PagingSimplifiedChapterObject = Static<typeof PagingSimplifiedChapterObjectSchema>

export const AudiobookObjectSchema = Type.Intersect(
  [AudiobookBaseSchema, Type.Object({ chapters: PagingSimplifiedChapterObjectSchema })],
  { ref: 'AudiobookObject' },
)

export type AudiobookObject = Static<typeof AudiobookObjectSchema>

export const CategoryObjectSchema = Type.Object(
  {
    href: Type.String({
      description: 'A link to the Web API endpoint returning full details of the category.\n',
    }),
    icons: Type.Array(ImageObjectSchema, { description: 'The category icon, in various sizes.\n' }),
    id: Type.String({
      description:
        'The [Spotify category ID](/documentation/web-api/#spotify-uris-and-ids) of the category.\n',
      examples: ['equal'],
    }),
    name: Type.String({ description: 'The name of the category.\n', examples: ['EQUAL'] }),
  },
  { ref: 'CategoryObject' },
)

export type CategoryObject = Static<typeof CategoryObjectSchema>

export const SimplifiedAudiobookObjectSchema = AudiobookBaseSchema

export type SimplifiedAudiobookObject = Static<typeof SimplifiedAudiobookObjectSchema>

export const ChapterObjectSchema = Type.Intersect(
  [ChapterBaseSchema, Type.Object({ audiobook: SimplifiedAudiobookObjectSchema })],
  { ref: 'ChapterObject' },
)

export type ChapterObject = Static<typeof ChapterObjectSchema>

export const ContextObjectSchema = Type.Object(
  {
    external_urls: Type.Optional(ExternalUrlObjectSchema),
    href: Type.Optional(
      Type.String({
        description: 'A link to the Web API endpoint providing full details of the track.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The object type, e.g. "artist", "playlist", "album", "show".\n',
      }),
    ),
    uri: Type.Optional(
      Type.String({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the context.\n',
      }),
    ),
  },
  { ref: 'ContextObject' },
)

export type ContextObject = Static<typeof ContextObjectSchema>

export const DisallowsObjectSchema = Type.Object(
  {
    interrupting_playback: Type.Optional(
      Type.Boolean({ description: 'Interrupting playback. Optional field.' }),
    ),
    pausing: Type.Optional(Type.Boolean({ description: 'Pausing. Optional field.' })),
    resuming: Type.Optional(Type.Boolean({ description: 'Resuming. Optional field.' })),
    seeking: Type.Optional(
      Type.Boolean({ description: 'Seeking playback location. Optional field.' }),
    ),
    skipping_next: Type.Optional(
      Type.Boolean({ description: 'Skipping to the next context. Optional field.' }),
    ),
    skipping_prev: Type.Optional(
      Type.Boolean({ description: 'Skipping to the previous context. Optional field.' }),
    ),
    toggling_repeat_context: Type.Optional(
      Type.Boolean({ description: 'Toggling repeat context flag. Optional field.' }),
    ),
    toggling_repeat_track: Type.Optional(
      Type.Boolean({ description: 'Toggling repeat track flag. Optional field.' }),
    ),
    toggling_shuffle: Type.Optional(
      Type.Boolean({ description: 'Toggling shuffle flag. Optional field.' }),
    ),
    transferring_playback: Type.Optional(
      Type.Boolean({ description: 'Transfering playback between devices. Optional field.' }),
    ),
  },
  { ref: 'DisallowsObject' },
)

export type DisallowsObject = Static<typeof DisallowsObjectSchema>

export const DeviceObjectSchema = Type.Object(
  {
    id: Type.Optional(Type.Union([Type.String({ description: 'The device ID.' }), Type.Null()])),
    is_active: Type.Optional(
      Type.Boolean({ description: 'If this device is the currently active device.' }),
    ),
    is_private_session: Type.Optional(
      Type.Boolean({ description: 'If this device is currently in a private session.' }),
    ),
    is_restricted: Type.Optional(
      Type.Boolean({
        description:
          'Whether controlling this device is restricted. At present if this is "true" then no Web API commands will be accepted by this device.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'A human-readable name for the device. Some devices have a name that the user can configure (e.g. \\"Loudest speaker\\") and some devices have a generic name associated with the manufacturer or device model.',
        examples: ['Kitchen speaker'],
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'Device type, such as "computer", "smartphone" or "speaker".',
        examples: ['computer'],
      }),
    ),
    volume_percent: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The current volume in percent.',
          examples: [59],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DeviceObject' },
)

export type DeviceObject = Static<typeof DeviceObjectSchema>

export const SimplifiedAlbumObjectSchema = Type.Intersect(
  [
    AlbumBaseSchema,
    Type.Object({
      album_group: Type.Optional(
        Type.Union(
          [
            Type.Literal('album'),
            Type.Literal('single'),
            Type.Literal('compilation'),
            Type.Literal('appears_on'),
          ],
          {
            description:
              "The field is present when getting an artist's albums. Compare to album_type this field represents relationship between the artist and the album.\n",
            examples: ['compilation'],
          },
        ),
      ),
      artists: Type.Array(SimplifiedArtistObjectSchema, {
        description:
          'The artists of the album. Each artist object includes a link in `href` to more detailed information about the artist.\n',
      }),
    }),
  ],
  { ref: 'SimplifiedAlbumObject' },
)

export type SimplifiedAlbumObject = Static<typeof SimplifiedAlbumObjectSchema>

export const TrackObjectSchema = Type.Object(
  {
    album: Type.Optional(SimplifiedAlbumObjectSchema),
    artists: Type.Optional(
      Type.Array(ArtistObjectSchema, {
        description:
          'The artists who performed the track. Each artist object includes a link in `href` to more detailed information about the artist.\n',
      }),
    ),
    available_markets: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of the countries in which the track can be played, identified by their [ISO 3166-1 alpha-2](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.\n',
      }),
    ),
    disc_number: Type.Optional(
      Type.Integer({
        description:
          'The disc number (usually `1` unless the album consists of more than one disc).\n',
      }),
    ),
    duration_ms: Type.Optional(
      Type.Integer({ description: 'The track length in milliseconds.\n' }),
    ),
    explicit: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not the track has explicit lyrics ( `true` = yes it does; `false` = no it does not OR unknown).\n',
      }),
    ),
    external_ids: Type.Optional(ExternalIdObjectSchema),
    external_urls: Type.Optional(ExternalUrlObjectSchema),
    href: Type.Optional(
      Type.String({
        description: 'A link to the Web API endpoint providing full details of the track.\n',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the track.\n',
      }),
    ),
    is_local: Type.Optional(
      Type.Boolean({ description: 'Whether or not the track is from a local file.\n' }),
    ),
    is_playable: Type.Optional(
      Type.Boolean({
        description:
          'Part of the response when [Track Relinking](/documentation/general/guides/track-relinking-guide/) is applied. If `true`, the track is playable in the given market. Otherwise `false`.\n',
      }),
    ),
    linked_from: Type.Optional(LinkedTrackObjectSchema),
    name: Type.Optional(Type.String({ description: 'The name of the track.\n' })),
    popularity: Type.Optional(
      Type.Integer({
        description:
          'The popularity of the track. The value will be between 0 and 100, with 100 being the most popular.<br/>The popularity of a track is a value between 0 and 100, with 100 being the most popular. The popularity is calculated by algorithm and is based, in the most part, on the total number of plays the track has had and how recent those plays are.<br/>Generally speaking, songs that are being played a lot now will have a higher popularity than songs that were played a lot in the past. Duplicate tracks (e.g. the same track from a single and an album) are rated independently. Artist and album popularity is derived mathematically from track popularity. _**Note**: the popularity value may lag actual popularity by a few days: the value is not updated in real time._\n',
      }),
    ),
    preview_url: Type.Optional(
      Type.String({
        description: 'A link to a 30 second preview (MP3 format) of the track. Can be `null`\n',
      }),
    ),
    restrictions: Type.Optional(TrackRestrictionObjectSchema),
    track_number: Type.Optional(
      Type.Integer({
        description:
          'The number of the track. If an album has several discs, the track number is the number on the specified disc.\n',
      }),
    ),
    type: Type.Optional(Type.Literal('track', { description: 'The object type: "track".\n' })),
    uri: Type.Optional(
      Type.String({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the track.\n',
      }),
    ),
  },
  { ref: 'TrackObject' },
)

export type TrackObject = Static<typeof TrackObjectSchema>

export const EpisodeRestrictionObjectSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.String({
        description:
          "The reason for the restriction. Supported values:\n- `market` - The content item is not available in the given market.\n- `product` - The content item is not available for the user's subscription type.\n- `explicit` - The content item is explicit and the user's account is set to not play explicit content.\n\nAdditional reasons may be added in the future.\n**Note**: If you use this field, make sure that your application safely handles unknown values.\n",
      }),
    ),
  },
  { ref: 'EpisodeRestrictionObject' },
)

export type EpisodeRestrictionObject = Static<typeof EpisodeRestrictionObjectSchema>

export const EpisodeBaseSchema = Type.Object(
  {
    audio_preview_url: Type.String({
      description:
        'A URL to a 30 second preview (MP3 format) of the episode. `null` if not available.\n',
      examples: ['https://p.scdn.co/mp3-preview/2f37da1d4221f40b9d1a98cd191f4d6f1646ad17'],
    }),
    description: Type.String({
      description:
        'A description of the episode. HTML tags are stripped away from this field, use `html_description` field in case HTML tags are needed.\n',
      examples: [
        'A Spotify podcast sharing fresh insights on important topics of the moment—in a way only Spotify can. You’ll hear from experts in the music, podcast and tech industries as we discover and uncover stories about our work and the world around us.\n',
      ],
    }),
    duration_ms: Type.Integer({
      description: 'The episode length in milliseconds.\n',
      examples: [1686230],
    }),
    explicit: Type.Boolean({
      description:
        'Whether or not the episode has explicit content (true = yes it does; false = no it does not OR unknown).\n',
    }),
    external_urls: ExternalUrlObjectSchema,
    href: Type.String({
      description: 'A link to the Web API endpoint providing full details of the episode.\n',
      examples: ['https://api.spotify.com/v1/episodes/5Xt5DXGzch68nYYamXrNxZ'],
    }),
    html_description: Type.String({
      description: 'A description of the episode. This field may contain HTML tags.\n',
      examples: [
        '<p>A Spotify podcast sharing fresh insights on important topics of the moment—in a way only Spotify can. You’ll hear from experts in the music, podcast and tech industries as we discover and uncover stories about our work and the world around us.</p>\n',
      ],
    }),
    id: Type.String({
      description:
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the episode.\n',
      examples: ['5Xt5DXGzch68nYYamXrNxZ'],
    }),
    images: Type.Array(ImageObjectSchema, {
      description: 'The cover art for the episode in various sizes, widest first.\n',
    }),
    is_externally_hosted: Type.Boolean({
      description: "True if the episode is hosted outside of Spotify's CDN.\n",
    }),
    is_playable: Type.Boolean({
      description: 'True if the episode is playable in the given market. Otherwise false.\n',
    }),
    language: Type.Optional(
      Type.String({
        description:
          'The language used in the episode, identified by a [ISO 639](https://en.wikipedia.org/wiki/ISO_639) code. This field is deprecated and might be removed in the future. Please use the `languages` field instead.\n',
        examples: ['en'],
        deprecated: true,
      }),
    ),
    languages: Type.Array(Type.String(), {
      description:
        'A list of the languages used in the episode, identified by their [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639) code.\n',
      examples: [['fr', 'en']],
    }),
    name: Type.String({
      description: 'The name of the episode.\n',
      examples: ['Starting Your Own Podcast: Tips, Tricks, and Advice From Anchor Creators\n'],
    }),
    release_date: Type.String({
      description:
        'The date the episode was first released, for example `"1981-12-15"`. Depending on the precision, it might be shown as `"1981"` or `"1981-12"`.\n',
      examples: ['1981-12-15'],
    }),
    release_date_precision: Type.Union(
      [Type.Literal('year'), Type.Literal('month'), Type.Literal('day')],
      {
        description: 'The precision with which `release_date` value is known.\n',
        examples: ['day'],
      },
    ),
    restrictions: Type.Optional(EpisodeRestrictionObjectSchema),
    resume_point: ResumePointObjectSchema,
    type: Type.Literal('episode', { description: 'The object type.\n' }),
    uri: Type.String({
      description:
        'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the episode.\n',
      examples: ['spotify:episode:0zLhl3WsOCQHbe1BPTiHgr'],
    }),
  },
  { ref: 'EpisodeBase' },
)

export type EpisodeBase = Static<typeof EpisodeBaseSchema>

export const ShowBaseSchema = Type.Object(
  {
    available_markets: Type.Array(Type.String(), {
      description:
        'A list of the countries in which the show can be played, identified by their [ISO 3166-1 alpha-2](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.\n',
    }),
    copyrights: Type.Array(CopyrightObjectSchema, {
      description: 'The copyright statements of the show.\n',
    }),
    description: Type.String({
      description:
        'A description of the show. HTML tags are stripped away from this field, use `html_description` field in case HTML tags are needed.\n',
    }),
    explicit: Type.Boolean({
      description:
        'Whether or not the show has explicit content (true = yes it does; false = no it does not OR unknown).\n',
    }),
    external_urls: ExternalUrlObjectSchema,
    href: Type.String({
      description: 'A link to the Web API endpoint providing full details of the show.\n',
    }),
    html_description: Type.String({
      description: 'A description of the show. This field may contain HTML tags.\n',
    }),
    id: Type.String({
      description: 'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the show.\n',
    }),
    images: Type.Array(ImageObjectSchema, {
      description: 'The cover art for the show in various sizes, widest first.\n',
    }),
    is_externally_hosted: Type.Boolean({
      description:
        "True if all of the shows episodes are hosted outside of Spotify's CDN. This field might be `null` in some cases.\n",
    }),
    languages: Type.Array(Type.String(), {
      description:
        'A list of the languages used in the show, identified by their [ISO 639](https://en.wikipedia.org/wiki/ISO_639) code.\n',
    }),
    media_type: Type.String({ description: 'The media type of the show.\n' }),
    name: Type.String({ description: 'The name of the episode.\n' }),
    publisher: Type.String({ description: 'The publisher of the show.\n' }),
    total_episodes: Type.Integer({ description: 'The total number of episodes in the show.\n' }),
    type: Type.Literal('show', { description: 'The object type.\n' }),
    uri: Type.String({
      description:
        'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the show.\n',
    }),
  },
  { ref: 'ShowBase' },
)

export type ShowBase = Static<typeof ShowBaseSchema>

export const SimplifiedShowObjectSchema = ShowBaseSchema

export type SimplifiedShowObject = Static<typeof SimplifiedShowObjectSchema>

export const EpisodeObjectSchema = Type.Intersect(
  [EpisodeBaseSchema, Type.Object({ show: SimplifiedShowObjectSchema })],
  { ref: 'EpisodeObject' },
)

export type EpisodeObject = Static<typeof EpisodeObjectSchema>

export const CurrentlyPlayingContextObjectSchema = Type.Object(
  {
    actions: Type.Optional(DisallowsObjectSchema),
    context: Type.Optional(ContextObjectSchema),
    currently_playing_type: Type.Optional(
      Type.String({
        description:
          'The object type of the currently playing item. Can be one of `track`, `episode`, `ad` or `unknown`.\n',
      }),
    ),
    device: Type.Optional(DeviceObjectSchema),
    is_playing: Type.Optional(
      Type.Boolean({ description: 'If something is currently playing, return `true`.' }),
    ),
    item: Type.Optional(
      Type.Union(
        [
          Type.Intersect([TrackObjectSchema, Type.Object({ type: Type.Literal('TrackObject') })]),
          Type.Intersect([
            EpisodeObjectSchema,
            Type.Object({ type: Type.Literal('EpisodeObject') }),
          ]),
        ],
        { description: 'The currently playing track or episode. Can be `null`.' },
      ),
    ),
    progress_ms: Type.Optional(
      Type.Integer({
        description: 'Progress into the currently playing track or episode. Can be `null`.',
      }),
    ),
    repeat_state: Type.Optional(Type.String({ description: 'off, track, context' })),
    shuffle_state: Type.Optional(Type.Boolean({ description: 'If shuffle is on or off.' })),
    timestamp: Type.Optional(
      Type.Integer({ description: 'Unix Millisecond Timestamp when data was fetched.' }),
    ),
  },
  { ref: 'CurrentlyPlayingContextObject' },
)

export type CurrentlyPlayingContextObject = Static<typeof CurrentlyPlayingContextObjectSchema>

export const CurrentlyPlayingObjectSchema = Type.Object(
  {
    context: Type.Optional(ContextObjectSchema),
    currently_playing_type: Type.Optional(
      Type.String({
        description:
          'The object type of the currently playing item. Can be one of `track`, `episode`, `ad` or `unknown`.\n',
      }),
    ),
    is_playing: Type.Optional(
      Type.Boolean({ description: 'If something is currently playing, return `true`.' }),
    ),
    item: Type.Optional(
      Type.Union(
        [
          Type.Intersect([TrackObjectSchema, Type.Object({ type: Type.Literal('TrackObject') })]),
          Type.Intersect([
            EpisodeObjectSchema,
            Type.Object({ type: Type.Literal('EpisodeObject') }),
          ]),
        ],
        { description: 'The currently playing track or episode. Can be `null`.' },
      ),
    ),
    progress_ms: Type.Optional(
      Type.Integer({
        description: 'Progress into the currently playing track or episode. Can be `null`.',
      }),
    ),
    timestamp: Type.Optional(
      Type.Integer({ description: 'Unix Millisecond Timestamp when data was fetched' }),
    ),
  },
  { ref: 'CurrentlyPlayingObject' },
)

export type CurrentlyPlayingObject = Static<typeof CurrentlyPlayingObjectSchema>

export const CursorObjectSchema = Type.Object(
  {
    after: Type.Optional(
      Type.String({ description: 'The cursor to use as key to find the next page of items.' }),
    ),
    before: Type.Optional(
      Type.String({ description: 'The cursor to use as key to find the previous page of items.' }),
    ),
  },
  { ref: 'CursorObject' },
)

export type CursorObject = Static<typeof CursorObjectSchema>

export const CursorPagingObjectSchema = Type.Object(
  {
    cursors: Type.Optional(CursorObjectSchema),
    href: Type.Optional(
      Type.String({
        description: 'A link to the Web API endpoint returning the full result of the request.',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of items in the response (as set in the query or by default).',
      }),
    ),
    next: Type.Optional(
      Type.String({ description: 'URL to the next page of items. ( `null` if none)' }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The total number of items available to return.' }),
    ),
  },
  { ref: 'CursorPagingObject' },
)

export type CursorPagingObject = Static<typeof CursorPagingObjectSchema>

export const PlayHistoryObjectSchema = Type.Object(
  {
    context: Type.Optional(ContextObjectSchema),
    played_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The date and time the track was played.' }),
    ),
    track: Type.Optional(TrackObjectSchema),
  },
  { ref: 'PlayHistoryObject' },
)

export type PlayHistoryObject = Static<typeof PlayHistoryObjectSchema>

export const CursorPagingPlayHistoryObjectSchema = Type.Intersect(
  [
    CursorPagingObjectSchema,
    Type.Object({ items: Type.Optional(Type.Array(PlayHistoryObjectSchema)) }),
  ],
  { ref: 'CursorPagingPlayHistoryObject' },
)

export type CursorPagingPlayHistoryObject = Static<typeof CursorPagingPlayHistoryObjectSchema>

export const CursorPagingSimplifiedArtistObjectSchema = Type.Intersect(
  [CursorPagingObjectSchema, Type.Object({ items: Type.Optional(Type.Array(ArtistObjectSchema)) })],
  { ref: 'CursorPagingSimplifiedArtistObject' },
)

export type CursorPagingSimplifiedArtistObject = Static<
  typeof CursorPagingSimplifiedArtistObjectSchema
>

export const DevicesObjectSchema = Type.Object(
  {
    devices: Type.Optional(
      Type.Array(DeviceObjectSchema, { description: 'A list of 0..n Device objects' }),
    ),
  },
  { ref: 'DevicesObject' },
)

export type DevicesObject = Static<typeof DevicesObjectSchema>

export const ErrorObjectSchema = Type.Object(
  {
    message: Type.String({ description: 'A short description of the cause of the error.\n' }),
    status: Type.Integer({
      minimum: 400,
      maximum: 599,
      description:
        'The HTTP status code (also returned in the response header; see [Response Status Codes](/documentation/web-api/#response-status-codes) for more information).\n',
    }),
  },
  { ref: 'ErrorObject' },
)

export type ErrorObject = Static<typeof ErrorObjectSchema>

export const ExplicitContentSettingsObjectSchema = Type.Object(
  {
    filter_enabled: Type.Optional(
      Type.Boolean({
        description: 'When `true`, indicates that explicit content should not be played.\n',
      }),
    ),
    filter_locked: Type.Optional(
      Type.Boolean({
        description:
          "When `true`, indicates that the explicit content setting is locked and can't be changed by the user.\n",
      }),
    ),
  },
  { ref: 'ExplicitContentSettingsObject' },
)

export type ExplicitContentSettingsObject = Static<typeof ExplicitContentSettingsObjectSchema>

export const PagingArtistObjectSchema = Type.Intersect(
  [PagingObjectSchema, Type.Object({ items: Type.Optional(Type.Array(ArtistObjectSchema)) })],
  { ref: 'PagingArtistObject' },
)

export type PagingArtistObject = Static<typeof PagingArtistObjectSchema>

export const PlaylistUserObjectSchema = Type.Object(
  {
    external_urls: Type.Optional(ExternalUrlObjectSchema),
    followers: Type.Optional(FollowersObjectSchema),
    href: Type.Optional(
      Type.String({ description: 'A link to the Web API endpoint for this user.\n' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids) for this user.\n',
      }),
    ),
    type: Type.Optional(Type.Literal('user', { description: 'The object type.\n' })),
    uri: Type.Optional(
      Type.String({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for this user.\n',
      }),
    ),
  },
  { ref: 'PlaylistUserObject' },
)

export type PlaylistUserObject = Static<typeof PlaylistUserObjectSchema>

export const PlaylistOwnerObjectSchema = Type.Intersect(
  [
    PlaylistUserObjectSchema,
    Type.Object({
      display_name: Type.Optional(
        Type.Union([
          Type.String({
            description: "The name displayed on the user's profile. `null` if not available.\n",
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'PlaylistOwnerObject' },
)

export type PlaylistOwnerObject = Static<typeof PlaylistOwnerObjectSchema>

export const PlaylistTracksRefObjectSchema = Type.Object(
  {
    href: Type.Optional(
      Type.String({
        description:
          "A link to the Web API endpoint where full details of the playlist's tracks can be retrieved.\n",
      }),
    ),
    total: Type.Optional(Type.Integer({ description: 'Number of tracks in the playlist.\n' })),
  },
  { ref: 'PlaylistTracksRefObject' },
)

export type PlaylistTracksRefObject = Static<typeof PlaylistTracksRefObjectSchema>

export const SimplifiedPlaylistObjectSchema = Type.Object(
  {
    collaborative: Type.Optional(
      Type.Boolean({
        description: '`true` if the owner allows other users to modify the playlist.\n',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The playlist description. _Only returned for modified, verified playlists, otherwise_ `null`.\n',
      }),
    ),
    external_urls: Type.Optional(ExternalUrlObjectSchema),
    href: Type.Optional(
      Type.String({
        description: 'A link to the Web API endpoint providing full details of the playlist.\n',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the playlist.\n',
      }),
    ),
    images: Type.Optional(
      Type.Array(ImageObjectSchema, {
        description:
          'Images for the playlist. The array may be empty or contain up to three images. The images are returned by size in descending order. See [Working with Playlists](/documentation/general/guides/working-with-playlists/). _**Note**: If returned, the source URL for the image (`url`) is temporary and will expire in less than a day._\n',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the playlist.\n' })),
    owner: Type.Optional(PlaylistOwnerObjectSchema),
    public: Type.Optional(
      Type.Boolean({
        description:
          "The playlist's public/private status: `true` the playlist is public, `false` the playlist is private, `null` the playlist status is not relevant. For more about public/private status, see [Working with Playlists](/documentation/general/guides/working-with-playlists/)\n",
      }),
    ),
    snapshot_id: Type.Optional(
      Type.String({
        description:
          'The version identifier for the current playlist. Can be supplied in other requests to target a specific playlist version\n',
      }),
    ),
    tracks: Type.Optional(PlaylistTracksRefObjectSchema),
    type: Type.Optional(Type.String({ description: 'The object type: "playlist"\n' })),
    uri: Type.Optional(
      Type.String({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the playlist.\n',
      }),
    ),
  },
  { ref: 'SimplifiedPlaylistObject' },
)

export type SimplifiedPlaylistObject = Static<typeof SimplifiedPlaylistObjectSchema>

export const PagingPlaylistObjectSchema = Type.Intersect(
  [
    PagingObjectSchema,
    Type.Object({ items: Type.Optional(Type.Array(SimplifiedPlaylistObjectSchema)) }),
  ],
  { ref: 'PagingPlaylistObject' },
)

export type PagingPlaylistObject = Static<typeof PagingPlaylistObjectSchema>

export const PagingFeaturedPlaylistObjectSchema = Type.Object(
  { message: Type.Optional(Type.String()), playlists: Type.Optional(PagingPlaylistObjectSchema) },
  { ref: 'PagingFeaturedPlaylistObject' },
)

export type PagingFeaturedPlaylistObject = Static<typeof PagingFeaturedPlaylistObjectSchema>

export const PlaylistTrackObjectSchema = Type.Object(
  {
    added_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the track or episode was added. _**Note**: some very old playlists may return `null` in this field._\n',
      }),
    ),
    added_by: Type.Optional(PlaylistUserObjectSchema),
    is_local: Type.Optional(
      Type.Boolean({
        description:
          'Whether this track or episode is a [local file](https://developer.spotify.com/web-api/local-files-spotify-playlists/) or not.\n',
      }),
    ),
    track: Type.Optional(
      Type.Union(
        [
          Type.Intersect([TrackObjectSchema, Type.Object({ type: Type.Literal('TrackObject') })]),
          Type.Intersect([
            EpisodeObjectSchema,
            Type.Object({ type: Type.Literal('EpisodeObject') }),
          ]),
        ],
        { description: 'Information about the track or episode.' },
      ),
    ),
  },
  { ref: 'PlaylistTrackObject' },
)

export type PlaylistTrackObject = Static<typeof PlaylistTrackObjectSchema>

export const PagingPlaylistTrackObjectSchema = Type.Intersect(
  [
    PagingObjectSchema,
    Type.Object({ items: Type.Optional(Type.Array(PlaylistTrackObjectSchema)) }),
  ],
  { ref: 'PagingPlaylistTrackObject' },
)

export type PagingPlaylistTrackObject = Static<typeof PagingPlaylistTrackObjectSchema>

export const SavedAlbumObjectSchema = Type.Object(
  {
    added_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the album was saved\nTimestamps are returned in ISO 8601 format as Coordinated Universal Time (UTC) with a zero offset: YYYY-MM-DDTHH:MM:SSZ.\nIf the time is imprecise (for example, the date/time of an album release), an additional field indicates the precision; see for example, release_date in an album object.\n',
      }),
    ),
    album: Type.Optional(AlbumObjectSchema),
  },
  { ref: 'SavedAlbumObject' },
)

export type SavedAlbumObject = Static<typeof SavedAlbumObjectSchema>

export const PagingSavedAlbumObjectSchema = Type.Intersect(
  [PagingObjectSchema, Type.Object({ items: Type.Optional(Type.Array(SavedAlbumObjectSchema)) })],
  { ref: 'PagingSavedAlbumObject' },
)

export type PagingSavedAlbumObject = Static<typeof PagingSavedAlbumObjectSchema>

export const SavedAudiobookObjectSchema = Type.Object(
  {
    added_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the audiobook was saved\nTimestamps are returned in ISO 8601 format as Coordinated Universal Time (UTC) with a zero offset: YYYY-MM-DDTHH:MM:SSZ.\nIf the time is imprecise (for example, the date/time of an album release), an additional field indicates the precision; see for example, release_date in an album object.\n',
      }),
    ),
    audiobook: Type.Optional(AudiobookObjectSchema),
  },
  { ref: 'SavedAudiobookObject' },
)

export type SavedAudiobookObject = Static<typeof SavedAudiobookObjectSchema>

export const PagingSavedAudiobookObjectSchema = Type.Intersect(
  [
    PagingObjectSchema,
    Type.Object({ items: Type.Optional(Type.Array(SavedAudiobookObjectSchema)) }),
  ],
  { ref: 'PagingSavedAudiobookObject' },
)

export type PagingSavedAudiobookObject = Static<typeof PagingSavedAudiobookObjectSchema>

export const SavedEpisodeObjectSchema = Type.Object(
  {
    added_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the episode was saved.\nTimestamps are returned in ISO 8601 format as Coordinated Universal Time (UTC) with a zero offset: YYYY-MM-DDTHH:MM:SSZ.\n',
      }),
    ),
    episode: Type.Optional(EpisodeObjectSchema),
  },
  { ref: 'SavedEpisodeObject' },
)

export type SavedEpisodeObject = Static<typeof SavedEpisodeObjectSchema>

export const PagingSavedEpisodeObjectSchema = Type.Intersect(
  [PagingObjectSchema, Type.Object({ items: Type.Optional(Type.Array(SavedEpisodeObjectSchema)) })],
  { ref: 'PagingSavedEpisodeObject' },
)

export type PagingSavedEpisodeObject = Static<typeof PagingSavedEpisodeObjectSchema>

export const SavedShowObjectSchema = Type.Object(
  {
    added_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the show was saved.\nTimestamps are returned in ISO 8601 format as Coordinated Universal Time (UTC) with a zero offset: YYYY-MM-DDTHH:MM:SSZ.\nIf the time is imprecise (for example, the date/time of an album release), an additional field indicates the precision; see for example, release_date in an album object.\n',
      }),
    ),
    show: Type.Optional(SimplifiedShowObjectSchema),
  },
  { ref: 'SavedShowObject' },
)

export type SavedShowObject = Static<typeof SavedShowObjectSchema>

export const PagingSavedShowObjectSchema = Type.Intersect(
  [PagingObjectSchema, Type.Object({ items: Type.Optional(Type.Array(SavedShowObjectSchema)) })],
  { ref: 'PagingSavedShowObject' },
)

export type PagingSavedShowObject = Static<typeof PagingSavedShowObjectSchema>

export const SavedTrackObjectSchema = Type.Object(
  {
    added_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time the track was saved.\nTimestamps are returned in ISO 8601 format as Coordinated Universal Time (UTC) with a zero offset: YYYY-MM-DDTHH:MM:SSZ.\nIf the time is imprecise (for example, the date/time of an album release), an additional field indicates the precision; see for example, release_date in an album object.\n',
      }),
    ),
    track: Type.Optional(TrackObjectSchema),
  },
  { ref: 'SavedTrackObject' },
)

export type SavedTrackObject = Static<typeof SavedTrackObjectSchema>

export const PagingSavedTrackObjectSchema = Type.Intersect(
  [PagingObjectSchema, Type.Object({ items: Type.Optional(Type.Array(SavedTrackObjectSchema)) })],
  { ref: 'PagingSavedTrackObject' },
)

export type PagingSavedTrackObject = Static<typeof PagingSavedTrackObjectSchema>

export const PagingSimplifiedAlbumObjectSchema = Type.Intersect(
  [
    PagingObjectSchema,
    Type.Object({ items: Type.Optional(Type.Array(SimplifiedAlbumObjectSchema)) }),
  ],
  { ref: 'PagingSimplifiedAlbumObject' },
)

export type PagingSimplifiedAlbumObject = Static<typeof PagingSimplifiedAlbumObjectSchema>

export const PagingSimplifiedArtistObjectSchema = Type.Intersect(
  [
    PagingObjectSchema,
    Type.Object({ items: Type.Optional(Type.Array(SimplifiedArtistObjectSchema)) }),
  ],
  { ref: 'PagingSimplifiedArtistObject' },
)

export type PagingSimplifiedArtistObject = Static<typeof PagingSimplifiedArtistObjectSchema>

export const PagingSimplifiedAudiobookObjectSchema = Type.Intersect(
  [
    PagingObjectSchema,
    Type.Object({ items: Type.Optional(Type.Array(SimplifiedAudiobookObjectSchema)) }),
  ],
  { ref: 'PagingSimplifiedAudiobookObject' },
)

export type PagingSimplifiedAudiobookObject = Static<typeof PagingSimplifiedAudiobookObjectSchema>

export const SimplifiedEpisodeObjectSchema = EpisodeBaseSchema

export type SimplifiedEpisodeObject = Static<typeof SimplifiedEpisodeObjectSchema>

export const PagingSimplifiedEpisodeObjectSchema = Type.Intersect(
  [
    PagingObjectSchema,
    Type.Object({ items: Type.Optional(Type.Array(SimplifiedEpisodeObjectSchema)) }),
  ],
  { ref: 'PagingSimplifiedEpisodeObject' },
)

export type PagingSimplifiedEpisodeObject = Static<typeof PagingSimplifiedEpisodeObjectSchema>

export const PagingSimplifiedShowObjectSchema = Type.Intersect(
  [
    PagingObjectSchema,
    Type.Object({ items: Type.Optional(Type.Array(SimplifiedShowObjectSchema)) }),
  ],
  { ref: 'PagingSimplifiedShowObject' },
)

export type PagingSimplifiedShowObject = Static<typeof PagingSimplifiedShowObjectSchema>

export const PagingTrackObjectSchema = Type.Intersect(
  [PagingObjectSchema, Type.Object({ items: Type.Optional(Type.Array(TrackObjectSchema)) })],
  { ref: 'PagingTrackObject' },
)

export type PagingTrackObject = Static<typeof PagingTrackObjectSchema>

export const PlayerErrorReasonsSchema = Type.Union(
  [
    Type.Literal('NO_PREV_TRACK'),
    Type.Literal('NO_NEXT_TRACK'),
    Type.Literal('NO_SPECIFIC_TRACK'),
    Type.Literal('ALREADY_PAUSED'),
    Type.Literal('NOT_PAUSED'),
    Type.Literal('NOT_PLAYING_LOCALLY'),
    Type.Literal('NOT_PLAYING_TRACK'),
    Type.Literal('NOT_PLAYING_CONTEXT'),
    Type.Literal('ENDLESS_CONTEXT'),
    Type.Literal('CONTEXT_DISALLOW'),
    Type.Literal('ALREADY_PLAYING'),
    Type.Literal('RATE_LIMITED'),
    Type.Literal('REMOTE_CONTROL_DISALLOW'),
    Type.Literal('DEVICE_NOT_CONTROLLABLE'),
    Type.Literal('VOLUME_CONTROL_DISALLOW'),
    Type.Literal('NO_ACTIVE_DEVICE'),
    Type.Literal('PREMIUM_REQUIRED'),
    Type.Literal('UNKNOWN'),
  ],
  {
    ref: 'PlayerErrorReasons',
    description:
      "* `NO_PREV_TRACK` - The command requires a previous track, but there is none in the context.\n* `NO_NEXT_TRACK` - The command requires a next track, but there is none in the context.\n* `NO_SPECIFIC_TRACK` - The requested track does not exist.\n* `ALREADY_PAUSED` - The command requires playback to not be paused.\n* `NOT_PAUSED` - The command requires playback to be paused.\n* `NOT_PLAYING_LOCALLY` - The command requires playback on the local device.\n* `NOT_PLAYING_TRACK` - The command requires that a track is currently playing.\n* `NOT_PLAYING_CONTEXT` - The command requires that a context is currently playing.\n* `ENDLESS_CONTEXT` - The shuffle command cannot be applied on an endless context.\n* `CONTEXT_DISALLOW` - The command could not be performed on the context.\n* `ALREADY_PLAYING` - The track should not be restarted if the same track and context is already playing, and there is a resume point.\n* `RATE_LIMITED` - The user is rate limited due to too frequent track play, also known as cat-on-the-keyboard spamming.\n* `REMOTE_CONTROL_DISALLOW` - The context cannot be remote-controlled.\n* `DEVICE_NOT_CONTROLLABLE` - Not possible to remote control the device.\n* `VOLUME_CONTROL_DISALLOW` - Not possible to remote control the device's volume.\n* `NO_ACTIVE_DEVICE` - Requires an active device and the user has none.\n* `PREMIUM_REQUIRED` - The request is prohibited for non-premium users.\n* `UNKNOWN` - Certain actions are restricted because of unknown reasons.\n",
  },
)

export type PlayerErrorReasons = Static<typeof PlayerErrorReasonsSchema>

export const PlayerErrorObjectSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'A short description of the cause of the error.\n' }),
    ),
    reason: Type.Optional(PlayerErrorReasonsSchema),
    status: Type.Optional(
      Type.Integer({
        description:
          'The HTTP status code. Either `404 NOT FOUND` or `403 FORBIDDEN`.  Also returned in the response header.\n',
      }),
    ),
  },
  { ref: 'PlayerErrorObject' },
)

export type PlayerErrorObject = Static<typeof PlayerErrorObjectSchema>

export const PlaylistObjectSchema = Type.Object(
  {
    collaborative: Type.Optional(
      Type.Boolean({
        description: '`true` if the owner allows other users to modify the playlist.\n',
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The playlist description. _Only returned for modified, verified playlists, otherwise_ `null`.\n',
        }),
        Type.Null(),
      ]),
    ),
    external_urls: Type.Optional(ExternalUrlObjectSchema),
    followers: Type.Optional(FollowersObjectSchema),
    href: Type.Optional(
      Type.String({
        description: 'A link to the Web API endpoint providing full details of the playlist.\n',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the playlist.\n',
      }),
    ),
    images: Type.Optional(
      Type.Array(ImageObjectSchema, {
        description:
          'Images for the playlist. The array may be empty or contain up to three images. The images are returned by size in descending order. See [Working with Playlists](/documentation/general/guides/working-with-playlists/). _**Note**: If returned, the source URL for the image (`url`) is temporary and will expire in less than a day._\n',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the playlist.\n' })),
    owner: Type.Optional(PlaylistOwnerObjectSchema),
    public: Type.Optional(
      Type.Boolean({
        description:
          "The playlist's public/private status: `true` the playlist is public, `false` the playlist is private, `null` the playlist status is not relevant. For more about public/private status, see [Working with Playlists](/documentation/general/guides/working-with-playlists/)\n",
      }),
    ),
    snapshot_id: Type.Optional(
      Type.String({
        description:
          'The version identifier for the current playlist. Can be supplied in other requests to target a specific playlist version\n',
      }),
    ),
    tracks: Type.Optional(PagingPlaylistTrackObjectSchema),
    type: Type.Optional(Type.String({ description: 'The object type: "playlist"\n' })),
    uri: Type.Optional(
      Type.String({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the playlist.\n',
      }),
    ),
  },
  { ref: 'PlaylistObject' },
)

export type PlaylistObject = Static<typeof PlaylistObjectSchema>

export const PrivateUserObjectSchema = Type.Object(
  {
    country: Type.Optional(
      Type.String({
        description:
          "The country of the user, as set in the user's account profile. An [ISO 3166-1 alpha-2 country code](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2). _This field is only available when the current user has granted access to the [user-read-private](/documentation/general/guides/authorization-guide/#list-of-scopes) scope._\n",
      }),
    ),
    display_name: Type.Optional(
      Type.String({
        description: "The name displayed on the user's profile. `null` if not available.\n",
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          "The user's email address, as entered by the user when creating their account. _**Important!** This email address is unverified; there is no proof that it actually belongs to the user._ _This field is only available when the current user has granted access to the [user-read-email](/documentation/general/guides/authorization-guide/#list-of-scopes) scope._\n",
      }),
    ),
    explicit_content: Type.Optional(ExplicitContentSettingsObjectSchema),
    external_urls: Type.Optional(ExternalUrlObjectSchema),
    followers: Type.Optional(FollowersObjectSchema),
    href: Type.Optional(
      Type.String({ description: 'A link to the Web API endpoint for this user.\n' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids) for the user.\n',
      }),
    ),
    images: Type.Optional(
      Type.Array(ImageObjectSchema, { description: "The user's profile image." }),
    ),
    product: Type.Optional(
      Type.String({
        description:
          'The user\'s Spotify subscription level: "premium", "free", etc. (The subscription level "open" can be considered the same as "free".) _This field is only available when the current user has granted access to the [user-read-private](/documentation/general/guides/authorization-guide/#list-of-scopes) scope._\n',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'The object type: "user"\n' })),
    uri: Type.Optional(
      Type.String({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the user.\n',
      }),
    ),
  },
  { ref: 'PrivateUserObject' },
)

export type PrivateUserObject = Static<typeof PrivateUserObjectSchema>

export const PublicUserObjectSchema = Type.Object(
  {
    display_name: Type.Optional(
      Type.Union([
        Type.String({
          description: "The name displayed on the user's profile. `null` if not available.\n",
        }),
        Type.Null(),
      ]),
    ),
    external_urls: Type.Optional(ExternalUrlObjectSchema),
    followers: Type.Optional(FollowersObjectSchema),
    href: Type.Optional(
      Type.String({ description: 'A link to the Web API endpoint for this user.\n' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids) for this user.\n',
      }),
    ),
    images: Type.Optional(
      Type.Array(ImageObjectSchema, { description: "The user's profile image.\n" }),
    ),
    type: Type.Optional(Type.Literal('user', { description: 'The object type.\n' })),
    uri: Type.Optional(
      Type.String({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for this user.\n',
      }),
    ),
  },
  { ref: 'PublicUserObject' },
)

export type PublicUserObject = Static<typeof PublicUserObjectSchema>

export const QueueObjectSchema = Type.Object(
  {
    currently_playing: Type.Optional(
      Type.Union(
        [
          Type.Intersect([TrackObjectSchema, Type.Object({ type: Type.Literal('TrackObject') })]),
          Type.Intersect([
            EpisodeObjectSchema,
            Type.Object({ type: Type.Literal('EpisodeObject') }),
          ]),
        ],
        { description: 'The currently playing track or episode. Can be `null`.' },
      ),
    ),
    queue: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Intersect([TrackObjectSchema, Type.Object({ type: Type.Literal('TrackObject') })]),
          Type.Intersect([
            EpisodeObjectSchema,
            Type.Object({ type: Type.Literal('EpisodeObject') }),
          ]),
        ]),
        { description: 'The tracks or episodes in the queue. Can be empty.' },
      ),
    ),
  },
  { ref: 'QueueObject' },
)

export type QueueObject = Static<typeof QueueObjectSchema>

export const RecommendationSeedObjectSchema = Type.Object(
  {
    afterFilteringSize: Type.Optional(
      Type.Integer({
        description:
          'The number of tracks available after min\\_\\* and max\\_\\* filters have been applied.\n',
      }),
    ),
    afterRelinkingSize: Type.Optional(
      Type.Integer({
        description: 'The number of tracks available after relinking for regional availability.\n',
      }),
    ),
    href: Type.Optional(
      Type.String({
        description:
          'A link to the full track or artist data for this seed. For tracks this will be a link to a Track Object. For artists a link to an Artist Object. For genre seeds, this value will be `null`.\n',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The id used to select this seed. This will be the same as the string used in the `seed_artists`, `seed_tracks` or `seed_genres` parameter.\n',
      }),
    ),
    initialPoolSize: Type.Optional(
      Type.Integer({ description: 'The number of recommended tracks available for this seed.\n' }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The entity type of this seed. One of `artist`, `track` or `genre`.\n',
      }),
    ),
  },
  { ref: 'RecommendationSeedObject' },
)

export type RecommendationSeedObject = Static<typeof RecommendationSeedObjectSchema>

export const RecommendationsObjectSchema = Type.Object(
  {
    seeds: Type.Array(RecommendationSeedObjectSchema, {
      description: 'An array of recommendation seed objects.\n',
    }),
    tracks: Type.Array(TrackObjectSchema, {
      description: 'An array of track objects ordered according to the parameters supplied.\n',
    }),
  },
  { ref: 'RecommendationsObject' },
)

export type RecommendationsObject = Static<typeof RecommendationsObjectSchema>

export const ShowObjectSchema = Type.Intersect(
  [ShowBaseSchema, Type.Object({ episodes: PagingSimplifiedEpisodeObjectSchema })],
  { ref: 'ShowObject' },
)

export type ShowObject = Static<typeof ShowObjectSchema>

export const TuneableTrackObjectSchema = Type.Object(
  {
    acousticness: Type.Optional(
      Type.Number({
        description:
          'A confidence measure from 0.0 to 1.0 of whether the track is acoustic. 1.0 represents high confidence the track is acoustic.\n',
      }),
    ),
    danceability: Type.Optional(
      Type.Number({
        description:
          'Danceability describes how suitable a track is for dancing based on a combination of musical elements including tempo, rhythm stability, beat strength, and overall regularity. A value of 0.0 is least danceable and 1.0 is most danceable.\n',
      }),
    ),
    duration_ms: Type.Optional(
      Type.Integer({ description: 'The duration of the track in milliseconds.\n' }),
    ),
    energy: Type.Optional(
      Type.Number({
        description:
          'Energy is a measure from 0.0 to 1.0 and represents a perceptual measure of intensity and activity. Typically, energetic tracks feel fast, loud, and noisy. For example, death metal has high energy, while a Bach prelude scores low on the scale. Perceptual features contributing to this attribute include dynamic range, perceived loudness, timbre, onset rate, and general entropy.\n',
      }),
    ),
    instrumentalness: Type.Optional(
      Type.Number({
        description:
          'Predicts whether a track contains no vocals. "Ooh" and "aah" sounds are treated as instrumental in this context. Rap or spoken word tracks are clearly "vocal". The closer the instrumentalness value is to 1.0, the greater likelihood the track contains no vocal content. Values above 0.5 are intended to represent instrumental tracks, but confidence is higher as the value approaches 1.0.\n',
      }),
    ),
    key: Type.Optional(KeySchema),
    liveness: Type.Optional(
      Type.Number({
        description:
          'Detects the presence of an audience in the recording. Higher liveness values represent an increased probability that the track was performed live. A value above 0.8 provides strong likelihood that the track is live.\n',
      }),
    ),
    loudness: Type.Optional(LoudnessSchema),
    mode: Type.Optional(ModeSchema),
    popularity: Type.Optional(
      Type.Number({
        description:
          'The popularity of the track. The value will be between 0 and 100, with 100 being the most popular. The popularity is calculated by algorithm and is based, in the most part, on the total number of plays the track has had and how recent those plays are. _**Note**: When applying track relinking via the `market` parameter, it is expected to find relinked tracks with popularities that do not match `min_*`, `max_*`and `target_*` popularities. These relinked tracks are accurate replacements for unplayable tracks with the expected popularity scores. Original, non-relinked tracks are available via the `linked_from` attribute of the [relinked track response](/documentation/general/guides/track-relinking-guide)._\n',
      }),
    ),
    speechiness: Type.Optional(
      Type.Number({
        description:
          'Speechiness detects the presence of spoken words in a track. The more exclusively speech-like the recording (e.g. talk show, audio book, poetry), the closer to 1.0 the attribute value. Values above 0.66 describe tracks that are probably made entirely of spoken words. Values between 0.33 and 0.66 describe tracks that may contain both music and speech, either in sections or layered, including such cases as rap music. Values below 0.33 most likely represent music and other non-speech-like tracks.\n',
      }),
    ),
    tempo: Type.Optional(TempoSchema),
    time_signature: Type.Optional(TimeSignatureSchema),
    valence: Type.Optional(
      Type.Number({
        description:
          'A measure from 0.0 to 1.0 describing the musical positiveness conveyed by a track. Tracks with high valence sound more positive (e.g. happy, cheerful, euphoric), while tracks with low valence sound more negative (e.g. sad, depressed, angry).\n',
      }),
    ),
  },
  { ref: 'TuneableTrackObject' },
)

export type TuneableTrackObject = Static<typeof TuneableTrackObjectSchema>

export const PathAlbumIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description: 'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the album.\n',
      examples: ['4aawyAB9vmqN3uQ7FjRGTy'],
    }),
  ),
)
export const PathArtistIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description:
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the artist.\n',
      examples: ['0TnOYISbd1XYRBk9myaseg'],
    }),
  ),
)
export const PathAudiobookIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description:
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids)\nfor the audiobook.\n',
      examples: ['7iHfbu1YPACw6oZPAFJtqe'],
    }),
  ),
)
export const PathChapterIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description:
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids)\nfor the chapter.\n',
      examples: ['0D5wENdkdwbqlrHoaJ9g29'],
    }),
  ),
)
export const PathPlaylistIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description:
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
      examples: ['3cEYpjA9oz9GiPac4AsH4n'],
    }),
  ),
)
export const PathShowIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description:
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids)\nfor the show.\n',
      examples: ['38bS44xjbVVZ3No3ByF1dJ'],
    }),
  ),
)
export const PathUserIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description: "The user's [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids).\n",
      examples: ['smedjan'],
    }),
  ),
)
export const QueryAdditionalTypesParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description:
        'A comma-separated list of item types that your client supports besides the default `track` type. Valid types are: `track` and `episode`.<br/>\n_**Note**: This parameter was introduced to allow existing clients to maintain their current behaviour and might be deprecated in the future._<br/>\nIn addition to providing this parameter, make sure that your client properly handles cases of new types in the future by checking against the `type` field of each object.\n',
    }),
  ),
)
export const QueryAlbumIdsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description:
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids) for the albums. Maximum: 20 IDs.\n',
      examples: ['382ObEPsp2rxGrnsizN5TX,1A2GTWGtFfWp7KSQTwWOyo,2noRn2Aes5aoNVsU6iWThc'],
    }),
  ),
)
export const QueryAudiobookIdsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description:
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `ids=18yVqkdbdRvS24c0Ilj2ci,1HGw3J3NxZO1TP1BTtVhpZ`. Maximum: 50 IDs.\n',
      examples: ['18yVqkdbdRvS24c0Ilj2ci,1HGw3J3NxZO1TP1BTtVhpZ,7iHfbu1YPACw6oZPAFJtqe'],
    }),
  ),
)
export const QueryChapterIdsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description:
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `ids=0IsXVP0JmcB2adSE338GkK,3ZXb8FKZGU0EHALYX6uCzU`. Maximum: 50 IDs.\n',
      examples: ['0IsXVP0JmcB2adSE338GkK,3ZXb8FKZGU0EHALYX6uCzU,0D5wENdkdwbqlrHoaJ9g29'],
    }),
  ),
)
export const QueryIncludeGroupsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description:
        'A comma-separated list of keywords that will be used to filter the response. If not supplied, all album types will be returned. <br/>\nValid values are:<br/>- `album`<br/>- `single`<br/>- `appears_on`<br/>- `compilation`<br/>For example: `include_groups=album,single`.\n',
      examples: ['single,appears_on'],
    }),
  ),
)
export const QueryLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 50,
          () => 'must be <= 50',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const QueryMarketParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description:
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      examples: ['ES'],
    }),
  ),
)
export const QueryOffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const QueryShowIdsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description:
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids) for the shows. Maximum: 50 IDs.\n',
      examples: ['5CfCWKI5pZ28U0uOzXkDHe,5as3aKmN2k11yfDDDSrvaZ'],
    }),
  ),
)
export const QueryTrackIdsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description:
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `ids=4iV5W9uYEdYUVa79Axb7Rh,1301WleyT98MSxVHPZCA6M`. Maximum: 50 IDs.\n',
      examples: ['7ouMYWpwJ422jRcDASZB7P,4VqPOruhp5EdPBeR92t6lQ,2takcwOaAZWiXQijPHIx7B'],
    }),
  ),
)

export const Oauth20SecurityScheme = {
  description: 'Spotify supports OAuth 2.0 for authenticating all API requests.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.spotify.com/authorize',
      scopes: {
        'app-remote-control': 'Communicate with the Spotify app on your device.\n',
        'playlist-modify-private': 'Manage your private playlists.\n',
        'playlist-modify-public': 'Manage your public playlists.\n',
        'playlist-read-collaborative': 'Access your collaborative playlists.\n',
        'playlist-read-private': 'Access your private playlists.\n',
        streaming: 'Play content and control playback on your other devices.\n',
        'ugc-image-upload': 'Upload images to Spotify on your behalf.\n',
        'user-follow-modify': 'Manage your saved content.\n',
        'user-follow-read': 'Access your followers and who you are following.\n',
        'user-library-modify': 'Manage your saved content.\n',
        'user-library-read': 'Access your saved content.\n',
        'user-modify-playback-state':
          'Control playback on your Spotify clients and Spotify Connect devices.\n',
        'user-read-currently-playing': 'Read your currently playing content.\n',
        'user-read-email': 'Get your real email address.\n',
        'user-read-playback-position': 'Read your position in content you have played.\n',
        'user-read-playback-state':
          'Read your currently playing content and Spotify Connect devices information.\n',
        'user-read-private': 'Access your subscription details.\n',
        'user-read-recently-played': 'Access your recently played items.\n',
        'user-top-read': 'Read your top artists and content.\n',
      },
      tokenUrl: 'https://accounts.spotify.com/api/token',
    },
  },
  type: 'oauth2',
}

export const ArrayOfBooleansResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Array(Type.Boolean(), { examples: [[false, true]] })),
      ),
    },
  },
  description: 'Array of booleans',
}
export const ArrayOfImagesResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ImageObjectSchema))) },
  },
  description: 'A set of images',
}
export const CursorPagedArtistsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ artists: CursorPagingSimplifiedArtistObjectSchema })),
      ),
    },
  },
  description: 'A paged set of artists',
}
export const CursorPagedPlayHistoryResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(CursorPagingPlayHistoryObjectSchema)),
    },
  },
  description: 'A paged set of tracks',
}
export const ForbiddenResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ error: ErrorObjectSchema }))),
    },
  },
  description:
    "Bad OAuth request (wrong consumer key, bad nonce, expired\ntimestamp...). Unfortunately, re-authenticating the user won't help here.\n",
}
export const ManyAlbumsResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ albums: Type.Array(AlbumObjectSchema) }))),
    },
  },
  description: 'A set of albums',
}
export const ManyArtistsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ artists: Type.Array(ArtistObjectSchema) })),
      ),
    },
  },
  description: 'A set of artists',
}
export const ManyAudioFeaturesResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ audio_features: Type.Array(AudioFeaturesObjectSchema) })),
      ),
    },
  },
  description: 'A set of audio features',
}
export const ManyAudiobooksResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ audiobooks: Type.Array(AudiobookObjectSchema) })),
      ),
    },
  },
  description: 'A set of audiobooks',
}
export const ManyChaptersResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ chapters: Type.Array(ChapterObjectSchema) })),
      ),
    },
  },
  description: 'A set of chapters',
}
export const ManyDevicesResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(DevicesObjectSchema)) } },
  description: 'A set of devices',
}
export const ManyEpisodesResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ episodes: Type.Array(EpisodeObjectSchema) })),
      ),
    },
  },
  description: 'A set of episodes',
}
export const ManyGenresResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            genres: Type.Array(Type.String(), { examples: [['alternative', 'samba']] }),
          }),
        ),
      ),
    },
  },
  description: 'A set of genres',
}
export const ManySimplifiedShowsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ shows: Type.Array(SimplifiedShowObjectSchema) })),
      ),
    },
  },
  description: 'A set of shows',
}
export const ManyTracksResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ tracks: Type.Array(TrackObjectSchema) }))),
    },
  },
  description: 'A set of tracks',
}
export const MarketsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            markets: Type.Optional(Type.Array(Type.String(), { examples: [['CA', 'BR', 'IT']] })),
          }),
        ),
      ),
    },
  },
  description: 'A markets object with an array of country codes',
}
export const OneAlbumResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(AlbumObjectSchema)) } },
  description: 'An album',
}
export const OneArtistResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ArtistObjectSchema)) } },
  description: 'An artist',
}
export const OneAudioAnalysisResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(AudioAnalysisObjectSchema)) },
  },
  description: 'Audio analysis for one track',
}
export const OneAudioFeaturesResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(AudioFeaturesObjectSchema)) },
  },
  description: 'Audio features for one track',
}
export const OneAudiobookResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(AudiobookObjectSchema)) } },
  description: 'An Audiobook',
}
export const OneCategoryResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(CategoryObjectSchema)) } },
  description: 'A category',
}
export const OneChapterResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ChapterObjectSchema)) } },
  description: 'A Chapter',
}
export const OneCurrentlyPlayingResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(CurrentlyPlayingContextObjectSchema)),
    },
  },
  description: 'Information about playback',
}
export const OneCurrentlyPlayingTrackResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CurrentlyPlayingObjectSchema)) },
  },
  description: 'Information about the currently playing track',
}
export const OneEpisodeResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(EpisodeObjectSchema)) } },
  description: 'An episode',
}
export const OnePlaylistResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlaylistObjectSchema)) } },
  description: 'A playlist',
}
export const OnePrivateUserResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PrivateUserObjectSchema)) },
  },
  description: 'A user',
}
export const OnePublicUserResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PublicUserObjectSchema)) } },
  description: 'A user',
}
export const OneRecommendationsResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(RecommendationsObjectSchema)) },
  },
  description: 'A set of recommendations',
}
export const OneShowResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ShowObjectSchema)) } },
  description: 'A show',
}
export const OneTrackResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(TrackObjectSchema)) } },
  description: 'A track',
}
export const PagedAlbumsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ albums: PagingSimplifiedAlbumObjectSchema })),
      ),
    },
  },
  description: 'A paged set of albums',
}
export const PagedCategoriesResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            categories: Type.Intersect([
              PagingObjectSchema,
              Type.Object({ items: Type.Optional(Type.Array(CategoryObjectSchema)) }),
            ]),
          }),
        ),
      ),
    },
  },
  description: 'A paged set of categories',
}
export const PagedFeaturedPlaylistsResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(PagingFeaturedPlaylistObjectSchema)),
    },
  },
  description: 'A paged set of playlists',
}
export const PagedPlaylistsResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PagingPlaylistObjectSchema)) },
  },
  description: 'A paged set of playlists',
}
export const PagingArtistObjectResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PagingArtistObjectSchema)) },
  },
  description: 'Pages of artists',
}
export const PagingPlaylistTrackObjectResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PagingPlaylistTrackObjectSchema)) },
  },
  description: 'Pages of tracks',
}
export const PagingSavedAlbumObjectResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PagingSavedAlbumObjectSchema)) },
  },
  description: 'Pages of albums',
}
export const PagingSavedAudiobookObjectResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PagingSavedAudiobookObjectSchema)) },
  },
  description: 'Pages of saved audiobooks',
}
export const PagingSavedEpisodeObjectResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PagingSavedEpisodeObjectSchema)) },
  },
  description: 'Pages of episodes',
}
export const PagingSavedShowObjectResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PagingSavedShowObjectSchema)) },
  },
  description: 'Pages of shows',
}
export const PagingSavedTrackObjectResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PagingSavedTrackObjectSchema)) },
  },
  description: 'Pages of tracks',
}
export const PagingSimplifiedAlbumObjectResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PagingSimplifiedAlbumObjectSchema)) },
  },
  description: 'Pages of albums',
}
export const PagingSimplifiedArtistObjectResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(PagingSimplifiedArtistObjectSchema)),
    },
  },
  description: 'Pages of artists',
}
export const PagingSimplifiedAudiobookObjectResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(PagingSimplifiedAudiobookObjectSchema)),
    },
  },
  description: 'Pages of audiobooks',
}
export const PagingSimplifiedChapterObjectResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(PagingSimplifiedChapterObjectSchema)),
    },
  },
  description: 'Pages of chapters',
}
export const PagingSimplifiedEpisodeObjectResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(PagingSimplifiedEpisodeObjectSchema)),
    },
  },
  description: 'Pages of episodes',
}
export const PagingSimplifiedShowObjectResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PagingSimplifiedShowObjectSchema)) },
  },
  description: 'Pages of shows',
}
export const PagingSimplifiedTrackObjectResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PagingSimplifiedTrackObjectSchema)) },
  },
  description: 'Pages of tracks',
}
export const PagingTrackObjectResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PagingTrackObjectSchema)) },
  },
  description: 'Pages of tracks',
}
export const PlaylistSnapshotIdResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ snapshot_id: Type.Optional(Type.String({ examples: ['abc'] })) }),
        ),
      ),
    },
  },
  description: 'A snapshot ID for the playlist',
}
export const QueueResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(QueueObjectSchema)) } },
  description: 'Information about the queue',
}
export const SearchItemsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            albums: Type.Optional(PagingSimplifiedAlbumObjectSchema),
            artists: Type.Optional(PagingArtistObjectSchema),
            audiobooks: Type.Optional(PagingSimplifiedAudiobookObjectSchema),
            episodes: Type.Optional(PagingSimplifiedEpisodeObjectSchema),
            playlists: Type.Optional(PagingPlaylistObjectSchema),
            shows: Type.Optional(PagingSimplifiedShowObjectSchema),
            tracks: Type.Optional(PagingTrackObjectSchema),
          }),
        ),
      ),
    },
  },
  description: 'Search response',
}
export const TooManyRequestsResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ error: ErrorObjectSchema }))),
    },
  },
  description: 'The app has exceeded its rate limits.\n',
}
export const UnauthorizedResponse = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ error: ErrorObjectSchema }))),
    },
  },
  description:
    'Bad or expired token. This can happen if the user revoked a token or\nthe access token has expired. You should re-authenticate the user.\n',
}
