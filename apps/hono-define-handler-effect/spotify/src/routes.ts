import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ExternalUrlObjectSchema = Schema.Struct({
  spotify: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Spotify URL](/documentation/web-api/concepts/spotify-uris-ids) for the object.\n',
    }),
  ),
})

export type ExternalUrlObject = Schema.Schema.Type<typeof ExternalUrlObjectSchema>

export const LinkedTrackObjectSchema = Schema.Struct({
  external_urls: Schema.optionalKey(
    ExternalUrlObjectSchema.annotate({ description: 'Known external URLs for this track.\n' }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link to the Web API endpoint providing full details of the track.\n',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the track.\n',
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The object type: "track".\n' })),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Spotify URI](/documentation/web-api/concepts/spotify-uris-ids) for the track.\n',
    }),
  ),
})

export type LinkedTrackObject = Schema.Schema.Type<typeof LinkedTrackObjectSchema>

export const TrackRestrictionObjectSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The reason for the restriction. Supported values:\n- `market` - The content item is not available in the given market.\n- `product` - The content item is not available for the user's subscription type.\n- `explicit` - The content item is explicit and the user's account is set to not play explicit content.\n\nAdditional reasons may be added in the future.\n**Note**: If you use this field, make sure that your application safely handles unknown values.\n",
    }),
  ),
})

export type TrackRestrictionObject = Schema.Schema.Type<typeof TrackRestrictionObjectSchema>

export const AlbumRestrictionObjectSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.Literals(['market', 'product', 'explicit']).annotate({
      description:
        "The reason for the restriction. Albums may be restricted if the content is not available in a given market, to the user's subscription type, or when the user's account is set to not play explicit content.\nAdditional reasons may be added in the future.\n",
    }),
  ),
})

export type AlbumRestrictionObject = Schema.Schema.Type<typeof AlbumRestrictionObjectSchema>

export const EpisodeRestrictionObjectSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The reason for the restriction. Supported values:\n- `market` - The content item is not available in the given market.\n- `product` - The content item is not available for the user's subscription type.\n- `explicit` - The content item is explicit and the user's account is set to not play explicit content.\n\nAdditional reasons may be added in the future.\n**Note**: If you use this field, make sure that your application safely handles unknown values.\n",
    }),
  ),
})

export type EpisodeRestrictionObject = Schema.Schema.Type<typeof EpisodeRestrictionObjectSchema>

export const ChapterRestrictionObjectSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The reason for the restriction. Supported values:\n- `market` - The content item is not available in the given market.\n- `product` - The content item is not available for the user's subscription type.\n- `explicit` - The content item is explicit and the user's account is set to not play explicit content.\n- `payment_required` - Payment is required to play the content item.\n\nAdditional reasons may be added in the future.\n**Note**: If you use this field, make sure that your application safely handles unknown values.\n",
    }),
  ),
})

export type ChapterRestrictionObject = Schema.Schema.Type<typeof ChapterRestrictionObjectSchema>

export const FollowersObjectSchema = Schema.Struct({
  href: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'This will always be set to null, as the Web API does not support it at the moment.\n',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of followers.\n',
    }),
  ),
})

export type FollowersObject = Schema.Schema.Type<typeof FollowersObjectSchema>

export const ImageObjectSchema = Schema.Struct({
  url: Schema.String.annotate({
    description: 'The source URL of the image.\n',
    jsonSchemaExamples: ['https://i.scdn.co/image/ab67616d00001e02ff9ca10b55ce82ae553c8228\n'],
  }),
  height: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'The image height in pixels.\n',
    jsonSchemaExamples: [300],
  }),
  width: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'The image width in pixels.\n',
    jsonSchemaExamples: [300],
  }),
})

export type ImageObject = Schema.Schema.Type<typeof ImageObjectSchema>

export const ArtistObjectSchema = Schema.Struct({
  external_urls: Schema.optionalKey(
    ExternalUrlObjectSchema.annotate({ description: 'Known external URLs for this artist.\n' }),
  ),
  followers: Schema.optionalKey(
    FollowersObjectSchema.annotate({
      description: 'Information about the followers of the artist.\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  genres: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of the genres the artist is associated with. If not yet classified, the array is empty.\n',
      jsonSchemaExamples: [['Prog rock', 'Grunge']],
      jsonSchemaDeprecated: true,
    }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link to the Web API endpoint providing full details of the artist.\n',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the artist.\n',
    }),
  ),
  images: Schema.optionalKey(
    Schema.Array(ImageObjectSchema).annotate({
      description: 'Images of the artist in various sizes, widest first.\n',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the artist.\n' })),
  popularity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The popularity of the artist. The value will be between 0 and 100, with 100 being the most popular. The artist's popularity is calculated from the popularity of all the artist's tracks.\n",
      jsonSchemaDeprecated: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('artist').annotate({ description: 'The object type.\n' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Spotify URI](/documentation/web-api/concepts/spotify-uris-ids) for the artist.\n',
    }),
  ),
})

export type ArtistObject = Schema.Schema.Type<typeof ArtistObjectSchema>

export const SimplifiedArtistObjectSchema = Schema.Struct({
  external_urls: Schema.optionalKey(
    ExternalUrlObjectSchema.annotate({ description: 'Known external URLs for this artist.\n' }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link to the Web API endpoint providing full details of the artist.\n',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the artist.\n',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the artist.\n' })),
  type: Schema.optionalKey(
    Schema.Literal('artist').annotate({ description: 'The object type.\n' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Spotify URI](/documentation/web-api/concepts/spotify-uris-ids) for the artist.\n',
    }),
  ),
})

export type SimplifiedArtistObject = Schema.Schema.Type<typeof SimplifiedArtistObjectSchema>

export const AlbumBaseSchema = Schema.Struct({
  album_type: Schema.Literals(['album', 'single', 'compilation']).annotate({
    description: 'The type of the album.\n',
    jsonSchemaExamples: ['compilation'],
  }),
  total_tracks: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of tracks in the album.',
    jsonSchemaExamples: [9],
  }),
  available_markets: Schema.Array(Schema.String).annotate({
    description:
      'The markets in which the album is available: [ISO 3166-1 alpha-2 country codes](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2). _**NOTE**: an album is considered available in a market when at least 1 of its tracks is available in that market._\n',
    jsonSchemaExamples: [['CA', 'BR', 'IT']],
    jsonSchemaDeprecated: true,
  }),
  external_urls: ExternalUrlObjectSchema.annotate({
    description: 'Known external URLs for this album.\n',
  }),
  href: Schema.String.annotate({
    description: 'A link to the Web API endpoint providing full details of the album.\n',
  }),
  id: Schema.String.annotate({
    description:
      'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the album.\n',
    jsonSchemaExamples: ['2up3OPMp9Tb4dAKM2erWXQ'],
  }),
  images: Schema.Array(ImageObjectSchema).annotate({
    description: 'The cover art for the album in various sizes, widest first.\n',
  }),
  name: Schema.String.annotate({
    description:
      'The name of the album. In case of an album takedown, the value may be an empty string.\n',
  }),
  release_date: Schema.String.annotate({
    description: 'The date the album was first released.\n',
    jsonSchemaExamples: ['1981-12'],
  }),
  release_date_precision: Schema.Literals(['year', 'month', 'day']).annotate({
    description: 'The precision with which `release_date` value is known.\n',
    jsonSchemaExamples: ['year'],
  }),
  restrictions: Schema.optionalKey(
    AlbumRestrictionObjectSchema.annotate({
      description: 'Included in the response when a content restriction is applied.\n',
    }),
  ),
  type: Schema.Literal('album').annotate({ description: 'The object type.\n' }),
  uri: Schema.String.annotate({
    description:
      'The [Spotify URI](/documentation/web-api/concepts/spotify-uris-ids) for the album.\n',
    jsonSchemaExamples: ['spotify:album:2up3OPMp9Tb4dAKM2erWXQ'],
  }),
})

export type AlbumBase = Schema.Schema.Type<typeof AlbumBaseSchema>

export const SimplifiedAlbumObjectSchema = (() => {
  const M0 = AlbumBaseSchema
  const M1 = Schema.Struct({
    artists: Schema.Array(SimplifiedArtistObjectSchema).annotate({
      description:
        'The artists of the album. Each artist object includes a link in `href` to more detailed information about the artist.\n',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SimplifiedAlbumObject = Schema.Schema.Type<typeof SimplifiedAlbumObjectSchema>

export const ExternalIdObjectSchema = Schema.Struct({
  isrc: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[International Standard Recording Code](http://en.wikipedia.org/wiki/International_Standard_Recording_Code)\n',
    }),
  ),
  ean: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[International Article Number](http://en.wikipedia.org/wiki/International_Article_Number_%28EAN%29)\n',
    }),
  ),
  upc: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Universal Product Code](http://en.wikipedia.org/wiki/Universal_Product_Code)\n',
    }),
  ),
})

export type ExternalIdObject = Schema.Schema.Type<typeof ExternalIdObjectSchema>

export const TrackObjectSchema = Schema.Struct({
  album: Schema.optionalKey(
    SimplifiedAlbumObjectSchema.annotate({
      description:
        'The album on which the track appears. The album object includes a link in `href` to full information about the album.\n',
    }),
  ),
  artists: Schema.optionalKey(
    Schema.Array(SimplifiedArtistObjectSchema).annotate({
      description:
        'The artists who performed the track. Each artist object includes a link in `href` to more detailed information about the artist.\n',
    }),
  ),
  available_markets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of the countries in which the track can be played, identified by their [ISO 3166-1 alpha-2](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  disc_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The disc number (usually `1` unless the album consists of more than one disc).\n',
    }),
  ),
  duration_ms: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The track length in milliseconds.\n',
    }),
  ),
  explicit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not the track has explicit lyrics ( `true` = yes it does; `false` = no it does not OR unknown).\n',
    }),
  ),
  external_ids: Schema.optionalKey(
    ExternalIdObjectSchema.annotate({ description: 'Known external IDs for the track.\n' }),
  ),
  external_urls: Schema.optionalKey(
    ExternalUrlObjectSchema.annotate({ description: 'Known external URLs for this track.\n' }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link to the Web API endpoint providing full details of the track.\n',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the track.\n',
    }),
  ),
  is_playable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Part of the response when [Track Relinking](/documentation/web-api/concepts/track-relinking) is applied. If `true`, the track is playable in the given market. Otherwise `false`.\n',
    }),
  ),
  linked_from: Schema.optionalKey(
    LinkedTrackObjectSchema.annotate({
      description:
        'Part of the response when [Track Relinking](/documentation/web-api/concepts/track-relinking) is applied, and the requested track has been replaced with different track. The track in the `linked_from` object contains information about the originally requested track.',
      jsonSchemaDeprecated: true,
    }),
  ),
  restrictions: Schema.optionalKey(
    TrackRestrictionObjectSchema.annotate({
      description: 'Included in the response when a content restriction is applied.\n',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the track.\n' })),
  popularity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The popularity of the track. The value will be between 0 and 100, with 100 being the most popular.<br/>The popularity of a track is a value between 0 and 100, with 100 being the most popular. The popularity is calculated by algorithm and is based, in the most part, on the total number of plays the track has had and how recent those plays are.<br/>Generally speaking, songs that are being played a lot now will have a higher popularity than songs that were played a lot in the past. Duplicate tracks (e.g. the same track from a single and an album) are rated independently. Artist and album popularity is derived mathematically from track popularity. _**Note**: the popularity value may lag actual popularity by a few days: the value is not updated in real time._\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  preview_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A link to a 30 second preview (MP3 format) of the track. Can be `null`\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  track_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of the track. If an album has several discs, the track number is the number on the specified disc.\n',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('track').annotate({ description: 'The object type: "track".\n' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Spotify URI](/documentation/web-api/concepts/spotify-uris-ids) for the track.\n',
    }),
  ),
  is_local: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not the track is from a local file.\n' }),
  ),
})

export type TrackObject = Schema.Schema.Type<typeof TrackObjectSchema>

export const ContextObjectSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object type, e.g. "artist", "playlist", "album", "show".\n',
    }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link to the Web API endpoint providing full details of the track.',
    }),
  ),
  external_urls: Schema.optionalKey(
    ExternalUrlObjectSchema.annotate({ description: 'External URLs for this context.' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Spotify URI](/documentation/web-api/concepts/spotify-uris-ids) for the context.\n',
    }),
  ),
})

export type ContextObject = Schema.Schema.Type<typeof ContextObjectSchema>

export const PlayHistoryObjectSchema = Schema.Struct({
  track: Schema.optionalKey(
    TrackObjectSchema.annotate({ description: 'The track the user listened to.' }),
  ),
  played_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the track was played.' }),
  ),
  context: Schema.optionalKey(
    ContextObjectSchema.annotate({ description: 'The context the track was played from.' }),
  ),
})

export type PlayHistoryObject = Schema.Schema.Type<typeof PlayHistoryObjectSchema>

export const PlaylistUserObjectSchema = Schema.Struct({
  external_urls: Schema.optionalKey(
    ExternalUrlObjectSchema.annotate({
      description: 'Known public external URLs for this user.\n',
    }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({ description: 'A link to the Web API endpoint for this user.\n' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Spotify user ID](/documentation/web-api/concepts/spotify-uris-ids) for this user.\n',
    }),
  ),
  type: Schema.optionalKey(Schema.Literal('user').annotate({ description: 'The object type.\n' })),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Spotify URI](/documentation/web-api/concepts/spotify-uris-ids) for this user.\n',
    }),
  ),
})

export type PlaylistUserObject = Schema.Schema.Type<typeof PlaylistUserObjectSchema>

export const ResumePointObjectSchema = Schema.Struct({
  fully_played: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the episode has been fully played by the user.\n',
    }),
  ),
  resume_position_ms: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The user's most recent position in the episode in milliseconds.\n",
    }),
  ),
})

export type ResumePointObject = Schema.Schema.Type<typeof ResumePointObjectSchema>

export const EpisodeBaseSchema = Schema.Struct({
  audio_preview_url: Schema.NullOr(Schema.String).annotate({
    description:
      'A URL to a 30 second preview (MP3 format) of the episode. `null` if not available.\n',
    jsonSchemaExamples: ['https://p.scdn.co/mp3-preview/2f37da1d4221f40b9d1a98cd191f4d6f1646ad17'],
    jsonSchemaDeprecated: true,
  }),
  description: Schema.String.annotate({
    description:
      'A description of the episode. HTML tags are stripped away from this field, use `html_description` field in case HTML tags are needed.\n',
    jsonSchemaExamples: [
      'A Spotify podcast sharing fresh insights on important topics of the moment—in a way only Spotify can. You’ll hear from experts in the music, podcast and tech industries as we discover and uncover stories about our work and the world around us.\n',
    ],
  }),
  html_description: Schema.String.annotate({
    description: 'A description of the episode. This field may contain HTML tags.\n',
    jsonSchemaExamples: [
      '<p>A Spotify podcast sharing fresh insights on important topics of the moment—in a way only Spotify can. You’ll hear from experts in the music, podcast and tech industries as we discover and uncover stories about our work and the world around us.</p>\n',
    ],
  }),
  duration_ms: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The episode length in milliseconds.\n',
    jsonSchemaExamples: [1686230],
  }),
  explicit: Schema.Boolean.annotate({
    description:
      'Whether or not the episode has explicit content (true = yes it does; false = no it does not OR unknown).\n',
  }),
  external_urls: ExternalUrlObjectSchema.annotate({
    description: 'External URLs for this episode.\n',
  }),
  href: Schema.String.annotate({
    description: 'A link to the Web API endpoint providing full details of the episode.\n',
    jsonSchemaExamples: ['https://api.spotify.com/v1/episodes/5Xt5DXGzch68nYYamXrNxZ'],
  }),
  id: Schema.String.annotate({
    description:
      'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the episode.\n',
    jsonSchemaExamples: ['5Xt5DXGzch68nYYamXrNxZ'],
  }),
  images: Schema.Array(ImageObjectSchema).annotate({
    description: 'The cover art for the episode in various sizes, widest first.\n',
  }),
  is_externally_hosted: Schema.Boolean.annotate({
    description: "True if the episode is hosted outside of Spotify's CDN.\n",
  }),
  is_playable: Schema.Boolean.annotate({
    description: 'True if the episode is playable in the given market. Otherwise false.\n',
  }),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The language used in the episode, identified by a [ISO 639](https://en.wikipedia.org/wiki/ISO_639) code. This field is deprecated and might be removed in the future. Please use the `languages` field instead.\n',
      jsonSchemaExamples: ['en'],
      jsonSchemaDeprecated: true,
    }),
  ),
  languages: Schema.Array(Schema.String).annotate({
    description:
      'A list of the languages used in the episode, identified by their [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639) code.\n',
    jsonSchemaExamples: [['fr', 'en']],
  }),
  name: Schema.String.annotate({
    description: 'The name of the episode.\n',
    jsonSchemaExamples: [
      'Starting Your Own Podcast: Tips, Tricks, and Advice From Anchor Creators\n',
    ],
  }),
  release_date: Schema.String.annotate({
    description:
      'The date the episode was first released, for example `"1981-12-15"`. Depending on the precision, it might be shown as `"1981"` or `"1981-12"`.\n',
    jsonSchemaExamples: ['1981-12-15'],
  }),
  release_date_precision: Schema.Literals(['year', 'month', 'day']).annotate({
    description: 'The precision with which `release_date` value is known.\n',
    jsonSchemaExamples: ['day'],
  }),
  resume_point: Schema.optionalKey(
    ResumePointObjectSchema.annotate({
      description:
        "The user's most recent position in the episode. Set if the supplied access token is a user token and has the scope 'user-read-playback-position'.\n",
    }),
  ),
  type: Schema.Literal('episode').annotate({ description: 'The object type.\n' }),
  uri: Schema.String.annotate({
    description:
      'The [Spotify URI](/documentation/web-api/concepts/spotify-uris-ids) for the episode.\n',
    jsonSchemaExamples: ['spotify:episode:0zLhl3WsOCQHbe1BPTiHgr'],
  }),
  restrictions: Schema.optionalKey(
    EpisodeRestrictionObjectSchema.annotate({
      description: 'Included in the response when a content restriction is applied.\n',
    }),
  ),
})

export type EpisodeBase = Schema.Schema.Type<typeof EpisodeBaseSchema>

export const CopyrightObjectSchema = Schema.Struct({
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The copyright text for this content.\n' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of copyright: `C` = the copyright, `P` = the sound recording (performance) copyright.\n',
    }),
  ),
})

export type CopyrightObject = Schema.Schema.Type<typeof CopyrightObjectSchema>

export const ShowBaseSchema = Schema.Struct({
  available_markets: Schema.Array(Schema.String).annotate({
    description:
      'A list of the countries in which the show can be played, identified by their [ISO 3166-1 alpha-2](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.\n',
    jsonSchemaDeprecated: true,
  }),
  copyrights: Schema.Array(CopyrightObjectSchema).annotate({
    description: 'The copyright statements of the show.\n',
  }),
  description: Schema.String.annotate({
    description:
      'A description of the show. HTML tags are stripped away from this field, use `html_description` field in case HTML tags are needed.\n',
  }),
  html_description: Schema.String.annotate({
    description: 'A description of the show. This field may contain HTML tags.\n',
  }),
  explicit: Schema.Boolean.annotate({
    description:
      'Whether or not the show has explicit content (true = yes it does; false = no it does not OR unknown).\n',
  }),
  external_urls: ExternalUrlObjectSchema.annotate({
    description: 'External URLs for this show.\n',
  }),
  href: Schema.String.annotate({
    description: 'A link to the Web API endpoint providing full details of the show.\n',
  }),
  id: Schema.String.annotate({
    description:
      'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the show.\n',
  }),
  images: Schema.Array(ImageObjectSchema).annotate({
    description: 'The cover art for the show in various sizes, widest first.\n',
  }),
  is_externally_hosted: Schema.Boolean.annotate({
    description:
      "True if all of the shows episodes are hosted outside of Spotify's CDN. This field might be `null` in some cases.\n",
  }),
  languages: Schema.Array(Schema.String).annotate({
    description:
      'A list of the languages used in the show, identified by their [ISO 639](https://en.wikipedia.org/wiki/ISO_639) code.\n',
  }),
  media_type: Schema.String.annotate({ description: 'The media type of the show.\n' }),
  name: Schema.String.annotate({ description: 'The name of the episode.\n' }),
  publisher: Schema.String.annotate({
    description: 'The publisher of the show.\n',
    jsonSchemaDeprecated: true,
  }),
  type: Schema.Literal('show').annotate({ description: 'The object type.\n' }),
  uri: Schema.String.annotate({
    description:
      'The [Spotify URI](/documentation/web-api/concepts/spotify-uris-ids) for the show.\n',
  }),
  total_episodes: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of episodes in the show.\n',
  }),
})

export type ShowBase = Schema.Schema.Type<typeof ShowBaseSchema>

export const SimplifiedShowObjectSchema = ShowBaseSchema

export type SimplifiedShowObject = Schema.Schema.Type<typeof SimplifiedShowObjectSchema>

export const EpisodeObjectSchema = (() => {
  const M0 = EpisodeBaseSchema
  const M1 = Schema.Struct({
    show: SimplifiedShowObjectSchema.annotate({
      description: 'The show on which the episode belongs.\n',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EpisodeObject = Schema.Schema.Type<typeof EpisodeObjectSchema>

export const PlaylistTrackObjectSchema = Schema.Struct({
  added_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the track or episode was added. _**Note**: some very old playlists may return `null` in this field._\n',
    }),
  ),
  added_by: Schema.optionalKey(
    PlaylistUserObjectSchema.annotate({
      description:
        'The Spotify user who added the track or episode. _**Note**: some very old playlists may return `null` in this field._\n',
    }),
  ),
  is_local: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this track or episode is a [local file](/documentation/web-api/concepts/playlists/#local-files) or not.\n',
    }),
  ),
  item: Schema.optionalKey(
    Schema.Union([
      (() => {
        const M0 = TrackObjectSchema
        const M1 = Schema.Struct({ type: Schema.Literal('track') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = EpisodeObjectSchema
        const M1 = Schema.Struct({ type: Schema.Literal('EpisodeObject') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ]).annotate({ description: 'Information about the track or episode.' }),
  ),
  track: Schema.optionalKey(
    Schema.Union([
      (() => {
        const M0 = TrackObjectSchema
        const M1 = Schema.Struct({ type: Schema.Literal('track') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = EpisodeObjectSchema
        const M1 = Schema.Struct({ type: Schema.Literal('EpisodeObject') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ]).annotate({
      description: '**Deprecated:** Use `item` instead. Information about the track or episode.\n',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type PlaylistTrackObject = Schema.Schema.Type<typeof PlaylistTrackObjectSchema>

export const QueueObjectSchema = Schema.Struct({
  currently_playing: Schema.optionalKey(
    Schema.Union([
      (() => {
        const M0 = TrackObjectSchema
        const M1 = Schema.Struct({ type: Schema.Literal('track') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = EpisodeObjectSchema
        const M1 = Schema.Struct({ type: Schema.Literal('EpisodeObject') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ]).annotate({ description: 'The currently playing track or episode. Can be `null`.' }),
  ),
  queue: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        (() => {
          const M0 = TrackObjectSchema
          const M1 = Schema.Struct({ type: Schema.Literal('track') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = EpisodeObjectSchema
          const M1 = Schema.Struct({ type: Schema.Literal('EpisodeObject') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ]),
    ).annotate({ description: 'The tracks or episodes in the queue. Can be empty.' }),
  ),
})

export type QueueObject = Schema.Schema.Type<typeof QueueObjectSchema>

export const DeviceObjectSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The device ID. This ID is unique and persistent to some extent. However, this is not guaranteed and any cached `device_id` should periodically be cleared out and refetched as necessary.',
    }),
  ),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If this device is the currently active device.' }),
  ),
  is_private_session: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If this device is currently in a private session.' }),
  ),
  is_restricted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether controlling this device is restricted. At present if this is "true" then no Web API commands will be accepted by this device.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A human-readable name for the device. Some devices have a name that the user can configure (e.g. \\"Loudest speaker\\") and some devices have a generic name associated with the manufacturer or device model.',
      jsonSchemaExamples: ['Kitchen speaker'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Device type, such as "computer", "smartphone" or "speaker".',
      jsonSchemaExamples: ['computer'],
    }),
  ),
  volume_percent: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100),
      ),
    ).annotate({ description: 'The current volume in percent.', jsonSchemaExamples: [59] }),
  ),
  supports_volume: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If this device can be used to set the volume.' }),
  ),
})

export type DeviceObject = Schema.Schema.Type<typeof DeviceObjectSchema>

export const DisallowsObjectSchema = Schema.Struct({
  interrupting_playback: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Interrupting playback. Optional field.' }),
  ),
  pausing: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Pausing. Optional field.' })),
  resuming: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Resuming. Optional field.' }),
  ),
  seeking: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Seeking playback location. Optional field.' }),
  ),
  skipping_next: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Skipping to the next context. Optional field.' }),
  ),
  skipping_prev: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Skipping to the previous context. Optional field.' }),
  ),
  toggling_repeat_context: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Toggling repeat context flag. Optional field.' }),
  ),
  toggling_shuffle: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Toggling shuffle flag. Optional field.' }),
  ),
  toggling_repeat_track: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Toggling repeat track flag. Optional field.' }),
  ),
  transferring_playback: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Transfering playback between devices. Optional field.',
    }),
  ),
})

export type DisallowsObject = Schema.Schema.Type<typeof DisallowsObjectSchema>

export const CurrentlyPlayingContextObjectSchema = Schema.Struct({
  device: Schema.optionalKey(
    DeviceObjectSchema.annotate({ description: 'The device that is currently active.\n' }),
  ),
  repeat_state: Schema.optionalKey(Schema.String.annotate({ description: 'off, track, context' })),
  shuffle_state: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If shuffle is on or off.' }),
  ),
  context: Schema.optionalKey(
    ContextObjectSchema.annotate({ description: 'A Context Object. Can be `null`.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Unix Millisecond Timestamp when playback state was last changed (play, pause, skip, scrub, new song, etc.).',
      }),
  ),
  progress_ms: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Progress into the currently playing track or episode. Can be `null`.',
    }),
  ),
  is_playing: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If something is currently playing, return `true`.' }),
  ),
  item: Schema.optionalKey(
    Schema.Union([
      (() => {
        const M0 = TrackObjectSchema
        const M1 = Schema.Struct({ type: Schema.Literal('track') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = EpisodeObjectSchema
        const M1 = Schema.Struct({ type: Schema.Literal('EpisodeObject') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ]).annotate({ description: 'The currently playing track or episode. Can be `null`.' }),
  ),
  currently_playing_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The object type of the currently playing item. Can be one of `track`, `episode`, `ad` or `unknown`.\n',
    }),
  ),
  actions: Schema.optionalKey(
    DisallowsObjectSchema.annotate({
      description:
        'Allows to update the user interface based on which playback actions are available within the current context.\n',
    }),
  ),
})

export type CurrentlyPlayingContextObject = Schema.Schema.Type<
  typeof CurrentlyPlayingContextObjectSchema
>

export const ErrorObjectSchema = Schema.Struct({
  status: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(400),
    Schema.isLessThanOrEqualTo(599),
  ).annotate({
    description:
      'The HTTP status code (also returned in the response header; see [Response Status Codes](/documentation/web-api/concepts/api-calls#response-status-codes) for more information).\n',
  }),
  message: Schema.String.annotate({
    description: 'A short description of the cause of the error.\n',
  }),
})

export type ErrorObject = Schema.Schema.Type<typeof ErrorObjectSchema>

export const ExplicitContentSettingsObjectSchema = Schema.Struct({
  filter_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'When `true`, indicates that explicit content should not be played.\n',
    }),
  ),
  filter_locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When `true`, indicates that the explicit content setting is locked and can't be changed by the user.\n",
    }),
  ),
})

export type ExplicitContentSettingsObject = Schema.Schema.Type<
  typeof ExplicitContentSettingsObjectSchema
>

export const PrivateUserObjectSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A public, immutable, pseudoanonymous identifier for the user's account. Use this field for account linking rather than the `id` field, as it is stable and will not change over the lifetime of the account.\n",
      jsonSchemaExamples: ['aB3dE5fG7h'],
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The country of the user, as set in the user's account profile. An [ISO 3166-1 alpha-2 country code](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2). _This field is only available when the current user has granted access to the [user-read-private](/documentation/web-api/concepts/scopes/#list-of-scopes) scope._\n",
      jsonSchemaDeprecated: true,
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name displayed on the user's profile. `null` if not available.\n",
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user's email address, as entered by the user when creating their account. _**Important!** This email address is unverified; there is no proof that it actually belongs to the user._ _This field is only available when the current user has granted access to the [user-read-email](/documentation/web-api/concepts/scopes/#list-of-scopes) scope._\n",
      jsonSchemaDeprecated: true,
    }),
  ),
  explicit_content: Schema.optionalKey(
    ExplicitContentSettingsObjectSchema.annotate({
      description:
        "The user's explicit content settings. _This field is only available when the current user has granted access to the [user-read-private](/documentation/web-api/concepts/scopes/#list-of-scopes) scope._\n",
      jsonSchemaDeprecated: true,
    }),
  ),
  external_urls: Schema.optionalKey(
    ExternalUrlObjectSchema.annotate({ description: 'Known external URLs for this user.' }),
  ),
  followers: Schema.optionalKey(
    FollowersObjectSchema.annotate({
      description: 'Information about the followers of the user.',
      jsonSchemaDeprecated: true,
    }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({ description: 'A link to the Web API endpoint for this user.\n' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Spotify user ID](/documentation/web-api/concepts/spotify-uris-ids) for the user. Do not use this field for account linking — use `account_id` instead, which is immutable.\n',
    }),
  ),
  images: Schema.optionalKey(
    Schema.Array(ImageObjectSchema).annotate({ description: "The user's profile image." }),
  ),
  product: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user\'s Spotify subscription level: "premium", "free", etc. (The subscription level "open" can be considered the same as "free".) _This field is only available when the current user has granted access to the [user-read-private](/documentation/web-api/concepts/scopes/#list-of-scopes) scope._\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The object type: "user"\n' })),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Spotify URI](/documentation/web-api/concepts/spotify-uris-ids) for the user.\n',
    }),
  ),
})

export type PrivateUserObject = Schema.Schema.Type<typeof PrivateUserObjectSchema>

export const PublicUserObjectSchema = Schema.Struct({
  display_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The name displayed on the user's profile. `null` if not available.\n",
    }),
  ),
  external_urls: Schema.optionalKey(
    ExternalUrlObjectSchema.annotate({
      description: 'Known public external URLs for this user.\n',
    }),
  ),
  followers: Schema.optionalKey(
    FollowersObjectSchema.annotate({
      description: 'Information about the followers of this user.\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({ description: 'A link to the Web API endpoint for this user.\n' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Spotify user ID](/documentation/web-api/concepts/spotify-uris-ids) for this user.\n',
    }),
  ),
  images: Schema.optionalKey(
    Schema.Array(ImageObjectSchema).annotate({ description: "The user's profile image.\n" }),
  ),
  type: Schema.optionalKey(Schema.Literal('user').annotate({ description: 'The object type.\n' })),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Spotify URI](/documentation/web-api/concepts/spotify-uris-ids) for this user.\n',
    }),
  ),
})

export type PublicUserObject = Schema.Schema.Type<typeof PublicUserObjectSchema>

export const LoudnessSchema = Schema.Number.check(
  Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
).annotate({
  description:
    'The overall loudness of a track in decibels (dB). Loudness values are averaged across the entire track and are useful for comparing relative loudness of tracks. Loudness is the quality of a sound that is the primary psychological correlate of physical strength (amplitude). Values typically range between -60 and 0 db.\n',
  jsonSchemaExamples: [-5.883],
})

export type Loudness = Schema.Schema.Type<typeof LoudnessSchema>

export const TempoSchema = Schema.Number.check(
  Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
).annotate({
  description:
    'The overall estimated tempo of a track in beats per minute (BPM). In musical terminology, tempo is the speed or pace of a given piece and derives directly from the average beat duration.\n',
  jsonSchemaExamples: [118.211],
})

export type Tempo = Schema.Schema.Type<typeof TempoSchema>

export const TimeSignatureSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(3),
  Schema.isLessThanOrEqualTo(7),
).annotate({
  description:
    'An estimated time signature. The time signature (meter) is a notational convention to specify how many beats are in each bar (or measure). The time signature ranges from 3 to 7 indicating time signatures of "3/4", to "7/4".',
  jsonSchemaExamples: [4],
})

export type TimeSignature = Schema.Schema.Type<typeof TimeSignatureSchema>

export const KeySchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(-1),
  Schema.isLessThanOrEqualTo(11),
).annotate({
  description:
    'The key the track is in. Integers map to pitches using standard [Pitch Class notation](https://en.wikipedia.org/wiki/Pitch_class). E.g. 0 = C, 1 = C♯/D♭, 2 = D, and so on. If no key was detected, the value is -1.\n',
  jsonSchemaExamples: [9],
})

export type Key = Schema.Schema.Type<typeof KeySchema>

export const ModeSchema = Schema.Number.check(Schema.isInt()).annotate({
  description:
    'Mode indicates the modality (major or minor) of a track, the type of scale from which its melodic content is derived. Major is represented by 1 and minor is 0.\n',
  jsonSchemaExamples: [0],
})

export type Mode = Schema.Schema.Type<typeof ModeSchema>

export const TimeIntervalObjectSchema = Schema.Struct({
  start: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The starting point (in seconds) of the time interval.',
      jsonSchemaExamples: [0.49567],
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The duration (in seconds) of the time interval.',
      jsonSchemaExamples: [2.18749],
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)).annotate({
      description: 'The confidence, from 0.0 to 1.0, of the reliability of the interval.',
      jsonSchemaExamples: [0.925],
    }),
  ),
})

export type TimeIntervalObject = Schema.Schema.Type<typeof TimeIntervalObjectSchema>

export const SectionObjectSchema = Schema.Struct({
  start: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The starting point (in seconds) of the section.',
      jsonSchemaExamples: [0],
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The duration (in seconds) of the section.',
      jsonSchemaExamples: [6.97092],
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)).annotate({
      description:
        'The confidence, from 0.0 to 1.0, of the reliability of the section\'s "designation".',
      jsonSchemaExamples: [1],
    }),
  ),
  loudness: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The overall loudness of the section in decibels (dB). Loudness values are useful for comparing relative loudness of sections within tracks.',
      jsonSchemaExamples: [-14.938],
    }),
  ),
  tempo: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The overall estimated tempo of the section in beats per minute (BPM). In musical terminology, tempo is the speed or pace of a given piece and derives directly from the average beat duration.',
      jsonSchemaExamples: [113.178],
    }),
  ),
  tempo_confidence: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)).annotate({
      description:
        "The confidence, from 0.0 to 1.0, of the reliability of the tempo. Some tracks contain tempo changes or sounds which don't contain tempo (like pure speech) which would correspond to a low value in this field.",
      jsonSchemaExamples: [0.647],
    }),
  ),
  key: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The estimated overall key of the section. The values in this field ranging from 0 to 11 mapping to pitches using standard Pitch Class notation (E.g. 0 = C, 1 = C♯/D♭, 2 = D, and so on). If no key was detected, the value is -1.',
      jsonSchemaExamples: [9],
    }),
  ),
  key_confidence: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)).annotate({
      description:
        'The confidence, from 0.0 to 1.0, of the reliability of the key. Songs with many key changes may correspond to low values in this field.',
      jsonSchemaExamples: [0.297],
    }),
  ),
  mode: Schema.optionalKey(
    Schema.Literals([-1, 0, 1]).annotate({
      description:
        'Indicates the modality (major or minor) of a section, the type of scale from which its melodic content is derived. This field will contain a 0 for "minor", a 1 for "major", or a -1 for no result. Note that the major key (e.g. C major) could more likely be confused with the minor key at 3 semitones lower (e.g. A minor) as both keys carry the same pitches.',
    }),
  ),
  mode_confidence: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)).annotate({
      description: 'The confidence, from 0.0 to 1.0, of the reliability of the `mode`.',
      jsonSchemaExamples: [0.471],
    }),
  ),
  time_signature: Schema.optionalKey(TimeSignatureSchema),
  time_signature_confidence: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)).annotate({
      description:
        'The confidence, from 0.0 to 1.0, of the reliability of the `time_signature`. Sections with time signature changes may correspond to low values in this field.',
      jsonSchemaExamples: [1],
    }),
  ),
})

export type SectionObject = Schema.Schema.Type<typeof SectionObjectSchema>

export const SegmentObjectSchema = Schema.Struct({
  start: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The starting point (in seconds) of the segment.',
      jsonSchemaExamples: [0.70154],
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The duration (in seconds) of the segment.',
      jsonSchemaExamples: [0.19891],
    }),
  ),
  confidence: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)).annotate({
      description:
        'The confidence, from 0.0 to 1.0, of the reliability of the segmentation. Segments of the song which are difficult to logically segment (e.g: noise) may correspond to low values in this field.\n',
      jsonSchemaExamples: [0.435],
    }),
  ),
  loudness_start: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The onset loudness of the segment in decibels (dB). Combined with `loudness_max` and `loudness_max_time`, these components can be used to describe the "attack" of the segment.',
      jsonSchemaExamples: [-23.053],
    }),
  ),
  loudness_max: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The peak loudness of the segment in decibels (dB). Combined with `loudness_start` and `loudness_max_time`, these components can be used to describe the "attack" of the segment.',
      jsonSchemaExamples: [-14.25],
    }),
  ),
  loudness_max_time: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The segment-relative offset of the segment peak loudness in seconds. Combined with `loudness_start` and `loudness_max`, these components can be used to desctibe the "attack" of the segment.',
      jsonSchemaExamples: [0.07305],
    }),
  ),
  loudness_end: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The offset loudness of the segment in decibels (dB). This value should be equivalent to the loudness_start of the following segment.',
      jsonSchemaExamples: [0],
    }),
  ),
  pitches: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
    ).annotate({
      description:
        'Pitch content is given by a “chroma” vector, corresponding to the 12 pitch classes C, C#, D to B, with values ranging from 0 to 1 that describe the relative dominance of every pitch in the chromatic scale. For example a C Major chord would likely be represented by large values of C, E and G (i.e. classes 0, 4, and 7).\n\nVectors are normalized to 1 by their strongest dimension, therefore noisy sounds are likely represented by values that are all close to 1, while pure tones are described by one value at 1 (the pitch) and others near 0.\nAs can be seen below, the 12 vector indices are a combination of low-power spectrum values at their respective pitch frequencies.\n![pitch vector](/assets/audio/Pitch_vector.png)\n',
      jsonSchemaExamples: [[0.212, 0.141, 0.294]],
    }),
  ),
  timbre: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description:
        'Timbre is the quality of a musical note or sound that distinguishes different types of musical instruments, or voices. It is a complex notion also referred to as sound color, texture, or tone quality, and is derived from the shape of a segment’s spectro-temporal surface, independently of pitch and loudness. The timbre feature is a vector that includes 12 unbounded values roughly centered around 0. Those values are high level abstractions of the spectral surface, ordered by degree of importance.\n\nFor completeness however, the first dimension represents the average loudness of the segment; second emphasizes brightness; third is more closely correlated to the flatness of a sound; fourth to sounds with a stronger attack; etc. See an image below representing the 12 basis functions (i.e. template segments).\n![timbre basis functions](/assets/audio/Timbre_basis_functions.png)\n\nThe actual timbre of the segment is best described as a linear combination of these 12 basis functions weighted by the coefficient values: timbre = c1 x b1 + c2 x b2 + ... + c12 x b12, where c1 to c12 represent the 12 coefficients and b1 to b12 the 12 basis functions as displayed below. Timbre vectors are best used in comparison with each other.\n',
      jsonSchemaExamples: [[42.115, 64.373, -0.233]],
    }),
  ),
})

export type SegmentObject = Schema.Schema.Type<typeof SegmentObjectSchema>

export const AudioAnalysisObjectSchema = Schema.Struct({
  meta: Schema.optionalKey(
    Schema.Struct({
      analyzer_version: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The version of the Analyzer used to analyze this track.',
          jsonSchemaExamples: ['4.0.0'],
        }),
      ),
      platform: Schema.optionalKey(
        Schema.String.annotate({
          description: "The platform used to read the track's audio data.",
          jsonSchemaExamples: ['Linux'],
        }),
      ),
      detailed_status: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A detailed status code for this track. If analysis data is missing, this code may explain why.',
          jsonSchemaExamples: ['OK'],
        }),
      ),
      status_code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The return code of the analyzer process. 0 if successful, 1 if any errors occurred.',
          jsonSchemaExamples: [0],
        }),
      ),
      timestamp: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description: 'The Unix timestamp (in seconds) at which this track was analyzed.',
            jsonSchemaExamples: [1495193577],
          }),
      ),
      analysis_time: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The amount of time taken to analyze this track.',
          jsonSchemaExamples: [6.93906],
        }),
      ),
      input_process: Schema.optionalKey(
        Schema.String.annotate({
          description: "The method used to read the track's audio data.",
          jsonSchemaExamples: ['libvorbisfile L+R 44100->22050'],
        }),
      ),
    }),
  ),
  track: Schema.optionalKey(
    Schema.Struct({
      num_samples: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The exact number of audio samples analyzed from this track. See also `analysis_sample_rate`.',
          jsonSchemaExamples: [4585515],
        }),
      ),
      duration: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Length of the track in seconds.',
          jsonSchemaExamples: [207.95985],
        }),
      ),
      sample_md5: Schema.optionalKey(
        Schema.String.annotate({ description: 'This field will always contain the empty string.' }),
      ),
      offset_seconds: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'An offset to the start of the region of the track that was analyzed. (As the entire track is analyzed, this should always be 0.)',
          jsonSchemaExamples: [0],
        }),
      ),
      window_seconds: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The length of the region of the track was analyzed, if a subset of the track was analyzed. (As the entire track is analyzed, this should always be 0.)',
          jsonSchemaExamples: [0],
        }),
      ),
      analysis_sample_rate: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The sample rate used to decode and analyze this track. May differ from the actual sample rate of this track available on Spotify.',
          jsonSchemaExamples: [22050],
        }),
      ),
      analysis_channels: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The number of channels used for analysis. If 1, all channels are summed together to mono before analysis.',
          jsonSchemaExamples: [1],
        }),
      ),
      end_of_fade_in: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "The time, in seconds, at which the track's fade-in period ends. If the track has no fade-in, this will be 0.0.",
          jsonSchemaExamples: [0],
        }),
      ),
      start_of_fade_out: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "The time, in seconds, at which the track's fade-out period starts. If the track has no fade-out, this should match the track's length.",
          jsonSchemaExamples: [201.13705],
        }),
      ),
      loudness: Schema.optionalKey(LoudnessSchema),
      tempo: Schema.optionalKey(TempoSchema),
      tempo_confidence: Schema.optionalKey(
        Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        ).annotate({
          description: 'The confidence, from 0.0 to 1.0, of the reliability of the `tempo`.',
          jsonSchemaExamples: [0.73],
        }),
      ),
      time_signature: Schema.optionalKey(TimeSignatureSchema),
      time_signature_confidence: Schema.optionalKey(
        Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        ).annotate({
          description:
            'The confidence, from 0.0 to 1.0, of the reliability of the `time_signature`.',
          jsonSchemaExamples: [0.994],
        }),
      ),
      key: Schema.optionalKey(KeySchema),
      key_confidence: Schema.optionalKey(
        Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        ).annotate({
          description: 'The confidence, from 0.0 to 1.0, of the reliability of the `key`.',
          jsonSchemaExamples: [0.408],
        }),
      ),
      mode: Schema.optionalKey(ModeSchema),
      mode_confidence: Schema.optionalKey(
        Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1),
        ).annotate({
          description: 'The confidence, from 0.0 to 1.0, of the reliability of the `mode`.',
          jsonSchemaExamples: [0.485],
        }),
      ),
      codestring: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [Echo Nest Musical Fingerprint (ENMFP)](https://academiccommons.columbia.edu/doi/10.7916/D8Q248M4) codestring for this track.',
        }),
      ),
      code_version: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'A version number for the Echo Nest Musical Fingerprint format used in the codestring field.',
          jsonSchemaExamples: [3.15],
        }),
      ),
      echoprintstring: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [EchoPrint](https://github.com/spotify/echoprint-codegen) codestring for this track.',
        }),
      ),
      echoprint_version: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'A version number for the EchoPrint format used in the echoprintstring field.',
          jsonSchemaExamples: [4.15],
        }),
      ),
      synchstring: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A [Synchstring](https://github.com/echonest/synchdata) for this track.',
        }),
      ),
      synch_version: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'A version number for the Synchstring used in the synchstring field.',
          jsonSchemaExamples: [1],
        }),
      ),
      rhythmstring: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A Rhythmstring for this track. The format of this string is similar to the Synchstring.',
        }),
      ),
      rhythm_version: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'A version number for the Rhythmstring used in the rhythmstring field.',
          jsonSchemaExamples: [1],
        }),
      ),
    }),
  ),
  bars: Schema.optionalKey(
    Schema.Array(TimeIntervalObjectSchema).annotate({
      description:
        'The time intervals of the bars throughout the track. A bar (or measure) is a segment of time defined as a given number of beats.',
    }),
  ),
  beats: Schema.optionalKey(
    Schema.Array(TimeIntervalObjectSchema).annotate({
      description:
        'The time intervals of beats throughout the track. A beat is the basic time unit of a piece of music; for example, each tick of a metronome. Beats are typically multiples of tatums.',
    }),
  ),
  sections: Schema.optionalKey(
    Schema.Array(SectionObjectSchema).annotate({
      description:
        'Sections are defined by large variations in rhythm or timbre, e.g. chorus, verse, bridge, guitar solo, etc. Each section contains its own descriptions of tempo, key, mode, time_signature, and loudness.',
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(SegmentObjectSchema).annotate({
      description: 'Each segment contains a roughly conisistent sound throughout its duration.',
    }),
  ),
  tatums: Schema.optionalKey(
    Schema.Array(TimeIntervalObjectSchema).annotate({
      description:
        'A tatum represents the lowest regular pulse train that a listener intuitively infers from the timing of perceived musical events (segments).',
    }),
  ),
})

export type AudioAnalysisObject = Schema.Schema.Type<typeof AudioAnalysisObjectSchema>

export const AudioFeaturesObjectSchema = Schema.Struct({
  acousticness: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ).annotate({
      description:
        'A confidence measure from 0.0 to 1.0 of whether the track is acoustic. 1.0 represents high confidence the track is acoustic.\n',
      jsonSchemaExamples: [0.00242],
    }),
  ),
  analysis_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL to access the full audio analysis of this track. An access token is required to access this data.\n',
      jsonSchemaExamples: ['https://api.spotify.com/v1/audio-analysis/2takcwOaAZWiXQijPHIx7B\n'],
    }),
  ),
  danceability: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Danceability describes how suitable a track is for dancing based on a combination of musical elements including tempo, rhythm stability, beat strength, and overall regularity. A value of 0.0 is least danceable and 1.0 is most danceable.\n',
      jsonSchemaExamples: [0.585],
    }),
  ),
  duration_ms: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The duration of the track in milliseconds.\n',
      jsonSchemaExamples: [237040],
    }),
  ),
  energy: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Energy is a measure from 0.0 to 1.0 and represents a perceptual measure of intensity and activity. Typically, energetic tracks feel fast, loud, and noisy. For example, death metal has high energy, while a Bach prelude scores low on the scale. Perceptual features contributing to this attribute include dynamic range, perceived loudness, timbre, onset rate, and general entropy.\n',
      jsonSchemaExamples: [0.842],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Spotify ID for the track.\n',
      jsonSchemaExamples: ['2takcwOaAZWiXQijPHIx7B'],
    }),
  ),
  instrumentalness: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Predicts whether a track contains no vocals. "Ooh" and "aah" sounds are treated as instrumental in this context. Rap or spoken word tracks are clearly "vocal". The closer the instrumentalness value is to 1.0, the greater likelihood the track contains no vocal content. Values above 0.5 are intended to represent instrumental tracks, but confidence is higher as the value approaches 1.0.\n',
      jsonSchemaExamples: [0.00686],
    }),
  ),
  key: Schema.optionalKey(KeySchema),
  liveness: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Detects the presence of an audience in the recording. Higher liveness values represent an increased probability that the track was performed live. A value above 0.8 provides strong likelihood that the track is live.\n',
      jsonSchemaExamples: [0.0866],
    }),
  ),
  loudness: Schema.optionalKey(LoudnessSchema),
  mode: Schema.optionalKey(ModeSchema),
  speechiness: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Speechiness detects the presence of spoken words in a track. The more exclusively speech-like the recording (e.g. talk show, audio book, poetry), the closer to 1.0 the attribute value. Values above 0.66 describe tracks that are probably made entirely of spoken words. Values between 0.33 and 0.66 describe tracks that may contain both music and speech, either in sections or layered, including such cases as rap music. Values below 0.33 most likely represent music and other non-speech-like tracks.\n',
      jsonSchemaExamples: [0.0556],
    }),
  ),
  tempo: Schema.optionalKey(TempoSchema),
  time_signature: Schema.optionalKey(TimeSignatureSchema),
  track_href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link to the Web API endpoint providing full details of the track.\n',
      jsonSchemaExamples: ['https://api.spotify.com/v1/tracks/2takcwOaAZWiXQijPHIx7B\n'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('audio_features').annotate({ description: 'The object type.\n' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Spotify URI for the track.\n',
      jsonSchemaExamples: ['spotify:track:2takcwOaAZWiXQijPHIx7B'],
    }),
  ),
  valence: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ).annotate({
      description:
        'A measure from 0.0 to 1.0 describing the musical positiveness conveyed by a track. Tracks with high valence sound more positive (e.g. happy, cheerful, euphoric), while tracks with low valence sound more negative (e.g. sad, depressed, angry).\n',
      jsonSchemaExamples: [0.428],
    }),
  ),
})

export type AudioFeaturesObject = Schema.Schema.Type<typeof AudioFeaturesObjectSchema>

export const SimplifiedTrackObjectSchema = Schema.Struct({
  artists: Schema.optionalKey(
    Schema.Array(SimplifiedArtistObjectSchema).annotate({
      description:
        'The artists who performed the track. Each artist object includes a link in `href` to more detailed information about the artist.',
    }),
  ),
  available_markets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of the countries in which the track can be played, identified by their [ISO 3166-1 alpha-2](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  disc_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The disc number (usually `1` unless the album consists of more than one disc).',
    }),
  ),
  duration_ms: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The track length in milliseconds.',
    }),
  ),
  explicit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not the track has explicit lyrics ( `true` = yes it does; `false` = no it does not OR unknown).',
    }),
  ),
  external_urls: Schema.optionalKey(
    ExternalUrlObjectSchema.annotate({ description: 'External URLs for this track.\n' }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link to the Web API endpoint providing full details of the track.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the track.\n',
    }),
  ),
  is_playable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Part of the response when [Track Relinking](/documentation/web-api/concepts/track-relinking/) is applied. If `true`, the track is playable in the given market. Otherwise `false`.\n',
    }),
  ),
  linked_from: Schema.optionalKey(
    LinkedTrackObjectSchema.annotate({
      description:
        'Part of the response when [Track Relinking](/documentation/web-api/concepts/track-relinking/) is applied and is only part of the response if the track linking, in fact, exists. The requested track has been replaced with a different track. The track in the `linked_from` object contains information about the originally requested track.',
      jsonSchemaDeprecated: true,
    }),
  ),
  restrictions: Schema.optionalKey(
    TrackRestrictionObjectSchema.annotate({
      description: 'Included in the response when a content restriction is applied.\n',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the track.' })),
  preview_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A URL to a 30 second preview (MP3 format) of the track.\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  track_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of the track. If an album has several discs, the track number is the number on the specified disc.\n',
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The object type: "track".\n' })),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Spotify URI](/documentation/web-api/concepts/spotify-uris-ids) for the track.\n',
    }),
  ),
  is_local: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not the track is from a local file.\n' }),
  ),
})

export type SimplifiedTrackObject = Schema.Schema.Type<typeof SimplifiedTrackObjectSchema>

export const CursorObjectSchema = Schema.Struct({
  after: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The cursor to use as key to find the next page of items.',
    }),
  ),
  before: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The cursor to use as key to find the previous page of items.',
    }),
  ),
})

export type CursorObject = Schema.Schema.Type<typeof CursorObjectSchema>

export const CursorPagingObjectSchema = Schema.Struct({
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link to the Web API endpoint returning the full result of the request.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The maximum number of items in the response (as set in the query or by default).',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to the next page of items. ( `null` if none)' }),
  ),
  cursors: Schema.optionalKey(
    CursorObjectSchema.annotate({ description: 'The cursors used to find the next set of items.' }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of items available to return.',
    }),
  ),
})

export type CursorPagingObject = Schema.Schema.Type<typeof CursorPagingObjectSchema>

export const CursorPagingPlayHistoryObjectSchema = (() => {
  const M0 = CursorPagingObjectSchema
  const M1 = Schema.Struct({ items: Schema.optionalKey(Schema.Array(PlayHistoryObjectSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CursorPagingPlayHistoryObject = Schema.Schema.Type<
  typeof CursorPagingPlayHistoryObjectSchema
>

export const CursorPagingSimplifiedArtistObjectSchema = (() => {
  const M0 = CursorPagingObjectSchema
  const M1 = Schema.Struct({ items: Schema.optionalKey(Schema.Array(ArtistObjectSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CursorPagingSimplifiedArtistObject = Schema.Schema.Type<
  typeof CursorPagingSimplifiedArtistObjectSchema
>

export const PagingObjectSchema = Schema.StructWithRest(
  Schema.Struct({
    href: Schema.String.annotate({
      description: 'A link to the Web API endpoint returning the full result of the request\n',
      jsonSchemaExamples: ['https://api.spotify.com/v1/me/shows?offset=0&limit=20\n'],
    }),
    limit: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The maximum number of items in the response (as set in the query or by default).\n',
      jsonSchemaExamples: [20],
    }),
    next: Schema.NullOr(Schema.String).annotate({
      description: 'URL to the next page of items. ( `null` if none)\n',
      jsonSchemaExamples: ['https://api.spotify.com/v1/me/shows?offset=1&limit=1'],
    }),
    offset: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The offset of the items returned (as set in the query or by default)\n',
      jsonSchemaExamples: [0],
    }),
    previous: Schema.NullOr(Schema.String).annotate({
      description: 'URL to the previous page of items. ( `null` if none)\n',
      jsonSchemaExamples: ['https://api.spotify.com/v1/me/shows?offset=1&limit=1'],
    }),
    total: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of items available to return.\n',
      jsonSchemaExamples: [4],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['items'].every((key) => Object.hasOwn(input, key))))

export type PagingObject = Schema.Schema.Type<typeof PagingObjectSchema>

export const PlaylistOwnerObjectSchema = (() => {
  const M0 = PlaylistUserObjectSchema
  const M1 = Schema.Struct({
    display_name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "The name displayed on the user's profile. `null` if not available.\n",
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PlaylistOwnerObject = Schema.Schema.Type<typeof PlaylistOwnerObjectSchema>

export const PlaylistTracksRefObjectSchema = Schema.Struct({
  href: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A link to the Web API endpoint where full details of the playlist's tracks can be retrieved.\n",
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of tracks in the playlist.\n',
    }),
  ),
})

export type PlaylistTracksRefObject = Schema.Schema.Type<typeof PlaylistTracksRefObjectSchema>

export const SimplifiedPlaylistObjectSchema = Schema.Struct({
  collaborative: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '`true` if the owner allows other users to modify the playlist.\n',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The playlist description. _Only returned for modified, verified playlists, otherwise_ `null`.\n',
    }),
  ),
  external_urls: Schema.optionalKey(
    ExternalUrlObjectSchema.annotate({ description: 'Known external URLs for this playlist.\n' }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link to the Web API endpoint providing full details of the playlist.\n',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the playlist.\n',
    }),
  ),
  images: Schema.optionalKey(
    Schema.Array(ImageObjectSchema).annotate({
      description:
        'Images for the playlist. The array may be empty or contain up to three images. The images are returned by size in descending order. See [Working with Playlists](/documentation/web-api/concepts/playlists). _**Note**: If returned, the source URL for the image (`url`) is temporary and will expire in less than a day._\n',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the playlist.\n' })),
  owner: Schema.optionalKey(
    PlaylistOwnerObjectSchema.annotate({ description: 'The user who owns the playlist\n' }),
  ),
  public: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The playlist's public/private status (if it is added to the user's profile): `true` the playlist is public, `false` the playlist is private, `null` the playlist status is not relevant. For more about public/private status, see [Working with Playlists](/documentation/web-api/concepts/playlists)\n",
    }),
  ),
  snapshot_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version identifier for the current playlist. Can be supplied in other requests to target a specific playlist version\n',
    }),
  ),
  items: Schema.optionalKey(
    PlaylistTracksRefObjectSchema.annotate({
      description:
        "A collection containing a link ( `href` ) to the Web API endpoint where full details of the playlist's items can be retrieved, along with the `total` number of items in the playlist. Note, a track object may be `null`. This can happen if a track is no longer available.\n",
    }),
  ),
  tracks: Schema.optionalKey(
    PlaylistTracksRefObjectSchema.annotate({
      description:
        "**Deprecated:** Use `items` instead. A collection containing a link ( `href` ) to the Web API endpoint where full details of the playlist's tracks can be retrieved, along with the `total` number of tracks in the playlist. Note, a track object may be `null`. This can happen if a track is no longer available.\n",
      jsonSchemaDeprecated: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object type: "playlist"\n' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Spotify URI](/documentation/web-api/concepts/spotify-uris-ids) for the playlist.\n',
    }),
  ),
})

export type SimplifiedPlaylistObject = Schema.Schema.Type<typeof SimplifiedPlaylistObjectSchema>

export const PagingPlaylistObjectSchema = (() => {
  const M0 = PagingObjectSchema
  const M1 = Schema.Struct({
    items: Schema.optionalKey(Schema.Array(SimplifiedPlaylistObjectSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PagingPlaylistObject = Schema.Schema.Type<typeof PagingPlaylistObjectSchema>

export const PagingFeaturedPlaylistObjectSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The localized message of a playlist.\n',
      jsonSchemaExamples: ['Popular Playlists'],
    }),
  ),
  playlists: Schema.optionalKey(PagingPlaylistObjectSchema),
})

export type PagingFeaturedPlaylistObject = Schema.Schema.Type<
  typeof PagingFeaturedPlaylistObjectSchema
>

export const ArtistDiscographyAlbumObjectSchema = (() => {
  const M0 = SimplifiedAlbumObjectSchema
  const M1 = Schema.Struct({
    album_group: Schema.Literals(['album', 'single', 'compilation', 'appears_on']).annotate({
      description: 'This field describes the relationship between the artist and the album.\n',
      jsonSchemaExamples: ['compilation'],
      jsonSchemaDeprecated: true,
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ArtistDiscographyAlbumObject = Schema.Schema.Type<
  typeof ArtistDiscographyAlbumObjectSchema
>

export const PagingArtistDiscographyAlbumObjectSchema = (() => {
  const M0 = PagingObjectSchema
  const M1 = Schema.Struct({
    items: Schema.optionalKey(Schema.Array(ArtistDiscographyAlbumObjectSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PagingArtistDiscographyAlbumObject = Schema.Schema.Type<
  typeof PagingArtistDiscographyAlbumObjectSchema
>

export const PagingSimplifiedAlbumObjectSchema = (() => {
  const M0 = PagingObjectSchema
  const M1 = Schema.Struct({ items: Schema.optionalKey(Schema.Array(SimplifiedAlbumObjectSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PagingSimplifiedAlbumObject = Schema.Schema.Type<
  typeof PagingSimplifiedAlbumObjectSchema
>

export const PagingSimplifiedTrackObjectSchema = (() => {
  const M0 = PagingObjectSchema
  const M1 = Schema.Struct({ items: Schema.optionalKey(Schema.Array(SimplifiedTrackObjectSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PagingSimplifiedTrackObject = Schema.Schema.Type<
  typeof PagingSimplifiedTrackObjectSchema
>

export const AlbumObjectSchema = (() => {
  const M0 = AlbumBaseSchema
  const M1 = Schema.Struct({
    artists: Schema.optionalKey(
      Schema.Array(SimplifiedArtistObjectSchema).annotate({
        description:
          'The artists of the album. Each artist object includes a link in `href` to more detailed information about the artist.\n',
      }),
    ),
    tracks: Schema.optionalKey(
      PagingSimplifiedTrackObjectSchema.annotate({ description: 'The tracks of the album.\n' }),
    ),
    copyrights: Schema.optionalKey(
      Schema.Array(CopyrightObjectSchema).annotate({
        description: 'The copyright statements of the album.\n',
      }),
    ),
    external_ids: Schema.optionalKey(
      ExternalIdObjectSchema.annotate({ description: 'Known external IDs for the album.\n' }),
    ),
    genres: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: '**Deprecated** The array is always empty.\n',
        jsonSchemaExamples: [[]],
        jsonSchemaDeprecated: true,
      }),
    ),
    label: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The label associated with the album.\n',
        jsonSchemaDeprecated: true,
      }),
    ),
    popularity: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The popularity of the album. The value will be between 0 and 100, with 100 being the most popular.\n',
        jsonSchemaDeprecated: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AlbumObject = Schema.Schema.Type<typeof AlbumObjectSchema>

export const SavedAlbumObjectSchema = Schema.Struct({
  added_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the album was saved\nTimestamps are returned in ISO 8601 format as Coordinated Universal Time (UTC) with a zero offset: YYYY-MM-DDTHH:MM:SSZ.\nIf the time is imprecise (for example, the date/time of an album release), an additional field indicates the precision; see for example, release_date in an album object.\n',
    }),
  ),
  album: Schema.optionalKey(
    AlbumObjectSchema.annotate({ description: 'Information about the album.' }),
  ),
})

export type SavedAlbumObject = Schema.Schema.Type<typeof SavedAlbumObjectSchema>

export const PagingSavedAlbumObjectSchema = (() => {
  const M0 = PagingObjectSchema
  const M1 = Schema.Struct({ items: Schema.optionalKey(Schema.Array(SavedAlbumObjectSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PagingSavedAlbumObject = Schema.Schema.Type<typeof PagingSavedAlbumObjectSchema>

export const SavedTrackObjectSchema = Schema.Struct({
  added_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the track was saved.\nTimestamps are returned in ISO 8601 format as Coordinated Universal Time (UTC) with a zero offset: YYYY-MM-DDTHH:MM:SSZ.\nIf the time is imprecise (for example, the date/time of an album release), an additional field indicates the precision; see for example, release_date in an album object.\n',
    }),
  ),
  track: Schema.optionalKey(
    TrackObjectSchema.annotate({ description: 'Information about the track.' }),
  ),
})

export type SavedTrackObject = Schema.Schema.Type<typeof SavedTrackObjectSchema>

export const PagingSavedTrackObjectSchema = (() => {
  const M0 = PagingObjectSchema
  const M1 = Schema.Struct({ items: Schema.optionalKey(Schema.Array(SavedTrackObjectSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PagingSavedTrackObject = Schema.Schema.Type<typeof PagingSavedTrackObjectSchema>

export const PagingTrackObjectSchema = (() => {
  const M0 = PagingObjectSchema
  const M1 = Schema.Struct({ items: Schema.optionalKey(Schema.Array(TrackObjectSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PagingTrackObject = Schema.Schema.Type<typeof PagingTrackObjectSchema>

export const PagingPlaylistTrackObjectSchema = (() => {
  const M0 = PagingObjectSchema
  const M1 = Schema.Struct({ items: Schema.optionalKey(Schema.Array(PlaylistTrackObjectSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PagingPlaylistTrackObject = Schema.Schema.Type<typeof PagingPlaylistTrackObjectSchema>

export const PagingSimplifiedShowObjectSchema = (() => {
  const M0 = PagingObjectSchema
  const M1 = Schema.Struct({ items: Schema.optionalKey(Schema.Array(SimplifiedShowObjectSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PagingSimplifiedShowObject = Schema.Schema.Type<typeof PagingSimplifiedShowObjectSchema>

export const SavedShowObjectSchema = Schema.Struct({
  added_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the show was saved.\nTimestamps are returned in ISO 8601 format as Coordinated Universal Time (UTC) with a zero offset: YYYY-MM-DDTHH:MM:SSZ.\nIf the time is imprecise (for example, the date/time of an album release), an additional field indicates the precision; see for example, release_date in an album object.\n',
    }),
  ),
  show: Schema.optionalKey(
    SimplifiedShowObjectSchema.annotate({ description: 'Information about the show.' }),
  ),
})

export type SavedShowObject = Schema.Schema.Type<typeof SavedShowObjectSchema>

export const PagingSavedShowObjectSchema = (() => {
  const M0 = PagingObjectSchema
  const M1 = Schema.Struct({ items: Schema.optionalKey(Schema.Array(SavedShowObjectSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PagingSavedShowObject = Schema.Schema.Type<typeof PagingSavedShowObjectSchema>

export const SimplifiedEpisodeObjectSchema = EpisodeBaseSchema

export type SimplifiedEpisodeObject = Schema.Schema.Type<typeof SimplifiedEpisodeObjectSchema>

export const PagingSimplifiedEpisodeObjectSchema = (() => {
  const M0 = PagingObjectSchema
  const M1 = Schema.Struct({
    items: Schema.optionalKey(Schema.Array(SimplifiedEpisodeObjectSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PagingSimplifiedEpisodeObject = Schema.Schema.Type<
  typeof PagingSimplifiedEpisodeObjectSchema
>

export const SavedEpisodeObjectSchema = Schema.Struct({
  added_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the episode was saved.\nTimestamps are returned in ISO 8601 format as Coordinated Universal Time (UTC) with a zero offset: YYYY-MM-DDTHH:MM:SSZ.\n',
    }),
  ),
  episode: Schema.optionalKey(
    EpisodeObjectSchema.annotate({ description: 'Information about the episode.' }),
  ),
})

export type SavedEpisodeObject = Schema.Schema.Type<typeof SavedEpisodeObjectSchema>

export const PagingSavedEpisodeObjectSchema = (() => {
  const M0 = PagingObjectSchema
  const M1 = Schema.Struct({ items: Schema.optionalKey(Schema.Array(SavedEpisodeObjectSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PagingSavedEpisodeObject = Schema.Schema.Type<typeof PagingSavedEpisodeObjectSchema>

export const AuthorObjectSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the author.\n' })),
})

export type AuthorObject = Schema.Schema.Type<typeof AuthorObjectSchema>

export const NarratorObjectSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the Narrator.\n' })),
})

export type NarratorObject = Schema.Schema.Type<typeof NarratorObjectSchema>

export const AudiobookBaseSchema = Schema.Struct({
  authors: Schema.Array(AuthorObjectSchema).annotate({
    description: 'The author(s) for the audiobook.\n',
  }),
  available_markets: Schema.Array(Schema.String).annotate({
    description:
      'A list of the countries in which the audiobook can be played, identified by their [ISO 3166-1 alpha-2](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.\n',
    jsonSchemaDeprecated: true,
  }),
  copyrights: Schema.Array(CopyrightObjectSchema).annotate({
    description: 'The copyright statements of the audiobook.\n',
  }),
  description: Schema.String.annotate({
    description:
      'A description of the audiobook. HTML tags are stripped away from this field, use `html_description` field in case HTML tags are needed.\n',
  }),
  html_description: Schema.String.annotate({
    description: 'A description of the audiobook. This field may contain HTML tags.\n',
  }),
  edition: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The edition of the audiobook.\n',
      jsonSchemaExamples: ['Unabridged'],
    }),
  ),
  explicit: Schema.Boolean.annotate({
    description:
      'Whether or not the audiobook has explicit content (true = yes it does; false = no it does not OR unknown).\n',
  }),
  external_urls: ExternalUrlObjectSchema.annotate({
    description: 'External URLs for this audiobook.\n',
  }),
  href: Schema.String.annotate({
    description: 'A link to the Web API endpoint providing full details of the audiobook.\n',
  }),
  id: Schema.String.annotate({
    description:
      'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the audiobook.\n',
  }),
  images: Schema.Array(ImageObjectSchema).annotate({
    description: 'The cover art for the audiobook in various sizes, widest first.\n',
  }),
  languages: Schema.Array(Schema.String).annotate({
    description:
      'A list of the languages used in the audiobook, identified by their [ISO 639](https://en.wikipedia.org/wiki/ISO_639) code.\n',
  }),
  media_type: Schema.String.annotate({ description: 'The media type of the audiobook.\n' }),
  name: Schema.String.annotate({ description: 'The name of the audiobook.\n' }),
  narrators: Schema.Array(NarratorObjectSchema).annotate({
    description: 'The narrator(s) for the audiobook.\n',
  }),
  publisher: Schema.String.annotate({
    description: 'The publisher of the audiobook.\n',
    jsonSchemaDeprecated: true,
  }),
  type: Schema.Literal('audiobook').annotate({ description: 'The object type.\n' }),
  uri: Schema.String.annotate({
    description:
      'The [Spotify URI](/documentation/web-api/concepts/spotify-uris-ids) for the audiobook.\n',
  }),
  total_chapters: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of chapters in this audiobook.\n',
  }),
})

export type AudiobookBase = Schema.Schema.Type<typeof AudiobookBaseSchema>

export const SimplifiedAudiobookObjectSchema = AudiobookBaseSchema

export type SimplifiedAudiobookObject = Schema.Schema.Type<typeof SimplifiedAudiobookObjectSchema>

export const PagingSimplifiedAudiobookObjectSchema = (() => {
  const M0 = PagingObjectSchema
  const M1 = Schema.Struct({
    items: Schema.optionalKey(Schema.Array(SimplifiedAudiobookObjectSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PagingSimplifiedAudiobookObject = Schema.Schema.Type<
  typeof PagingSimplifiedAudiobookObjectSchema
>

export const PagingArtistObjectSchema = (() => {
  const M0 = PagingObjectSchema
  const M1 = Schema.Struct({ items: Schema.optionalKey(Schema.Array(ArtistObjectSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PagingArtistObject = Schema.Schema.Type<typeof PagingArtistObjectSchema>

export const ChapterBaseSchema = Schema.Struct({
  audio_preview_url: Schema.NullOr(Schema.String).annotate({
    description:
      'A URL to a 30 second preview (MP3 format) of the chapter. `null` if not available.\n',
    jsonSchemaExamples: ['https://p.scdn.co/mp3-preview/2f37da1d4221f40b9d1a98cd191f4d6f1646ad17'],
    jsonSchemaDeprecated: true,
  }),
  available_markets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of the countries in which the chapter can be played, identified by their [ISO 3166-1 alpha-2](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  chapter_number: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of the chapter\n',
    jsonSchemaExamples: [1],
  }),
  description: Schema.String.annotate({
    description:
      'A description of the chapter. HTML tags are stripped away from this field, use `html_description` field in case HTML tags are needed.\n',
    jsonSchemaExamples: [
      'We kept on ascending, with occasional periods of quick descent, but in the main always ascending. Suddenly, I became conscious of the fact that the driver was in the act of pulling up the horses in the courtyard of a vast ruined castle, from whose tall black windows came no ray of light, and whose broken battlements showed a jagged line against the moonlit sky.\n',
    ],
  }),
  html_description: Schema.String.annotate({
    description: 'A description of the chapter. This field may contain HTML tags.\n',
    jsonSchemaExamples: [
      '<p>We kept on ascending, with occasional periods of quick descent, but in the main always ascending. Suddenly, I became conscious of the fact that the driver was in the act of pulling up the horses in the courtyard of a vast ruined castle, from whose tall black windows came no ray of light, and whose broken battlements showed a jagged line against the moonlit sky.</p>\n',
    ],
  }),
  duration_ms: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The chapter length in milliseconds.\n',
    jsonSchemaExamples: [1686230],
  }),
  explicit: Schema.Boolean.annotate({
    description:
      'Whether or not the chapter has explicit content (true = yes it does; false = no it does not OR unknown).\n',
  }),
  external_urls: ExternalUrlObjectSchema.annotate({
    description: 'External URLs for this chapter.\n',
  }),
  href: Schema.String.annotate({
    description: 'A link to the Web API endpoint providing full details of the chapter.\n',
    jsonSchemaExamples: ['https://api.spotify.com/v1/episodes/5Xt5DXGzch68nYYamXrNxZ'],
  }),
  id: Schema.String.annotate({
    description:
      'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the chapter.\n',
    jsonSchemaExamples: ['5Xt5DXGzch68nYYamXrNxZ'],
  }),
  images: Schema.Array(ImageObjectSchema).annotate({
    description: 'The cover art for the chapter in various sizes, widest first.\n',
  }),
  is_playable: Schema.Boolean.annotate({
    description: 'True if the chapter is playable in the given market. Otherwise false.\n',
  }),
  languages: Schema.Array(Schema.String).annotate({
    description:
      'A list of the languages used in the chapter, identified by their [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639) code.\n',
    jsonSchemaExamples: [['fr', 'en']],
  }),
  name: Schema.String.annotate({
    description: 'The name of the chapter.\n',
    jsonSchemaExamples: [
      'Starting Your Own Podcast: Tips, Tricks, and Advice From Anchor Creators\n',
    ],
  }),
  release_date: Schema.String.annotate({
    description:
      'The date the chapter was first released, for example `"1981-12-15"`. Depending on the precision, it might be shown as `"1981"` or `"1981-12"`.\n',
    jsonSchemaExamples: ['1981-12-15'],
  }),
  release_date_precision: Schema.Literals(['year', 'month', 'day']).annotate({
    description: 'The precision with which `release_date` value is known.\n',
    jsonSchemaExamples: ['day'],
  }),
  resume_point: Schema.optionalKey(
    ResumePointObjectSchema.annotate({
      description:
        "The user's most recent position in the chapter. Set if the supplied access token is a user token and has the scope 'user-read-playback-position'.\n",
    }),
  ),
  type: Schema.Literal('episode').annotate({ description: 'The object type.\n' }),
  uri: Schema.String.annotate({
    description:
      'The [Spotify URI](/documentation/web-api/concepts/spotify-uris-ids) for the chapter.\n',
    jsonSchemaExamples: ['spotify:episode:0zLhl3WsOCQHbe1BPTiHgr'],
  }),
  restrictions: Schema.optionalKey(
    ChapterRestrictionObjectSchema.annotate({
      description: 'Included in the response when a content restriction is applied.\n',
    }),
  ),
})

export type ChapterBase = Schema.Schema.Type<typeof ChapterBaseSchema>

export const SimplifiedChapterObjectSchema = ChapterBaseSchema

export type SimplifiedChapterObject = Schema.Schema.Type<typeof SimplifiedChapterObjectSchema>

export const PagingSimplifiedChapterObjectSchema = (() => {
  const M0 = PagingObjectSchema
  const M1 = Schema.Struct({
    items: Schema.optionalKey(Schema.Array(SimplifiedChapterObjectSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PagingSimplifiedChapterObject = Schema.Schema.Type<
  typeof PagingSimplifiedChapterObjectSchema
>

export const RecommendationSeedObjectSchema = Schema.Struct({
  afterFilteringSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of tracks available after min\\_\\* and max\\_\\* filters have been applied.\n',
    }),
  ),
  afterRelinkingSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of tracks available after relinking for regional availability.\n',
    }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A link to the full track or artist data for this seed. For tracks this will be a link to a Track Object. For artists a link to an Artist Object. For genre seeds, this value will be `null`.\n',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id used to select this seed. This will be the same as the string used in the `seed_artists`, `seed_tracks` or `seed_genres` parameter.\n',
    }),
  ),
  initialPoolSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of recommended tracks available for this seed.\n',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The entity type of this seed. One of `artist`, `track` or `genre`.\n',
    }),
  ),
})

export type RecommendationSeedObject = Schema.Schema.Type<typeof RecommendationSeedObjectSchema>

export const RecommendationsObjectSchema = Schema.Struct({
  seeds: Schema.Array(RecommendationSeedObjectSchema).annotate({
    description: 'An array of recommendation seed objects.\n',
  }),
  tracks: Schema.Array(TrackObjectSchema).annotate({
    description: 'An array of track objects ordered according to the parameters supplied.\n',
  }),
})

export type RecommendationsObject = Schema.Schema.Type<typeof RecommendationsObjectSchema>

export const PlaylistObjectSchema = Schema.Struct({
  collaborative: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '`true` if the owner allows other users to modify the playlist.\n',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The playlist description. _Only returned for modified, verified playlists, otherwise_ `null`.\n',
    }),
  ),
  external_urls: Schema.optionalKey(
    ExternalUrlObjectSchema.annotate({ description: 'Known external URLs for this playlist.\n' }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link to the Web API endpoint providing full details of the playlist.\n',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the playlist.\n',
    }),
  ),
  images: Schema.optionalKey(
    Schema.Array(ImageObjectSchema).annotate({
      description:
        'Images for the playlist. The array may be empty or contain up to three images. The images are returned by size in descending order. See [Working with Playlists](/documentation/web-api/concepts/playlists). _**Note**: If returned, the source URL for the image (`url`) is temporary and will expire in less than a day._\n',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the playlist.\n' })),
  owner: Schema.optionalKey(
    PlaylistOwnerObjectSchema.annotate({ description: 'The user who owns the playlist\n' }),
  ),
  public: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The playlist's public/private status (if it is added to the user's profile): `true` the playlist is public, `false` the playlist is private, `null` the playlist status is not relevant. For more about public/private status, see [Working with Playlists](/documentation/web-api/concepts/playlists)\n",
    }),
  ),
  snapshot_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version identifier for the current playlist. Can be supplied in other requests to target a specific playlist version\n',
    }),
  ),
  items: Schema.optionalKey(
    PagingPlaylistTrackObjectSchema.annotate({
      description:
        'The items of the playlist. _**Note**: This field is only available for playlists owned by the current user or playlists the user is a collaborator of._\n',
    }),
  ),
  tracks: Schema.optionalKey(
    PagingPlaylistTrackObjectSchema.annotate({
      description: '**Deprecated:** Use `items` instead. The tracks of the playlist.\n',
      jsonSchemaDeprecated: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The object type: "playlist"\n' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Spotify URI](/documentation/web-api/concepts/spotify-uris-ids) for the playlist.\n',
    }),
  ),
  followers: Schema.optionalKey(
    FollowersObjectSchema.annotate({
      description: 'Information about the followers of the playlist.',
    }),
  ),
})

export type PlaylistObject = Schema.Schema.Type<typeof PlaylistObjectSchema>

export const CategoryObjectSchema = Schema.Struct({
  href: Schema.String.annotate({
    description: 'A link to the Web API endpoint returning full details of the category.\n',
  }),
  icons: Schema.Array(ImageObjectSchema).annotate({
    description: 'The category icon, in various sizes.\n',
  }),
  id: Schema.String.annotate({
    description:
      'The [Spotify category ID](/documentation/web-api/concepts/spotify-uris-ids) of the category.\n',
    jsonSchemaExamples: ['equal'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the category.\n',
    jsonSchemaExamples: ['EQUAL'],
  }),
})

export type CategoryObject = Schema.Schema.Type<typeof CategoryObjectSchema>

export const ShowObjectSchema = (() => {
  const M0 = ShowBaseSchema
  const M1 = Schema.Struct({
    episodes: PagingSimplifiedEpisodeObjectSchema.annotate({
      description: 'The episodes of the show.\n',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ShowObject = Schema.Schema.Type<typeof ShowObjectSchema>

export const AudiobookObjectSchema = (() => {
  const M0 = AudiobookBaseSchema
  const M1 = Schema.Struct({
    chapters: PagingSimplifiedChapterObjectSchema.annotate({
      description: 'The chapters of the audiobook.\n',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AudiobookObject = Schema.Schema.Type<typeof AudiobookObjectSchema>

export const ChapterObjectSchema = (() => {
  const M0 = ChapterBaseSchema
  const M1 = Schema.Struct({
    audiobook: SimplifiedAudiobookObjectSchema.annotate({
      description: 'The audiobook for which the chapter belongs.\n',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ChapterObject = Schema.Schema.Type<typeof ChapterObjectSchema>

export const CurrentlyPlayingObjectSchema = Schema.Struct({
  context: Schema.optionalKey(
    ContextObjectSchema.annotate({ description: 'A Context Object. Can be `null`.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix Millisecond Timestamp when data was fetched' }),
  ),
  progress_ms: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Progress into the currently playing track or episode. Can be `null`.',
    }),
  ),
  is_playing: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If something is currently playing, return `true`.' }),
  ),
  item: Schema.optionalKey(
    Schema.Union([
      (() => {
        const M0 = TrackObjectSchema
        const M1 = Schema.Struct({ type: Schema.Literal('track') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = EpisodeObjectSchema
        const M1 = Schema.Struct({ type: Schema.Literal('EpisodeObject') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ]).annotate({ description: 'The currently playing track or episode. Can be `null`.' }),
  ),
  currently_playing_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The object type of the currently playing item. Can be one of `track`, `episode`, `ad` or `unknown`.\n',
    }),
  ),
  actions: Schema.optionalKey(
    DisallowsObjectSchema.annotate({
      description:
        'Allows to update the user interface based on which playback actions are available within the current context.\n',
    }),
  ),
})

export type CurrentlyPlayingObject = Schema.Schema.Type<typeof CurrentlyPlayingObjectSchema>

export const SavedAudiobookObjectSchema = Schema.Struct({
  added_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time the audiobook was saved\nTimestamps are returned in ISO 8601 format as Coordinated Universal Time (UTC) with a zero offset: YYYY-MM-DDTHH:MM:SSZ.\nIf the time is imprecise (for example, the date/time of an album release), an additional field indicates the precision; see for example, release_date in an album object.\n',
    }),
  ),
  audiobook: Schema.optionalKey(
    AudiobookObjectSchema.annotate({ description: 'Information about the audiobook.' }),
  ),
})

export type SavedAudiobookObject = Schema.Schema.Type<typeof SavedAudiobookObjectSchema>

export const PagingSavedAudiobookObjectSchema = (() => {
  const M0 = PagingObjectSchema
  const M1 = Schema.Struct({ items: Schema.optionalKey(Schema.Array(SavedAudiobookObjectSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PagingSavedAudiobookObject = Schema.Schema.Type<typeof PagingSavedAudiobookObjectSchema>

export const PathAlbumIdParamsSchema = Schema.String.annotate({
  description: 'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the album.\n',
  jsonSchemaExamples: ['4aawyAB9vmqN3uQ7FjRGTy'],
})
export const PathPlaylistIdParamsSchema = Schema.String.annotate({
  description:
    'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.\n',
  jsonSchemaExamples: ['3cEYpjA9oz9GiPac4AsH4n'],
})
export const QueryMarketParamsSchema = Schema.String.annotate({
  description:
    'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
  jsonSchemaExamples: ['ES'],
})
export const QueryLimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
  .annotate({
    description: 'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
    jsonSchemaExamples: [10],
  })
export const QueryOffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
  .annotate({
    description:
      'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
    jsonSchemaExamples: [5],
  })
export const QueryAdditionalTypesParamsSchema = Schema.String.annotate({
  description:
    'A comma-separated list of item types that your client supports besides the default `track` type. Valid types are: `track` and `episode`.<br/>\n_**Note**: This parameter was introduced to allow existing clients to maintain their current behaviour and might be deprecated in the future._<br/>\nIn addition to providing this parameter, make sure that your client properly handles cases of new types in the future by checking against the `type` field of each object.\n',
})
export const QueryAlbumIdsParamsSchema = Schema.String.annotate({
  description:
    'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the albums. Maximum: 20 IDs.\n',
  jsonSchemaExamples: ['382ObEPsp2rxGrnsizN5TX,1A2GTWGtFfWp7KSQTwWOyo,2noRn2Aes5aoNVsU6iWThc'],
})
export const PathArtistIdParamsSchema = Schema.String.annotate({
  description:
    'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the artist.\n',
  jsonSchemaExamples: ['0TnOYISbd1XYRBk9myaseg'],
})
export const PathShowIdParamsSchema = Schema.String.annotate({
  description:
    'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids)\nfor the show.\n',
  jsonSchemaExamples: ['38bS44xjbVVZ3No3ByF1dJ'],
})
export const PathAudiobookIdParamsSchema = Schema.String.annotate({
  description:
    'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids)\nfor the audiobook.\n',
  jsonSchemaExamples: ['7iHfbu1YPACw6oZPAFJtqe'],
})
export const QueryAudiobookIdsParamsSchema = Schema.String.annotate({
  description:
    'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `ids=18yVqkdbdRvS24c0Ilj2ci,1HGw3J3NxZO1TP1BTtVhpZ`. Maximum: 50 IDs.\n',
  jsonSchemaExamples: ['18yVqkdbdRvS24c0Ilj2ci,1HGw3J3NxZO1TP1BTtVhpZ,7iHfbu1YPACw6oZPAFJtqe'],
})
export const PathChapterIdParamsSchema = Schema.String.annotate({
  description:
    'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids)\nfor the chapter.\n',
  jsonSchemaExamples: ['0D5wENdkdwbqlrHoaJ9g29'],
})
export const QueryChapterIdsParamsSchema = Schema.String.annotate({
  description:
    'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `ids=0IsXVP0JmcB2adSE338GkK,3ZXb8FKZGU0EHALYX6uCzU`. Maximum: 50 IDs.\n',
  jsonSchemaExamples: ['0IsXVP0JmcB2adSE338GkK,3ZXb8FKZGU0EHALYX6uCzU,0D5wENdkdwbqlrHoaJ9g29'],
})
export const QueryTrackIdsParamsSchema = Schema.String.annotate({
  description:
    'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `ids=4iV5W9uYEdYUVa79Axb7Rh,1301WleyT98MSxVHPZCA6M`. Maximum: 50 IDs.\n',
  jsonSchemaExamples: ['7ouMYWpwJ422jRcDASZB7P,4VqPOruhp5EdPBeR92t6lQ,2takcwOaAZWiXQijPHIx7B'],
})
export const QueryIncludeGroupsParamsSchema = Schema.String.annotate({
  description:
    'A comma-separated list of keywords that will be used to filter the response. If not supplied, all album types will be returned. <br/>\nValid values are:<br/>- `album`<br/>- `single`<br/>- `appears_on`<br/>- `compilation`<br/>For example: `include_groups=album,single`.\n',
  jsonSchemaExamples: ['single,appears_on'],
})
export const QueryShowIdsParamsSchema = Schema.String.annotate({
  description:
    'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the shows. Maximum: 50 IDs.\n',
  jsonSchemaExamples: ['5CfCWKI5pZ28U0uOzXkDHe,5as3aKmN2k11yfDDDSrvaZ'],
})
export const PathUserIdParamsSchema = Schema.String.annotate({
  description: "The user's [Spotify user ID](/documentation/web-api/concepts/spotify-uris-ids).\n",
  jsonSchemaExamples: ['smedjan'],
})

export const Oauth20SecurityScheme = {
  type: 'oauth2',
  description: 'Spotify supports OAuth 2.0 for authenticating all API requests.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.spotify.com/authorize',
      tokenUrl: 'https://accounts.spotify.com/api/token',
      scopes: {
        'app-remote-control': 'Communicate with the Spotify app on your device.\n',
        'playlist-read-private': 'Access your private playlists.\n',
        'playlist-read-collaborative': 'Access your collaborative playlists.\n',
        'playlist-modify-public': 'Manage your public playlists.\n',
        'playlist-modify-private': 'Manage your private playlists.\n',
        'user-library-read': 'Access your saved content.\n',
        'user-library-modify': 'Manage your saved content.\n',
        'user-read-private': 'Access your subscription details.\n',
        'user-read-email': 'Get your real email address.\n',
        'user-follow-read': 'Access your followers and who you are following.\n',
        'user-follow-modify': 'Manage your saved content.\n',
        'user-top-read': 'Read your top artists and content.\n',
        'user-read-playback-position': 'Read your position in content you have played.\n',
        'user-read-playback-state':
          'Read your currently playing content and Spotify Connect devices information.\n',
        'user-read-recently-played': 'Access your recently played items.\n',
        'user-read-currently-playing': 'Read your currently playing content.\n',
        'user-modify-playback-state':
          'Control playback on your Spotify clients and Spotify Connect devices.\n',
        'ugc-image-upload': 'Upload images to Spotify on your behalf.\n',
        streaming: 'Play content and control playback on your other devices.\n',
      },
    },
  },
}

export const UnauthorizedResponse = {
  description:
    'Bad or expired token. This can happen if the user revoked a token or\nthe access token has expired. You should re-authenticate the user.\n',
  content: { 'application/json': { schema: Schema.Struct({ error: ErrorObjectSchema }) } },
}
export const ForbiddenResponse = {
  description:
    "Bad OAuth request (wrong consumer key, bad nonce, expired\ntimestamp...). Unfortunately, re-authenticating the user won't help here.\n",
  content: { 'application/json': { schema: Schema.Struct({ error: ErrorObjectSchema }) } },
}
export const NotFoundResponse = {
  description: 'The requested resource cannot be found.\n',
  content: { 'application/json': { schema: Schema.Struct({ error: ErrorObjectSchema }) } },
}
export const BadRequestResponse = {
  description: 'The request contains malformed data in path, query parameters, or body.\n',
  content: { 'application/json': { schema: Schema.Struct({ error: ErrorObjectSchema }) } },
}
export const TooManyRequestsResponse = {
  description: 'The app has exceeded its rate limits.\n',
  content: { 'application/json': { schema: Schema.Struct({ error: ErrorObjectSchema }) } },
}
export const ManyAlbumsResponse = {
  description: 'A set of albums',
  content: {
    'application/json': { schema: Schema.Struct({ albums: Schema.Array(AlbumObjectSchema) }) },
  },
}
export const ManyAudiobooksResponse = {
  description:
    "A set of audiobooks. If one of the requested audiobooks is unavailable then you'll find a `null` item in the `audiobooks` array where the audiobook object would otherwise be.",
  content: {
    'application/json': {
      schema: Schema.Struct({ audiobooks: Schema.Array(AudiobookObjectSchema) }),
    },
  },
}
export const ManyChaptersResponse = {
  description: 'A set of chapters',
  content: {
    'application/json': { schema: Schema.Struct({ chapters: Schema.Array(ChapterObjectSchema) }) },
  },
}
export const ManyDevicesResponse = {
  description: 'A set of devices',
  content: {
    'application/json': { schema: Schema.Struct({ devices: Schema.Array(DeviceObjectSchema) }) },
  },
}
export const PagedAlbumsResponse = {
  description: 'A paged set of albums',
  content: {
    'application/json': { schema: Schema.Struct({ albums: PagingSimplifiedAlbumObjectSchema }) },
  },
}
export const PagedPlaylistsResponse = {
  description: 'A paged set of playlists',
  content: { 'application/json': { schema: PagingPlaylistObjectSchema } },
}
export const PagedFeaturedPlaylistsResponse = {
  description: 'A paged set of playlists',
  content: { 'application/json': { schema: PagingFeaturedPlaylistObjectSchema } },
}
export const PagedCategoriesResponse = {
  description: 'A paged set of categories',
  content: {
    'application/json': {
      schema: Schema.Struct({
        categories: (() => {
          const M0 = PagingObjectSchema
          const M1 = Schema.Struct({
            items: Schema.optionalKey(Schema.Array(CategoryObjectSchema)),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      }),
    },
  },
}
export const CursorPagedArtistsResponse = {
  description: 'A paged set of artists',
  content: {
    'application/json': {
      schema: Schema.Struct({ artists: CursorPagingSimplifiedArtistObjectSchema }),
    },
  },
}
export const CursorPagedPlayHistoryResponse = {
  description: 'A paged set of tracks',
  content: { 'application/json': { schema: CursorPagingPlayHistoryObjectSchema } },
}
export const ManyArtistsResponse = {
  description: 'A set of artists',
  content: {
    'application/json': { schema: Schema.Struct({ artists: Schema.Array(ArtistObjectSchema) }) },
  },
}
export const ManyAudioFeaturesResponse = {
  description: 'A set of audio features',
  content: {
    'application/json': {
      schema: Schema.Struct({ audio_features: Schema.Array(AudioFeaturesObjectSchema) }),
    },
  },
}
export const ManyEpisodesResponse = {
  description: 'A set of episodes',
  content: {
    'application/json': { schema: Schema.Struct({ episodes: Schema.Array(EpisodeObjectSchema) }) },
  },
}
export const ManyGenresResponse = {
  description: 'A set of genres',
  content: {
    'application/json': {
      schema: Schema.Struct({
        genres: Schema.Array(Schema.String).annotate({
          jsonSchemaExamples: [['alternative', 'samba']],
        }),
      }),
    },
  },
}
export const OneEpisodeResponse = {
  description: 'An episode',
  content: { 'application/json': { schema: EpisodeObjectSchema } },
}
export const OneChapterResponse = {
  description: 'A Chapter',
  content: { 'application/json': { schema: ChapterObjectSchema } },
}
export const OneAudiobookResponse = {
  description: 'An Audiobook',
  content: { 'application/json': { schema: AudiobookObjectSchema } },
}
export const OneAlbumResponse = {
  description: 'An album',
  content: { 'application/json': { schema: AlbumObjectSchema } },
}
export const ArrayOfImagesResponse = {
  description: 'A set of images',
  content: { 'application/json': { schema: Schema.Array(ImageObjectSchema) } },
}
export const OnePrivateUserResponse = {
  description: 'A user',
  content: { 'application/json': { schema: PrivateUserObjectSchema } },
}
export const OnePublicUserResponse = {
  description: 'A user',
  content: { 'application/json': { schema: PublicUserObjectSchema } },
}
export const OneTrackResponse = {
  description: 'A track',
  content: { 'application/json': { schema: TrackObjectSchema } },
}
export const OneShowResponse = {
  description: 'A show',
  content: { 'application/json': { schema: ShowObjectSchema } },
}
export const OneCategoryResponse = {
  description: 'A category',
  content: { 'application/json': { schema: CategoryObjectSchema } },
}
export const OnePlaylistResponse = {
  description: 'A playlist',
  content: { 'application/json': { schema: PlaylistObjectSchema } },
}
export const OneAudioFeaturesResponse = {
  description: 'Audio features for one track',
  content: { 'application/json': { schema: AudioFeaturesObjectSchema } },
}
export const OneAudioAnalysisResponse = {
  description: 'Audio analysis for one track',
  content: { 'application/json': { schema: AudioAnalysisObjectSchema } },
}
export const OneArtistResponse = {
  description: 'An artist',
  content: { 'application/json': { schema: ArtistObjectSchema } },
}
export const ManyTracksResponse = {
  description: 'A set of tracks',
  content: {
    'application/json': { schema: Schema.Struct({ tracks: Schema.Array(TrackObjectSchema) }) },
  },
}
export const ManySimplifiedShowsResponse = {
  description: 'A set of shows',
  content: {
    'application/json': {
      schema: Schema.Struct({ shows: Schema.Array(SimplifiedShowObjectSchema) }),
    },
  },
}
export const PagingSimplifiedTrackObjectResponse = {
  description: 'Pages of tracks',
  content: { 'application/json': { schema: PagingSimplifiedTrackObjectSchema } },
}
export const PagingSavedTrackObjectResponse = {
  description: 'Pages of tracks',
  content: { 'application/json': { schema: PagingSavedTrackObjectSchema } },
}
export const PagingPlaylistTrackObjectResponse = {
  description: 'Pages of tracks',
  content: { 'application/json': { schema: PagingPlaylistTrackObjectSchema } },
}
export const PagingArtistDiscographyAlbumObjectResponse = {
  description: 'Pages of albums',
  content: { 'application/json': { schema: PagingArtistDiscographyAlbumObjectSchema } },
}
export const PagingSavedAlbumObjectResponse = {
  description: 'Pages of albums',
  content: { 'application/json': { schema: PagingSavedAlbumObjectSchema } },
}
export const PagingSavedShowObjectResponse = {
  description: 'Pages of shows',
  content: { 'application/json': { schema: PagingSavedShowObjectSchema } },
}
export const PagingSimplifiedEpisodeObjectResponse = {
  description: 'Pages of episodes',
  content: { 'application/json': { schema: PagingSimplifiedEpisodeObjectSchema } },
}
export const PagingSavedEpisodeObjectResponse = {
  description: 'Pages of episodes',
  content: { 'application/json': { schema: PagingSavedEpisodeObjectSchema } },
}
export const PagingSimplifiedAudiobookObjectResponse = {
  description: 'Pages of audiobooks',
  content: { 'application/json': { schema: PagingSimplifiedAudiobookObjectSchema } },
}
export const PagingSimplifiedChapterObjectResponse = {
  description: 'Pages of chapters',
  content: { 'application/json': { schema: PagingSimplifiedChapterObjectSchema } },
}
export const SearchItemsResponse = {
  description: 'Search response',
  content: {
    'application/json': {
      schema: Schema.Struct({
        tracks: Schema.optionalKey(PagingTrackObjectSchema),
        artists: Schema.optionalKey(PagingArtistObjectSchema),
        albums: Schema.optionalKey(PagingSimplifiedAlbumObjectSchema),
        playlists: Schema.optionalKey(PagingPlaylistObjectSchema),
        shows: Schema.optionalKey(PagingSimplifiedShowObjectSchema),
        episodes: Schema.optionalKey(PagingSimplifiedEpisodeObjectSchema),
        audiobooks: Schema.optionalKey(PagingSimplifiedAudiobookObjectSchema),
      }),
    },
  },
}
export const OneRecommendationsResponse = {
  description: 'A set of recommendations',
  content: { 'application/json': { schema: RecommendationsObjectSchema } },
}
export const ArrayOfBooleansResponse = {
  description: 'Array of booleans',
  content: {
    'application/json': {
      schema: Schema.Array(Schema.Boolean).annotate({ jsonSchemaExamples: [[false, true]] }),
    },
  },
}
export const SingletonArrayOfBooleanResponse = {
  description: 'Array of boolean, containing a single boolean',
  content: {
    'application/json': {
      schema: Schema.Array(Schema.Boolean).annotate({ jsonSchemaExamples: [[true]] }),
    },
  },
}
export const QueueResponse = {
  description: 'Information about the queue',
  content: { 'application/json': { schema: QueueObjectSchema } },
}
export const OneCurrentlyPlayingResponse = {
  description: 'Information about playback',
  content: { 'application/json': { schema: CurrentlyPlayingContextObjectSchema } },
}
export const OneCurrentlyPlayingTrackResponse = {
  description: 'Information about the currently playing track',
  content: { 'application/json': { schema: CurrentlyPlayingObjectSchema } },
}
export const PlaylistSnapshotIdResponse = {
  description: 'A snapshot ID for the playlist',
  content: {
    'application/json': {
      schema: Schema.Struct({
        snapshot_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['abc'] })),
      }),
    },
  },
}
export const MarketsResponse = {
  description: 'A markets object with an array of country codes',
  content: {
    'application/json': {
      schema: Schema.Struct({
        markets: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['CA', 'BR', 'IT']] }),
        ),
      }),
    },
  },
}
export const PagingArtistObjectResponse = {
  description: 'Pages of artists',
  content: { 'application/json': { schema: PagingArtistObjectSchema } },
}
export const PagingSavedAudiobookObjectResponse = {
  description: 'Pages of saved audiobooks',
  content: { 'application/json': { schema: PagingSavedAudiobookObjectSchema } },
}
export const PagingTrackObjectResponse = {
  description: 'Pages of tracks',
  content: { 'application/json': { schema: PagingTrackObjectSchema } },
}

export const getAlbumsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the album.\n',
        jsonSchemaExamples: ['4aawyAB9vmqN3uQ7FjRGTy'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AlbumObjectSchema),
})

export const getAlbumsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the albums. Maximum: 20 IDs.\n',
        jsonSchemaExamples: [
          '382ObEPsp2rxGrnsizN5TX,1A2GTWGtFfWp7KSQTwWOyo,2noRn2Aes5aoNVsU6iWThc',
        ],
      }),
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ albums: Schema.Array(AlbumObjectSchema) })),
})

export const getAlbumsIdTracksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the album.\n',
        jsonSchemaExamples: ['4aawyAB9vmqN3uQ7FjRGTy'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
          jsonSchemaExamples: [10],
        }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
          jsonSchemaExamples: [5],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagingSimplifiedTrackObjectSchema),
})

export const getArtistsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the artist.\n',
        jsonSchemaExamples: ['0TnOYISbd1XYRBk9myaseg'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ArtistObjectSchema),
})

export const getArtistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the artists. Maximum: 50 IDs.\n',
        jsonSchemaExamples: [
          '2CIMQHirSU0MQqyYHq0eOx,57dN52uHvrHOxijzpIgu3E,1vCWHaC5f2uS3yhpwWbIA6',
        ],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ artists: Schema.Array(ArtistObjectSchema) })),
})

export const getArtistsIdAlbumsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the artist.\n',
        jsonSchemaExamples: ['0TnOYISbd1XYRBk9myaseg'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_groups: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A comma-separated list of keywords that will be used to filter the response. If not supplied, all album types will be returned. <br/>\nValid values are:<br/>- `album`<br/>- `single`<br/>- `appears_on`<br/>- `compilation`<br/>For example: `include_groups=album,single`.\n',
          jsonSchemaExamples: ['single,appears_on'],
        }),
      ),
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5)))
        .annotate({
          description:
            'The maximum number of items to return. Default: 5. Minimum: 1. Maximum: 10.\n',
          jsonSchemaExamples: [5],
        }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
          jsonSchemaExamples: [5],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagingArtistDiscographyAlbumObjectSchema),
})

export const getArtistsIdTopTracksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the artist.\n',
        jsonSchemaExamples: ['0TnOYISbd1XYRBk9myaseg'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ tracks: Schema.Array(TrackObjectSchema) })),
})

export const getArtistsIdRelatedArtistsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the artist.\n',
        jsonSchemaExamples: ['0TnOYISbd1XYRBk9myaseg'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ artists: Schema.Array(ArtistObjectSchema) })),
})

export const getShowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids)\nfor the show.\n',
        jsonSchemaExamples: ['38bS44xjbVVZ3No3ByF1dJ'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ShowObjectSchema),
})

export const getShowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the shows. Maximum: 50 IDs.\n',
        jsonSchemaExamples: ['5CfCWKI5pZ28U0uOzXkDHe,5as3aKmN2k11yfDDDSrvaZ'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ shows: Schema.Array(SimplifiedShowObjectSchema) }),
  ),
})

export const getShowsIdEpisodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids)\nfor the show.\n',
        jsonSchemaExamples: ['38bS44xjbVVZ3No3ByF1dJ'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
          jsonSchemaExamples: [10],
        }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
          jsonSchemaExamples: [5],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagingSimplifiedEpisodeObjectSchema),
})

export const getEpisodesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the episode.',
        jsonSchemaExamples: ['512ojhOuo1ktJprKbVcKyQ'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EpisodeObjectSchema),
})

export const getEpisodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the episodes. Maximum: 50 IDs.\n',
        jsonSchemaExamples: ['77o6BIVlYM3msb4MMIL1jH,0Q86acNRm6V9GYx55SXKwf'],
      }),
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ episodes: Schema.Array(EpisodeObjectSchema) }),
  ),
})

export const getAudiobooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids)\nfor the audiobook.\n',
        jsonSchemaExamples: ['7iHfbu1YPACw6oZPAFJtqe'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AudiobookObjectSchema),
})

export const getAudiobooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `ids=18yVqkdbdRvS24c0Ilj2ci,1HGw3J3NxZO1TP1BTtVhpZ`. Maximum: 50 IDs.\n',
        jsonSchemaExamples: [
          '18yVqkdbdRvS24c0Ilj2ci,1HGw3J3NxZO1TP1BTtVhpZ,7iHfbu1YPACw6oZPAFJtqe',
        ],
      }),
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ audiobooks: Schema.Array(AudiobookObjectSchema) }),
  ),
})

export const getAudiobooksIdChaptersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids)\nfor the audiobook.\n',
        jsonSchemaExamples: ['7iHfbu1YPACw6oZPAFJtqe'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
          jsonSchemaExamples: [10],
        }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
          jsonSchemaExamples: [5],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagingSimplifiedChapterObjectSchema),
})

export const getMeAudiobooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
          jsonSchemaExamples: [10],
        }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
          jsonSchemaExamples: [5],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagingSavedAudiobookObjectSchema),
})

export const putMeAudiobooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `ids=18yVqkdbdRvS24c0Ilj2ci,1HGw3J3NxZO1TP1BTtVhpZ`. Maximum: 50 IDs.\n',
        jsonSchemaExamples: [
          '18yVqkdbdRvS24c0Ilj2ci,1HGw3J3NxZO1TP1BTtVhpZ,7iHfbu1YPACw6oZPAFJtqe',
        ],
      }),
    }),
  ),
})

export const deleteMeAudiobooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `ids=18yVqkdbdRvS24c0Ilj2ci,1HGw3J3NxZO1TP1BTtVhpZ`. Maximum: 50 IDs.\n',
        jsonSchemaExamples: [
          '18yVqkdbdRvS24c0Ilj2ci,1HGw3J3NxZO1TP1BTtVhpZ,7iHfbu1YPACw6oZPAFJtqe',
        ],
      }),
    }),
  ),
})

export const getMeAudiobooksContainsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `ids=18yVqkdbdRvS24c0Ilj2ci,1HGw3J3NxZO1TP1BTtVhpZ`. Maximum: 50 IDs.\n',
        jsonSchemaExamples: [
          '18yVqkdbdRvS24c0Ilj2ci,1HGw3J3NxZO1TP1BTtVhpZ,7iHfbu1YPACw6oZPAFJtqe',
        ],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Boolean).annotate({ jsonSchemaExamples: [[false, true]] }),
  ),
})

export const getMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PrivateUserObjectSchema),
})

export const getMePlaylistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
          jsonSchemaExamples: [10],
        }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            "'The index of the first playlist to return. Default:\n0 (the first object). Maximum offset: 100.000\\. Use with `limit` to get the\nnext set of playlists.'\n",
          jsonSchemaExamples: [5],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagingPlaylistObjectSchema),
})

export const postMePlaylistsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description:
          'The name for the new playlist, for example `"Your Coolest Playlist"`. This name does not need to be unique; a user may have several playlists with the same name.\n',
      }),
      public: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Defaults to `true`. The playlist's public/private status (if it should be added to the user's profile or not): `true` the playlist will be public, `false` the playlist will be private. To be able to create private playlists, the user must have granted the `playlist-modify-private` [scope](/documentation/web-api/concepts/scopes/#list-of-scopes). For more about public/private status, see [Working with Playlists](/documentation/web-api/concepts/playlists)\n",
        }),
      ),
      collaborative: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Defaults to `false`. If `true` the playlist will be collaborative. _**Note**: to create a collaborative playlist you must also set `public` to `false`. To create collaborative playlists you must have granted `playlist-modify-private` and `playlist-modify-public` [scopes](/documentation/web-api/concepts/scopes/#list-of-scopes)._\n',
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'value for playlist description as displayed in Spotify Clients and in the Web API.\n',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        { name: 'New Playlist', description: 'New playlist description', public: false },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(PlaylistObjectSchema),
})

export const putMeLibraryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      uris: Schema.String.annotate({
        description:
          'A comma-separated list of [Spotify URIs](/documentation/web-api/concepts/spotify-uris-ids). Maximum: 40 URIs.\n\nSupported URI types:\n- `spotify:track:{id}`\n- `spotify:album:{id}`\n- `spotify:episode:{id}`\n- `spotify:show:{id}`\n- `spotify:audiobook:{id}`\n- `spotify:user:{id}`\n- `spotify:playlist:{id}`\n',
        jsonSchemaExamples: [
          'spotify:track:7a3LWj5xSFhFRYmztS8wgK,spotify:album:4aawyAB9vmqN3uQ7FjRGTy',
        ],
      }),
    }),
  ),
})

export const deleteMeLibraryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      uris: Schema.String.annotate({
        description:
          'A comma-separated list of [Spotify URIs](/documentation/web-api/concepts/spotify-uris-ids). Maximum: 40 URIs.\n\nSupported URI types:\n- `spotify:track:{id}`\n- `spotify:album:{id}`\n- `spotify:episode:{id}`\n- `spotify:show:{id}`\n- `spotify:audiobook:{id}`\n- `spotify:user:{id}`\n- `spotify:playlist:{id}`\n',
        jsonSchemaExamples: [
          'spotify:track:7a3LWj5xSFhFRYmztS8wgK,spotify:album:4aawyAB9vmqN3uQ7FjRGTy',
        ],
      }),
    }),
  ),
})

export const getMeLibraryContainsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      uris: Schema.String.annotate({
        description:
          'A comma-separated list of [Spotify URIs](/documentation/web-api/concepts/spotify-uris-ids). Maximum: 40 URIs.\n\nSupported URI types:\n- `spotify:track:{id}`\n- `spotify:album:{id}`\n- `spotify:episode:{id}`\n- `spotify:show:{id}`\n- `spotify:audiobook:{id}`\n- `spotify:artist:{id}`\n- `spotify:user:{id}`\n- `spotify:playlist:{id}`\n',
        jsonSchemaExamples: [
          'spotify:track:7a3LWj5xSFhFRYmztS8wgK,spotify:album:4aawyAB9vmqN3uQ7FjRGTy,spotify:artist:2takcwOaAZWiXQijPHIx7B',
        ],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Boolean).annotate({ jsonSchemaExamples: [[false, true]] }),
  ),
})

export const getMeAlbumsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
          jsonSchemaExamples: [10],
        }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
          jsonSchemaExamples: [5],
        }),
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagingSavedAlbumObjectSchema),
})

export const putMeAlbumsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the albums. Maximum: 20 IDs.\n',
        jsonSchemaExamples: [
          '382ObEPsp2rxGrnsizN5TX,1A2GTWGtFfWp7KSQTwWOyo,2noRn2Aes5aoNVsU6iWThc',
        ],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A JSON array of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `["4iV5W9uYEdYUVa79Axb7Rh", "1301WleyT98MSxVHPZCA6M"]`<br/>A maximum of 50 items can be specified in one request. _**Note**: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored._\n',
        }),
      ),
    }),
  ),
})

export const deleteMeAlbumsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the albums. Maximum: 20 IDs.\n',
        jsonSchemaExamples: [
          '382ObEPsp2rxGrnsizN5TX,1A2GTWGtFfWp7KSQTwWOyo,2noRn2Aes5aoNVsU6iWThc',
        ],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A JSON array of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `["4iV5W9uYEdYUVa79Axb7Rh", "1301WleyT98MSxVHPZCA6M"]`<br/>A maximum of 50 items can be specified in one request. _**Note**: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored._\n',
        }),
      ),
    }),
  ),
})

export const getMeAlbumsContainsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the albums. Maximum: 20 IDs.\n',
        jsonSchemaExamples: [
          '382ObEPsp2rxGrnsizN5TX,1A2GTWGtFfWp7KSQTwWOyo,2noRn2Aes5aoNVsU6iWThc',
        ],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Boolean).annotate({ jsonSchemaExamples: [[false, true]] }),
  ),
})

export const getMeTracksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
          jsonSchemaExamples: [10],
        }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
          jsonSchemaExamples: [5],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagingSavedTrackObjectSchema),
})

export const putMeTracksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.Array(Schema.String).annotate({
        description:
          'A JSON array of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `["4iV5W9uYEdYUVa79Axb7Rh", "1301WleyT98MSxVHPZCA6M"]`<br/>A maximum of 50 items can be specified in one request. _**Note**: if the `timestamped_ids` is present in the body, any IDs listed in the query parameters (deprecated) or the `ids` field in the body will be ignored._\n',
      }),
      timestamped_ids: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.String.annotate({
              description:
                'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the track.\n',
            }),
            added_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "The timestamp when the track was added to the library. Use ISO 8601 format with UTC timezone (e.g., `2023-01-15T14:30:00Z`). You can specify past timestamps to insert tracks at specific positions in the library's chronological order. The API uses minute-level granularity for ordering, though the timestamp supports millisecond precision.\n",
            }),
          }),
        ).annotate({
          description:
            "A JSON array of objects containing track IDs with their corresponding timestamps. Each object must include a track ID and an `added_at` timestamp. This allows you to specify when tracks were added to maintain a specific chronological order in the user's library.<br/>A maximum of 50 items can be specified in one request. _**Note**: if the `timestamped_ids` is present in the body, any IDs listed in the query parameters (deprecated) or the `ids` field in the body will be ignored._\n",
        }),
      ),
    }),
  ),
})

export const deleteMeTracksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `ids=4iV5W9uYEdYUVa79Axb7Rh,1301WleyT98MSxVHPZCA6M`. Maximum: 50 IDs.\n',
        jsonSchemaExamples: [
          '7ouMYWpwJ422jRcDASZB7P,4VqPOruhp5EdPBeR92t6lQ,2takcwOaAZWiXQijPHIx7B',
        ],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A JSON array of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `["4iV5W9uYEdYUVa79Axb7Rh", "1301WleyT98MSxVHPZCA6M"]`<br/>A maximum of 50 items can be specified in one request. _**Note**: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored._\n',
        }),
      ),
    }),
  ),
})

export const getMeTracksContainsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `ids=4iV5W9uYEdYUVa79Axb7Rh,1301WleyT98MSxVHPZCA6M`. Maximum: 50 IDs.\n',
        jsonSchemaExamples: [
          '7ouMYWpwJ422jRcDASZB7P,4VqPOruhp5EdPBeR92t6lQ,2takcwOaAZWiXQijPHIx7B',
        ],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Boolean).annotate({ jsonSchemaExamples: [[false, true]] }),
  ),
})

export const getMeEpisodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
          jsonSchemaExamples: [10],
        }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
          jsonSchemaExamples: [5],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagingSavedEpisodeObjectSchema),
})

export const putMeEpisodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). Maximum: 50 IDs.\n',
        jsonSchemaExamples: ['77o6BIVlYM3msb4MMIL1jH,0Q86acNRm6V9GYx55SXKwf'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.Array(Schema.String).annotate({
        description:
          'A JSON array of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). <br/>A maximum of 50 items can be specified in one request. _**Note**: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored._\n',
      }),
    }),
  ),
})

export const deleteMeEpisodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `ids=4iV5W9uYEdYUVa79Axb7Rh,1301WleyT98MSxVHPZCA6M`. Maximum: 50 IDs.\n',
        jsonSchemaExamples: [
          '7ouMYWpwJ422jRcDASZB7P,4VqPOruhp5EdPBeR92t6lQ,2takcwOaAZWiXQijPHIx7B',
        ],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A JSON array of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). <br/>A maximum of 50 items can be specified in one request. _**Note**: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored._\n',
        }),
      ),
    }),
  ),
})

export const getMeEpisodesContainsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the episodes. Maximum: 50 IDs.\n',
        jsonSchemaExamples: ['77o6BIVlYM3msb4MMIL1jH,0Q86acNRm6V9GYx55SXKwf'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Boolean).annotate({ jsonSchemaExamples: [[false, true]] }),
  ),
})

export const getMeShowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
          jsonSchemaExamples: [10],
        }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
          jsonSchemaExamples: [5],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagingSavedShowObjectSchema),
})

export const putMeShowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the shows. Maximum: 50 IDs.\n',
        jsonSchemaExamples: ['5CfCWKI5pZ28U0uOzXkDHe,5as3aKmN2k11yfDDDSrvaZ'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A JSON array of the [Spotify IDs](https://developer.spotify.com/documentation/web-api/#spotify-uris-and-ids).  \nA maximum of 50 items can be specified in one request. *Note: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored.*',
        }),
      ),
    }),
  ),
})

export const deleteMeShowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the shows. Maximum: 50 IDs.\n',
        jsonSchemaExamples: ['5CfCWKI5pZ28U0uOzXkDHe,5as3aKmN2k11yfDDDSrvaZ'],
      }),
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A JSON array of the [Spotify IDs](https://developer.spotify.com/documentation/web-api/#spotify-uris-and-ids).  \nA maximum of 50 items can be specified in one request. *Note: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored.*',
        }),
      ),
    }),
  ),
})

export const getMeShowsContainsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for the shows. Maximum: 50 IDs.\n',
        jsonSchemaExamples: ['5CfCWKI5pZ28U0uOzXkDHe,5as3aKmN2k11yfDDDSrvaZ'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Boolean).annotate({ jsonSchemaExamples: [[false, true]] }),
  ),
})

export const getMeFollowingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literal('artist').annotate({
        description: 'The ID type: currently only `artist` is supported.\n',
        jsonSchemaExamples: ['artist'],
      }),
      after: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The last artist ID retrieved from the previous request.\n',
          jsonSchemaExamples: ['0I2XqVXqHScXjHhk6AYYRe'],
        }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
          jsonSchemaExamples: [10],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ artists: CursorPagingSimplifiedArtistObjectSchema }),
  ),
})

export const putMeFollowingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['artist', 'user']).annotate({
        description: 'The ID type.\n',
        jsonSchemaExamples: ['artist'],
      }),
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the artist or the user [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids).\nA maximum of 50 IDs can be sent in one request.\n',
        jsonSchemaExamples: [
          '2CIMQHirSU0MQqyYHq0eOx,57dN52uHvrHOxijzpIgu3E,1vCWHaC5f2uS3yhpwWbIA6',
        ],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.Array(Schema.String).annotate({
        description:
          'A JSON array of the artist or user [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids).\nFor example: `{ids:["74ASZWbe4lXaubB36ztrGX", "08td7MxkoHQkXnWAYD8d6Q"]}`. A maximum of 50 IDs can be sent in one request. _**Note**: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored._\n',
      }),
    }),
  ),
})

export const deleteMeFollowingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['artist', 'user']).annotate({
        description: 'The ID type: either `artist` or `user`.\n',
        jsonSchemaExamples: ['artist'],
      }),
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the artist or the user [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `ids=74ASZWbe4lXaubB36ztrGX,08td7MxkoHQkXnWAYD8d6Q`. A maximum of 50 IDs can be sent in one request.\n',
        jsonSchemaExamples: [
          '2CIMQHirSU0MQqyYHq0eOx,57dN52uHvrHOxijzpIgu3E,1vCWHaC5f2uS3yhpwWbIA6',
        ],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A JSON array of the artist or user [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `{ids:["74ASZWbe4lXaubB36ztrGX", "08td7MxkoHQkXnWAYD8d6Q"]}`. A maximum of 50 IDs can be sent in one request. _**Note**: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored._\n',
        }),
      ),
    }),
  ),
})

export const getMeFollowingContainsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['artist', 'user']).annotate({
        description: 'The ID type: either `artist` or `user`.\n',
        jsonSchemaExamples: ['artist'],
      }),
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the artist or the user [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) to check. For example: `ids=74ASZWbe4lXaubB36ztrGX,08td7MxkoHQkXnWAYD8d6Q`. A maximum of 50 IDs can be sent in one request.\n',
        jsonSchemaExamples: [
          '2CIMQHirSU0MQqyYHq0eOx,57dN52uHvrHOxijzpIgu3E,1vCWHaC5f2uS3yhpwWbIA6',
        ],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Boolean).annotate({ jsonSchemaExamples: [[false, true]] }),
  ),
})

export const getMePlayerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
      additional_types: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A comma-separated list of item types that your client supports besides the default `track` type. Valid types are: `track` and `episode`.<br/>\n_**Note**: This parameter was introduced to allow existing clients to maintain their current behaviour and might be deprecated in the future._<br/>\nIn addition to providing this parameter, make sure that your client properly handles cases of new types in the future by checking against the `type` field of each object.\n',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CurrentlyPlayingContextObjectSchema),
})

export const putMePlayerHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      device_ids: Schema.Array(Schema.String).annotate({
        description:
          'A JSON array containing the ID of the device on which playback should be started/transferred.<br/>For example:`{device_ids:["74ASZWbe4lXaubB36ztrGX"]}`<br/>_**Note**: Although an array is accepted, only a single device_id is currently supported. Supplying more than one will return `400 Bad Request`_\n',
      }),
      play: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            '**true**: ensure playback happens on new device.<br/>**false** or not provided: keep the current playback state.\n',
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ device_ids: ['74ASZWbe4lXaubB36ztrGX'] }] }),
  ),
})

export const getMePlayerDevicesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ devices: Schema.Array(DeviceObjectSchema) })),
})

export const getMePlayerCurrentlyPlayingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
      additional_types: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A comma-separated list of item types that your client supports besides the default `track` type. Valid types are: `track` and `episode`.<br/>\n_**Note**: This parameter was introduced to allow existing clients to maintain their current behaviour and might be deprecated in the future._<br/>\nIn addition to providing this parameter, make sure that your client properly handles cases of new types in the future by checking against the `type` field of each object.\n',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CurrentlyPlayingObjectSchema),
})

export const putMePlayerPlayHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      device_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The id of the device this command is targeting. If not supplied, the user's currently active device is the target.",
          jsonSchemaExamples: ['0d1841b0976bae2a3a310dd74c0f3df354899bc8'],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      context_uri: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional. Spotify URI of the context to play.\nValid contexts are albums, artists & playlists.\n`{context_uri:"spotify:album:1Je1IMUlBXcx1Fz0WE7oPT"}`\n',
        }),
      ),
      uris: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Optional. A JSON array of the Spotify track URIs to play.\nFor example: `{"uris": ["spotify:track:4iV5W9uYEdYUVa79Axb7Rh", "spotify:track:1301WleyT98MSxVHPZCA6M"]}`\n',
        }),
      ),
      offset: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.Unknown).annotate({
          description:
            'Optional. Indicates from where in the context playback should start. Only available when context_uri corresponds to an album or playlist object\n"position" is zero based and can’t be negative. Example: `"offset": {"position": 5}`\n"uri" is a string representing the uri of the item to start at. Example: `"offset": {"uri": "spotify:track:1301WleyT98MSxVHPZCA6M"}`\n',
        }),
      ),
      position_ms: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'Indicates from what position to start playback. Must be a positive number. Passing in a position that is greater than the length of the track will cause the player to start playing the next song.\n',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          context_uri: 'spotify:album:5ht7ItJgpBH7W6vJ5BqpPr',
          offset: { position: 5 },
          position_ms: 0,
        },
      ],
    }),
  ),
})

export const putMePlayerPauseHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      device_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The id of the device this command is targeting. If not supplied, the user's currently active device is the target.\n",
          jsonSchemaExamples: ['0d1841b0976bae2a3a310dd74c0f3df354899bc8'],
        }),
      ),
    }),
  ),
})

export const postMePlayerNextHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      device_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The id of the device this command is targeting. If not supplied, the user's currently active device is the target.",
          jsonSchemaExamples: ['0d1841b0976bae2a3a310dd74c0f3df354899bc8'],
        }),
      ),
    }),
  ),
})

export const postMePlayerPreviousHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      device_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The id of the device this command is targeting. If\nnot supplied, the user's currently active device is the target.\n",
          jsonSchemaExamples: ['0d1841b0976bae2a3a310dd74c0f3df354899bc8'],
        }),
      ),
    }),
  ),
})

export const putMePlayerSeekHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      position_ms: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({
          description:
            'The position in milliseconds to seek to. Must be a\npositive number. Passing in a position that is greater than the length of\nthe track will cause the player to start playing the next song.\n',
          jsonSchemaExamples: [25000],
        }),
      device_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The id of the device this command is targeting. If\nnot supplied, the user's currently active device is the target.\n",
          jsonSchemaExamples: ['0d1841b0976bae2a3a310dd74c0f3df354899bc8'],
        }),
      ),
    }),
  ),
})

export const putMePlayerRepeatHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.String.annotate({
        description:
          '**track**, **context** or **off**.<br/>\n**track** will repeat the current track.<br/>\n**context** will repeat the current context.<br/>\n**off** will turn repeat off.\n',
        jsonSchemaExamples: ['context'],
      }),
      device_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The id of the device this command is targeting. If\nnot supplied, the user's currently active device is the target.\n",
          jsonSchemaExamples: ['0d1841b0976bae2a3a310dd74c0f3df354899bc8'],
        }),
      ),
    }),
  ),
})

export const putMePlayerVolumeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      volume_percent: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .annotate({
          description: 'The volume to set. Must be a value from 0 to 100 inclusive.\n',
          jsonSchemaExamples: [50],
        }),
      device_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The id of the device this command is targeting. If not supplied, the user's currently active device is the target.\n",
          jsonSchemaExamples: ['0d1841b0976bae2a3a310dd74c0f3df354899bc8'],
        }),
      ),
    }),
  ),
})

export const putMePlayerShuffleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .annotate({
          description:
            "**true** : Shuffle user's playback.<br/>\n**false** : Do not shuffle user's playback.\n",
          jsonSchemaExamples: [true],
        }),
      device_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The id of the device this command is targeting. If\nnot supplied, the user's currently active device is the target.\n",
          jsonSchemaExamples: ['0d1841b0976bae2a3a310dd74c0f3df354899bc8'],
        }),
      ),
    }),
  ),
})

export const getMePlayerRecentlyPlayedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
          jsonSchemaExamples: [10],
        }),
      after: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'A Unix timestamp in milliseconds. Returns all items\nafter (but not including) this cursor position. If `after` is specified, `before`\nmust not be specified.\n',
            jsonSchemaExamples: [1484811043508],
          }),
      ),
      before: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'A Unix timestamp in milliseconds. Returns all items\nbefore (but not including) this cursor position. If `before` is specified,\n`after` must not be specified.\n',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CursorPagingPlayHistoryObjectSchema),
})

export const getMePlayerQueueHandler = defineHandler({
  response: Schema.toStandardSchemaV1(QueueObjectSchema),
})

export const postMePlayerQueueHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      uri: Schema.String.annotate({
        description:
          'The uri of the item to add to the queue. Must be a track or an episode uri.\n',
        jsonSchemaExamples: ['spotify:track:4iV5W9uYEdYUVa79Axb7Rh'],
      }),
      device_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The id of the device this command is targeting. If\nnot supplied, the user's currently active device is the target.\n",
          jsonSchemaExamples: ['0d1841b0976bae2a3a310dd74c0f3df354899bc8'],
        }),
      ),
    }),
  ),
})

export const getMeTopArtistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time_range: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('medium_term')),
      ).annotate({
        description:
          'Over what time frame the affinities are computed. Valid values: `long_term` (calculated from ~1 year of data and including all new data as it becomes available), `medium_term` (approximately last 6 months), `short_term` (approximately last 4 weeks). Default: `medium_term`\n',
        jsonSchemaExamples: ['medium_term'],
      }),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
          jsonSchemaExamples: [10],
        }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
          jsonSchemaExamples: [5],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagingArtistObjectSchema),
})

export const getMeTopTracksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      time_range: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('medium_term')),
      ).annotate({
        description:
          'Over what time frame the affinities are computed. Valid values: `long_term` (calculated from ~1 year of data and including all new data as it becomes available), `medium_term` (approximately last 6 months), `short_term` (approximately last 4 weeks). Default: `medium_term`\n',
        jsonSchemaExamples: ['medium_term'],
      }),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
          jsonSchemaExamples: [10],
        }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
          jsonSchemaExamples: [5],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagingTrackObjectSchema),
})

export const getChaptersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids)\nfor the chapter.\n',
        jsonSchemaExamples: ['0D5wENdkdwbqlrHoaJ9g29'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChapterObjectSchema),
})

export const getChaptersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `ids=0IsXVP0JmcB2adSE338GkK,3ZXb8FKZGU0EHALYX6uCzU`. Maximum: 50 IDs.\n',
        jsonSchemaExamples: [
          '0IsXVP0JmcB2adSE338GkK,3ZXb8FKZGU0EHALYX6uCzU,0D5wENdkdwbqlrHoaJ9g29',
        ],
      }),
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ chapters: Schema.Array(ChapterObjectSchema) }),
  ),
})

export const getTracksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids)\nfor the track.\n',
        jsonSchemaExamples: ['11dFghVXANMlKmJXsNCbNl'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TrackObjectSchema),
})

export const getTracksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids). For example: `ids=4iV5W9uYEdYUVa79Axb7Rh,1301WleyT98MSxVHPZCA6M`. Maximum: 50 IDs.\n',
        jsonSchemaExamples: [
          '7ouMYWpwJ422jRcDASZB7P,4VqPOruhp5EdPBeR92t6lQ,2takcwOaAZWiXQijPHIx7B',
        ],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ tracks: Schema.Array(TrackObjectSchema) })),
})

export const getSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String.annotate({
        description:
          'Your search query.\n\nYou can narrow down your search using field filters. The available filters are `album`, `artist`, `track`, `year`, `upc`, `tag:hipster`, `tag:new`, `isrc`, and `genre`. Each field filter only applies to certain result types.\n\nThe `artist` and `year` filters can be used while searching albums, artists and tracks. You can filter on a single `year` or a range (e.g. 1955-1960).<br />\nThe `album` filter can be used while searching albums and tracks.<br />\nThe `genre` filter can be used while searching artists and tracks.<br />\nThe `isrc` and `track` filters can be used while searching tracks.<br />\nThe `upc`, `tag:new` and `tag:hipster` filters can only be used while searching albums. The `tag:new` filter will return albums released in the past two weeks and `tag:hipster` can be used to return only albums with the lowest 10% popularity.<br />\n',
        jsonSchemaExamples: ['remaster%20track:Doxy%20artist:Miles%20Davis'],
      }),
      type: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'album',
              'artist',
              'playlist',
              'track',
              'show',
              'episode',
              'audiobook',
            ]),
          ),
        ),
      ).annotate({
        description:
          'A comma-separated list of item types to search across. Search results include hits\nfrom all the specified item types. For example: `q=abacab&type=album,track` returns\nboth albums and tracks matching "abacab".\n',
      }),
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(10))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(5)))
        .annotate({
          description: 'The maximum number of results to return in each item type.\n',
          jsonSchemaExamples: [10],
        }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'The index of the first result to return. Use\nwith limit to get the next page of search results.\n',
          jsonSchemaExamples: [5],
        }),
      include_external: Schema.optionalKey(
        Schema.Literal('audio').annotate({
          description:
            'If `include_external=audio` is specified it signals that the client can play externally hosted audio content, and marks\nthe content as playable in the response. By default externally hosted audio content is marked as unplayable in the response.\n',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      tracks: Schema.optionalKey(PagingTrackObjectSchema),
      artists: Schema.optionalKey(PagingArtistObjectSchema),
      albums: Schema.optionalKey(PagingSimplifiedAlbumObjectSchema),
      playlists: Schema.optionalKey(PagingPlaylistObjectSchema),
      shows: Schema.optionalKey(PagingSimplifiedShowObjectSchema),
      episodes: Schema.optionalKey(PagingSimplifiedEpisodeObjectSchema),
      audiobooks: Schema.optionalKey(PagingSimplifiedAudiobookObjectSchema),
    }),
  ),
})

export const getPlaylistsPlaylistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.\n',
        jsonSchemaExamples: ['3cEYpjA9oz9GiPac4AsH4n'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
      fields: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Filters for the query: a comma-separated list of the\nfields to return. If omitted, all fields are returned. For example, to get\njust the playlist''s description and URI: `fields=description,uri`. A dot\nseparator can be used to specify non-reoccurring fields, while parentheses\ncan be used to specify reoccurring fields within objects. For example, to\nget just the added date and user ID of the adder: `fields=tracks.items(added_at,added_by.id)`.\nUse multiple parentheses to drill down into nested objects, for example: `fields=tracks.items(track(name,href,album(name,href)))`.\nFields can be excluded by prefixing them with an exclamation mark, for example:\n`fields=tracks.items(track(name,href,album(!name,href)))`\n",
          jsonSchemaExamples: ['items(added_by.id,track(name,href,album(name,href)))'],
        }),
      ),
      additional_types: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A comma-separated list of item types that your client supports besides the default `track` type. Valid types are: `track` and `episode`.<br/>\n_**Note**: This parameter was introduced to allow existing clients to maintain their current behaviour and might be deprecated in the future._<br/>\nIn addition to providing this parameter, make sure that your client properly handles cases of new types in the future by checking against the `type` field of each object.\n',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PlaylistObjectSchema),
})

export const putPlaylistsPlaylistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.\n',
        jsonSchemaExamples: ['3cEYpjA9oz9GiPac4AsH4n'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The new name for the playlist, for example `"My New Playlist Title"`\n',
        }),
      ),
      public: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "The playlist's public/private status (if it should be added to the user's profile or not): `true` the playlist will be public, `false` the playlist will be private, `null` the playlist status is not relevant. For more about public/private status, see [Working with Playlists](/documentation/web-api/concepts/playlists)\n",
        }),
      ),
      collaborative: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'If `true`, the playlist will become collaborative and other users will be able to modify the playlist in their Spotify client. <br/>\n_**Note**: You can only set `collaborative` to `true` on non-public playlists._\n',
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Value for playlist description as displayed in Spotify Clients and in the Web API.\n',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          name: 'Updated Playlist Name',
          description: 'Updated playlist description',
          public: false,
        },
      ],
    }),
  ),
})

export const getPlaylistsPlaylistIdTracksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.\n',
        jsonSchemaExamples: ['3cEYpjA9oz9GiPac4AsH4n'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
      fields: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Filters for the query: a comma-separated list of the\nfields to return. If omitted, all fields are returned. For example, to get\njust the total number of items and the request limit:<br/>`fields=total,limit`<br/>A\ndot separator can be used to specify non-reoccurring fields, while parentheses\ncan be used to specify reoccurring fields within objects. For example, to\nget just the added date and user ID of the adder:<br/>`fields=items(added_at,added_by.id)`<br/>Use\nmultiple parentheses to drill down into nested objects, for example:<br/>`fields=items(track(name,href,album(name,href)))`<br/>Fields\ncan be excluded by prefixing them with an exclamation mark, for example:<br/>`fields=items.track.album(!external_urls,images)`\n',
          jsonSchemaExamples: ['items(added_by.id,track(name,href,album(name,href)))'],
        }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 100.\n',
          jsonSchemaExamples: [10],
        }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
          jsonSchemaExamples: [5],
        }),
      additional_types: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A comma-separated list of item types that your client supports besides the default `track` type. Valid types are: `track` and `episode`.<br/>\n_**Note**: This parameter was introduced to allow existing clients to maintain their current behaviour and might be deprecated in the future._<br/>\nIn addition to providing this parameter, make sure that your client properly handles cases of new types in the future by checking against the `type` field of each object.\n',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagingPlaylistTrackObjectSchema),
})

export const putPlaylistsPlaylistIdTracksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.\n',
        jsonSchemaExamples: ['3cEYpjA9oz9GiPac4AsH4n'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      uris: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A comma-separated list of [Spotify URIs](/documentation/web-api/concepts/spotify-uris-ids) to set, can be track or episode URIs. For example: `uris=spotify:track:4iV5W9uYEdYUVa79Axb7Rh,spotify:track:1301WleyT98MSxVHPZCA6M,spotify:episode:512ojhOuo1ktJprKbVcKyQ`<br/>A maximum of 100 items can be set in one request.\n',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      uris: Schema.optionalKey(Schema.Array(Schema.String)),
      range_start: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The position of the first item to be reordered.\n',
        }),
      ),
      insert_before: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The position where the items should be inserted.<br/>To reorder the items to the end of the playlist, simply set _insert_before_ to the position after the last item.<br/>Examples:<br/>To reorder the first item to the last position in a playlist with 10 items, set _range_start_ to 0, and _insert_before_ to 10.<br/>To reorder the last item in a playlist with 10 items to the start of the playlist, set _range_start_ to 9, and _insert_before_ to 0.\n',
        }),
      ),
      range_length: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The amount of items to be reordered. Defaults to 1 if not set.<br/>The range of items to be reordered begins from the _range_start_ position, and includes the _range_length_ subsequent items.<br/>Example:<br/>To move the items at index 9-10 to the start of the playlist, _range_start_ is set to 9, and _range_length_ is set to 2.\n',
        }),
      ),
      snapshot_id: Schema.optionalKey(
        Schema.String.annotate({
          description: "The playlist's snapshot ID against which you want to make the changes.\n",
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ range_start: 1, insert_before: 3, range_length: 2 }] }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      snapshot_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['abc'] })),
    }),
  ),
})

export const postPlaylistsPlaylistIdTracksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.\n',
        jsonSchemaExamples: ['3cEYpjA9oz9GiPac4AsH4n'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      position: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'The position to insert the items, a zero-based index. For example, to insert the items in the first position: `position=0`; to insert the items in the third position: `position=2`. If omitted, the items will be appended to the playlist. Items are added in the order they are listed in the query string or request body.\n',
            jsonSchemaExamples: [0],
          }),
      ),
      uris: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A comma-separated list of [Spotify URIs](/documentation/web-api/concepts/spotify-uris-ids) to add, can be track or episode URIs. For example:<br/>`uris=spotify:track:4iV5W9uYEdYUVa79Axb7Rh, spotify:track:1301WleyT98MSxVHPZCA6M, spotify:episode:512ojhOuo1ktJprKbVcKyQ`<br/>A maximum of 100 items can be added in one request. <br/>\n_**Note**: it is likely that passing a large number of item URIs as a query parameter will exceed the maximum length of the request URI. When adding a large number of items, it is recommended to pass them in the request body, see below._\n',
          jsonSchemaExamples: [
            'spotify:track:4iV5W9uYEdYUVa79Axb7Rh,spotify:track:1301WleyT98MSxVHPZCA6M',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      uris: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A JSON array of the [Spotify URIs](/documentation/web-api/concepts/spotify-uris-ids) to add. For example: `{"uris": ["spotify:track:4iV5W9uYEdYUVa79Axb7Rh","spotify:track:1301WleyT98MSxVHPZCA6M", "spotify:episode:512ojhOuo1ktJprKbVcKyQ"]}`<br/>A maximum of 100 items can be added in one request. _**Note**: if the `uris` parameter is present in the query string, any URIs listed here in the body will be ignored._\n',
        }),
      ),
      position: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The position to insert the items, a zero-based index. For example, to insert the items in the first position: `position=0` ; to insert the items in the third position: `position=2`. If omitted, the items will be appended to the playlist. Items are added in the order they appear in the uris array. For example: `{"uris": ["spotify:track:4iV5W9uYEdYUVa79Axb7Rh","spotify:track:1301WleyT98MSxVHPZCA6M"], "position": 3}`\n',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      snapshot_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['abc'] })),
    }),
  ),
})

export const deletePlaylistsPlaylistIdTracksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.\n',
        jsonSchemaExamples: ['3cEYpjA9oz9GiPac4AsH4n'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      tracks: Schema.Array(
        Schema.Struct({
          uri: Schema.optionalKey(Schema.String.annotate({ description: 'Spotify URI' })),
        }),
      ).annotate({
        description:
          'An array of objects containing [Spotify URIs](/documentation/web-api/concepts/spotify-uris-ids) of the tracks or episodes to remove.\nFor example: `{ "tracks": [{ "uri": "spotify:track:4iV5W9uYEdYUVa79Axb7Rh" },{ "uri": "spotify:track:1301WleyT98MSxVHPZCA6M" }] }`. A maximum of 100 objects can be sent at once.\n',
      }),
      snapshot_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The playlist's snapshot ID against which you want to make the changes.\nThe API will validate that the specified items exist and in the specified positions and make the changes,\neven if more recent changes have been made to the playlist.\n",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      snapshot_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['abc'] })),
    }),
  ),
})

export const getPlaylistsPlaylistIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.\n',
        jsonSchemaExamples: ['3cEYpjA9oz9GiPac4AsH4n'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
      fields: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Filters for the query: a comma-separated list of the\nfields to return. If omitted, all fields are returned. For example, to get\njust the total number of items and the request limit:<br/>`fields=total,limit`<br/>A\ndot separator can be used to specify non-reoccurring fields, while parentheses\ncan be used to specify reoccurring fields within objects. For example, to\nget just the added date and user ID of the adder:<br/>`fields=items(added_at,added_by.id)`<br/>Use\nmultiple parentheses to drill down into nested objects, for example:<br/>`fields=items(track(name,href,album(name,href)))`<br/>Fields\ncan be excluded by prefixing them with an exclamation mark, for example:<br/>`fields=items.track.album(!external_urls,images)`\n',
          jsonSchemaExamples: ['items(added_by.id,track(name,href,album(name,href)))'],
        }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
          jsonSchemaExamples: [10],
        }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
          jsonSchemaExamples: [5],
        }),
      additional_types: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A comma-separated list of item types that your client supports besides the default `track` type. Valid types are: `track` and `episode`.<br/>\n_**Note**: This parameter was introduced to allow existing clients to maintain their current behaviour and might be deprecated in the future._<br/>\nIn addition to providing this parameter, make sure that your client properly handles cases of new types in the future by checking against the `type` field of each object.\n',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagingPlaylistTrackObjectSchema),
})

export const putPlaylistsPlaylistIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.\n',
        jsonSchemaExamples: ['3cEYpjA9oz9GiPac4AsH4n'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      uris: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A comma-separated list of [Spotify URIs](/documentation/web-api/concepts/spotify-uris-ids) to set, can be track or episode URIs. For example: `uris=spotify:track:4iV5W9uYEdYUVa79Axb7Rh,spotify:track:1301WleyT98MSxVHPZCA6M,spotify:episode:512ojhOuo1ktJprKbVcKyQ`<br/>A maximum of 100 items can be set in one request.\n',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      uris: Schema.optionalKey(Schema.Array(Schema.String)),
      range_start: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The position of the first item to be reordered.\n',
        }),
      ),
      insert_before: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The position where the items should be inserted.<br/>To reorder the items to the end of the playlist, simply set _insert_before_ to the position after the last item.<br/>Examples:<br/>To reorder the first item to the last position in a playlist with 10 items, set _range_start_ to 0, and _insert_before_ to 10.<br/>To reorder the last item in a playlist with 10 items to the start of the playlist, set _range_start_ to 9, and _insert_before_ to 0.\n',
        }),
      ),
      range_length: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The amount of items to be reordered. Defaults to 1 if not set.<br/>The range of items to be reordered begins from the _range_start_ position, and includes the _range_length_ subsequent items.<br/>Example:<br/>To move the items at index 9-10 to the start of the playlist, _range_start_ is set to 9, and _range_length_ is set to 2.\n',
        }),
      ),
      snapshot_id: Schema.optionalKey(
        Schema.String.annotate({
          description: "The playlist's snapshot ID against which you want to make the changes.\n",
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ range_start: 1, insert_before: 3, range_length: 2 }] }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      snapshot_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['abc'] })),
    }),
  ),
})

export const postPlaylistsPlaylistIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.\n',
        jsonSchemaExamples: ['3cEYpjA9oz9GiPac4AsH4n'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      position: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'The position to insert the items, a zero-based index. For example, to insert the items in the first position: `position=0`; to insert the items in the third position: `position=2`. If omitted, the items will be appended to the playlist. Items are added in the order they are listed in the query string or request body.\n',
            jsonSchemaExamples: [0],
          }),
      ),
      uris: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A comma-separated list of [Spotify URIs](/documentation/web-api/concepts/spotify-uris-ids) to add, can be track or episode URIs. For example:<br/>`uris=spotify:track:4iV5W9uYEdYUVa79Axb7Rh, spotify:track:1301WleyT98MSxVHPZCA6M, spotify:episode:512ojhOuo1ktJprKbVcKyQ`<br/>A maximum of 100 items can be added in one request. <br/>\n_**Note**: it is likely that passing a large number of item URIs as a query parameter will exceed the maximum length of the request URI. When adding a large number of items, it is recommended to pass them in the request body, see below._\n',
          jsonSchemaExamples: [
            'spotify:track:4iV5W9uYEdYUVa79Axb7Rh,spotify:track:1301WleyT98MSxVHPZCA6M',
          ],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      uris: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A JSON array of the [Spotify URIs](/documentation/web-api/concepts/spotify-uris-ids) to add. For example: `{"uris": ["spotify:track:4iV5W9uYEdYUVa79Axb7Rh","spotify:track:1301WleyT98MSxVHPZCA6M", "spotify:episode:512ojhOuo1ktJprKbVcKyQ"]}`<br/>A maximum of 100 items can be added in one request. _**Note**: if the `uris` parameter is present in the query string, any URIs listed here in the body will be ignored._\n',
        }),
      ),
      position: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The position to insert the items, a zero-based index. For example, to insert the items in the first position: `position=0` ; to insert the items in the third position: `position=2`. If omitted, the items will be appended to the playlist. Items are added in the order they appear in the uris array. For example: `{"uris": ["spotify:track:4iV5W9uYEdYUVa79Axb7Rh","spotify:track:1301WleyT98MSxVHPZCA6M"], "position": 3}`\n',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      snapshot_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['abc'] })),
    }),
  ),
})

export const deletePlaylistsPlaylistIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.\n',
        jsonSchemaExamples: ['3cEYpjA9oz9GiPac4AsH4n'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      items: Schema.Array(
        Schema.Struct({
          uri: Schema.optionalKey(Schema.String.annotate({ description: 'Spotify URI' })),
        }),
      ).annotate({
        description:
          'An array of objects containing [Spotify URIs](/documentation/web-api/concepts/spotify-uris-ids) of the tracks or episodes to remove.\nFor example: `{ "items": [{ "uri": "spotify:track:4iV5W9uYEdYUVa79Axb7Rh" },{ "uri": "spotify:track:1301WleyT98MSxVHPZCA6M" }] }`. A maximum of 100 objects can be sent at once.\n',
      }),
      snapshot_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The playlist's snapshot ID against which you want to make the changes.\nThe API will validate that the specified items exist and in the specified positions and make the changes,\neven if more recent changes have been made to the playlist.\n",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      snapshot_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['abc'] })),
    }),
  ),
})

export const putPlaylistsPlaylistIdFollowersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.\n',
        jsonSchemaExamples: ['3cEYpjA9oz9GiPac4AsH4n'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      public: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Defaults to `true`. If `true` the playlist will be included in user's public playlists (added to profile), if `false` it will remain private. For more about public/private status, see [Working with Playlists](/documentation/web-api/concepts/playlists)\n",
        }),
      ),
    }).annotate({ jsonSchemaExamples: [{ public: false }] }),
  ),
})

export const deletePlaylistsPlaylistIdFollowersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.\n',
        jsonSchemaExamples: ['3cEYpjA9oz9GiPac4AsH4n'],
      }),
    }),
  ),
})

export const getPlaylistsPlaylistIdImagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.\n',
        jsonSchemaExamples: ['3cEYpjA9oz9GiPac4AsH4n'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ImageObjectSchema)),
})

export const putPlaylistsPlaylistIdImagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.\n',
        jsonSchemaExamples: ['3cEYpjA9oz9GiPac4AsH4n'],
      }),
    }),
  ),
})

export const getPlaylistsPlaylistIdFollowersContainsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      playlist_id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) of the playlist.\n',
        jsonSchemaExamples: ['3cEYpjA9oz9GiPac4AsH4n'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "**Deprecated** A single item list containing current user's [Spotify Username](/documentation/web-api/concepts/spotify-uris-ids). Maximum: 1 id.\n",
          jsonSchemaExamples: ['jmperezperez'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Boolean).annotate({ jsonSchemaExamples: [[true]] }),
  ),
})

export const getUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.annotate({
        description:
          "The user's [Spotify user ID](/documentation/web-api/concepts/spotify-uris-ids).\n",
        jsonSchemaExamples: ['smedjan'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicUserObjectSchema),
})

export const getUsersUserIdPlaylistsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.annotate({
        description:
          "The user's [Spotify user ID](/documentation/web-api/concepts/spotify-uris-ids).\n",
        jsonSchemaExamples: ['smedjan'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
          jsonSchemaExamples: [10],
        }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'The index of the first playlist to return. Default:\n0 (the first object). Maximum offset: 100.000\\. Use with `limit` to get the\nnext set of playlists.\n',
          jsonSchemaExamples: [5],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagingPlaylistObjectSchema),
})

export const postUsersUserIdPlaylistsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String.annotate({
        description:
          "The user's [Spotify user ID](/documentation/web-api/concepts/spotify-uris-ids).\n",
        jsonSchemaExamples: ['smedjan'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description:
          'The name for the new playlist, for example `"Your Coolest Playlist"`. This name does not need to be unique; a user may have several playlists with the same name.\n',
      }),
      public: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Defaults to `true`. The playlist's public/private status (if it should be added to the user's profile or not): `true` the playlist will be public, `false` the playlist will be private. To be able to create private playlists, the user must have granted the `playlist-modify-private` [scope](/documentation/web-api/concepts/scopes/#list-of-scopes). For more about public/private status, see [Working with Playlists](/documentation/web-api/concepts/playlists)\n",
        }),
      ),
      collaborative: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Defaults to `false`. If `true` the playlist will be collaborative. _**Note**: to create a collaborative playlist you must also set `public` to `false`. To create collaborative playlists you must have granted `playlist-modify-private` and `playlist-modify-public` [scopes](/documentation/web-api/concepts/scopes/#list-of-scopes)._\n',
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'value for playlist description as displayed in Spotify Clients and in the Web API.\n',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        { name: 'New Playlist', description: 'New playlist description', public: false },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(PlaylistObjectSchema),
})

export const getBrowseFeaturedPlaylistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locale: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The desired language, consisting of an [ISO 639-1](http://en.wikipedia.org/wiki/ISO_639-1) language code and an [ISO 3166-1 alpha-2 country code](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2), joined by an underscore. For example: `es_MX`, meaning &quot;Spanish (Mexico)&quot;. Provide this parameter if you want the category strings returned in a particular language.<br/> _**Note**: if `locale` is not supplied, or if the specified language is not available, the category strings returned will be in the Spotify default language (American English)._\n',
          jsonSchemaExamples: ['sv_SE'],
        }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
          jsonSchemaExamples: [10],
        }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
          jsonSchemaExamples: [5],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagingFeaturedPlaylistObjectSchema),
})

export const getBrowseCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locale: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The desired language, consisting of an [ISO 639-1](http://en.wikipedia.org/wiki/ISO_639-1) language code and an [ISO 3166-1 alpha-2 country code](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2), joined by an underscore. For example: `es_MX`, meaning &quot;Spanish (Mexico)&quot;. Provide this parameter if you want the category strings returned in a particular language.<br/> _**Note**: if `locale` is not supplied, or if the specified language is not available, the category strings returned will be in the Spotify default language (American English)._\n',
          jsonSchemaExamples: ['sv_SE'],
        }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
          jsonSchemaExamples: [10],
        }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
          jsonSchemaExamples: [5],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      categories: (() => {
        const M0 = PagingObjectSchema
        const M1 = Schema.Struct({ items: Schema.optionalKey(Schema.Array(CategoryObjectSchema)) })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    }),
  ),
})

export const getBrowseCategoriesCategoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      category_id: Schema.String.annotate({
        description:
          'The [Spotify category ID](/documentation/web-api/concepts/spotify-uris-ids) for the category.\n',
        jsonSchemaExamples: ['dinner'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locale: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The desired language, consisting of an [ISO 639-1](http://en.wikipedia.org/wiki/ISO_639-1) language code and an [ISO 3166-1 alpha-2 country code](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2), joined by an underscore. For example: `es_MX`, meaning &quot;Spanish (Mexico)&quot;. Provide this parameter if you want the category strings returned in a particular language.<br/> _**Note**: if `locale` is not supplied, or if the specified language is not available, the category strings returned will be in the Spotify default language (American English)._\n',
          jsonSchemaExamples: ['sv_SE'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CategoryObjectSchema),
})

export const getBrowseCategoriesCategoryIdPlaylistsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      category_id: Schema.String.annotate({
        description:
          'The [Spotify category ID](/documentation/web-api/concepts/spotify-uris-ids) for the category.\n',
        jsonSchemaExamples: ['dinner'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
          jsonSchemaExamples: [10],
        }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
          jsonSchemaExamples: [5],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagingFeaturedPlaylistObjectSchema),
})

export const getBrowseNewReleasesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
          jsonSchemaExamples: [10],
        }),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
          jsonSchemaExamples: [5],
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ albums: PagingSimplifiedAlbumObjectSchema })),
})

export const getAudioFeaturesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.String.annotate({
        description:
          'A comma-separated list of the [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids)\nfor the tracks. Maximum: 100 IDs.\n',
        jsonSchemaExamples: [
          '7ouMYWpwJ422jRcDASZB7P,4VqPOruhp5EdPBeR92t6lQ,2takcwOaAZWiXQijPHIx7B',
        ],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ audio_features: Schema.Array(AudioFeaturesObjectSchema) }),
  ),
})

export const getAudioFeaturesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids) for the track.\n',
        jsonSchemaExamples: ['11dFghVXANMlKmJXsNCbNl'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AudioFeaturesObjectSchema),
})

export const getAudioAnalysisIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description:
          'The [Spotify ID](/documentation/web-api/concepts/spotify-uris-ids)\nfor the track.\n',
        jsonSchemaExamples: ['11dFghVXANMlKmJXsNCbNl'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AudioAnalysisObjectSchema),
})

export const getRecommendationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({
          description:
            'The target size of the list of recommended tracks. For seeds with unusually small pools or when highly restrictive filtering is applied, it may be impossible to generate the requested number of recommended tracks. Debugging information for such cases is available in the response. Default: 20\\. Minimum: 1\\. Maximum: 100.\n',
          jsonSchemaExamples: [10],
        }),
      market: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/account/overview/).\n',
          jsonSchemaExamples: ['ES'],
        }),
      ),
      seed_artists: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A comma separated list of [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for seed artists.  Up to 5 seed values may be provided in any combination of `seed_artists`, `seed_tracks` and `seed_genres`.<br/> _**Note**: only required if `seed_genres` and `seed_tracks` are not set_.\n',
          jsonSchemaExamples: ['4NHQUGzhtTLFvgF5SZesLK'],
        }),
      ),
      seed_genres: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A comma separated list of any genres in the set of [available genre seeds](/documentation/web-api/reference/get-recommendation-genres). Up to 5 seed values may be provided in any combination of `seed_artists`, `seed_tracks` and `seed_genres`.<br/> _**Note**: only required if `seed_artists` and `seed_tracks` are not set_.\n',
          jsonSchemaExamples: ['classical,country'],
        }),
      ),
      seed_tracks: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A comma separated list of [Spotify IDs](/documentation/web-api/concepts/spotify-uris-ids) for a seed track.  Up to 5 seed values may be provided in any combination of `seed_artists`, `seed_tracks` and `seed_genres`.<br/> _**Note**: only required if `seed_artists` and `seed_genres` are not set_.\n',
          jsonSchemaExamples: ['0c6xIDDpzE81m2q797ordA'],
        }),
      ),
      min_acousticness: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
          }),
      ),
      max_acousticness: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
          }),
      ),
      target_acousticness: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
          }),
      ),
      min_danceability: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
          }),
      ),
      max_danceability: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
          }),
      ),
      target_danceability: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
          }),
      ),
      min_duration_ms: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
          }),
      ),
      max_duration_ms: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
          }),
      ),
      target_duration_ms: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Target duration of the track (ms)' }),
      ),
      min_energy: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
          }),
      ),
      max_energy: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
          }),
      ),
      target_energy: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
          }),
      ),
      min_instrumentalness: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
          }),
      ),
      max_instrumentalness: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
          }),
      ),
      target_instrumentalness: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
          }),
      ),
      min_key: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(11))
          .annotate({
            description:
              'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
          }),
      ),
      max_key: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(11))
          .annotate({
            description:
              'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
          }),
      ),
      target_key: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(11))
          .annotate({
            description:
              'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
          }),
      ),
      min_liveness: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
          }),
      ),
      max_liveness: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
          }),
      ),
      target_liveness: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
          }),
      ),
      min_loudness: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({
            description:
              'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
          }),
      ),
      max_loudness: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({
            description:
              'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
          }),
      ),
      target_loudness: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({
            description:
              'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
          }),
      ),
      min_mode: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
          }),
      ),
      max_mode: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
          }),
      ),
      target_mode: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
          }),
      ),
      min_popularity: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100))
          .annotate({
            description:
              'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
          }),
      ),
      max_popularity: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100))
          .annotate({
            description:
              'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
          }),
      ),
      target_popularity: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100))
          .annotate({
            description:
              'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
          }),
      ),
      min_speechiness: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
          }),
      ),
      max_speechiness: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
          }),
      ),
      target_speechiness: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
          }),
      ),
      min_tempo: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({
            description:
              'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
          }),
      ),
      max_tempo: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({
            description:
              'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
          }),
      ),
      target_tempo: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ description: 'Target tempo (BPM)' }),
      ),
      min_time_signature: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(11))
          .annotate({
            description:
              'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
          }),
      ),
      max_time_signature: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
          }),
      ),
      target_time_signature: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
          }),
      ),
      min_valence: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
          }),
      ),
      max_valence: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
          }),
      ),
      target_valence: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1))
          .annotate({
            description:
              'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RecommendationsObjectSchema),
})

export const getRecommendationsAvailableGenreSeedsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      genres: Schema.Array(Schema.String).annotate({
        jsonSchemaExamples: [['alternative', 'samba']],
      }),
    }),
  ),
})

export const getMarketsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      markets: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['CA', 'BR', 'IT']] }),
      ),
    }),
  ),
})
