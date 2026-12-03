import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ExternalUrlObjectSchema = z
  .object({
    spotify: z
      .string()
      .meta({
        description:
          'The [Spotify URL](/documentation/web-api/#spotify-uris-and-ids) for the object.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ExternalUrlObject' })

export type ExternalUrlObject = z.infer<typeof ExternalUrlObjectSchema>

export const ImageObjectSchema = z
  .object({
    height: z
      .int()
      .nullable()
      .meta({ description: 'The image height in pixels.\n', examples: [300] }),
    url: z
      .string()
      .meta({
        description: 'The source URL of the image.\n',
        examples: ['https://i.scdn.co/image/ab67616d00001e02ff9ca10b55ce82ae553c8228\n'],
      }),
    width: z
      .int()
      .nullable()
      .meta({ description: 'The image width in pixels.\n', examples: [300] }),
  })
  .meta({ ref: 'ImageObject' })

export type ImageObject = z.infer<typeof ImageObjectSchema>

export const AlbumRestrictionObjectSchema = z
  .object({
    reason: z
      .enum(['market', 'product', 'explicit'])
      .meta({
        description:
          "The reason for the restriction. Albums may be restricted if the content is not available in a given market, to the user's subscription type, or when the user's account is set to not play explicit content.\nAdditional reasons may be added in the future.\n",
      })
      .exactOptional(),
  })
  .meta({ ref: 'AlbumRestrictionObject' })

export type AlbumRestrictionObject = z.infer<typeof AlbumRestrictionObjectSchema>

export const AlbumBaseSchema = z
  .object({
    album_type: z
      .enum(['album', 'single', 'compilation'])
      .meta({ description: 'The type of the album.\n', examples: ['compilation'] }),
    available_markets: z
      .array(z.string())
      .meta({
        description:
          'The markets in which the album is available: [ISO 3166-1 alpha-2 country codes](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2). _**NOTE**: an album is considered available in a market when at least 1 of its tracks is available in that market._\n',
        examples: [['CA', 'BR', 'IT']],
      }),
    external_urls: ExternalUrlObjectSchema.meta({
      description: 'Known external URLs for this album.\n',
    }),
    href: z
      .string()
      .meta({
        description: 'A link to the Web API endpoint providing full details of the album.\n',
      }),
    id: z
      .string()
      .meta({
        description:
          'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the album.\n',
        examples: ['2up3OPMp9Tb4dAKM2erWXQ'],
      }),
    images: z
      .array(ImageObjectSchema)
      .meta({ description: 'The cover art for the album in various sizes, widest first.\n' }),
    name: z
      .string()
      .meta({
        description:
          'The name of the album. In case of an album takedown, the value may be an empty string.\n',
      }),
    release_date: z
      .string()
      .meta({ description: 'The date the album was first released.\n', examples: ['1981-12'] }),
    release_date_precision: z
      .enum(['year', 'month', 'day'])
      .meta({
        description: 'The precision with which `release_date` value is known.\n',
        examples: ['year'],
      }),
    restrictions: AlbumRestrictionObjectSchema.meta({
      description: 'Included in the response when a content restriction is applied.\n',
    }).exactOptional(),
    total_tracks: z
      .int()
      .meta({ description: 'The number of tracks in the album.', examples: [9] }),
    type: z.literal('album').meta({ description: 'The object type.\n' }),
    uri: z
      .string()
      .meta({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the album.\n',
        examples: ['spotify:album:2up3OPMp9Tb4dAKM2erWXQ'],
      }),
  })
  .meta({ ref: 'AlbumBase' })

export type AlbumBase = z.infer<typeof AlbumBaseSchema>

export const SimplifiedArtistObjectSchema = z
  .object({
    external_urls: ExternalUrlObjectSchema.meta({
      description: 'Known external URLs for this artist.\n',
    }).exactOptional(),
    href: z
      .string()
      .meta({
        description: 'A link to the Web API endpoint providing full details of the artist.\n',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the artist.\n',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the artist.\n' }).exactOptional(),
    type: z.literal('artist').meta({ description: 'The object type.\n' }).exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the artist.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SimplifiedArtistObject' })

export type SimplifiedArtistObject = z.infer<typeof SimplifiedArtistObjectSchema>

export const CopyrightObjectSchema = z
  .object({
    text: z
      .string()
      .meta({ description: 'The copyright text for this content.\n' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of copyright: `C` = the copyright, `P` = the sound recording (performance) copyright.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CopyrightObject' })

export type CopyrightObject = z.infer<typeof CopyrightObjectSchema>

export const ExternalIdObjectSchema = z
  .object({
    ean: z
      .string()
      .meta({
        description:
          '[International Article Number](http://en.wikipedia.org/wiki/International_Article_Number_%28EAN%29)\n',
      })
      .exactOptional(),
    isrc: z
      .string()
      .meta({
        description:
          '[International Standard Recording Code](http://en.wikipedia.org/wiki/International_Standard_Recording_Code)\n',
      })
      .exactOptional(),
    upc: z
      .string()
      .meta({
        description:
          '[Universal Product Code](http://en.wikipedia.org/wiki/Universal_Product_Code)\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ExternalIdObject' })

export type ExternalIdObject = z.infer<typeof ExternalIdObjectSchema>

export const PagingObjectSchema = z
  .looseObject({
    href: z
      .string()
      .meta({
        description: 'A link to the Web API endpoint returning the full result of the request\n',
        examples: ['https://api.spotify.com/v1/me/shows?offset=0&limit=20\n'],
      }),
    limit: z
      .int()
      .meta({
        description:
          'The maximum number of items in the response (as set in the query or by default).\n',
        examples: [20],
      }),
    next: z
      .string()
      .nullable()
      .meta({
        description: 'URL to the next page of items. ( `null` if none)\n',
        examples: ['https://api.spotify.com/v1/me/shows?offset=1&limit=1'],
      }),
    offset: z
      .int()
      .meta({
        description: 'The offset of the items returned (as set in the query or by default)\n',
        examples: [0],
      }),
    previous: z
      .string()
      .nullable()
      .meta({
        description: 'URL to the previous page of items. ( `null` if none)\n',
        examples: ['https://api.spotify.com/v1/me/shows?offset=1&limit=1'],
      }),
    total: z
      .int()
      .meta({ description: 'The total number of items available to return.\n', examples: [4] }),
  })
  .refine((val) => ['items'].every((key) => key in val))
  .meta({ ref: 'PagingObject' })

export type PagingObject = z.infer<typeof PagingObjectSchema>

export const LinkedTrackObjectSchema = z
  .object({
    external_urls: ExternalUrlObjectSchema.meta({
      description: 'Known external URLs for this track.\n',
    }).exactOptional(),
    href: z
      .string()
      .meta({
        description: 'A link to the Web API endpoint providing full details of the track.\n',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the track.\n',
      })
      .exactOptional(),
    type: z.string().meta({ description: 'The object type: "track".\n' }).exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the track.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'LinkedTrackObject' })

export type LinkedTrackObject = z.infer<typeof LinkedTrackObjectSchema>

export const TrackRestrictionObjectSchema = z
  .object({
    reason: z
      .string()
      .meta({
        description:
          "The reason for the restriction. Supported values:\n- `market` - The content item is not available in the given market.\n- `product` - The content item is not available for the user's subscription type.\n- `explicit` - The content item is explicit and the user's account is set to not play explicit content.\n\nAdditional reasons may be added in the future.\n**Note**: If you use this field, make sure that your application safely handles unknown values.\n",
      })
      .exactOptional(),
  })
  .meta({ ref: 'TrackRestrictionObject' })

export type TrackRestrictionObject = z.infer<typeof TrackRestrictionObjectSchema>

export const SimplifiedTrackObjectSchema = z
  .object({
    artists: z
      .array(SimplifiedArtistObjectSchema)
      .meta({
        description:
          'The artists who performed the track. Each artist object includes a link in `href` to more detailed information about the artist.',
      })
      .exactOptional(),
    available_markets: z
      .array(z.string())
      .meta({
        description:
          'A list of the countries in which the track can be played, identified by their [ISO 3166-1 alpha-2](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.\n',
      })
      .exactOptional(),
    disc_number: z
      .int()
      .meta({
        description:
          'The disc number (usually `1` unless the album consists of more than one disc).',
      })
      .exactOptional(),
    duration_ms: z.int().meta({ description: 'The track length in milliseconds.' }).exactOptional(),
    explicit: z
      .boolean()
      .meta({
        description:
          'Whether or not the track has explicit lyrics ( `true` = yes it does; `false` = no it does not OR unknown).',
      })
      .exactOptional(),
    external_urls: ExternalUrlObjectSchema.meta({
      description: 'External URLs for this track.\n',
    }).exactOptional(),
    href: z
      .string()
      .meta({ description: 'A link to the Web API endpoint providing full details of the track.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the track.\n',
      })
      .exactOptional(),
    is_local: z
      .boolean()
      .meta({ description: 'Whether or not the track is from a local file.\n' })
      .exactOptional(),
    is_playable: z
      .boolean()
      .meta({
        description:
          'Part of the response when [Track Relinking](/documentation/general/guides/track-relinking-guide/) is applied. If `true`, the track is playable in the given market. Otherwise `false`.\n',
      })
      .exactOptional(),
    linked_from: LinkedTrackObjectSchema.meta({
      description:
        'Part of the response when [Track Relinking](/documentation/general/guides/track-relinking-guide/) is applied and is only part of the response if the track linking, in fact, exists. The requested track has been replaced with a different track. The track in the `linked_from` object contains information about the originally requested track.',
    }).exactOptional(),
    name: z.string().meta({ description: 'The name of the track.' }).exactOptional(),
    preview_url: z
      .string()
      .meta({ description: 'A URL to a 30 second preview (MP3 format) of the track.\n' })
      .exactOptional(),
    restrictions: TrackRestrictionObjectSchema.meta({
      description: 'Included in the response when a content restriction is applied.\n',
    }).exactOptional(),
    track_number: z
      .int()
      .meta({
        description:
          'The number of the track. If an album has several discs, the track number is the number on the specified disc.\n',
      })
      .exactOptional(),
    type: z.string().meta({ description: 'The object type: "track".\n' }).exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the track.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SimplifiedTrackObject' })

export type SimplifiedTrackObject = z.infer<typeof SimplifiedTrackObjectSchema>

export const PagingSimplifiedTrackObjectSchema = z
  .intersection(
    PagingObjectSchema,
    z.object({ items: z.array(SimplifiedTrackObjectSchema).exactOptional() }),
  )
  .meta({ ref: 'PagingSimplifiedTrackObject' })

export type PagingSimplifiedTrackObject = z.infer<typeof PagingSimplifiedTrackObjectSchema>

export const AlbumObjectSchema = z
  .intersection(
    AlbumBaseSchema,
    z.object({
      artists: z
        .array(SimplifiedArtistObjectSchema)
        .meta({
          description:
            'The artists of the album. Each artist object includes a link in `href` to more detailed information about the artist.\n',
        })
        .exactOptional(),
      copyrights: z
        .array(CopyrightObjectSchema)
        .meta({ description: 'The copyright statements of the album.' })
        .exactOptional(),
      external_ids: ExternalIdObjectSchema.meta({
        description: 'Known external IDs for the album.\n',
      }).exactOptional(),
      genres: z
        .array(z.string())
        .meta({
          description:
            'A list of the genres used to classify the album. (If not yet classified, the array is empty.)',
        })
        .exactOptional(),
      label: z.string().meta({ description: 'The label for the album.' }).exactOptional(),
      popularity: z
        .int()
        .meta({
          description:
            "The popularity of the album, with 100 being the most popular. The popularity is calculated from the popularity of the album's individual tracks.",
        })
        .exactOptional(),
      tracks: PagingSimplifiedTrackObjectSchema.meta({
        description: 'The tracks of the album.\n',
      }).exactOptional(),
    }),
  )
  .meta({ ref: 'AlbumObject' })

export type AlbumObject = z.infer<typeof AlbumObjectSchema>

export const FollowersObjectSchema = z
  .object({
    href: z
      .string()
      .nullable()
      .meta({
        description:
          'This will always be set to null, as the Web API does not support it at the moment.\n',
      })
      .exactOptional(),
    total: z.int().meta({ description: 'The total number of followers.\n' }).exactOptional(),
  })
  .meta({ ref: 'FollowersObject' })

export type FollowersObject = z.infer<typeof FollowersObjectSchema>

export const ArtistObjectSchema = z
  .object({
    external_urls: ExternalUrlObjectSchema.meta({
      description: 'Known external URLs for this artist.\n',
    }).exactOptional(),
    followers: FollowersObjectSchema.meta({
      description: 'Information about the followers of the artist.\n',
    }).exactOptional(),
    genres: z
      .array(z.string())
      .meta({
        description:
          'A list of the genres the artist is associated with. If not yet classified, the array is empty.\n',
        examples: [['Prog rock', 'Grunge']],
      })
      .exactOptional(),
    href: z
      .string()
      .meta({
        description: 'A link to the Web API endpoint providing full details of the artist.\n',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the artist.\n',
      })
      .exactOptional(),
    images: z
      .array(ImageObjectSchema)
      .meta({ description: 'Images of the artist in various sizes, widest first.\n' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the artist.\n' }).exactOptional(),
    popularity: z
      .int()
      .meta({
        description:
          "The popularity of the artist. The value will be between 0 and 100, with 100 being the most popular. The artist's popularity is calculated from the popularity of all the artist's tracks.\n",
      })
      .exactOptional(),
    type: z.literal('artist').meta({ description: 'The object type.\n' }).exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the artist.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ArtistObject' })

export type ArtistObject = z.infer<typeof ArtistObjectSchema>

export const TimeIntervalObjectSchema = z
  .object({
    confidence: z
      .number()
      .min(0)
      .max(1)
      .meta({
        description: 'The confidence, from 0.0 to 1.0, of the reliability of the interval.',
        examples: [0.925],
      })
      .exactOptional(),
    duration: z
      .number()
      .meta({ description: 'The duration (in seconds) of the time interval.', examples: [2.18749] })
      .exactOptional(),
    start: z
      .number()
      .meta({
        description: 'The starting point (in seconds) of the time interval.',
        examples: [0.49567],
      })
      .exactOptional(),
  })
  .meta({ ref: 'TimeIntervalObject' })

export type TimeIntervalObject = z.infer<typeof TimeIntervalObjectSchema>

export const TimeSignatureSchema = z
  .int()
  .min(3)
  .max(7)
  .meta({
    description:
      'An estimated time signature. The time signature (meter) is a notational convention to specify how many beats are in each bar (or measure). The time signature ranges from 3 to 7 indicating time signatures of "3/4", to "7/4".',
    examples: [4],
  })
  .meta({ ref: 'TimeSignature' })

export type TimeSignature = z.infer<typeof TimeSignatureSchema>

export const SectionObjectSchema = z
  .object({
    confidence: z
      .number()
      .min(0)
      .max(1)
      .meta({
        description:
          'The confidence, from 0.0 to 1.0, of the reliability of the section\'s "designation".',
        examples: [1],
      })
      .exactOptional(),
    duration: z
      .number()
      .meta({ description: 'The duration (in seconds) of the section.', examples: [6.97092] })
      .exactOptional(),
    key: z
      .int()
      .meta({
        description:
          'The estimated overall key of the section. The values in this field ranging from 0 to 11 mapping to pitches using standard Pitch Class notation (E.g. 0 = C, 1 = C♯/D♭, 2 = D, and so on). If no key was detected, the value is -1.',
        examples: [9],
      })
      .exactOptional(),
    key_confidence: z
      .number()
      .min(0)
      .max(1)
      .meta({
        description:
          'The confidence, from 0.0 to 1.0, of the reliability of the key. Songs with many key changes may correspond to low values in this field.',
        examples: [0.297],
      })
      .exactOptional(),
    loudness: z
      .number()
      .meta({
        description:
          'The overall loudness of the section in decibels (dB). Loudness values are useful for comparing relative loudness of sections within tracks.',
        examples: [-14.938],
      })
      .exactOptional(),
    mode: z
      .union([z.literal(-1), z.literal(0), z.literal(1)])
      .meta({
        description:
          'Indicates the modality (major or minor) of a section, the type of scale from which its melodic content is derived. This field will contain a 0 for "minor", a 1 for "major", or a -1 for no result. Note that the major key (e.g. C major) could more likely be confused with the minor key at 3 semitones lower (e.g. A minor) as both keys carry the same pitches.',
      })
      .exactOptional(),
    mode_confidence: z
      .number()
      .min(0)
      .max(1)
      .meta({
        description: 'The confidence, from 0.0 to 1.0, of the reliability of the `mode`.',
        examples: [0.471],
      })
      .exactOptional(),
    start: z
      .number()
      .meta({ description: 'The starting point (in seconds) of the section.', examples: [0] })
      .exactOptional(),
    tempo: z
      .number()
      .meta({
        description:
          'The overall estimated tempo of the section in beats per minute (BPM). In musical terminology, tempo is the speed or pace of a given piece and derives directly from the average beat duration.',
        examples: [113.178],
      })
      .exactOptional(),
    tempo_confidence: z
      .number()
      .min(0)
      .max(1)
      .meta({
        description:
          "The confidence, from 0.0 to 1.0, of the reliability of the tempo. Some tracks contain tempo changes or sounds which don't contain tempo (like pure speech) which would correspond to a low value in this field.",
        examples: [0.647],
      })
      .exactOptional(),
    time_signature: TimeSignatureSchema.exactOptional(),
    time_signature_confidence: z
      .number()
      .min(0)
      .max(1)
      .meta({
        description:
          'The confidence, from 0.0 to 1.0, of the reliability of the `time_signature`. Sections with time signature changes may correspond to low values in this field.',
        examples: [1],
      })
      .exactOptional(),
  })
  .meta({ ref: 'SectionObject' })

export type SectionObject = z.infer<typeof SectionObjectSchema>

export const SegmentObjectSchema = z
  .object({
    confidence: z
      .number()
      .min(0)
      .max(1)
      .meta({
        description:
          'The confidence, from 0.0 to 1.0, of the reliability of the segmentation. Segments of the song which are difficult to logically segment (e.g: noise) may correspond to low values in this field.\n',
        examples: [0.435],
      })
      .exactOptional(),
    duration: z
      .number()
      .meta({ description: 'The duration (in seconds) of the segment.', examples: [0.19891] })
      .exactOptional(),
    loudness_end: z
      .number()
      .meta({
        description:
          'The offset loudness of the segment in decibels (dB). This value should be equivalent to the loudness_start of the following segment.',
        examples: [0],
      })
      .exactOptional(),
    loudness_max: z
      .number()
      .meta({
        description:
          'The peak loudness of the segment in decibels (dB). Combined with `loudness_start` and `loudness_max_time`, these components can be used to describe the "attack" of the segment.',
        examples: [-14.25],
      })
      .exactOptional(),
    loudness_max_time: z
      .number()
      .meta({
        description:
          'The segment-relative offset of the segment peak loudness in seconds. Combined with `loudness_start` and `loudness_max`, these components can be used to desctibe the "attack" of the segment.',
        examples: [0.07305],
      })
      .exactOptional(),
    loudness_start: z
      .number()
      .meta({
        description:
          'The onset loudness of the segment in decibels (dB). Combined with `loudness_max` and `loudness_max_time`, these components can be used to describe the "attack" of the segment.',
        examples: [-23.053],
      })
      .exactOptional(),
    pitches: z
      .array(z.number().min(0).max(1))
      .meta({
        description:
          'Pitch content is given by a “chroma” vector, corresponding to the 12 pitch classes C, C#, D to B, with values ranging from 0 to 1 that describe the relative dominance of every pitch in the chromatic scale. For example a C Major chord would likely be represented by large values of C, E and G (i.e. classes 0, 4, and 7).\n\nVectors are normalized to 1 by their strongest dimension, therefore noisy sounds are likely represented by values that are all close to 1, while pure tones are described by one value at 1 (the pitch) and others near 0.\nAs can be seen below, the 12 vector indices are a combination of low-power spectrum values at their respective pitch frequencies.\n![pitch vector](https://developer.spotify.com/assets/audio/Pitch_vector.png)\n',
        examples: [[0.212, 0.141, 0.294]],
      })
      .exactOptional(),
    start: z
      .number()
      .meta({ description: 'The starting point (in seconds) of the segment.', examples: [0.70154] })
      .exactOptional(),
    timbre: z
      .array(z.number())
      .meta({
        description:
          'Timbre is the quality of a musical note or sound that distinguishes different types of musical instruments, or voices. It is a complex notion also referred to as sound color, texture, or tone quality, and is derived from the shape of a segment’s spectro-temporal surface, independently of pitch and loudness. The timbre feature is a vector that includes 12 unbounded values roughly centered around 0. Those values are high level abstractions of the spectral surface, ordered by degree of importance.\n\nFor completeness however, the first dimension represents the average loudness of the segment; second emphasizes brightness; third is more closely correlated to the flatness of a sound; fourth to sounds with a stronger attack; etc. See an image below representing the 12 basis functions (i.e. template segments).\n![timbre basis functions](https://developer.spotify.com/assets/audio/Timbre_basis_functions.png)\n\nThe actual timbre of the segment is best described as a linear combination of these 12 basis functions weighted by the coefficient values: timbre = c1 x b1 + c2 x b2 + ... + c12 x b12, where c1 to c12 represent the 12 coefficients and b1 to b12 the 12 basis functions as displayed below. Timbre vectors are best used in comparison with each other.\n',
        examples: [[42.115, 64.373, -0.233]],
      })
      .exactOptional(),
  })
  .meta({ ref: 'SegmentObject' })

export type SegmentObject = z.infer<typeof SegmentObjectSchema>

export const KeySchema = z
  .int()
  .min(-1)
  .max(11)
  .meta({
    description:
      'The key the track is in. Integers map to pitches using standard [Pitch Class notation](https://en.wikipedia.org/wiki/Pitch_class). E.g. 0 = C, 1 = C♯/D♭, 2 = D, and so on. If no key was detected, the value is -1.\n',
    examples: [9],
  })
  .meta({ ref: 'Key' })

export type Key = z.infer<typeof KeySchema>

export const LoudnessSchema = z
  .float32()
  .meta({
    description:
      'The overall loudness of a track in decibels (dB). Loudness values are averaged across the entire track and are useful for comparing relative loudness of tracks. Loudness is the quality of a sound that is the primary psychological correlate of physical strength (amplitude). Values typically range between -60 and 0 db.\n',
    examples: [-5.883],
  })
  .meta({ ref: 'Loudness' })

export type Loudness = z.infer<typeof LoudnessSchema>

export const ModeSchema = z
  .int()
  .meta({
    description:
      'Mode indicates the modality (major or minor) of a track, the type of scale from which its melodic content is derived. Major is represented by 1 and minor is 0.\n',
    examples: [0],
  })
  .meta({ ref: 'Mode' })

export type Mode = z.infer<typeof ModeSchema>

export const TempoSchema = z
  .float32()
  .meta({
    description:
      'The overall estimated tempo of a track in beats per minute (BPM). In musical terminology, tempo is the speed or pace of a given piece and derives directly from the average beat duration.\n',
    examples: [118.211],
  })
  .meta({ ref: 'Tempo' })

export type Tempo = z.infer<typeof TempoSchema>

export const AudioAnalysisObjectSchema = z
  .object({
    bars: z
      .array(TimeIntervalObjectSchema)
      .meta({
        description:
          'The time intervals of the bars throughout the track. A bar (or measure) is a segment of time defined as a given number of beats.',
      })
      .exactOptional(),
    beats: z
      .array(TimeIntervalObjectSchema)
      .meta({
        description:
          'The time intervals of beats throughout the track. A beat is the basic time unit of a piece of music; for example, each tick of a metronome. Beats are typically multiples of tatums.',
      })
      .exactOptional(),
    meta: z
      .object({
        analysis_time: z
          .number()
          .meta({
            description: 'The amount of time taken to analyze this track.',
            examples: [6.93906],
          })
          .exactOptional(),
        analyzer_version: z
          .string()
          .meta({
            description: 'The version of the Analyzer used to analyze this track.',
            examples: ['4.0.0'],
          })
          .exactOptional(),
        detailed_status: z
          .string()
          .meta({
            description:
              'A detailed status code for this track. If analysis data is missing, this code may explain why.',
            examples: ['OK'],
          })
          .exactOptional(),
        input_process: z
          .string()
          .meta({
            description: "The method used to read the track's audio data.",
            examples: ['libvorbisfile L+R 44100->22050'],
          })
          .exactOptional(),
        platform: z
          .string()
          .meta({
            description: "The platform used to read the track's audio data.",
            examples: ['Linux'],
          })
          .exactOptional(),
        status_code: z
          .int()
          .meta({
            description:
              'The return code of the analyzer process. 0 if successful, 1 if any errors occurred.',
            examples: [0],
          })
          .exactOptional(),
        timestamp: z
          .int()
          .meta({
            description: 'The Unix timestamp (in seconds) at which this track was analyzed.',
            examples: [1495193577],
          })
          .exactOptional(),
      })
      .exactOptional(),
    sections: z
      .array(SectionObjectSchema)
      .meta({
        description:
          'Sections are defined by large variations in rhythm or timbre, e.g. chorus, verse, bridge, guitar solo, etc. Each section contains its own descriptions of tempo, key, mode, time_signature, and loudness.',
      })
      .exactOptional(),
    segments: z
      .array(SegmentObjectSchema)
      .meta({
        description: 'Each segment contains a roughly conisistent sound throughout its duration.',
      })
      .exactOptional(),
    tatums: z
      .array(TimeIntervalObjectSchema)
      .meta({
        description:
          'A tatum represents the lowest regular pulse train that a listener intuitively infers from the timing of perceived musical events (segments).',
      })
      .exactOptional(),
    track: z
      .object({
        analysis_channels: z
          .int()
          .meta({
            description:
              'The number of channels used for analysis. If 1, all channels are summed together to mono before analysis.',
            examples: [1],
          })
          .exactOptional(),
        analysis_sample_rate: z
          .int()
          .meta({
            description:
              'The sample rate used to decode and analyze this track. May differ from the actual sample rate of this track available on Spotify.',
            examples: [22050],
          })
          .exactOptional(),
        code_version: z
          .number()
          .meta({
            description:
              'A version number for the Echo Nest Musical Fingerprint format used in the codestring field.',
            examples: [3.15],
          })
          .exactOptional(),
        codestring: z
          .string()
          .meta({
            description:
              'An [Echo Nest Musical Fingerprint (ENMFP)](https://academiccommons.columbia.edu/doi/10.7916/D8Q248M4) codestring for this track.',
          })
          .exactOptional(),
        duration: z
          .number()
          .meta({ description: 'Length of the track in seconds.', examples: [207.95985] })
          .exactOptional(),
        echoprint_version: z
          .number()
          .meta({
            description:
              'A version number for the EchoPrint format used in the echoprintstring field.',
            examples: [4.15],
          })
          .exactOptional(),
        echoprintstring: z
          .string()
          .meta({
            description:
              'An [EchoPrint](https://github.com/spotify/echoprint-codegen) codestring for this track.',
          })
          .exactOptional(),
        end_of_fade_in: z
          .number()
          .meta({
            description:
              "The time, in seconds, at which the track's fade-in period ends. If the track has no fade-in, this will be 0.0.",
            examples: [0],
          })
          .exactOptional(),
        key: KeySchema.exactOptional(),
        key_confidence: z
          .number()
          .min(0)
          .max(1)
          .meta({
            description: 'The confidence, from 0.0 to 1.0, of the reliability of the `key`.',
            examples: [0.408],
          })
          .exactOptional(),
        loudness: LoudnessSchema.exactOptional(),
        mode: ModeSchema.exactOptional(),
        mode_confidence: z
          .number()
          .min(0)
          .max(1)
          .meta({
            description: 'The confidence, from 0.0 to 1.0, of the reliability of the `mode`.',
            examples: [0.485],
          })
          .exactOptional(),
        num_samples: z
          .int()
          .meta({
            description:
              'The exact number of audio samples analyzed from this track. See also `analysis_sample_rate`.',
            examples: [4585515],
          })
          .exactOptional(),
        offset_seconds: z
          .int()
          .meta({
            description:
              'An offset to the start of the region of the track that was analyzed. (As the entire track is analyzed, this should always be 0.)',
            examples: [0],
          })
          .exactOptional(),
        rhythm_version: z
          .number()
          .meta({
            description: 'A version number for the Rhythmstring used in the rhythmstring field.',
            examples: [1],
          })
          .exactOptional(),
        rhythmstring: z
          .string()
          .meta({
            description:
              'A Rhythmstring for this track. The format of this string is similar to the Synchstring.',
          })
          .exactOptional(),
        sample_md5: z
          .string()
          .meta({ description: 'This field will always contain the empty string.' })
          .exactOptional(),
        start_of_fade_out: z
          .number()
          .meta({
            description:
              "The time, in seconds, at which the track's fade-out period starts. If the track has no fade-out, this should match the track's length.",
            examples: [201.13705],
          })
          .exactOptional(),
        synch_version: z
          .number()
          .meta({
            description: 'A version number for the Synchstring used in the synchstring field.',
            examples: [1],
          })
          .exactOptional(),
        synchstring: z
          .string()
          .meta({
            description: 'A [Synchstring](https://github.com/echonest/synchdata) for this track.',
          })
          .exactOptional(),
        tempo: TempoSchema.exactOptional(),
        tempo_confidence: z
          .number()
          .min(0)
          .max(1)
          .meta({
            description: 'The confidence, from 0.0 to 1.0, of the reliability of the `tempo`.',
            examples: [0.73],
          })
          .exactOptional(),
        time_signature: TimeSignatureSchema.exactOptional(),
        time_signature_confidence: z
          .number()
          .min(0)
          .max(1)
          .meta({
            description:
              'The confidence, from 0.0 to 1.0, of the reliability of the `time_signature`.',
            examples: [0.994],
          })
          .exactOptional(),
        window_seconds: z
          .int()
          .meta({
            description:
              'The length of the region of the track was analyzed, if a subset of the track was analyzed. (As the entire track is analyzed, this should always be 0.)',
            examples: [0],
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'AudioAnalysisObject' })

export type AudioAnalysisObject = z.infer<typeof AudioAnalysisObjectSchema>

export const AudioFeaturesObjectSchema = z
  .object({
    acousticness: z
      .float32()
      .min(0)
      .max(1)
      .meta({
        description:
          'A confidence measure from 0.0 to 1.0 of whether the track is acoustic. 1.0 represents high confidence the track is acoustic.\n',
        examples: [0.00242],
      })
      .exactOptional(),
    analysis_url: z
      .string()
      .meta({
        description:
          'A URL to access the full audio analysis of this track. An access token is required to access this data.\n',
        examples: ['https://api.spotify.com/v1/audio-analysis/2takcwOaAZWiXQijPHIx7B\n'],
      })
      .exactOptional(),
    danceability: z
      .float32()
      .meta({
        description:
          'Danceability describes how suitable a track is for dancing based on a combination of musical elements including tempo, rhythm stability, beat strength, and overall regularity. A value of 0.0 is least danceable and 1.0 is most danceable.\n',
        examples: [0.585],
      })
      .exactOptional(),
    duration_ms: z
      .int()
      .meta({ description: 'The duration of the track in milliseconds.\n', examples: [237040] })
      .exactOptional(),
    energy: z
      .float32()
      .meta({
        description:
          'Energy is a measure from 0.0 to 1.0 and represents a perceptual measure of intensity and activity. Typically, energetic tracks feel fast, loud, and noisy. For example, death metal has high energy, while a Bach prelude scores low on the scale. Perceptual features contributing to this attribute include dynamic range, perceived loudness, timbre, onset rate, and general entropy.\n',
        examples: [0.842],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The Spotify ID for the track.\n',
        examples: ['2takcwOaAZWiXQijPHIx7B'],
      })
      .exactOptional(),
    instrumentalness: z
      .float32()
      .meta({
        description:
          'Predicts whether a track contains no vocals. "Ooh" and "aah" sounds are treated as instrumental in this context. Rap or spoken word tracks are clearly "vocal". The closer the instrumentalness value is to 1.0, the greater likelihood the track contains no vocal content. Values above 0.5 are intended to represent instrumental tracks, but confidence is higher as the value approaches 1.0.\n',
        examples: [0.00686],
      })
      .exactOptional(),
    key: KeySchema.exactOptional(),
    liveness: z
      .float32()
      .meta({
        description:
          'Detects the presence of an audience in the recording. Higher liveness values represent an increased probability that the track was performed live. A value above 0.8 provides strong likelihood that the track is live.\n',
        examples: [0.0866],
      })
      .exactOptional(),
    loudness: LoudnessSchema.exactOptional(),
    mode: ModeSchema.exactOptional(),
    speechiness: z
      .float32()
      .meta({
        description:
          'Speechiness detects the presence of spoken words in a track. The more exclusively speech-like the recording (e.g. talk show, audio book, poetry), the closer to 1.0 the attribute value. Values above 0.66 describe tracks that are probably made entirely of spoken words. Values between 0.33 and 0.66 describe tracks that may contain both music and speech, either in sections or layered, including such cases as rap music. Values below 0.33 most likely represent music and other non-speech-like tracks.\n',
        examples: [0.0556],
      })
      .exactOptional(),
    tempo: TempoSchema.exactOptional(),
    time_signature: TimeSignatureSchema.exactOptional(),
    track_href: z
      .string()
      .meta({
        description: 'A link to the Web API endpoint providing full details of the track.\n',
        examples: ['https://api.spotify.com/v1/tracks/2takcwOaAZWiXQijPHIx7B\n'],
      })
      .exactOptional(),
    type: z.literal('audio_features').meta({ description: 'The object type.\n' }).exactOptional(),
    uri: z
      .string()
      .meta({
        description: 'The Spotify URI for the track.\n',
        examples: ['spotify:track:2takcwOaAZWiXQijPHIx7B'],
      })
      .exactOptional(),
    valence: z
      .float32()
      .min(0)
      .max(1)
      .meta({
        description:
          'A measure from 0.0 to 1.0 describing the musical positiveness conveyed by a track. Tracks with high valence sound more positive (e.g. happy, cheerful, euphoric), while tracks with low valence sound more negative (e.g. sad, depressed, angry).\n',
        examples: [0.428],
      })
      .exactOptional(),
  })
  .meta({ ref: 'AudioFeaturesObject' })

export type AudioFeaturesObject = z.infer<typeof AudioFeaturesObjectSchema>

export const AuthorObjectSchema = z
  .object({ name: z.string().meta({ description: 'The name of the author.\n' }).exactOptional() })
  .meta({ ref: 'AuthorObject' })

export type AuthorObject = z.infer<typeof AuthorObjectSchema>

export const NarratorObjectSchema = z
  .object({ name: z.string().meta({ description: 'The name of the Narrator.\n' }).exactOptional() })
  .meta({ ref: 'NarratorObject' })

export type NarratorObject = z.infer<typeof NarratorObjectSchema>

export const AudiobookBaseSchema = z
  .object({
    authors: z
      .array(AuthorObjectSchema)
      .meta({ description: 'The author(s) for the audiobook.\n' }),
    available_markets: z
      .array(z.string())
      .meta({
        description:
          'A list of the countries in which the audiobook can be played, identified by their [ISO 3166-1 alpha-2](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.\n',
      }),
    copyrights: z
      .array(CopyrightObjectSchema)
      .meta({ description: 'The copyright statements of the audiobook.\n' }),
    description: z
      .string()
      .meta({
        description:
          'A description of the audiobook. HTML tags are stripped away from this field, use `html_description` field in case HTML tags are needed.\n',
      }),
    edition: z
      .string()
      .meta({ description: 'The edition of the audiobook.\n', examples: ['Unabridged'] })
      .exactOptional(),
    explicit: z
      .boolean()
      .meta({
        description:
          'Whether or not the audiobook has explicit content (true = yes it does; false = no it does not OR unknown).\n',
      }),
    external_urls: ExternalUrlObjectSchema.meta({
      description: 'External URLs for this audiobook.\n',
    }),
    href: z
      .string()
      .meta({
        description: 'A link to the Web API endpoint providing full details of the audiobook.\n',
      }),
    html_description: z
      .string()
      .meta({ description: 'A description of the audiobook. This field may contain HTML tags.\n' }),
    id: z
      .string()
      .meta({
        description:
          'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the audiobook.\n',
      }),
    images: z
      .array(ImageObjectSchema)
      .meta({ description: 'The cover art for the audiobook in various sizes, widest first.\n' }),
    languages: z
      .array(z.string())
      .meta({
        description:
          'A list of the languages used in the audiobook, identified by their [ISO 639](https://en.wikipedia.org/wiki/ISO_639) code.\n',
      }),
    media_type: z.string().meta({ description: 'The media type of the audiobook.\n' }),
    name: z.string().meta({ description: 'The name of the audiobook.\n' }),
    narrators: z
      .array(NarratorObjectSchema)
      .meta({ description: 'The narrator(s) for the audiobook.\n' }),
    publisher: z.string().meta({ description: 'The publisher of the audiobook.\n' }),
    total_chapters: z.int().meta({ description: 'The number of chapters in this audiobook.\n' }),
    type: z.literal('audiobook').meta({ description: 'The object type.\n' }),
    uri: z
      .string()
      .meta({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the audiobook.\n',
      }),
  })
  .meta({ ref: 'AudiobookBase' })

export type AudiobookBase = z.infer<typeof AudiobookBaseSchema>

export const ChapterRestrictionObjectSchema = z
  .object({
    reason: z
      .string()
      .meta({
        description:
          "The reason for the restriction. Supported values:\n- `market` - The content item is not available in the given market.\n- `product` - The content item is not available for the user's subscription type.\n- `explicit` - The content item is explicit and the user's account is set to not play explicit content.\n- `payment_required` - Payment is required to play the content item.\n\nAdditional reasons may be added in the future.\n**Note**: If you use this field, make sure that your application safely handles unknown values.\n",
      })
      .exactOptional(),
  })
  .meta({ ref: 'ChapterRestrictionObject' })

export type ChapterRestrictionObject = z.infer<typeof ChapterRestrictionObjectSchema>

export const ResumePointObjectSchema = z
  .object({
    fully_played: z
      .boolean()
      .meta({ description: 'Whether or not the episode has been fully played by the user.\n' })
      .exactOptional(),
    resume_position_ms: z
      .int()
      .meta({ description: "The user's most recent position in the episode in milliseconds.\n" })
      .exactOptional(),
  })
  .meta({ ref: 'ResumePointObject' })

export type ResumePointObject = z.infer<typeof ResumePointObjectSchema>

export const ChapterBaseSchema = z
  .object({
    audio_preview_url: z
      .string()
      .meta({
        description:
          'A URL to a 30 second preview (MP3 format) of the episode. `null` if not available.\n',
        examples: ['https://p.scdn.co/mp3-preview/2f37da1d4221f40b9d1a98cd191f4d6f1646ad17'],
      }),
    available_markets: z
      .array(z.string())
      .meta({
        description:
          'A list of the countries in which the chapter can be played, identified by their [ISO 3166-1 alpha-2](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.\n',
      })
      .exactOptional(),
    chapter_number: z.int().meta({ description: 'The number of the chapter\n', examples: [1] }),
    description: z
      .string()
      .meta({
        description:
          'A description of the episode. HTML tags are stripped away from this field, use `html_description` field in case HTML tags are needed.\n',
        examples: [
          'A Spotify podcast sharing fresh insights on important topics of the moment—in a way only Spotify can. You’ll hear from experts in the music, podcast and tech industries as we discover and uncover stories about our work and the world around us.\n',
        ],
      }),
    duration_ms: z
      .int()
      .meta({ description: 'The episode length in milliseconds.\n', examples: [1686230] }),
    explicit: z
      .boolean()
      .meta({
        description:
          'Whether or not the episode has explicit content (true = yes it does; false = no it does not OR unknown).\n',
      }),
    external_urls: ExternalUrlObjectSchema.meta({
      description: 'External URLs for this episode.\n',
    }),
    href: z
      .string()
      .meta({
        description: 'A link to the Web API endpoint providing full details of the episode.\n',
        examples: ['https://api.spotify.com/v1/episodes/5Xt5DXGzch68nYYamXrNxZ'],
      }),
    html_description: z
      .string()
      .meta({
        description: 'A description of the episode. This field may contain HTML tags.\n',
        examples: [
          '<p>A Spotify podcast sharing fresh insights on important topics of the moment—in a way only Spotify can. You’ll hear from experts in the music, podcast and tech industries as we discover and uncover stories about our work and the world around us.</p>\n',
        ],
      }),
    id: z
      .string()
      .meta({
        description:
          'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the episode.\n',
        examples: ['5Xt5DXGzch68nYYamXrNxZ'],
      }),
    images: z
      .array(ImageObjectSchema)
      .meta({ description: 'The cover art for the episode in various sizes, widest first.\n' }),
    is_playable: z
      .boolean()
      .meta({
        description: 'True if the episode is playable in the given market. Otherwise false.\n',
      }),
    languages: z
      .array(z.string())
      .meta({
        description:
          'A list of the languages used in the episode, identified by their [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639) code.\n',
        examples: [['fr', 'en']],
      }),
    name: z
      .string()
      .meta({
        description: 'The name of the episode.\n',
        examples: ['Starting Your Own Podcast: Tips, Tricks, and Advice From Anchor Creators\n'],
      }),
    release_date: z
      .string()
      .meta({
        description:
          'The date the episode was first released, for example `"1981-12-15"`. Depending on the precision, it might be shown as `"1981"` or `"1981-12"`.\n',
        examples: ['1981-12-15'],
      }),
    release_date_precision: z
      .enum(['year', 'month', 'day'])
      .meta({
        description: 'The precision with which `release_date` value is known.\n',
        examples: ['day'],
      }),
    restrictions: ChapterRestrictionObjectSchema.meta({
      description: 'Included in the response when a content restriction is applied.\n',
    }).exactOptional(),
    resume_point: ResumePointObjectSchema.meta({
      description:
        "The user's most recent position in the episode. Set if the supplied access token is a user token and has the scope 'user-read-playback-position'.\n",
    }),
    type: z.literal('episode').meta({ description: 'The object type.\n' }),
    uri: z
      .string()
      .meta({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the episode.\n',
        examples: ['spotify:episode:0zLhl3WsOCQHbe1BPTiHgr'],
      }),
  })
  .meta({ ref: 'ChapterBase' })

export type ChapterBase = z.infer<typeof ChapterBaseSchema>

export const SimplifiedChapterObjectSchema = ChapterBaseSchema

export type SimplifiedChapterObject = z.infer<typeof SimplifiedChapterObjectSchema>

export const PagingSimplifiedChapterObjectSchema = z
  .intersection(
    PagingObjectSchema,
    z.object({ items: z.array(SimplifiedChapterObjectSchema).exactOptional() }),
  )
  .meta({ ref: 'PagingSimplifiedChapterObject' })

export type PagingSimplifiedChapterObject = z.infer<typeof PagingSimplifiedChapterObjectSchema>

export const AudiobookObjectSchema = z
  .intersection(
    AudiobookBaseSchema,
    z.object({
      chapters: PagingSimplifiedChapterObjectSchema.meta({
        description: 'The chapters of the audiobook.\n',
      }),
    }),
  )
  .meta({ ref: 'AudiobookObject' })

export type AudiobookObject = z.infer<typeof AudiobookObjectSchema>

export const CategoryObjectSchema = z
  .object({
    href: z
      .string()
      .meta({
        description: 'A link to the Web API endpoint returning full details of the category.\n',
      }),
    icons: z
      .array(ImageObjectSchema)
      .meta({ description: 'The category icon, in various sizes.\n' }),
    id: z
      .string()
      .meta({
        description:
          'The [Spotify category ID](/documentation/web-api/#spotify-uris-and-ids) of the category.\n',
        examples: ['equal'],
      }),
    name: z.string().meta({ description: 'The name of the category.\n', examples: ['EQUAL'] }),
  })
  .meta({ ref: 'CategoryObject' })

export type CategoryObject = z.infer<typeof CategoryObjectSchema>

export const SimplifiedAudiobookObjectSchema = AudiobookBaseSchema

export type SimplifiedAudiobookObject = z.infer<typeof SimplifiedAudiobookObjectSchema>

export const ChapterObjectSchema = z
  .intersection(
    ChapterBaseSchema,
    z.object({
      audiobook: SimplifiedAudiobookObjectSchema.meta({
        description: 'The audiobook for which the chapter belongs.\n',
      }),
    }),
  )
  .meta({ ref: 'ChapterObject' })

export type ChapterObject = z.infer<typeof ChapterObjectSchema>

export const ContextObjectSchema = z
  .object({
    external_urls: ExternalUrlObjectSchema.meta({
      description: 'External URLs for this context.',
    }).exactOptional(),
    href: z
      .string()
      .meta({ description: 'A link to the Web API endpoint providing full details of the track.' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The object type, e.g. "artist", "playlist", "album", "show".\n' })
      .exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the context.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ContextObject' })

export type ContextObject = z.infer<typeof ContextObjectSchema>

export const DisallowsObjectSchema = z
  .object({
    interrupting_playback: z
      .boolean()
      .meta({ description: 'Interrupting playback. Optional field.' })
      .exactOptional(),
    pausing: z.boolean().meta({ description: 'Pausing. Optional field.' }).exactOptional(),
    resuming: z.boolean().meta({ description: 'Resuming. Optional field.' }).exactOptional(),
    seeking: z
      .boolean()
      .meta({ description: 'Seeking playback location. Optional field.' })
      .exactOptional(),
    skipping_next: z
      .boolean()
      .meta({ description: 'Skipping to the next context. Optional field.' })
      .exactOptional(),
    skipping_prev: z
      .boolean()
      .meta({ description: 'Skipping to the previous context. Optional field.' })
      .exactOptional(),
    toggling_repeat_context: z
      .boolean()
      .meta({ description: 'Toggling repeat context flag. Optional field.' })
      .exactOptional(),
    toggling_repeat_track: z
      .boolean()
      .meta({ description: 'Toggling repeat track flag. Optional field.' })
      .exactOptional(),
    toggling_shuffle: z
      .boolean()
      .meta({ description: 'Toggling shuffle flag. Optional field.' })
      .exactOptional(),
    transferring_playback: z
      .boolean()
      .meta({ description: 'Transfering playback between devices. Optional field.' })
      .exactOptional(),
  })
  .meta({ ref: 'DisallowsObject' })

export type DisallowsObject = z.infer<typeof DisallowsObjectSchema>

export const DeviceObjectSchema = z
  .object({
    id: z.string().nullable().meta({ description: 'The device ID.' }).exactOptional(),
    is_active: z
      .boolean()
      .meta({ description: 'If this device is the currently active device.' })
      .exactOptional(),
    is_private_session: z
      .boolean()
      .meta({ description: 'If this device is currently in a private session.' })
      .exactOptional(),
    is_restricted: z
      .boolean()
      .meta({
        description:
          'Whether controlling this device is restricted. At present if this is "true" then no Web API commands will be accepted by this device.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A human-readable name for the device. Some devices have a name that the user can configure (e.g. \\"Loudest speaker\\") and some devices have a generic name associated with the manufacturer or device model.',
        examples: ['Kitchen speaker'],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'Device type, such as "computer", "smartphone" or "speaker".',
        examples: ['computer'],
      })
      .exactOptional(),
    volume_percent: z
      .int()
      .min(0)
      .max(100)
      .nullable()
      .meta({ description: 'The current volume in percent.', examples: [59] })
      .exactOptional(),
  })
  .meta({ ref: 'DeviceObject' })

export type DeviceObject = z.infer<typeof DeviceObjectSchema>

export const SimplifiedAlbumObjectSchema = z
  .intersection(
    AlbumBaseSchema,
    z.object({
      album_group: z
        .enum(['album', 'single', 'compilation', 'appears_on'])
        .meta({
          description:
            "The field is present when getting an artist's albums. Compare to album_type this field represents relationship between the artist and the album.\n",
          examples: ['compilation'],
        })
        .exactOptional(),
      artists: z
        .array(SimplifiedArtistObjectSchema)
        .meta({
          description:
            'The artists of the album. Each artist object includes a link in `href` to more detailed information about the artist.\n',
        }),
    }),
  )
  .meta({ ref: 'SimplifiedAlbumObject' })

export type SimplifiedAlbumObject = z.infer<typeof SimplifiedAlbumObjectSchema>

export const TrackObjectSchema = z
  .object({
    album: SimplifiedAlbumObjectSchema.meta({
      description:
        'The album on which the track appears. The album object includes a link in `href` to full information about the album.\n',
    }).exactOptional(),
    artists: z
      .array(ArtistObjectSchema)
      .meta({
        description:
          'The artists who performed the track. Each artist object includes a link in `href` to more detailed information about the artist.\n',
      })
      .exactOptional(),
    available_markets: z
      .array(z.string())
      .meta({
        description:
          'A list of the countries in which the track can be played, identified by their [ISO 3166-1 alpha-2](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.\n',
      })
      .exactOptional(),
    disc_number: z
      .int()
      .meta({
        description:
          'The disc number (usually `1` unless the album consists of more than one disc).\n',
      })
      .exactOptional(),
    duration_ms: z
      .int()
      .meta({ description: 'The track length in milliseconds.\n' })
      .exactOptional(),
    explicit: z
      .boolean()
      .meta({
        description:
          'Whether or not the track has explicit lyrics ( `true` = yes it does; `false` = no it does not OR unknown).\n',
      })
      .exactOptional(),
    external_ids: ExternalIdObjectSchema.meta({
      description: 'Known external IDs for the track.\n',
    }).exactOptional(),
    external_urls: ExternalUrlObjectSchema.meta({
      description: 'Known external URLs for this track.\n',
    }).exactOptional(),
    href: z
      .string()
      .meta({
        description: 'A link to the Web API endpoint providing full details of the track.\n',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the track.\n',
      })
      .exactOptional(),
    is_local: z
      .boolean()
      .meta({ description: 'Whether or not the track is from a local file.\n' })
      .exactOptional(),
    is_playable: z
      .boolean()
      .meta({
        description:
          'Part of the response when [Track Relinking](/documentation/general/guides/track-relinking-guide/) is applied. If `true`, the track is playable in the given market. Otherwise `false`.\n',
      })
      .exactOptional(),
    linked_from: LinkedTrackObjectSchema.meta({
      description:
        'Part of the response when [Track Relinking](/documentation/general/guides/track-relinking-guide/) is applied and is only part of the response if the track linking, in fact, exists. The requested track has been replaced with a different track. The track in the `linked_from` object contains information about the originally requested track.',
    }).exactOptional(),
    name: z.string().meta({ description: 'The name of the track.\n' }).exactOptional(),
    popularity: z
      .int()
      .meta({
        description:
          'The popularity of the track. The value will be between 0 and 100, with 100 being the most popular.<br/>The popularity of a track is a value between 0 and 100, with 100 being the most popular. The popularity is calculated by algorithm and is based, in the most part, on the total number of plays the track has had and how recent those plays are.<br/>Generally speaking, songs that are being played a lot now will have a higher popularity than songs that were played a lot in the past. Duplicate tracks (e.g. the same track from a single and an album) are rated independently. Artist and album popularity is derived mathematically from track popularity. _**Note**: the popularity value may lag actual popularity by a few days: the value is not updated in real time._\n',
      })
      .exactOptional(),
    preview_url: z
      .string()
      .meta({
        description: 'A link to a 30 second preview (MP3 format) of the track. Can be `null`\n',
      })
      .exactOptional(),
    restrictions: TrackRestrictionObjectSchema.meta({
      description: 'Included in the response when a content restriction is applied.\n',
    }).exactOptional(),
    track_number: z
      .int()
      .meta({
        description:
          'The number of the track. If an album has several discs, the track number is the number on the specified disc.\n',
      })
      .exactOptional(),
    type: z.literal('track').meta({ description: 'The object type: "track".\n' }).exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the track.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'TrackObject' })

export type TrackObject = z.infer<typeof TrackObjectSchema>

export const EpisodeRestrictionObjectSchema = z
  .object({
    reason: z
      .string()
      .meta({
        description:
          "The reason for the restriction. Supported values:\n- `market` - The content item is not available in the given market.\n- `product` - The content item is not available for the user's subscription type.\n- `explicit` - The content item is explicit and the user's account is set to not play explicit content.\n\nAdditional reasons may be added in the future.\n**Note**: If you use this field, make sure that your application safely handles unknown values.\n",
      })
      .exactOptional(),
  })
  .meta({ ref: 'EpisodeRestrictionObject' })

export type EpisodeRestrictionObject = z.infer<typeof EpisodeRestrictionObjectSchema>

export const EpisodeBaseSchema = z
  .object({
    audio_preview_url: z
      .string()
      .meta({
        description:
          'A URL to a 30 second preview (MP3 format) of the episode. `null` if not available.\n',
        examples: ['https://p.scdn.co/mp3-preview/2f37da1d4221f40b9d1a98cd191f4d6f1646ad17'],
      }),
    description: z
      .string()
      .meta({
        description:
          'A description of the episode. HTML tags are stripped away from this field, use `html_description` field in case HTML tags are needed.\n',
        examples: [
          'A Spotify podcast sharing fresh insights on important topics of the moment—in a way only Spotify can. You’ll hear from experts in the music, podcast and tech industries as we discover and uncover stories about our work and the world around us.\n',
        ],
      }),
    duration_ms: z
      .int()
      .meta({ description: 'The episode length in milliseconds.\n', examples: [1686230] }),
    explicit: z
      .boolean()
      .meta({
        description:
          'Whether or not the episode has explicit content (true = yes it does; false = no it does not OR unknown).\n',
      }),
    external_urls: ExternalUrlObjectSchema.meta({
      description: 'External URLs for this episode.\n',
    }),
    href: z
      .string()
      .meta({
        description: 'A link to the Web API endpoint providing full details of the episode.\n',
        examples: ['https://api.spotify.com/v1/episodes/5Xt5DXGzch68nYYamXrNxZ'],
      }),
    html_description: z
      .string()
      .meta({
        description: 'A description of the episode. This field may contain HTML tags.\n',
        examples: [
          '<p>A Spotify podcast sharing fresh insights on important topics of the moment—in a way only Spotify can. You’ll hear from experts in the music, podcast and tech industries as we discover and uncover stories about our work and the world around us.</p>\n',
        ],
      }),
    id: z
      .string()
      .meta({
        description:
          'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the episode.\n',
        examples: ['5Xt5DXGzch68nYYamXrNxZ'],
      }),
    images: z
      .array(ImageObjectSchema)
      .meta({ description: 'The cover art for the episode in various sizes, widest first.\n' }),
    is_externally_hosted: z
      .boolean()
      .meta({ description: "True if the episode is hosted outside of Spotify's CDN.\n" }),
    is_playable: z
      .boolean()
      .meta({
        description: 'True if the episode is playable in the given market. Otherwise false.\n',
      }),
    language: z
      .string()
      .meta({
        description:
          'The language used in the episode, identified by a [ISO 639](https://en.wikipedia.org/wiki/ISO_639) code. This field is deprecated and might be removed in the future. Please use the `languages` field instead.\n',
        examples: ['en'],
        deprecated: true,
      })
      .exactOptional(),
    languages: z
      .array(z.string())
      .meta({
        description:
          'A list of the languages used in the episode, identified by their [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639) code.\n',
        examples: [['fr', 'en']],
      }),
    name: z
      .string()
      .meta({
        description: 'The name of the episode.\n',
        examples: ['Starting Your Own Podcast: Tips, Tricks, and Advice From Anchor Creators\n'],
      }),
    release_date: z
      .string()
      .meta({
        description:
          'The date the episode was first released, for example `"1981-12-15"`. Depending on the precision, it might be shown as `"1981"` or `"1981-12"`.\n',
        examples: ['1981-12-15'],
      }),
    release_date_precision: z
      .enum(['year', 'month', 'day'])
      .meta({
        description: 'The precision with which `release_date` value is known.\n',
        examples: ['day'],
      }),
    restrictions: EpisodeRestrictionObjectSchema.meta({
      description: 'Included in the response when a content restriction is applied.\n',
    }).exactOptional(),
    resume_point: ResumePointObjectSchema.meta({
      description:
        "The user's most recent position in the episode. Set if the supplied access token is a user token and has the scope 'user-read-playback-position'.\n",
    }),
    type: z.literal('episode').meta({ description: 'The object type.\n' }),
    uri: z
      .string()
      .meta({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the episode.\n',
        examples: ['spotify:episode:0zLhl3WsOCQHbe1BPTiHgr'],
      }),
  })
  .meta({ ref: 'EpisodeBase' })

export type EpisodeBase = z.infer<typeof EpisodeBaseSchema>

export const ShowBaseSchema = z
  .object({
    available_markets: z
      .array(z.string())
      .meta({
        description:
          'A list of the countries in which the show can be played, identified by their [ISO 3166-1 alpha-2](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.\n',
      }),
    copyrights: z
      .array(CopyrightObjectSchema)
      .meta({ description: 'The copyright statements of the show.\n' }),
    description: z
      .string()
      .meta({
        description:
          'A description of the show. HTML tags are stripped away from this field, use `html_description` field in case HTML tags are needed.\n',
      }),
    explicit: z
      .boolean()
      .meta({
        description:
          'Whether or not the show has explicit content (true = yes it does; false = no it does not OR unknown).\n',
      }),
    external_urls: ExternalUrlObjectSchema.meta({ description: 'External URLs for this show.\n' }),
    href: z
      .string()
      .meta({
        description: 'A link to the Web API endpoint providing full details of the show.\n',
      }),
    html_description: z
      .string()
      .meta({ description: 'A description of the show. This field may contain HTML tags.\n' }),
    id: z
      .string()
      .meta({
        description:
          'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the show.\n',
      }),
    images: z
      .array(ImageObjectSchema)
      .meta({ description: 'The cover art for the show in various sizes, widest first.\n' }),
    is_externally_hosted: z
      .boolean()
      .meta({
        description:
          "True if all of the shows episodes are hosted outside of Spotify's CDN. This field might be `null` in some cases.\n",
      }),
    languages: z
      .array(z.string())
      .meta({
        description:
          'A list of the languages used in the show, identified by their [ISO 639](https://en.wikipedia.org/wiki/ISO_639) code.\n',
      }),
    media_type: z.string().meta({ description: 'The media type of the show.\n' }),
    name: z.string().meta({ description: 'The name of the episode.\n' }),
    publisher: z.string().meta({ description: 'The publisher of the show.\n' }),
    total_episodes: z.int().meta({ description: 'The total number of episodes in the show.\n' }),
    type: z.literal('show').meta({ description: 'The object type.\n' }),
    uri: z
      .string()
      .meta({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the show.\n',
      }),
  })
  .meta({ ref: 'ShowBase' })

export type ShowBase = z.infer<typeof ShowBaseSchema>

export const SimplifiedShowObjectSchema = ShowBaseSchema

export type SimplifiedShowObject = z.infer<typeof SimplifiedShowObjectSchema>

export const EpisodeObjectSchema = z
  .intersection(
    EpisodeBaseSchema,
    z.object({
      show: SimplifiedShowObjectSchema.meta({
        description: 'The show on which the episode belongs.\n',
      }),
    }),
  )
  .meta({ ref: 'EpisodeObject' })

export type EpisodeObject = z.infer<typeof EpisodeObjectSchema>

export const CurrentlyPlayingContextObjectSchema = z
  .object({
    actions: DisallowsObjectSchema.meta({
      description:
        'Allows to update the user interface based on which playback actions are available within the current context.\n',
    }).exactOptional(),
    context: ContextObjectSchema.meta({
      description: 'A Context Object. Can be `null`.',
    }).exactOptional(),
    currently_playing_type: z
      .string()
      .meta({
        description:
          'The object type of the currently playing item. Can be one of `track`, `episode`, `ad` or `unknown`.\n',
      })
      .exactOptional(),
    device: DeviceObjectSchema.meta({
      description: 'The device that is currently active.\n',
    }).exactOptional(),
    is_playing: z
      .boolean()
      .meta({ description: 'If something is currently playing, return `true`.' })
      .exactOptional(),
    item: z
      .xor([
        z.intersection(TrackObjectSchema, z.object({ type: z.literal('TrackObject') })),
        z.intersection(EpisodeObjectSchema, z.object({ type: z.literal('EpisodeObject') })),
      ])
      .meta({ description: 'The currently playing track or episode. Can be `null`.' })
      .exactOptional(),
    progress_ms: z
      .int()
      .meta({ description: 'Progress into the currently playing track or episode. Can be `null`.' })
      .exactOptional(),
    repeat_state: z.string().meta({ description: 'off, track, context' }).exactOptional(),
    shuffle_state: z.boolean().meta({ description: 'If shuffle is on or off.' }).exactOptional(),
    timestamp: z
      .int()
      .meta({ description: 'Unix Millisecond Timestamp when data was fetched.' })
      .exactOptional(),
  })
  .meta({ ref: 'CurrentlyPlayingContextObject' })

export type CurrentlyPlayingContextObject = z.infer<typeof CurrentlyPlayingContextObjectSchema>

export const CurrentlyPlayingObjectSchema = z
  .object({
    context: ContextObjectSchema.meta({
      description: 'A Context Object. Can be `null`.',
    }).exactOptional(),
    currently_playing_type: z
      .string()
      .meta({
        description:
          'The object type of the currently playing item. Can be one of `track`, `episode`, `ad` or `unknown`.\n',
      })
      .exactOptional(),
    is_playing: z
      .boolean()
      .meta({ description: 'If something is currently playing, return `true`.' })
      .exactOptional(),
    item: z
      .xor([
        z.intersection(TrackObjectSchema, z.object({ type: z.literal('TrackObject') })),
        z.intersection(EpisodeObjectSchema, z.object({ type: z.literal('EpisodeObject') })),
      ])
      .meta({ description: 'The currently playing track or episode. Can be `null`.' })
      .exactOptional(),
    progress_ms: z
      .int()
      .meta({ description: 'Progress into the currently playing track or episode. Can be `null`.' })
      .exactOptional(),
    timestamp: z
      .int()
      .meta({ description: 'Unix Millisecond Timestamp when data was fetched' })
      .exactOptional(),
  })
  .meta({ ref: 'CurrentlyPlayingObject' })

export type CurrentlyPlayingObject = z.infer<typeof CurrentlyPlayingObjectSchema>

export const CursorObjectSchema = z
  .object({
    after: z
      .string()
      .meta({ description: 'The cursor to use as key to find the next page of items.' })
      .exactOptional(),
    before: z
      .string()
      .meta({ description: 'The cursor to use as key to find the previous page of items.' })
      .exactOptional(),
  })
  .meta({ ref: 'CursorObject' })

export type CursorObject = z.infer<typeof CursorObjectSchema>

export const CursorPagingObjectSchema = z
  .object({
    cursors: CursorObjectSchema.meta({
      description: 'The cursors used to find the next set of items.',
    }).exactOptional(),
    href: z
      .string()
      .meta({
        description: 'A link to the Web API endpoint returning the full result of the request.',
      })
      .exactOptional(),
    limit: z
      .int()
      .meta({
        description:
          'The maximum number of items in the response (as set in the query or by default).',
      })
      .exactOptional(),
    next: z
      .string()
      .meta({ description: 'URL to the next page of items. ( `null` if none)' })
      .exactOptional(),
    total: z
      .int()
      .meta({ description: 'The total number of items available to return.' })
      .exactOptional(),
  })
  .meta({ ref: 'CursorPagingObject' })

export type CursorPagingObject = z.infer<typeof CursorPagingObjectSchema>

export const PlayHistoryObjectSchema = z
  .object({
    context: ContextObjectSchema.meta({
      description: 'The context the track was played from.',
    }).exactOptional(),
    played_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the track was played.' })
      .exactOptional(),
    track: TrackObjectSchema.meta({
      description: 'The track the user listened to.',
    }).exactOptional(),
  })
  .meta({ ref: 'PlayHistoryObject' })

export type PlayHistoryObject = z.infer<typeof PlayHistoryObjectSchema>

export const CursorPagingPlayHistoryObjectSchema = z
  .intersection(
    CursorPagingObjectSchema,
    z.object({ items: z.array(PlayHistoryObjectSchema).exactOptional() }),
  )
  .meta({ ref: 'CursorPagingPlayHistoryObject' })

export type CursorPagingPlayHistoryObject = z.infer<typeof CursorPagingPlayHistoryObjectSchema>

export const CursorPagingSimplifiedArtistObjectSchema = z
  .intersection(
    CursorPagingObjectSchema,
    z.object({ items: z.array(ArtistObjectSchema).exactOptional() }),
  )
  .meta({ ref: 'CursorPagingSimplifiedArtistObject' })

export type CursorPagingSimplifiedArtistObject = z.infer<
  typeof CursorPagingSimplifiedArtistObjectSchema
>

export const DevicesObjectSchema = z
  .object({
    devices: z
      .array(DeviceObjectSchema)
      .meta({ description: 'A list of 0..n Device objects' })
      .exactOptional(),
  })
  .meta({ ref: 'DevicesObject' })

export type DevicesObject = z.infer<typeof DevicesObjectSchema>

export const ErrorObjectSchema = z
  .object({
    message: z.string().meta({ description: 'A short description of the cause of the error.\n' }),
    status: z
      .int()
      .min(400)
      .max(599)
      .meta({
        description:
          'The HTTP status code (also returned in the response header; see [Response Status Codes](/documentation/web-api/#response-status-codes) for more information).\n',
      }),
  })
  .meta({ ref: 'ErrorObject' })

export type ErrorObject = z.infer<typeof ErrorObjectSchema>

export const ExplicitContentSettingsObjectSchema = z
  .object({
    filter_enabled: z
      .boolean()
      .meta({ description: 'When `true`, indicates that explicit content should not be played.\n' })
      .exactOptional(),
    filter_locked: z
      .boolean()
      .meta({
        description:
          "When `true`, indicates that the explicit content setting is locked and can't be changed by the user.\n",
      })
      .exactOptional(),
  })
  .meta({ ref: 'ExplicitContentSettingsObject' })

export type ExplicitContentSettingsObject = z.infer<typeof ExplicitContentSettingsObjectSchema>

export const PagingArtistObjectSchema = z
  .intersection(
    PagingObjectSchema,
    z.object({ items: z.array(ArtistObjectSchema).exactOptional() }),
  )
  .meta({ ref: 'PagingArtistObject' })

export type PagingArtistObject = z.infer<typeof PagingArtistObjectSchema>

export const PlaylistUserObjectSchema = z
  .object({
    external_urls: ExternalUrlObjectSchema.meta({
      description: 'Known public external URLs for this user.\n',
    }).exactOptional(),
    followers: FollowersObjectSchema.meta({
      description: 'Information about the followers of this user.\n',
    }).exactOptional(),
    href: z
      .string()
      .meta({ description: 'A link to the Web API endpoint for this user.\n' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids) for this user.\n',
      })
      .exactOptional(),
    type: z.literal('user').meta({ description: 'The object type.\n' }).exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for this user.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PlaylistUserObject' })

export type PlaylistUserObject = z.infer<typeof PlaylistUserObjectSchema>

export const PlaylistOwnerObjectSchema = z
  .intersection(
    PlaylistUserObjectSchema,
    z.object({
      display_name: z
        .string()
        .nullable()
        .meta({
          description: "The name displayed on the user's profile. `null` if not available.\n",
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'PlaylistOwnerObject' })

export type PlaylistOwnerObject = z.infer<typeof PlaylistOwnerObjectSchema>

export const PlaylistTracksRefObjectSchema = z
  .object({
    href: z
      .string()
      .meta({
        description:
          "A link to the Web API endpoint where full details of the playlist's tracks can be retrieved.\n",
      })
      .exactOptional(),
    total: z.int().meta({ description: 'Number of tracks in the playlist.\n' }).exactOptional(),
  })
  .meta({ ref: 'PlaylistTracksRefObject' })

export type PlaylistTracksRefObject = z.infer<typeof PlaylistTracksRefObjectSchema>

export const SimplifiedPlaylistObjectSchema = z
  .object({
    collaborative: z
      .boolean()
      .meta({ description: '`true` if the owner allows other users to modify the playlist.\n' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The playlist description. _Only returned for modified, verified playlists, otherwise_ `null`.\n',
      })
      .exactOptional(),
    external_urls: ExternalUrlObjectSchema.meta({
      description: 'Known external URLs for this playlist.\n',
    }).exactOptional(),
    href: z
      .string()
      .meta({
        description: 'A link to the Web API endpoint providing full details of the playlist.\n',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the playlist.\n',
      })
      .exactOptional(),
    images: z
      .array(ImageObjectSchema)
      .meta({
        description:
          'Images for the playlist. The array may be empty or contain up to three images. The images are returned by size in descending order. See [Working with Playlists](/documentation/general/guides/working-with-playlists/). _**Note**: If returned, the source URL for the image (`url`) is temporary and will expire in less than a day._\n',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the playlist.\n' }).exactOptional(),
    owner: PlaylistOwnerObjectSchema.meta({
      description: 'The user who owns the playlist\n',
    }).exactOptional(),
    public: z
      .boolean()
      .meta({
        description:
          "The playlist's public/private status: `true` the playlist is public, `false` the playlist is private, `null` the playlist status is not relevant. For more about public/private status, see [Working with Playlists](/documentation/general/guides/working-with-playlists/)\n",
      })
      .exactOptional(),
    snapshot_id: z
      .string()
      .meta({
        description:
          'The version identifier for the current playlist. Can be supplied in other requests to target a specific playlist version\n',
      })
      .exactOptional(),
    tracks: PlaylistTracksRefObjectSchema.meta({
      description:
        "A collection containing a link ( `href` ) to the Web API endpoint where full details of the playlist's tracks can be retrieved, along with the `total` number of tracks in the playlist. Note, a track object may be `null`. This can happen if a track is no longer available.\n",
    }).exactOptional(),
    type: z.string().meta({ description: 'The object type: "playlist"\n' }).exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the playlist.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SimplifiedPlaylistObject' })

export type SimplifiedPlaylistObject = z.infer<typeof SimplifiedPlaylistObjectSchema>

export const PagingPlaylistObjectSchema = z
  .intersection(
    PagingObjectSchema,
    z.object({ items: z.array(SimplifiedPlaylistObjectSchema).exactOptional() }),
  )
  .meta({ ref: 'PagingPlaylistObject' })

export type PagingPlaylistObject = z.infer<typeof PagingPlaylistObjectSchema>

export const PagingFeaturedPlaylistObjectSchema = z
  .object({
    message: z.string().exactOptional(),
    playlists: PagingPlaylistObjectSchema.exactOptional(),
  })
  .meta({ ref: 'PagingFeaturedPlaylistObject' })

export type PagingFeaturedPlaylistObject = z.infer<typeof PagingFeaturedPlaylistObjectSchema>

export const PlaylistTrackObjectSchema = z
  .object({
    added_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the track or episode was added. _**Note**: some very old playlists may return `null` in this field._\n',
      })
      .exactOptional(),
    added_by: PlaylistUserObjectSchema.meta({
      description:
        'The Spotify user who added the track or episode. _**Note**: some very old playlists may return `null` in this field._\n',
    }).exactOptional(),
    is_local: z
      .boolean()
      .meta({
        description:
          'Whether this track or episode is a [local file](https://developer.spotify.com/web-api/local-files-spotify-playlists/) or not.\n',
      })
      .exactOptional(),
    track: z
      .xor([
        z.intersection(TrackObjectSchema, z.object({ type: z.literal('TrackObject') })),
        z.intersection(EpisodeObjectSchema, z.object({ type: z.literal('EpisodeObject') })),
      ])
      .meta({ description: 'Information about the track or episode.' })
      .exactOptional(),
  })
  .meta({ ref: 'PlaylistTrackObject' })

export type PlaylistTrackObject = z.infer<typeof PlaylistTrackObjectSchema>

export const PagingPlaylistTrackObjectSchema = z
  .intersection(
    PagingObjectSchema,
    z.object({ items: z.array(PlaylistTrackObjectSchema).exactOptional() }),
  )
  .meta({ ref: 'PagingPlaylistTrackObject' })

export type PagingPlaylistTrackObject = z.infer<typeof PagingPlaylistTrackObjectSchema>

export const SavedAlbumObjectSchema = z
  .object({
    added_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the album was saved\nTimestamps are returned in ISO 8601 format as Coordinated Universal Time (UTC) with a zero offset: YYYY-MM-DDTHH:MM:SSZ.\nIf the time is imprecise (for example, the date/time of an album release), an additional field indicates the precision; see for example, release_date in an album object.\n',
      })
      .exactOptional(),
    album: AlbumObjectSchema.meta({ description: 'Information about the album.' }).exactOptional(),
  })
  .meta({ ref: 'SavedAlbumObject' })

export type SavedAlbumObject = z.infer<typeof SavedAlbumObjectSchema>

export const PagingSavedAlbumObjectSchema = z
  .intersection(
    PagingObjectSchema,
    z.object({ items: z.array(SavedAlbumObjectSchema).exactOptional() }),
  )
  .meta({ ref: 'PagingSavedAlbumObject' })

export type PagingSavedAlbumObject = z.infer<typeof PagingSavedAlbumObjectSchema>

export const SavedAudiobookObjectSchema = z
  .object({
    added_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the audiobook was saved\nTimestamps are returned in ISO 8601 format as Coordinated Universal Time (UTC) with a zero offset: YYYY-MM-DDTHH:MM:SSZ.\nIf the time is imprecise (for example, the date/time of an album release), an additional field indicates the precision; see for example, release_date in an album object.\n',
      })
      .exactOptional(),
    audiobook: AudiobookObjectSchema.meta({
      description: 'Information about the audiobook.',
    }).exactOptional(),
  })
  .meta({ ref: 'SavedAudiobookObject' })

export type SavedAudiobookObject = z.infer<typeof SavedAudiobookObjectSchema>

export const PagingSavedAudiobookObjectSchema = z
  .intersection(
    PagingObjectSchema,
    z.object({ items: z.array(SavedAudiobookObjectSchema).exactOptional() }),
  )
  .meta({ ref: 'PagingSavedAudiobookObject' })

export type PagingSavedAudiobookObject = z.infer<typeof PagingSavedAudiobookObjectSchema>

export const SavedEpisodeObjectSchema = z
  .object({
    added_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the episode was saved.\nTimestamps are returned in ISO 8601 format as Coordinated Universal Time (UTC) with a zero offset: YYYY-MM-DDTHH:MM:SSZ.\n',
      })
      .exactOptional(),
    episode: EpisodeObjectSchema.meta({
      description: 'Information about the episode.',
    }).exactOptional(),
  })
  .meta({ ref: 'SavedEpisodeObject' })

export type SavedEpisodeObject = z.infer<typeof SavedEpisodeObjectSchema>

export const PagingSavedEpisodeObjectSchema = z
  .intersection(
    PagingObjectSchema,
    z.object({ items: z.array(SavedEpisodeObjectSchema).exactOptional() }),
  )
  .meta({ ref: 'PagingSavedEpisodeObject' })

export type PagingSavedEpisodeObject = z.infer<typeof PagingSavedEpisodeObjectSchema>

export const SavedShowObjectSchema = z
  .object({
    added_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the show was saved.\nTimestamps are returned in ISO 8601 format as Coordinated Universal Time (UTC) with a zero offset: YYYY-MM-DDTHH:MM:SSZ.\nIf the time is imprecise (for example, the date/time of an album release), an additional field indicates the precision; see for example, release_date in an album object.\n',
      })
      .exactOptional(),
    show: SimplifiedShowObjectSchema.meta({
      description: 'Information about the show.',
    }).exactOptional(),
  })
  .meta({ ref: 'SavedShowObject' })

export type SavedShowObject = z.infer<typeof SavedShowObjectSchema>

export const PagingSavedShowObjectSchema = z
  .intersection(
    PagingObjectSchema,
    z.object({ items: z.array(SavedShowObjectSchema).exactOptional() }),
  )
  .meta({ ref: 'PagingSavedShowObject' })

export type PagingSavedShowObject = z.infer<typeof PagingSavedShowObjectSchema>

export const SavedTrackObjectSchema = z
  .object({
    added_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time the track was saved.\nTimestamps are returned in ISO 8601 format as Coordinated Universal Time (UTC) with a zero offset: YYYY-MM-DDTHH:MM:SSZ.\nIf the time is imprecise (for example, the date/time of an album release), an additional field indicates the precision; see for example, release_date in an album object.\n',
      })
      .exactOptional(),
    track: TrackObjectSchema.meta({ description: 'Information about the track.' }).exactOptional(),
  })
  .meta({ ref: 'SavedTrackObject' })

export type SavedTrackObject = z.infer<typeof SavedTrackObjectSchema>

export const PagingSavedTrackObjectSchema = z
  .intersection(
    PagingObjectSchema,
    z.object({ items: z.array(SavedTrackObjectSchema).exactOptional() }),
  )
  .meta({ ref: 'PagingSavedTrackObject' })

export type PagingSavedTrackObject = z.infer<typeof PagingSavedTrackObjectSchema>

export const PagingSimplifiedAlbumObjectSchema = z
  .intersection(
    PagingObjectSchema,
    z.object({ items: z.array(SimplifiedAlbumObjectSchema).exactOptional() }),
  )
  .meta({ ref: 'PagingSimplifiedAlbumObject' })

export type PagingSimplifiedAlbumObject = z.infer<typeof PagingSimplifiedAlbumObjectSchema>

export const PagingSimplifiedArtistObjectSchema = z
  .intersection(
    PagingObjectSchema,
    z.object({ items: z.array(SimplifiedArtistObjectSchema).exactOptional() }),
  )
  .meta({ ref: 'PagingSimplifiedArtistObject' })

export type PagingSimplifiedArtistObject = z.infer<typeof PagingSimplifiedArtistObjectSchema>

export const PagingSimplifiedAudiobookObjectSchema = z
  .intersection(
    PagingObjectSchema,
    z.object({ items: z.array(SimplifiedAudiobookObjectSchema).exactOptional() }),
  )
  .meta({ ref: 'PagingSimplifiedAudiobookObject' })

export type PagingSimplifiedAudiobookObject = z.infer<typeof PagingSimplifiedAudiobookObjectSchema>

export const SimplifiedEpisodeObjectSchema = EpisodeBaseSchema

export type SimplifiedEpisodeObject = z.infer<typeof SimplifiedEpisodeObjectSchema>

export const PagingSimplifiedEpisodeObjectSchema = z
  .intersection(
    PagingObjectSchema,
    z.object({ items: z.array(SimplifiedEpisodeObjectSchema).exactOptional() }),
  )
  .meta({ ref: 'PagingSimplifiedEpisodeObject' })

export type PagingSimplifiedEpisodeObject = z.infer<typeof PagingSimplifiedEpisodeObjectSchema>

export const PagingSimplifiedShowObjectSchema = z
  .intersection(
    PagingObjectSchema,
    z.object({ items: z.array(SimplifiedShowObjectSchema).exactOptional() }),
  )
  .meta({ ref: 'PagingSimplifiedShowObject' })

export type PagingSimplifiedShowObject = z.infer<typeof PagingSimplifiedShowObjectSchema>

export const PagingTrackObjectSchema = z
  .intersection(PagingObjectSchema, z.object({ items: z.array(TrackObjectSchema).exactOptional() }))
  .meta({ ref: 'PagingTrackObject' })

export type PagingTrackObject = z.infer<typeof PagingTrackObjectSchema>

export const PlayerErrorReasonsSchema = z
  .enum([
    'NO_PREV_TRACK',
    'NO_NEXT_TRACK',
    'NO_SPECIFIC_TRACK',
    'ALREADY_PAUSED',
    'NOT_PAUSED',
    'NOT_PLAYING_LOCALLY',
    'NOT_PLAYING_TRACK',
    'NOT_PLAYING_CONTEXT',
    'ENDLESS_CONTEXT',
    'CONTEXT_DISALLOW',
    'ALREADY_PLAYING',
    'RATE_LIMITED',
    'REMOTE_CONTROL_DISALLOW',
    'DEVICE_NOT_CONTROLLABLE',
    'VOLUME_CONTROL_DISALLOW',
    'NO_ACTIVE_DEVICE',
    'PREMIUM_REQUIRED',
    'UNKNOWN',
  ])
  .meta({
    description:
      "* `NO_PREV_TRACK` - The command requires a previous track, but there is none in the context.\n* `NO_NEXT_TRACK` - The command requires a next track, but there is none in the context.\n* `NO_SPECIFIC_TRACK` - The requested track does not exist.\n* `ALREADY_PAUSED` - The command requires playback to not be paused.\n* `NOT_PAUSED` - The command requires playback to be paused.\n* `NOT_PLAYING_LOCALLY` - The command requires playback on the local device.\n* `NOT_PLAYING_TRACK` - The command requires that a track is currently playing.\n* `NOT_PLAYING_CONTEXT` - The command requires that a context is currently playing.\n* `ENDLESS_CONTEXT` - The shuffle command cannot be applied on an endless context.\n* `CONTEXT_DISALLOW` - The command could not be performed on the context.\n* `ALREADY_PLAYING` - The track should not be restarted if the same track and context is already playing, and there is a resume point.\n* `RATE_LIMITED` - The user is rate limited due to too frequent track play, also known as cat-on-the-keyboard spamming.\n* `REMOTE_CONTROL_DISALLOW` - The context cannot be remote-controlled.\n* `DEVICE_NOT_CONTROLLABLE` - Not possible to remote control the device.\n* `VOLUME_CONTROL_DISALLOW` - Not possible to remote control the device's volume.\n* `NO_ACTIVE_DEVICE` - Requires an active device and the user has none.\n* `PREMIUM_REQUIRED` - The request is prohibited for non-premium users.\n* `UNKNOWN` - Certain actions are restricted because of unknown reasons.\n",
  })
  .meta({ ref: 'PlayerErrorReasons' })

export type PlayerErrorReasons = z.infer<typeof PlayerErrorReasonsSchema>

export const PlayerErrorObjectSchema = z
  .object({
    message: z
      .string()
      .meta({ description: 'A short description of the cause of the error.\n' })
      .exactOptional(),
    reason: PlayerErrorReasonsSchema.exactOptional(),
    status: z
      .int()
      .meta({
        description:
          'The HTTP status code. Either `404 NOT FOUND` or `403 FORBIDDEN`.  Also returned in the response header.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PlayerErrorObject' })

export type PlayerErrorObject = z.infer<typeof PlayerErrorObjectSchema>

export const PlaylistObjectSchema = z
  .object({
    collaborative: z
      .boolean()
      .meta({ description: '`true` if the owner allows other users to modify the playlist.\n' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'The playlist description. _Only returned for modified, verified playlists, otherwise_ `null`.\n',
      })
      .exactOptional(),
    external_urls: ExternalUrlObjectSchema.meta({
      description: 'Known external URLs for this playlist.\n',
    }).exactOptional(),
    followers: FollowersObjectSchema.meta({
      description: 'Information about the followers of the playlist.',
    }).exactOptional(),
    href: z
      .string()
      .meta({
        description: 'A link to the Web API endpoint providing full details of the playlist.\n',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the playlist.\n',
      })
      .exactOptional(),
    images: z
      .array(ImageObjectSchema)
      .meta({
        description:
          'Images for the playlist. The array may be empty or contain up to three images. The images are returned by size in descending order. See [Working with Playlists](/documentation/general/guides/working-with-playlists/). _**Note**: If returned, the source URL for the image (`url`) is temporary and will expire in less than a day._\n',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the playlist.\n' }).exactOptional(),
    owner: PlaylistOwnerObjectSchema.meta({
      description: 'The user who owns the playlist\n',
    }).exactOptional(),
    public: z
      .boolean()
      .meta({
        description:
          "The playlist's public/private status: `true` the playlist is public, `false` the playlist is private, `null` the playlist status is not relevant. For more about public/private status, see [Working with Playlists](/documentation/general/guides/working-with-playlists/)\n",
      })
      .exactOptional(),
    snapshot_id: z
      .string()
      .meta({
        description:
          'The version identifier for the current playlist. Can be supplied in other requests to target a specific playlist version\n',
      })
      .exactOptional(),
    tracks: PagingPlaylistTrackObjectSchema.meta({
      description: 'The tracks of the playlist.\n',
    }).exactOptional(),
    type: z.string().meta({ description: 'The object type: "playlist"\n' }).exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the playlist.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PlaylistObject' })

export type PlaylistObject = z.infer<typeof PlaylistObjectSchema>

export const PrivateUserObjectSchema = z
  .object({
    country: z
      .string()
      .meta({
        description:
          "The country of the user, as set in the user's account profile. An [ISO 3166-1 alpha-2 country code](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2). _This field is only available when the current user has granted access to the [user-read-private](/documentation/general/guides/authorization-guide/#list-of-scopes) scope._\n",
      })
      .exactOptional(),
    display_name: z
      .string()
      .meta({ description: "The name displayed on the user's profile. `null` if not available.\n" })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description:
          "The user's email address, as entered by the user when creating their account. _**Important!** This email address is unverified; there is no proof that it actually belongs to the user._ _This field is only available when the current user has granted access to the [user-read-email](/documentation/general/guides/authorization-guide/#list-of-scopes) scope._\n",
      })
      .exactOptional(),
    explicit_content: ExplicitContentSettingsObjectSchema.meta({
      description:
        "The user's explicit content settings. _This field is only available when the current user has granted access to the [user-read-private](/documentation/general/guides/authorization-guide/#list-of-scopes) scope._\n",
    }).exactOptional(),
    external_urls: ExternalUrlObjectSchema.meta({
      description: 'Known external URLs for this user.',
    }).exactOptional(),
    followers: FollowersObjectSchema.meta({
      description: 'Information about the followers of the user.',
    }).exactOptional(),
    href: z
      .string()
      .meta({ description: 'A link to the Web API endpoint for this user.\n' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids) for the user.\n',
      })
      .exactOptional(),
    images: z
      .array(ImageObjectSchema)
      .meta({ description: "The user's profile image." })
      .exactOptional(),
    product: z
      .string()
      .meta({
        description:
          'The user\'s Spotify subscription level: "premium", "free", etc. (The subscription level "open" can be considered the same as "free".) _This field is only available when the current user has granted access to the [user-read-private](/documentation/general/guides/authorization-guide/#list-of-scopes) scope._\n',
      })
      .exactOptional(),
    type: z.string().meta({ description: 'The object type: "user"\n' }).exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the user.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PrivateUserObject' })

export type PrivateUserObject = z.infer<typeof PrivateUserObjectSchema>

export const PublicUserObjectSchema = z
  .object({
    display_name: z
      .string()
      .nullable()
      .meta({ description: "The name displayed on the user's profile. `null` if not available.\n" })
      .exactOptional(),
    external_urls: ExternalUrlObjectSchema.meta({
      description: 'Known public external URLs for this user.\n',
    }).exactOptional(),
    followers: FollowersObjectSchema.meta({
      description: 'Information about the followers of this user.\n',
    }).exactOptional(),
    href: z
      .string()
      .meta({ description: 'A link to the Web API endpoint for this user.\n' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids) for this user.\n',
      })
      .exactOptional(),
    images: z
      .array(ImageObjectSchema)
      .meta({ description: "The user's profile image.\n" })
      .exactOptional(),
    type: z.literal('user').meta({ description: 'The object type.\n' }).exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for this user.\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PublicUserObject' })

export type PublicUserObject = z.infer<typeof PublicUserObjectSchema>

export const QueueObjectSchema = z
  .object({
    currently_playing: z
      .xor([
        z.intersection(TrackObjectSchema, z.object({ type: z.literal('TrackObject') })),
        z.intersection(EpisodeObjectSchema, z.object({ type: z.literal('EpisodeObject') })),
      ])
      .meta({ description: 'The currently playing track or episode. Can be `null`.' })
      .exactOptional(),
    queue: z
      .array(
        z.xor([
          z.intersection(TrackObjectSchema, z.object({ type: z.literal('TrackObject') })),
          z.intersection(EpisodeObjectSchema, z.object({ type: z.literal('EpisodeObject') })),
        ]),
      )
      .meta({ description: 'The tracks or episodes in the queue. Can be empty.' })
      .exactOptional(),
  })
  .meta({ ref: 'QueueObject' })

export type QueueObject = z.infer<typeof QueueObjectSchema>

export const RecommendationSeedObjectSchema = z
  .object({
    afterFilteringSize: z
      .int()
      .meta({
        description:
          'The number of tracks available after min\\_\\* and max\\_\\* filters have been applied.\n',
      })
      .exactOptional(),
    afterRelinkingSize: z
      .int()
      .meta({
        description: 'The number of tracks available after relinking for regional availability.\n',
      })
      .exactOptional(),
    href: z
      .string()
      .meta({
        description:
          'A link to the full track or artist data for this seed. For tracks this will be a link to a Track Object. For artists a link to an Artist Object. For genre seeds, this value will be `null`.\n',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The id used to select this seed. This will be the same as the string used in the `seed_artists`, `seed_tracks` or `seed_genres` parameter.\n',
      })
      .exactOptional(),
    initialPoolSize: z
      .int()
      .meta({ description: 'The number of recommended tracks available for this seed.\n' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The entity type of this seed. One of `artist`, `track` or `genre`.\n' })
      .exactOptional(),
  })
  .meta({ ref: 'RecommendationSeedObject' })

export type RecommendationSeedObject = z.infer<typeof RecommendationSeedObjectSchema>

export const RecommendationsObjectSchema = z
  .object({
    seeds: z
      .array(RecommendationSeedObjectSchema)
      .meta({ description: 'An array of recommendation seed objects.\n' }),
    tracks: z
      .array(TrackObjectSchema)
      .meta({
        description: 'An array of track objects ordered according to the parameters supplied.\n',
      }),
  })
  .meta({ ref: 'RecommendationsObject' })

export type RecommendationsObject = z.infer<typeof RecommendationsObjectSchema>

export const ShowObjectSchema = z
  .intersection(
    ShowBaseSchema,
    z.object({
      episodes: PagingSimplifiedEpisodeObjectSchema.meta({
        description: 'The episodes of the show.\n',
      }),
    }),
  )
  .meta({ ref: 'ShowObject' })

export type ShowObject = z.infer<typeof ShowObjectSchema>

export const TuneableTrackObjectSchema = z
  .object({
    acousticness: z
      .float32()
      .meta({
        description:
          'A confidence measure from 0.0 to 1.0 of whether the track is acoustic. 1.0 represents high confidence the track is acoustic.\n',
      })
      .exactOptional(),
    danceability: z
      .float32()
      .meta({
        description:
          'Danceability describes how suitable a track is for dancing based on a combination of musical elements including tempo, rhythm stability, beat strength, and overall regularity. A value of 0.0 is least danceable and 1.0 is most danceable.\n',
      })
      .exactOptional(),
    duration_ms: z
      .int()
      .meta({ description: 'The duration of the track in milliseconds.\n' })
      .exactOptional(),
    energy: z
      .float32()
      .meta({
        description:
          'Energy is a measure from 0.0 to 1.0 and represents a perceptual measure of intensity and activity. Typically, energetic tracks feel fast, loud, and noisy. For example, death metal has high energy, while a Bach prelude scores low on the scale. Perceptual features contributing to this attribute include dynamic range, perceived loudness, timbre, onset rate, and general entropy.\n',
      })
      .exactOptional(),
    instrumentalness: z
      .float32()
      .meta({
        description:
          'Predicts whether a track contains no vocals. "Ooh" and "aah" sounds are treated as instrumental in this context. Rap or spoken word tracks are clearly "vocal". The closer the instrumentalness value is to 1.0, the greater likelihood the track contains no vocal content. Values above 0.5 are intended to represent instrumental tracks, but confidence is higher as the value approaches 1.0.\n',
      })
      .exactOptional(),
    key: KeySchema.exactOptional(),
    liveness: z
      .float32()
      .meta({
        description:
          'Detects the presence of an audience in the recording. Higher liveness values represent an increased probability that the track was performed live. A value above 0.8 provides strong likelihood that the track is live.\n',
      })
      .exactOptional(),
    loudness: LoudnessSchema.exactOptional(),
    mode: ModeSchema.exactOptional(),
    popularity: z
      .float32()
      .meta({
        description:
          'The popularity of the track. The value will be between 0 and 100, with 100 being the most popular. The popularity is calculated by algorithm and is based, in the most part, on the total number of plays the track has had and how recent those plays are. _**Note**: When applying track relinking via the `market` parameter, it is expected to find relinked tracks with popularities that do not match `min_*`, `max_*`and `target_*` popularities. These relinked tracks are accurate replacements for unplayable tracks with the expected popularity scores. Original, non-relinked tracks are available via the `linked_from` attribute of the [relinked track response](/documentation/general/guides/track-relinking-guide)._\n',
      })
      .exactOptional(),
    speechiness: z
      .float32()
      .meta({
        description:
          'Speechiness detects the presence of spoken words in a track. The more exclusively speech-like the recording (e.g. talk show, audio book, poetry), the closer to 1.0 the attribute value. Values above 0.66 describe tracks that are probably made entirely of spoken words. Values between 0.33 and 0.66 describe tracks that may contain both music and speech, either in sections or layered, including such cases as rap music. Values below 0.33 most likely represent music and other non-speech-like tracks.\n',
      })
      .exactOptional(),
    tempo: TempoSchema.exactOptional(),
    time_signature: TimeSignatureSchema.exactOptional(),
    valence: z
      .float32()
      .meta({
        description:
          'A measure from 0.0 to 1.0 describing the musical positiveness conveyed by a track. Tracks with high valence sound more positive (e.g. happy, cheerful, euphoric), while tracks with low valence sound more negative (e.g. sad, depressed, angry).\n',
      })
      .exactOptional(),
  })
  .meta({ ref: 'TuneableTrackObject' })

export type TuneableTrackObject = z.infer<typeof TuneableTrackObjectSchema>

export const PathAlbumIdParamsSchema = resolver(
  z
    .string()
    .meta({
      description: 'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the album.\n',
      examples: ['4aawyAB9vmqN3uQ7FjRGTy'],
    }),
)
export const PathArtistIdParamsSchema = resolver(
  z
    .string()
    .meta({
      description:
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the artist.\n',
      examples: ['0TnOYISbd1XYRBk9myaseg'],
    }),
)
export const PathAudiobookIdParamsSchema = resolver(
  z
    .string()
    .meta({
      description:
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids)\nfor the audiobook.\n',
      examples: ['7iHfbu1YPACw6oZPAFJtqe'],
    }),
)
export const PathChapterIdParamsSchema = resolver(
  z
    .string()
    .meta({
      description:
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids)\nfor the chapter.\n',
      examples: ['0D5wENdkdwbqlrHoaJ9g29'],
    }),
)
export const PathPlaylistIdParamsSchema = resolver(
  z
    .string()
    .meta({
      description:
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
      examples: ['3cEYpjA9oz9GiPac4AsH4n'],
    }),
)
export const PathShowIdParamsSchema = resolver(
  z
    .string()
    .meta({
      description:
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids)\nfor the show.\n',
      examples: ['38bS44xjbVVZ3No3ByF1dJ'],
    }),
)
export const PathUserIdParamsSchema = resolver(
  z
    .string()
    .meta({
      description: "The user's [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids).\n",
      examples: ['smedjan'],
    }),
)
export const QueryAdditionalTypesParamsSchema = resolver(
  z
    .string()
    .meta({
      description:
        'A comma-separated list of item types that your client supports besides the default `track` type. Valid types are: `track` and `episode`.<br/>\n_**Note**: This parameter was introduced to allow existing clients to maintain their current behaviour and might be deprecated in the future._<br/>\nIn addition to providing this parameter, make sure that your client properly handles cases of new types in the future by checking against the `type` field of each object.\n',
    }),
)
export const QueryAlbumIdsParamsSchema = resolver(
  z
    .string()
    .meta({
      description:
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids) for the albums. Maximum: 20 IDs.\n',
      examples: ['382ObEPsp2rxGrnsizN5TX,1A2GTWGtFfWp7KSQTwWOyo,2noRn2Aes5aoNVsU6iWThc'],
    }),
)
export const QueryAudiobookIdsParamsSchema = resolver(
  z
    .string()
    .meta({
      description:
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `ids=18yVqkdbdRvS24c0Ilj2ci,1HGw3J3NxZO1TP1BTtVhpZ`. Maximum: 50 IDs.\n',
      examples: ['18yVqkdbdRvS24c0Ilj2ci,1HGw3J3NxZO1TP1BTtVhpZ,7iHfbu1YPACw6oZPAFJtqe'],
    }),
)
export const QueryChapterIdsParamsSchema = resolver(
  z
    .string()
    .meta({
      description:
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `ids=0IsXVP0JmcB2adSE338GkK,3ZXb8FKZGU0EHALYX6uCzU`. Maximum: 50 IDs.\n',
      examples: ['0IsXVP0JmcB2adSE338GkK,3ZXb8FKZGU0EHALYX6uCzU,0D5wENdkdwbqlrHoaJ9g29'],
    }),
)
export const QueryIncludeGroupsParamsSchema = resolver(
  z
    .string()
    .meta({
      description:
        'A comma-separated list of keywords that will be used to filter the response. If not supplied, all album types will be returned. <br/>\nValid values are:<br/>- `album`<br/>- `single`<br/>- `appears_on`<br/>- `compilation`<br/>For example: `include_groups=album,single`.\n',
      examples: ['single,appears_on'],
    }),
)
export const QueryLimitParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(50),
    )
    .default(20)
    .meta({
      description: 'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
      examples: [10],
    }),
)
export const QueryMarketParamsSchema = resolver(
  z
    .string()
    .meta({
      description:
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      examples: ['ES'],
    }),
)
export const QueryOffsetParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .default(0)
    .meta({
      description:
        'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
      examples: [5],
    }),
)
export const QueryShowIdsParamsSchema = resolver(
  z
    .string()
    .meta({
      description:
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids) for the shows. Maximum: 50 IDs.\n',
      examples: ['5CfCWKI5pZ28U0uOzXkDHe,5as3aKmN2k11yfDDDSrvaZ'],
    }),
)
export const QueryTrackIdsParamsSchema = resolver(
  z
    .string()
    .meta({
      description:
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `ids=4iV5W9uYEdYUVa79Axb7Rh,1301WleyT98MSxVHPZCA6M`. Maximum: 50 IDs.\n',
      examples: ['7ouMYWpwJ422jRcDASZB7P,4VqPOruhp5EdPBeR92t6lQ,2takcwOaAZWiXQijPHIx7B'],
    }),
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
      schema: resolver(z.array(z.boolean()).meta({ examples: [[false, true]] })),
    },
  },
  description: 'Array of booleans',
}
export const ArrayOfImagesResponse = {
  content: { 'application/json': { schema: resolver(z.array(ImageObjectSchema)) } },
  description: 'A set of images',
}
export const CursorPagedArtistsResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ artists: CursorPagingSimplifiedArtistObjectSchema })),
    },
  },
  description: 'A paged set of artists',
}
export const CursorPagedPlayHistoryResponse = {
  content: { 'application/json': { schema: resolver(CursorPagingPlayHistoryObjectSchema) } },
  description: 'A paged set of tracks',
}
export const ForbiddenResponse = {
  content: { 'application/json': { schema: resolver(z.object({ error: ErrorObjectSchema })) } },
  description:
    "Bad OAuth request (wrong consumer key, bad nonce, expired\ntimestamp...). Unfortunately, re-authenticating the user won't help here.\n",
}
export const ManyAlbumsResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ albums: z.array(AlbumObjectSchema) })) },
  },
  description: 'A set of albums',
}
export const ManyArtistsResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ artists: z.array(ArtistObjectSchema) })) },
  },
  description: 'A set of artists',
}
export const ManyAudioFeaturesResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ audio_features: z.array(AudioFeaturesObjectSchema) })),
    },
  },
  description: 'A set of audio features',
}
export const ManyAudiobooksResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ audiobooks: z.array(AudiobookObjectSchema) })),
    },
  },
  description: 'A set of audiobooks',
}
export const ManyChaptersResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ chapters: z.array(ChapterObjectSchema) })) },
  },
  description: 'A set of chapters',
}
export const ManyDevicesResponse = {
  content: { 'application/json': { schema: resolver(DevicesObjectSchema) } },
  description: 'A set of devices',
}
export const ManyEpisodesResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ episodes: z.array(EpisodeObjectSchema) })) },
  },
  description: 'A set of episodes',
}
export const ManyGenresResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({ genres: z.array(z.string()).meta({ examples: [['alternative', 'samba']] }) }),
      ),
    },
  },
  description: 'A set of genres',
}
export const ManySimplifiedShowsResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ shows: z.array(SimplifiedShowObjectSchema) })),
    },
  },
  description: 'A set of shows',
}
export const ManyTracksResponse = {
  content: {
    'application/json': { schema: resolver(z.object({ tracks: z.array(TrackObjectSchema) })) },
  },
  description: 'A set of tracks',
}
export const MarketsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          markets: z
            .array(z.string())
            .meta({ examples: [['CA', 'BR', 'IT']] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'A markets object with an array of country codes',
}
export const OneAlbumResponse = {
  content: { 'application/json': { schema: resolver(AlbumObjectSchema) } },
  description: 'An album',
}
export const OneArtistResponse = {
  content: { 'application/json': { schema: resolver(ArtistObjectSchema) } },
  description: 'An artist',
}
export const OneAudioAnalysisResponse = {
  content: { 'application/json': { schema: resolver(AudioAnalysisObjectSchema) } },
  description: 'Audio analysis for one track',
}
export const OneAudioFeaturesResponse = {
  content: { 'application/json': { schema: resolver(AudioFeaturesObjectSchema) } },
  description: 'Audio features for one track',
}
export const OneAudiobookResponse = {
  content: { 'application/json': { schema: resolver(AudiobookObjectSchema) } },
  description: 'An Audiobook',
}
export const OneCategoryResponse = {
  content: { 'application/json': { schema: resolver(CategoryObjectSchema) } },
  description: 'A category',
}
export const OneChapterResponse = {
  content: { 'application/json': { schema: resolver(ChapterObjectSchema) } },
  description: 'A Chapter',
}
export const OneCurrentlyPlayingResponse = {
  content: { 'application/json': { schema: resolver(CurrentlyPlayingContextObjectSchema) } },
  description: 'Information about playback',
}
export const OneCurrentlyPlayingTrackResponse = {
  content: { 'application/json': { schema: resolver(CurrentlyPlayingObjectSchema) } },
  description: 'Information about the currently playing track',
}
export const OneEpisodeResponse = {
  content: { 'application/json': { schema: resolver(EpisodeObjectSchema) } },
  description: 'An episode',
}
export const OnePlaylistResponse = {
  content: { 'application/json': { schema: resolver(PlaylistObjectSchema) } },
  description: 'A playlist',
}
export const OnePrivateUserResponse = {
  content: { 'application/json': { schema: resolver(PrivateUserObjectSchema) } },
  description: 'A user',
}
export const OnePublicUserResponse = {
  content: { 'application/json': { schema: resolver(PublicUserObjectSchema) } },
  description: 'A user',
}
export const OneRecommendationsResponse = {
  content: { 'application/json': { schema: resolver(RecommendationsObjectSchema) } },
  description: 'A set of recommendations',
}
export const OneShowResponse = {
  content: { 'application/json': { schema: resolver(ShowObjectSchema) } },
  description: 'A show',
}
export const OneTrackResponse = {
  content: { 'application/json': { schema: resolver(TrackObjectSchema) } },
  description: 'A track',
}
export const PagedAlbumsResponse = {
  content: {
    'application/json': {
      schema: resolver(z.object({ albums: PagingSimplifiedAlbumObjectSchema })),
    },
  },
  description: 'A paged set of albums',
}
export const PagedCategoriesResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          categories: z.intersection(
            PagingObjectSchema,
            z.object({ items: z.array(CategoryObjectSchema).exactOptional() }),
          ),
        }),
      ),
    },
  },
  description: 'A paged set of categories',
}
export const PagedFeaturedPlaylistsResponse = {
  content: { 'application/json': { schema: resolver(PagingFeaturedPlaylistObjectSchema) } },
  description: 'A paged set of playlists',
}
export const PagedPlaylistsResponse = {
  content: { 'application/json': { schema: resolver(PagingPlaylistObjectSchema) } },
  description: 'A paged set of playlists',
}
export const PagingArtistObjectResponse = {
  content: { 'application/json': { schema: resolver(PagingArtistObjectSchema) } },
  description: 'Pages of artists',
}
export const PagingPlaylistTrackObjectResponse = {
  content: { 'application/json': { schema: resolver(PagingPlaylistTrackObjectSchema) } },
  description: 'Pages of tracks',
}
export const PagingSavedAlbumObjectResponse = {
  content: { 'application/json': { schema: resolver(PagingSavedAlbumObjectSchema) } },
  description: 'Pages of albums',
}
export const PagingSavedAudiobookObjectResponse = {
  content: { 'application/json': { schema: resolver(PagingSavedAudiobookObjectSchema) } },
  description: 'Pages of saved audiobooks',
}
export const PagingSavedEpisodeObjectResponse = {
  content: { 'application/json': { schema: resolver(PagingSavedEpisodeObjectSchema) } },
  description: 'Pages of episodes',
}
export const PagingSavedShowObjectResponse = {
  content: { 'application/json': { schema: resolver(PagingSavedShowObjectSchema) } },
  description: 'Pages of shows',
}
export const PagingSavedTrackObjectResponse = {
  content: { 'application/json': { schema: resolver(PagingSavedTrackObjectSchema) } },
  description: 'Pages of tracks',
}
export const PagingSimplifiedAlbumObjectResponse = {
  content: { 'application/json': { schema: resolver(PagingSimplifiedAlbumObjectSchema) } },
  description: 'Pages of albums',
}
export const PagingSimplifiedArtistObjectResponse = {
  content: { 'application/json': { schema: resolver(PagingSimplifiedArtistObjectSchema) } },
  description: 'Pages of artists',
}
export const PagingSimplifiedAudiobookObjectResponse = {
  content: { 'application/json': { schema: resolver(PagingSimplifiedAudiobookObjectSchema) } },
  description: 'Pages of audiobooks',
}
export const PagingSimplifiedChapterObjectResponse = {
  content: { 'application/json': { schema: resolver(PagingSimplifiedChapterObjectSchema) } },
  description: 'Pages of chapters',
}
export const PagingSimplifiedEpisodeObjectResponse = {
  content: { 'application/json': { schema: resolver(PagingSimplifiedEpisodeObjectSchema) } },
  description: 'Pages of episodes',
}
export const PagingSimplifiedShowObjectResponse = {
  content: { 'application/json': { schema: resolver(PagingSimplifiedShowObjectSchema) } },
  description: 'Pages of shows',
}
export const PagingSimplifiedTrackObjectResponse = {
  content: { 'application/json': { schema: resolver(PagingSimplifiedTrackObjectSchema) } },
  description: 'Pages of tracks',
}
export const PagingTrackObjectResponse = {
  content: { 'application/json': { schema: resolver(PagingTrackObjectSchema) } },
  description: 'Pages of tracks',
}
export const PlaylistSnapshotIdResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          snapshot_id: z
            .string()
            .meta({ examples: ['abc'] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'A snapshot ID for the playlist',
}
export const QueueResponse = {
  content: { 'application/json': { schema: resolver(QueueObjectSchema) } },
  description: 'Information about the queue',
}
export const SearchItemsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          albums: PagingSimplifiedAlbumObjectSchema.exactOptional(),
          artists: PagingArtistObjectSchema.exactOptional(),
          audiobooks: PagingSimplifiedAudiobookObjectSchema.exactOptional(),
          episodes: PagingSimplifiedEpisodeObjectSchema.exactOptional(),
          playlists: PagingPlaylistObjectSchema.exactOptional(),
          shows: PagingSimplifiedShowObjectSchema.exactOptional(),
          tracks: PagingTrackObjectSchema.exactOptional(),
        }),
      ),
    },
  },
  description: 'Search response',
}
export const TooManyRequestsResponse = {
  content: { 'application/json': { schema: resolver(z.object({ error: ErrorObjectSchema })) } },
  description: 'The app has exceeded its rate limits.\n',
}
export const UnauthorizedResponse = {
  content: { 'application/json': { schema: resolver(z.object({ error: ErrorObjectSchema })) } },
  description:
    'Bad or expired token. This can happen if the user revoked a token or\nthe access token has expired. You should re-authenticate the user.\n',
}
