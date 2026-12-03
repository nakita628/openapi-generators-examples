import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccessTokenDetailsSchema = Schema.Struct({
  client_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Client ID that is associated with the user' }),
  ),
  contributor_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contributor ID that is associated with the user' }),
  ),
  customer_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Customer ID that is associated with the user' }),
  ),
  expires_in: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Number of seconds until the access token expires; no expiration if this value is null',
    }),
  ),
  organization_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Organization ID that is associated with the user' }),
  ),
  realm: Schema.optionalKey(
    Schema.Literals(['customer', 'contributor']).annotate({ description: 'Type of access token' }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Scopes that this access token provides when used as authentication',
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'User ID that is associated with the user' }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'User name that is associated with the user' }),
  ),
}).annotate({
  description: 'Access token details that are currently associated with this user',
  jsonSchemaExamples: [
    {
      client_id: 'c456b-26230-fa8ed-d19ab-05ce2-bf0aa',
      customer_id: '123456789',
      expires_in: 3600,
      realm: 'customer',
      scopes: [
        'collections.edit',
        'collections.view',
        'licenses.create',
        'licenses.view',
        'purchases.view',
        'user.view',
      ],
      user_id: '123456789',
      username: 'jdoe',
    },
  ],
})

export type AccessTokenDetails = Schema.Schema.Type<typeof AccessTokenDetailsSchema>

export const AlbumSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The album ID' }),
    title: Schema.String.annotate({ description: 'The album title' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'title'].includes(key))),
  )
  .annotate({
    description: 'Album metadata',
    jsonSchemaExamples: [{ id: '1234567', title: 'Happy Music' }],
  })

export type Album = Schema.Schema.Type<typeof AlbumSchema>

export const AllotmentSchema = Schema.Struct({
  downloads_left: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of credits remaining in the subscription',
    }),
  ),
  downloads_limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of credits available to this subscription',
    }),
  ),
  end_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the subscription ends' }),
  ),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the subscription started' }),
  ),
}).annotate({
  description: 'An allotment of credits as part of a subscription',
  jsonSchemaExamples: [
    {
      downloads_left: 5,
      downloads_limit: 10,
      end_time: '2020-05-29T12:10:22-05:00',
      start_time: '2020-05-29T12:10:22-05:00',
    },
  ],
})

export type Allotment = Schema.Schema.Type<typeof AllotmentSchema>

export const ArtistSchema = Schema.Struct({
  name: Schema.String.annotate({ description: "The artist's name" }),
}).annotate({
  description: 'Metadata about the artist that created the media',
  jsonSchemaExamples: [{ name: 'The Happy Tunes Band' }],
})

export type Artist = Schema.Schema.Type<typeof ArtistSchema>

export const AudioAssetDetailsSchema = Schema.Struct({
  file_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'File size of the track' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'URL the track is available at' })),
}).annotate({
  description: 'Information about a file that is part of an audio asset',
  jsonSchemaExamples: [
    {
      file_size: 4453197,
      url: 'https://ak.picdn.net/shutterstock/audio/442583/preview/preview.mp3',
    },
  ],
})

export type AudioAssetDetails = Schema.Schema.Type<typeof AudioAssetDetailsSchema>

export const ShortsLoopsStemsSchema = Schema.Struct({
  loops: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Struct({ url: Schema.optionalKey(Schema.String) })),
  ),
  shorts: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Struct({ url: Schema.optionalKey(Schema.String) })),
  ),
  stems: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Struct({ url: Schema.optionalKey(Schema.String) })),
  ),
}).annotate({
  description: 'Links for Shorts, Loops and Stems previews',
  jsonSchemaExamples: [
    {
      loops: {
        loop_preview_1: {
          url: 'http://picdn.shuttercorp.net/shutterstock/audio/464947/loop_preview_1/loop_preview_1.mp3',
        },
        loop_preview_2: {
          url: 'http://picdn.shuttercorp.net/shutterstock/audio/464947/loop_preview_2/loop_preview_2.mp3',
        },
      },
      shorts: {
        short_preview_1: {
          url: 'http://picdn.shuttercorp.net/shutterstock/audio/464947/short_preview_1/short_preview_1.mp3',
        },
        short_preview_2: {
          url: 'http://picdn.shuttercorp.net/shutterstock/audio/464947/short_preview_2/short_preview_2.mp3',
        },
      },
      stems: {
        stem_preview_1: {
          url: 'http://picdn.shuttercorp.net/shutterstock/audio/464947/stem_preview_1/stem_preview_1.mp3',
        },
        stem_preview_2: {
          url: 'http://picdn.shuttercorp.net/shutterstock/audio/464947/stem_preview_1/stem_preview_1.mp3',
        },
      },
    },
  ],
})

export type ShortsLoopsStems = Schema.Schema.Type<typeof ShortsLoopsStemsSchema>

export const AudioAssetsSchema = Schema.Struct({
  album_art: Schema.optionalKey(AudioAssetDetailsSchema),
  clean_audio: Schema.optionalKey(AudioAssetDetailsSchema),
  original_audio: Schema.optionalKey(AudioAssetDetailsSchema),
  preview_mp3: Schema.optionalKey(AudioAssetDetailsSchema),
  preview_ogg: Schema.optionalKey(AudioAssetDetailsSchema),
  shorts_loops_stems: Schema.optionalKey(ShortsLoopsStemsSchema),
  waveform: Schema.optionalKey(AudioAssetDetailsSchema),
}).annotate({
  description: 'Files that are available as part of an audio asset',
  jsonSchemaExamples: [
    {
      clean_audio: { file_size: 35188408 },
      preview_mp3: {
        file_size: 4400203,
        url: 'https://ak.picdn.net/shutterstock/audio/442583/preview/preview.mp3',
      },
      preview_ogg: {
        file_size: 4453197,
        url: 'https://ak.picdn.net/shutterstock/audio/442583/preview/preview.ogg',
      },
      waveform: {
        file_size: 18778,
        url: 'https://ak.picdn.net/shutterstock/audio/442583/waveform/waveform.png',
      },
    },
  ],
})

export type AudioAssets = Schema.Schema.Type<typeof AudioAssetsSchema>

export const ContributorSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'ID of the contributor' }),
}).annotate({
  description: 'Information about a contributor',
  jsonSchemaExamples: [{ id: '12345678' }],
})

export type Contributor = Schema.Schema.Type<typeof ContributorSchema>

export const ModelReleaseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the model or property release' }),
  ),
}).annotate({
  description: 'Model and property release metadata',
  jsonSchemaExamples: [{ id: '123456789' }],
})

export type ModelRelease = Schema.Schema.Type<typeof ModelReleaseSchema>

export const AudioSchema = Schema.Struct({
  added_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date this track was added to the Shutterstock library' }),
  ),
  affiliate_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Affiliate referral link; appears only for registered affiliate partners',
    }),
  ),
  album: Schema.optionalKey(AlbumSchema),
  artists: Schema.optionalKey(
    Schema.Array(ArtistSchema).annotate({ description: 'List of artists' }),
  ),
  assets: Schema.optionalKey(AudioAssetsSchema),
  bpm: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'BPM (beats per minute) of this track',
    }),
  ),
  contributor: ContributorSchema,
  deleted_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of this track' }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Duration of this track in seconds' }),
  ),
  genres: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'Genre that is associated with this track' }),
    ).annotate({ description: 'List of all genres for this track' }),
  ),
  id: Schema.String.annotate({ description: 'Shutterstock ID of this track' }),
  instruments: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'Instrument that appears in this track' }),
    ).annotate({ description: 'List of all instruments that appear in this track' }),
  ),
  is_adult: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not this track contains adult content' }),
  ),
  is_instrumental: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not this track is purely instrumental (lacking lyrics)',
    }),
  ),
  isrc: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  keywords: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Keyword for this track' })).annotate({
      description: 'List of all keywords for this track',
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({ description: "Language of this track's lyrics" }),
  ),
  lyrics: Schema.optionalKey(Schema.String.annotate({ description: 'Lyrics of this track' })),
  media_type: Schema.String.annotate({
    description: 'Media type of this track; should always be "audio"',
  }),
  model_releases: Schema.optionalKey(
    Schema.Array(ModelReleaseSchema).annotate({
      description: 'List of all model releases for this track',
    }),
  ),
  moods: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Mood of this track' })).annotate({
      description: 'List of all moods of this track',
    }),
  ),
  published_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time this track was published' }),
  ),
  recording_version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Recording version of this track' }),
  ),
  releases: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Release of this track' })).annotate({
      description: 'List of all releases of this track',
    }),
  ),
  similar_artists: Schema.optionalKey(
    Schema.Array(ArtistSchema).annotate({
      description: 'List of all similar artists of this track',
    }),
  ),
  submitted_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time this track was submitted' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of this track' })),
  updated_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time this track was last updated' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  vocal_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Vocal description of this track' }),
  ),
}).annotate({
  description: 'Audio metadata',
  jsonSchemaExamples: [
    {
      added_date: '2016-08-16',
      artists: [{ name: 'Klimenko Music' }],
      assets: {
        clean_audio: { file_size: 35188408 },
        preview_mp3: {
          file_size: 4400203,
          url: 'https://ak.picdn.net/shutterstock/audio/442583/preview/preview.mp3',
        },
        preview_ogg: {
          file_size: 4453197,
          url: 'https://ak.picdn.net/shutterstock/audio/442583/preview/preview.ogg',
        },
        waveform: {
          file_size: 18778,
          url: 'https://ak.picdn.net/shutterstock/audio/442583/waveform/waveform.png',
        },
      },
      bpm: 110,
      contributor: { id: '2847971' },
      description:
        'Pulsing and feel-good, featuring soaring synthesizer, groovy synth bass drums and synth drums that create a euphoric, upbeat mood.',
      duration: 183,
      genres: ['Dance/Electronic', 'Electro Pop', 'Pop/Rock'],
      id: '442583',
      instruments: ['Piano', 'Synth bass', 'Synth drums', 'Synthesizer'],
      is_adult: false,
      is_instrumental: true,
      isrc: '',
      keywords: [
        'celebratory',
        'chic',
        'euphoric',
        'good times',
        'hip',
        'optimistic',
        'party',
        'soaring',
        'upbeat',
      ],
      language: 'en',
      lyrics: '',
      media_type: 'audio',
      moods: [
        'Bright',
        'Confident',
        'Fun',
        'Happy',
        'Inspiring',
        'Optimistic',
        'Playful',
        'Sophisticated',
        'Stylish',
        'Uplifting',
      ],
      published_time: '2016-08-16T14:30:03-04:00',
      recording_version: '',
      releases: [],
      similar_artists: [],
      title: 'Another Tomorrow',
      updated_time: '2016-08-18T17:59:33-04:00',
      url: '',
      vocal_description: '',
    },
  ],
})

export type Audio = Schema.Schema.Type<typeof AudioSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String.annotate({ description: 'The error code of this error' })),
  data: Schema.optionalKey(
    Schema.String.annotate({ description: 'Debugging information about the error' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'A list of items that produced the error',
    }),
  ),
  message: Schema.String.annotate({ description: 'Specific details about this error' }),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal code reference to the source of the error' }),
  ),
}).annotate({
  description: 'Error object',
  jsonSchemaExamples: [
    {
      code: 'VALIDATION_INVALID_TYPE',
      data: "'10'",
      message: 'Invalid type: string should be integer',
      path: '$.query.page',
    },
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const AudioDataListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(AudioSchema).annotate({ description: 'Tracks' })),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Error list; appears only if there was an error',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Server-generated message, if any' }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page that is returned' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total count of all results across all pages',
    }),
  ),
}).annotate({
  description: 'List of tracks',
  jsonSchemaExamples: [
    {
      data: [
        {
          added_date: '2016-04-12',
          artists: [{ name: 'Fin Productions' }],
          assets: {
            clean_audio: { file_size: 30760372 },
            preview_mp3: {
              file_size: 3846606,
              url: 'https://ak.picdn.net/shutterstock/audio/434750/preview/preview.mp3',
            },
            preview_ogg: {
              file_size: 4402608,
              url: 'https://ak.picdn.net/shutterstock/audio/434750/preview/preview.ogg',
            },
            waveform: {
              file_size: 19822,
              url: 'https://ak.picdn.net/shutterstock/audio/434750/waveform/waveform.png',
            },
          },
          bpm: 100,
          contributor: { id: '2847971' },
          description:
            'Pulsing and feel-good, featuring slick electric guitar, synthesizer, bass, electronic drum pads and drums that create a positive, celebratory mood.',
          duration: 160,
          genres: ['Dance/Electronic', 'Electro Pop', 'Pop/Rock'],
          id: '434750',
          instruments: ['Bass', 'Drums', 'Electric guitar', 'Pads', 'Percussion', 'Synthesizer'],
          is_adult: false,
          is_instrumental: true,
          isrc: '',
          keywords: [
            'breezy',
            'celebration',
            'festive',
            'good times',
            'hopeful',
            'optimistic',
            'party',
            'positive',
            'reflective',
          ],
          language: 'en',
          lyrics: '',
          media_type: 'audio',
          moods: [
            'Bright',
            'Confident',
            'Fun',
            'Happy',
            'Inspiring',
            'Optimistic',
            'Playful',
            'Sophisticated',
            'Stylish',
            'Uplifting',
          ],
          published_time: '2016-04-12T17:45:29-04:00',
          recording_version: '',
          releases: [],
          similar_artists: [],
          title: 'Fresh Love',
          updated_time: '2016-08-18T18:03:11-04:00',
          vocal_description: '',
        },
      ],
    },
  ],
})

export type AudioDataList = Schema.Schema.Type<typeof AudioDataListSchema>

export const AudioRendersFilesListSchema = Schema.Struct({
  bits_sample: Schema.Number.annotate({
    description: 'The bit depth of the audio files in bits/sample',
  }),
  content_type: Schema.String.annotate({ description: 'The content-type of the file' }),
  download_url: Schema.String.annotate({
    description:
      'The internet-accessible URL from which the file can be downloaded. Any redirects encountered when using this URL must be followed',
  }),
  filename: Schema.String.annotate({
    description:
      'The user-specified file name suggestion from the render request; this file name becomes the filename property of the Content-Disposition header when the user downloads the rendered audio file',
  }),
  frequency_hz: Schema.Number.annotate({
    description: 'The Sample rate of the audio files in Hertz (Hz)',
  }),
  kbits_second: Schema.Number.annotate({
    description: 'The data rate of the audio files in kilobits/second',
  }),
  size_bytes: Schema.Number.annotate({ description: 'Size of the file in bytes' }),
  tracks: Schema.Array(Schema.String).annotate({
    description: 'An array of track names included in the file',
  }),
}).annotate({
  description: 'Files associated with the render',
  jsonSchemaExamples: [
    {
      bits_sample: 16,
      content_type: 'audio/mp3',
      download_url:
        'https://s3.amazonaws.com/prod-amper-inferno-ephemeral/renders/2021/07/13/amper-api-QwAgKqXQAzr622KuXYZ25C9WRH3a/0.mp3',
      filename: 'My_audio_ai.mp3',
      frequency_hz: 44100,
      kbits_second: 192,
      size_bytes: 481556,
      tracks: ['master'],
    },
  ],
})

export type AudioRendersFilesList = Schema.Schema.Type<typeof AudioRendersFilesListSchema>

export const AudioRenderTimelineSpanInstrumentGroupStatusSchema = Schema.Struct({
  beat: Schema.Number.annotate({
    description: 'The beat, relative to the span, at which the status begins',
  }),
  status: Schema.Literals(['active', 'inactive']).annotate({
    description: 'Whether the instrument is playing or not',
  }),
}).annotate({
  description: 'The status of an instrument at a specific beat',
  jsonSchemaExamples: [{ beat: 12, status: 'active' }],
})

export type AudioRenderTimelineSpanInstrumentGroupStatus = Schema.Schema.Type<
  typeof AudioRenderTimelineSpanInstrumentGroupStatusSchema
>

export const AudioRenderTimelineSpanInstrumentGroupSchema = Schema.Struct({
  instrument_group: Schema.String.annotate({ description: 'The instrument ID' }),
  statuses: Schema.optionalKey(
    Schema.Array(AudioRenderTimelineSpanInstrumentGroupStatusSchema).annotate({
      description: 'An array of status objects',
    }),
  ),
}).annotate({
  description: 'An instrument and the status objects that specify when that instrument plays',
  jsonSchemaExamples: [
    { instrument_group: 'bright_roomy_kit', statuses: [{ beat: 12, status: 'active' }] },
  ],
})

export type AudioRenderTimelineSpanInstrumentGroup = Schema.Schema.Type<
  typeof AudioRenderTimelineSpanInstrumentGroupSchema
>

export const AudioRenderTimelineSpanRegionSchema = Schema.Struct({
  beat: Schema.Number.check(Schema.isInt()).annotate({
    description: "The beat, relative to the span, at which the region object's music begins",
  }),
  descriptor: Schema.String.annotate({
    description: 'The descriptor ID needed to compose the music',
  }),
  end_type: Schema.optionalKey(
    Schema.Struct({
      beat: Schema.Number.annotate({
        description:
          'The beat, relative to the start of the active region, at which the end_type begins; in other words, the ending starts on this beat of the region',
      }),
      event: Schema.Literals(['ending', 'transition']).annotate({
        description: 'The type of event',
      }),
      type: Schema.Literals(['ringout', 'cut']).annotate({
        description:
          'The specific action to perform; if the event type is "ending" then this must be "ringout" and if event type is "transition" this must be "cut"',
      }),
    }).annotate({ description: 'A high-level description of how a region ends' }),
  ),
  id: Schema.Number.annotate({
    description: 'An identifier which must be unique within the parent span',
  }),
  key: Schema.optionalKey(
    Schema.Struct({
      tonic_accidental: Schema.optionalKey(
        Schema.Literals(['double flat', 'flat', 'natural', 'sharp', 'double sharp']).annotate({
          description:
            'A text representation of the accidental; if this field is specified, the tonic_note field should also be specified',
        }),
      ),
      tonic_note: Schema.optionalKey(
        Schema.Literals(['c', 'd', 'e', 'f', 'g', 'a', 'b']).annotate({
          description:
            'A text representation of the musical note; if this field is specified, the tonic_accidental field should also be specified',
        }),
      ),
      tonic_quality: Schema.optionalKey(
        Schema.Literals([
          'major',
          'natural_minor',
          'harmonic_minor',
          'melodic_minor',
          'ionian',
          'dorian',
          'phrygian',
          'lydian',
          'mixolydian',
          'aeolian',
          'locrian',
        ]).annotate({
          description:
            'The scale quality; if this field is not specified, the API selects the quality automatically',
          jsonSchemaExamples: ['major'],
        }),
      ),
    }).annotate({ description: 'The key signature active at the beginning of the region' }),
  ),
  region: Schema.Literals(['music', 'silence']).annotate({ description: 'The type of region' }),
}).annotate({
  description: 'A period of music or silence, measured in beats',
  jsonSchemaExamples: [
    {
      beat: 12,
      descriptor: 'cinematic_minimal_tense',
      end_type: { beat: 24, event: 'ending', type: 'ringout' },
      id: 222,
      key: { tonic_note: 'c', tonic_quality: 'major' },
      region: 'music',
    },
  ],
})

export type AudioRenderTimelineSpanRegion = Schema.Schema.Type<
  typeof AudioRenderTimelineSpanRegionSchema
>

export const AudioRenderTimelineSpanTempoChangesSchema = Schema.Struct({
  tempo: Schema.Number.annotate({
    description: 'The tempo, in beats per minute, active at this time',
  }),
  time: Schema.Number.annotate({ description: 'The time, in seconds, at which the tempo exists' }),
}).annotate({
  description:
    'An inflection point in a tempo curve; the API creates the overall tempo by using a linear interpolation of the time between each tempo change',
  jsonSchemaExamples: [{ tempo: 86, time: 5 }],
})

export type AudioRenderTimelineSpanTempoChanges = Schema.Schema.Type<
  typeof AudioRenderTimelineSpanTempoChangesSchema
>

export const AudioRenderTimelineSpanSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'An identifier which must be unique within the parent span',
    }),
  ),
  instrument_groups: Schema.optionalKey(
    Schema.Array(AudioRenderTimelineSpanInstrumentGroupSchema).annotate({
      description: 'An array of instrument_group objects that are used in this span',
    }),
  ),
  regions: Schema.optionalKey(
    Schema.Array(AudioRenderTimelineSpanRegionSchema).annotate({
      description: 'An array of region objects within the span',
    }),
  ),
  span_type: Schema.Literals(['metered', 'unmetered']).annotate({
    description:
      'Type of span; metered spans represent a pariod of time with music, and unmetered spans denote the end of the prior metered span',
  }),
  tempo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The tempo, in beats per minute, at the start of the span; if not provided, the API selects a random tempo',
    }),
  ),
  tempo_changes: Schema.optionalKey(
    Schema.Array(AudioRenderTimelineSpanTempoChangesSchema).annotate({
      description:
        'Two or more inflection points in a tempo curve; the API creates a smoothly changing tempo by using a linear interpolation of the time between each tempo change',
    }),
  ),
  time: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The absolute time, in seconds, at which the span starts',
  }),
}).annotate({
  description: 'The beginning of a non-overlapping period of absolute time',
  jsonSchemaExamples: [
    {
      id: 111,
      regions: [
        {
          beat: 12,
          descriptor: 'cinematic_minimal_tense',
          end_type: { beat: 24, event: 'ending', type: 'ringout' },
          id: 222,
          key: { tonic_note: 'c', tonic_quality: 'major' },
          region: 'music',
        },
      ],
      span_type: 'metered',
      tempo: 76,
      time: 0,
    },
  ],
})

export type AudioRenderTimelineSpan = Schema.Schema.Type<typeof AudioRenderTimelineSpanSchema>

export const AudioRenderTimelineSchema = Schema.Struct({
  spans: Schema.optionalKey(
    Schema.Array(AudioRenderTimelineSpanSchema).annotate({
      description: 'A span object that represents the beginning of a period of absolute time',
    }),
  ),
}).annotate({
  description:
    'A timeline object that represents either a request for music to be created or an entire music composition',
  jsonSchemaExamples: [
    {
      spans: [
        {
          id: 123456,
          instrument_groups: [
            { instrument_group: 'The instrument ID', statuses: [{ beat: 12, status: 'active' }] },
          ],
          regions: [
            {
              beat: 12,
              descriptor: 'The descriptor ID needed to compose the music',
              end_type: { beat: 12, event: 'ending', type: 'ringout' },
              id: 123456,
              key: { tonic_accidental: 'double flat', tonic_note: 'c', tonic_quality: 'major' },
              region: 'music',
            },
          ],
          span_type: 'metered',
          tempo: 12345,
          tempo_changes: [{ tempo: 12345, time: 5 }],
          time: 5,
        },
      ],
    },
  ],
})

export type AudioRenderTimeline = Schema.Schema.Type<typeof AudioRenderTimelineSchema>

export const AudioRenderResultSchema = Schema.Struct({
  created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time the render was submitted to the API' }),
  ),
  files: Schema.optionalKey(
    Schema.Array(AudioRendersFilesListSchema).annotate({
      description: 'The files associated with the render',
    }),
  ),
  id: Schema.String.annotate({ description: 'The alphanumeric ID of the simple render' }),
  preset: Schema.optionalKey(
    Schema.Literals(['MASTER_MP3', 'MASTER_WAV', 'STEMS_WAV']).annotate({
      description: 'The file format preset',
    }),
  ),
  progress_percent: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The current progress of the render as a percentage',
    }),
  ),
  status: Schema.Literals([
    'WAITING_COMPOSE',
    'RUNNING_COMPOSE',
    'WAITING_RENDER',
    'RUNNING_RENDER',
    'CREATED',
    'FAILED_CREATE',
  ]).annotate({ description: 'A coarse progress indicator' }),
  timeline: AudioRenderTimelineSchema,
  updated_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time that the audio output was uploaded' }),
  ),
}).annotate({
  description: 'The output of an audio render in WAV or MP3 format',
  jsonSchemaExamples: [
    {
      created_date: '2021-07-13T16:19:30-04:00',
      files: [],
      id: '2yZp13IhLqnjfh2KquDTOHUHzTiP',
      preset: 'MASTER_MP3',
      progress_percent: 0,
      status: 'WAITING_COMPOSE',
      timeline: {},
      updated_date: '2021-07-13T16:19:30-04:00',
    },
  ],
})

export type AudioRenderResult = Schema.Schema.Type<typeof AudioRenderResultSchema>

export const AudioRendersListResultsSchema = Schema.Struct({
  audio_renders: Schema.Array(AudioRenderResultSchema).annotate({
    description: 'Audio render results',
  }),
}).annotate({
  description: 'Audio render data',
  jsonSchemaExamples: [
    {
      audio_renders: [
        {
          created_date: '2021-07-13T16:19:30-04:00',
          files: [],
          id: '2yZp13IhLqnjfh2KquDTOHUHzTiP',
          preset: 'MASTER_MP3',
          progress_percent: 20,
          status: 'WAITING_COMPOSE',
          timeline: {},
          updated_date: '2021-07-13T16:19:30-04:00',
        },
        {
          created_date: '2021-07-12T16:39:59-04:00',
          files: [
            {
              bits_sample: 16,
              content_type: 'audio/mp3',
              download_url:
                'https://s3.amazonaws.com/prod-amper-inferno-ephemeral/renders/2021/07/13/amper-api-QwAgKqXQAzr622KuXYZ25C9WRH3a/0.mp3',
              filename: 'My_audio_ai.mp3',
              frequency_hz: 44100,
              kbits_second: 192,
              size_bytes: 481556,
              tracks: ['master'],
            },
            {
              bits_sample: 0,
              content_type: 'application/vnd.amper.waveform+json',
              download_url:
                'https://s3.amazonaws.com/prod-amper-inferno-ephemeral/renders/2021/07/13/amper-api-QwAgKqXQAzr622KuXYZ25C9WRH3a/1.json',
              filename: 'render.json',
              frequency_hz: 42,
              kbits_second: 0,
              size_bytes: 4420,
              tracks: ['master'],
            },
          ],
          id: 'QwAgKqXQAzr622KuXYZ25C9WRH3a',
          preset: 'MASTER_MP3',
          progress_percent: 100,
          status: 'CREATED',
          timeline: {},
          updated_date: '2021-07-12T16:46:26-04:00',
        },
      ],
    },
  ],
})

export type AudioRendersListResults = Schema.Schema.Type<typeof AudioRendersListResultsSchema>

export const AudioSearchResultsSchema = Schema.Struct({
  data: Schema.Array(AudioSchema).annotate({ description: 'List of tracks' }),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Server-generated message, if any' }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page that is returned' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
  search_id: Schema.String.annotate({ description: 'ID of the search' }),
  total_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total count of all results across all pages',
  }),
}).annotate({
  description: 'Audio search results',
  jsonSchemaExamples: [
    {
      data: [
        {
          added_date: '2016-08-16',
          artists: [{ name: 'Klimenko Music' }],
          assets: {
            clean_audio: { file_size: 35188408 },
            preview_mp3: {
              file_size: 4400203,
              url: 'https://ak.picdn.net/shutterstock/audio/442583/preview/preview.mp3',
            },
            preview_ogg: {
              file_size: 4453197,
              url: 'https://ak.picdn.net/shutterstock/audio/442583/preview/preview.ogg',
            },
            waveform: {
              file_size: 18778,
              url: 'https://ak.picdn.net/shutterstock/audio/442583/waveform/waveform.png',
            },
          },
          bpm: 110,
          contributor: { id: '2847971' },
          description:
            'Pulsing and feel-good, featuring soaring synthesizer, groovy synth bass drums and synth drums that create a euphoric, upbeat mood.',
          duration: 183,
          genres: ['Dance/Electronic', 'Electro Pop', 'Pop/Rock'],
          id: '442583',
          instruments: ['Piano', 'Synth bass', 'Synth drums', 'Synthesizer'],
          is_adult: false,
          is_instrumental: true,
          isrc: '',
          keywords: [
            'celebratory',
            'chic',
            'euphoric',
            'good times',
            'hip',
            'optimistic',
            'party',
            'soaring',
            'upbeat',
          ],
          language: 'en',
          lyrics: '',
          media_type: 'audio',
          moods: [
            'Bright',
            'Confident',
            'Fun',
            'Happy',
            'Inspiring',
            'Optimistic',
            'Playful',
            'Sophisticated',
            'Stylish',
            'Uplifting',
          ],
          published_time: '2016-08-16T14:30:03-04:00',
          recording_version: '',
          releases: [],
          similar_artists: [],
          title: 'Another Tomorrow',
          updated_time: '2016-08-18T17:59:33-04:00',
          url: '',
          vocal_description: '',
        },
      ],
      page: 1,
      per_page: 5,
      search_id: '749090bb-2967-4a20-b22e-c800dc845e10',
      total_count: 123455,
    },
  ],
})

export type AudioSearchResults = Schema.Schema.Type<typeof AudioSearchResultsSchema>

export const AudioUrlSchema = Schema.Struct({
  shorts_loops_stems: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL that can be used to download the .zip file containing shorts, loops, and stems',
    }),
  ),
  url: Schema.String.annotate({
    description: 'URL that can be used to download the unwatermarked, licensed asset',
  }),
}).annotate({
  description: 'Audio License URL object',
  jsonSchemaExamples: [{ $ref: '#/components/schemas/Url/example' }],
})

export type AudioUrl = Schema.Schema.Type<typeof AudioUrlSchema>

export const AuthorizeResponseSchema = Schema.String.annotate({
  description: "HTML redirect URL that contains the application authorization 'code'",
  jsonSchemaExamples: [
    'Moved temporarily. Redirecting to https://accounts.shutterstock.com/login?next=%2Foauth%2Fauthorize%3Fresponse_type%3Dcode%26state%3D1539619928633%26scope%3Dlicenses.create%20licenses.view%20purchases.view%26client_id%3D6d097450b209c6dcd859%26redirect_uri%3Dhttp%3A%2F%2Flocalhost%3A3000%2Fmyapp%2Fauth%2Fcallback%26realm%3Dcustomer',
  ],
})

export type AuthorizeResponse = Schema.Schema.Type<typeof AuthorizeResponseSchema>

export const BandsSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the band' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the band' })),
}).annotate({
  description: 'A band that can be used to generate music',
  jsonSchemaExamples: [{ id: '1234567', name: 'The Happy Tunes Band' }],
})

export type Bands = Schema.Schema.Type<typeof BandsSchema>

export const LanguageSchema = Schema.Literals([
  'ar',
  'bg',
  'bn',
  'cs',
  'da',
  'de',
  'el',
  'en',
  'es',
  'fi',
  'fr',
  'gu',
  'he',
  'hi',
  'hr',
  'hu',
  'id',
  'it',
  'ja',
  'kn',
  'ko',
  'ml',
  'mr',
  'nb',
  'nl',
  'or',
  'pl',
  'pt',
  'ro',
  'ru',
  'sk',
  'sl',
  'sv',
  'ta',
  'te',
  'th',
  'tr',
  'uk',
  'ur',
  'vi',
  'zh',
  'zh-Hant',
]).annotate({ description: 'Language code', jsonSchemaExamples: ['cs'] })

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const SearchImageSchema = Schema.Struct({
  added_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Show images added on the specified date' }),
  ),
  added_date_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Show images added before the specified date' }),
  ),
  added_date_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Show images added on or after the specified date' }),
  ),
  aspect_ratio: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Show images with the specified aspect ratio, using a positive decimal of the width divided by the height, such as 1.7778 for a 16:9 image',
    }),
  ),
  aspect_ratio_max: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'Show images with the specified aspect ratio or lower, using a positive decimal of the width divided by the height, such as 1.7778 for a 16:9 image',
    }),
  ),
  aspect_ratio_min: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'Show images with the specified aspect ratio or higher, using a positive decimal of the width divided by the height, such as 1.7778 for a 16:9 image',
    }),
  ),
  authentic: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Show only authentic images' }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Show images with the specified Shutterstock-defined category; specify a category name or ID',
    }),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specify either a hexadecimal color in the format '4F21EA' or 'grayscale'; the API returns images that use similar colors",
    }),
  ),
  contributor: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Show images with the specified contributor names or IDs, allows multiple',
    }),
  ),
  contributor_country: Schema.optionalKey(
    Schema.Union([Schema.Array(Schema.String), Schema.Array(Schema.String)]).annotate({
      description:
        'Show images from contributors in one or more specified countries, or start with NOT to exclude a country from the search',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Fields to display in the response; see the documentation for the fields parameter in the overview section',
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '(Deprecated; use height_from and height_to instead) Show images with the specified height',
    }),
  ),
  height_from: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Show images with the specified height or larger, in pixels',
    }),
  ),
  height_to: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Show images with the specified height or smaller, in pixels',
    }),
  ),
  image_type: Schema.optionalKey(
    Schema.Array(Schema.Literals(['photo', 'illustration', 'vector'])).annotate({
      description: 'Show images of the specified type',
    }),
  ),
  keyword_safe_search: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({ description: 'Hide results with potentially unsafe keywords' }),
  language: Schema.optionalKey(
    LanguageSchema.annotate({
      description: 'Set query and result language (uses Accept-Language header if not set)',
    }),
  ),
  license: Schema.Array(Schema.Literals(['commercial', 'editorial', 'enhanced']))
    .pipe(Schema.withDecodingDefault(Effect.succeed(['commercial'])))
    .annotate({ description: 'Show only images with the specified license' }),
  model: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Show image results with the specified model IDs',
    }),
  ),
  orientation: Schema.optionalKey(
    Schema.Literals(['horizontal', 'vertical']).annotate({
      description: 'Show image results with horizontal or vertical orientation',
    }),
  ),
  page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'Page number' }),
  people_age: Schema.optionalKey(
    Schema.Literals([
      'infants',
      'children',
      'teenagers',
      '20s',
      '30s',
      '40s',
      '50s',
      '60s',
      'older',
    ]).annotate({ description: 'Show images that feature people of the specified age category' }),
  ),
  people_ethnicity: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'african',
        'african_american',
        'black',
        'brazilian',
        'chinese',
        'caucasian',
        'east_asian',
        'hispanic',
        'japanese',
        'middle_eastern',
        'native_american',
        'pacific_islander',
        'south_asian',
        'southeast_asian',
        'other',
        'NOT african',
        'NOT african_american',
        'NOT black',
        'NOT brazilian',
        'NOT chinese',
        'NOT caucasian',
        'NOT east_asian',
        'NOT hispanic',
        'NOT japanese',
        'NOT middle_eastern',
        'NOT native_american',
        'NOT pacific_islander',
        'NOT south_asian',
        'NOT southeast_asian',
        'NOT other',
      ]),
    ).annotate({
      description:
        'Show images with people of the specified ethnicities, or start with NOT to show images without those ethnicities',
    }),
  ),
  people_gender: Schema.optionalKey(
    Schema.Literals(['male', 'female', 'both']).annotate({
      description: 'Show images with people of the specified gender',
    }),
  ),
  people_model_released: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Show images of people with a signed model release' }),
  ),
  people_number: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(4),
    ).annotate({ description: 'Show images with the specified number of people' }),
  ),
  per_page: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(20),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
    .annotate({ description: 'Number of results per page' }),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'One or more search terms separated by spaces; you can use NOT to filter out images that match a term',
    }),
  ),
  region: Schema.optionalKey(
    Schema.Union([
      Schema.String,
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
        ),
      ),
    ]).annotate({
      description:
        "Raise or lower search result rankings based on the result's relevance to a specified region; you can provide a country code or an IP address from which the API infers a country",
    }),
  ),
  safe: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Enable or disable safe search',
  }),
  sort: Schema.Literals(['newest', 'popular', 'relevance', 'random'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('popular')))
    .annotate({ description: 'Sort by' }),
  spellcheck_query: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Spellcheck the search query and return results on suggested spellings',
  }),
  view: Schema.Literals(['minimal', 'full'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('minimal')))
    .annotate({ description: 'Amount of detail to render in the response' }),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '(Deprecated; use width_from and width_to instead) Show images with the specified width',
    }),
  ),
  width_from: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Show images with the specified width or larger, in pixels',
    }),
  ),
  width_to: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Show images with the specified width or smaller, in pixels',
    }),
  ),
}).annotate({
  description: 'Data required to search for an image',
  jsonSchemaExamples: [{ license: ['editorial'], query: 'cat', sort: 'popular' }],
})

export type SearchImage = Schema.Schema.Type<typeof SearchImageSchema>

export const BulkImageSearchRequestSchema = Schema.Array(SearchImageSchema)
  .check(Schema.isMaxLength(5))
  .annotate({
    description: 'List of searches',
    jsonSchemaExamples: [
      [
        { license: ['editorial'], query: 'cat', sort: 'popular' },
        { orientation: 'horizontal', query: 'dog' },
      ],
    ],
  })

export type BulkImageSearchRequest = Schema.Schema.Type<typeof BulkImageSearchRequestSchema>

export const ImageSizeDetailsSchema = Schema.Struct({
  display_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name of this image size' }),
  ),
  dpi: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  file_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'File size (in bytes) of this image size',
    }),
  ),
  format: Schema.optionalKey(Schema.String.annotate({ description: 'Format of this image size' })),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Height of this image size' }),
  ),
  is_licensable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not this image can be licensed in this image size',
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Width of this image size' }),
  ),
}).annotate({
  description: 'Image size information',
  jsonSchemaExamples: [
    {
      display_name: 'Med',
      dpi: 300,
      file_size: 860200,
      format: 'jpg',
      height: 667,
      is_licensable: true,
      width: 1000,
    },
  ],
})

export type ImageSizeDetails = Schema.Schema.Type<typeof ImageSizeDetailsSchema>

export const ThumbnailSchema = Schema.Struct({
  height: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Height in pixels of the image thumbnail',
  }),
  url: Schema.String.annotate({ description: 'Direct URL to the image' }),
  width: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Width in pixels of the image thumbnail',
  }),
}).annotate({
  description: 'Image thumbnail information',
  jsonSchemaExamples: [
    {
      height: 100,
      url: 'https://thumb7.shutterstock.com/thumb_large/250738318/1572478477/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
      width: 150,
    },
  ],
})

export type Thumbnail = Schema.Schema.Type<typeof ThumbnailSchema>

export const ImageAssetsSchema = Schema.Struct({
  huge_jpg: Schema.optionalKey(ImageSizeDetailsSchema),
  huge_thumb: Schema.optionalKey(ThumbnailSchema),
  large_thumb: Schema.optionalKey(ThumbnailSchema),
  medium_jpg: Schema.optionalKey(ImageSizeDetailsSchema),
  preview: Schema.optionalKey(ThumbnailSchema),
  preview_1000: Schema.optionalKey(ThumbnailSchema),
  preview_1500: Schema.optionalKey(ThumbnailSchema),
  small_jpg: Schema.optionalKey(ImageSizeDetailsSchema),
  small_thumb: Schema.optionalKey(ThumbnailSchema),
  supersize_jpg: Schema.optionalKey(ImageSizeDetailsSchema),
  vector_eps: Schema.optionalKey(ImageSizeDetailsSchema),
}).annotate({
  description: 'Information about the assets that are part of an image',
  jsonSchemaExamples: [
    {
      huge_thumb: {
        height: 260,
        url: 'https://image.shutterstock.com/image-photo/cropped-image-woman-gardening-260nw-1572478477.jpg',
        width: 390,
      },
      large_thumb: {
        height: 100,
        url: 'https://thumb7.shutterstock.com/thumb_large/250738318/1572478477/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
        width: 150,
      },
      preview: {
        height: 300,
        url: 'https://image.shutterstock.com/display_pic_with_logo/250738318/1572478477/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
        width: 450,
      },
      preview_1000: {
        height: 667,
        url: 'https://ak.picdn.net/shutterstock/photos/1572478477/watermark_1000/1706028c641ea2f443057287c67d9b91/preview_1000-1572478477.jpg',
        width: 1000,
      },
      preview_1500: {
        height: 1000,
        url: 'https://image.shutterstock.com/z/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
        width: 1500,
      },
      small_thumb: {
        height: 67,
        url: 'https://thumb7.shutterstock.com/thumb_small/250738318/1572478477/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
        width: 100,
      },
    },
  ],
})

export type ImageAssets = Schema.Schema.Type<typeof ImageAssetsSchema>

export const CategorySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Category ID' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Category name' })),
}).annotate({
  description: 'Category information',
  jsonSchemaExamples: [{ id: '1', name: 'Animals/Wildlife' }],
})

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const ModelSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'ID of the model' }),
}).annotate({
  description:
    'Information about a human model or property that appears in media; used to search for assets that this model is in',
  jsonSchemaExamples: [{ id: '123456789' }],
})

export type Model = Schema.Schema.Type<typeof ModelSchema>

export const ImageSchema = Schema.Struct({
  added_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date that the image was added by the contributor' }),
  ),
  affiliate_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Affiliate referral link; appears only for registered affiliate partners',
    }),
  ),
  aspect: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Aspect ratio of the image in decimal format, such as 0.6667',
    }),
  ),
  assets: Schema.optionalKey(
    ImageAssetsSchema.annotate({ description: 'Image asset information' }),
  ),
  categories: Schema.optionalKey(
    Schema.Array(CategorySchema).annotate({
      description: 'Categories that this image is a part of',
    }),
  ),
  contributor: ContributorSchema,
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Detailed description of the image' }),
  ),
  has_model_release: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether there are model releases for the image',
    }),
  ),
  has_property_release: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether there are property releases for the image',
    }),
  ),
  id: Schema.String.annotate({ description: 'Image ID' }),
  image_type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of image' })),
  insights: Schema.optionalKey(
    Schema.Struct({ labels: Schema.optionalKey(Schema.Array(Schema.String)) }).annotate({
      description:
        'AI-powered insights about how the asset will perform for the objective and audience',
    }),
  ),
  is_adult: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not this image contains adult content' }),
  ),
  is_editorial: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not this image is editorial content' }),
  ),
  is_illustration: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not this image is an illustration' }),
  ),
  keywords: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Keywords associated with the content of this image',
    }),
  ),
  media_type: Schema.String.annotate({
    description: 'Media type of this image, should always be "image"',
  }),
  model_releases: Schema.optionalKey(
    Schema.Array(ModelReleaseSchema).annotate({ description: 'List of model releases' }),
  ),
  models: Schema.optionalKey(Schema.Array(ModelSchema).annotate({ description: 'List of models' })),
  releases: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of all releases of this image' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to image information page; included only for certain accounts',
    }),
  ),
}).annotate({
  description: 'Information about an image',
  jsonSchemaExamples: [
    {
      aspect: 1.5,
      assets: {
        huge_thumb: {
          height: 260,
          url: 'https://image.shutterstock.com/image-photo/cropped-image-woman-gardening-260nw-1572478477.jpg',
          width: 390,
        },
        large_thumb: {
          height: 100,
          url: 'https://thumb7.shutterstock.com/thumb_large/250738318/1572478477/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
          width: 150,
        },
        preview: {
          height: 300,
          url: 'https://image.shutterstock.com/display_pic_with_logo/250738318/1572478477/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
          width: 450,
        },
        preview_1000: {
          height: 667,
          url: 'https://ak.picdn.net/shutterstock/photos/1572478477/watermark_1000/1706028c641ea2f443057287c67d9b91/preview_1000-1572478477.jpg',
          width: 1000,
        },
        preview_1500: {
          height: 1000,
          url: 'https://image.shutterstock.com/z/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
          width: 1500,
        },
        small_thumb: {
          height: 67,
          url: 'https://thumb7.shutterstock.com/thumb_small/250738318/1572478477/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
          width: 100,
        },
      },
      contributor: { id: '250738318' },
      description: 'cropped image of woman gardening',
      has_model_release: true,
      id: '1572478477',
      image_type: 'photo',
      media_type: 'image',
      original_filename: '123.jpg',
    },
  ],
})

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const InsightsSchema = Schema.Struct({
  label_performance: Schema.Array(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      percentile_performance: Schema.optionalKey(Schema.Number),
    }),
  ).annotate({
    description:
      'How effective the AI thinks an asset in the category is for the specified audience and objective, expressed as a percentile compared to other images',
  }),
}).annotate({
  description: 'AI-powered insights about an asset, based on the specified audience and objective',
  jsonSchemaExamples: [
    {
      label_performance: [
        { name: 'Nature', percentile_performance: 98.82123565673828 },
        { name: 'Outdoors', percentile_performance: 98.63294982910156 },
      ],
    },
  ],
})

export type Insights = Schema.Schema.Type<typeof InsightsSchema>

export const ImageSearchResultsSchema = Schema.Struct({
  data: Schema.Array(ImageSchema).annotate({ description: 'List of images' }),
  insights: Schema.optionalKey(InsightsSchema),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Server-generated message, if any' }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page that is returned' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
  search_id: Schema.String.annotate({ description: 'Unique identifier for the search request' }),
  spellcheck_info: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Returns information if search phrase has potentially been mistyped or another query would lead to better search results',
    }),
  ),
  total_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total count of all results across all pages',
  }),
}).annotate({
  description: 'Image search results',
  jsonSchemaExamples: [
    {
      data: [
        {
          aspect: 1.5,
          assets: {
            huge_thumb: {
              height: 260,
              url: 'https://image.shutterstock.com/image-photo/cropped-image-woman-gardening-260nw-1572478477.jpg',
              width: 390,
            },
            large_thumb: {
              height: 100,
              url: 'https://thumb7.shutterstock.com/thumb_large/250738318/1572478477/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
              width: 150,
            },
            preview: {
              height: 300,
              url: 'https://image.shutterstock.com/display_pic_with_logo/250738318/1572478477/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
              width: 450,
            },
            preview_1000: {
              height: 667,
              url: 'https://ak.picdn.net/shutterstock/photos/1572478477/watermark_1000/1706028c641ea2f443057287c67d9b91/preview_1000-1572478477.jpg',
              width: 1000,
            },
            preview_1500: {
              height: 1000,
              url: 'https://image.shutterstock.com/z/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
              width: 1500,
            },
            small_thumb: {
              height: 67,
              url: 'https://thumb7.shutterstock.com/thumb_small/250738318/1572478477/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
              width: 100,
            },
          },
          contributor: { id: '250738318' },
          description: 'cropped image of woman gardening',
          has_model_release: true,
          id: '1572478477',
          image_type: 'photo',
          media_type: 'image',
        },
      ],
      page: 1,
      per_page: 5,
      search_id: '749090bb-2967-4a20-b22e-c800dc845e10',
      spellcheck_info: {},
      total_count: 45,
    },
  ],
})

export type ImageSearchResults = Schema.Schema.Type<typeof ImageSearchResultsSchema>

export const BulkImageSearchResultsSchema = Schema.Struct({
  bulk_search_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the search request' }),
  ),
  results: Schema.optionalKey(
    Schema.Array(ImageSearchResultsSchema).annotate({
      description: 'List of image search results',
    }),
  ),
}).annotate({
  description: 'List of search results for each given query',
  jsonSchemaExamples: [
    {
      results: [
        {
          data: [
            {
              aspect: 1.5,
              assets: {
                huge_thumb: {
                  height: 260,
                  url: 'https://image.shutterstock.com/image-photo/cropped-image-woman-gardening-260nw-1572478477.jpg',
                  width: 390,
                },
                large_thumb: {
                  height: 100,
                  url: 'https://thumb7.shutterstock.com/thumb_large/250738318/1572478477/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
                  width: 150,
                },
                preview: {
                  height: 300,
                  url: 'https://image.shutterstock.com/display_pic_with_logo/250738318/1572478477/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
                  width: 450,
                },
                preview_1000: {
                  height: 667,
                  url: 'https://ak.picdn.net/shutterstock/photos/1572478477/watermark_1000/1706028c641ea2f443057287c67d9b91/preview_1000-1572478477.jpg',
                  width: 1000,
                },
                preview_1500: {
                  height: 1000,
                  url: 'https://image.shutterstock.com/z/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
                  width: 1500,
                },
                small_thumb: {
                  height: 67,
                  url: 'https://thumb7.shutterstock.com/thumb_small/250738318/1572478477/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
                  width: 100,
                },
              },
              contributor: { id: '250738318' },
              description: 'cropped image of woman gardening',
              has_model_release: true,
              id: '1572478477',
              image_type: 'photo',
              media_type: 'image',
            },
          ],
          page: 1,
          per_page: 5,
          search_id: '749090bb-2967-4a20-b22e-c800dc845e10',
          spellcheck_info: {},
          total_count: 45,
        },
        {
          data: [],
          page: 1,
          per_page: 5,
          search_id: '749090bb-2967-4a20-b22e-c800dc845e11',
          spellcheck_info: {},
          total_count: 0,
        },
      ],
    },
  ],
})

export type BulkImageSearchResults = Schema.Schema.Type<typeof BulkImageSearchResultsSchema>

export const CatalogCollectionItemSchema = Schema.Struct({
  asset: Schema.Struct({
    id: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    type: Schema.Literals(['image', 'video', 'audio', 'editorial-image', 'editorial-video']),
  }),
  collection_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The collection IDs that this asset belongs to',
    }),
  ),
  created_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  id: Schema.String,
}).annotate({
  description: 'Metadata about an item that is part of a collection',
  jsonSchemaExamples: [
    {
      asset: { id: '1690105108', name: 'Young couple playing tennis at the court', type: 'image' },
      collection_ids: ['126351028'],
      created_time: '2021-06-10T13:26:09-04:00',
      id: '123',
    },
  ],
})

export type CatalogCollectionItem = Schema.Schema.Type<typeof CatalogCollectionItemSchema>

export const CatalogCollectionRoleSchema = Schema.Struct({
  email: Schema.String,
  id: Schema.String,
  type: Schema.Literal('USER'),
}).annotate({
  description: 'A user that has access to a catalog collection',
  jsonSchemaExamples: [{ email: 'user123@org.com', id: '123', type: 'USER' }],
})

export type CatalogCollectionRole = Schema.Schema.Type<typeof CatalogCollectionRoleSchema>

export const CatalogCollectionRoleAssignmentsSchema = Schema.Struct({
  collection_id: Schema.String,
  roles: Schema.Struct({
    editors: Schema.optionalKey(Schema.Array(CatalogCollectionRoleSchema)),
    owners: Schema.optionalKey(Schema.Array(CatalogCollectionRoleSchema)),
    viewers: Schema.optionalKey(Schema.Array(CatalogCollectionRoleSchema)),
  }),
}).annotate({
  description: 'List of role assignments for a catalog collection',
  jsonSchemaExamples: [
    {
      collection_id: '126351028',
      roles: {
        editors: [{ email: 'userTwo@org.com', id: '987', type: 'USER' }],
        owners: [{ email: 'userOne@org.com', id: '321', type: 'USER' }],
        viewers: [],
      },
    },
  ],
})

export type CatalogCollectionRoleAssignments = Schema.Schema.Type<
  typeof CatalogCollectionRoleAssignmentsSchema
>

export const CatalogCollectionSchema = Schema.Struct({
  cover_asset: Schema.optionalKey(CatalogCollectionItemSchema),
  created_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  id: Schema.String,
  name: Schema.String,
  role_assignments: CatalogCollectionRoleAssignmentsSchema,
  total_item_count: Schema.Number,
  updated_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  visibility: Schema.Literals(['private', 'public']),
}).annotate({
  description: 'Catalog collection',
  jsonSchemaExamples: [
    {
      cover_asset: {
        asset: {
          id: '1690105108',
          name: 'Young couple playing tennis at the court',
          type: 'image',
        },
        created_time: '2021-06-10T13:26:09-04:00',
        id: '123',
      },
      created_time: '2021-05-20T16:15:22-04:00',
      id: '126351028',
      name: 'My collection',
      role_assignments: {
        collection_id: '126351028',
        roles: {
          editors: [{ email: 'userTwo@org.com', id: '987', type: 'USER' }],
          owners: [{ email: 'userOne@org.com', id: '321', type: 'USER' }],
          viewers: [],
        },
      },
      total_item_count: 2,
      updated_time: '2021-06-10T13:26:09-04:00',
      visibility: 'public',
    },
  ],
})

export type CatalogCollection = Schema.Schema.Type<typeof CatalogCollectionSchema>

export const CatalogCollectionDataListSchema = Schema.Struct({
  data: Schema.Array(CatalogCollectionSchema).annotate({
    description: 'List of catalog collections',
  }),
  page: Schema.Number,
  per_page: Schema.Number,
  total_count: Schema.Number,
}).annotate({
  description: 'List of catalog collections',
  jsonSchemaExamples: [
    {
      data: [
        {
          cover_asset: {
            asset: {
              id: '1690105108',
              name: 'Young couple playing tennis at the court',
              type: 'image',
            },
            created_time: '2021-06-10T13:26:09-04:00',
            id: '123',
          },
          created_time: '2021-05-20T16:15:22-04:00',
          id: '126351028',
          name: 'My collection',
          role_assignments: {
            collection_id: '126351028',
            roles: {
              editors: [{ email: 'userTwo@org.com', id: '987', type: 'USER' }],
              owners: [{ email: 'userOne@org.com', id: '321', type: 'USER' }],
              viewers: [],
            },
          },
          total_item_count: 2,
          updated_time: '2021-06-10T13:26:09-04:00',
          visibility: 'public',
        },
      ],
      page: 1,
      per_page: 20,
      total_count: 1,
    },
  ],
})

export type CatalogCollectionDataList = Schema.Schema.Type<typeof CatalogCollectionDataListSchema>

export const CatalogCollectionItemDataListSchema = Schema.Struct({
  data: Schema.Array(CatalogCollectionItemSchema).annotate({
    description: 'List of catalog collection items',
  }),
  page: Schema.Number,
  per_page: Schema.Number,
  total_count: Schema.Number,
}).annotate({
  description: 'List of catalog collection items',
  jsonSchemaExamples: [
    {
      data: [
        {
          asset: {
            id: '1690105108',
            name: 'Young couple playing tennis at the court',
            type: 'image',
          },
          collection_ids: ['126351028'],
          created_time: '2021-06-10T13:26:09-04:00',
          id: '123',
        },
      ],
      page: 1,
      per_page: 1,
      total_count: 82,
    },
  ],
})

export type CatalogCollectionItemDataList = Schema.Schema.Type<
  typeof CatalogCollectionItemDataListSchema
>

export const CategoryDataListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(CategorySchema).annotate({ description: 'Categories' })),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Error list; appears only if there was an error',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Server-generated message, if any' }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The current page of results' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The number of results per page' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of results across all pages',
    }),
  ),
}).annotate({
  description: 'List of categories that images can belong to',
  jsonSchemaExamples: [
    {
      data: [
        { id: '1', name: 'Animals/Wildlife' },
        { id: '11', name: 'The Arts' },
      ],
      page: 1,
      per_page: 2,
      total_count: 13,
    },
  ],
})

export type CategoryDataList = Schema.Schema.Type<typeof CategoryDataListSchema>

export const CollectionItemSchema = Schema.Struct({
  added_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the item was added to the collection' }),
  ),
  id: Schema.String.annotate({ description: 'ID of the item' }),
  media_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The media type of the item, such as image, video, or audio',
    }),
  ),
}).annotate({
  description: 'Metadata about an item that is part of a collection',
  jsonSchemaExamples: [
    { added_time: '2020-05-29T12:10:22-05:00', id: '1690105108', media_type: 'image' },
  ],
})

export type CollectionItem = Schema.Schema.Type<typeof CollectionItemSchema>

export const CollectionSchema = Schema.Struct({
  cover_item: Schema.optionalKey(CollectionItemSchema),
  created_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the collection was created' }),
  ),
  id: Schema.String.annotate({ description: 'The collection ID' }),
  items_updated_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "The last time this collection's items were updated" }),
  ),
  name: Schema.String.annotate({ description: 'The name of the collection' }),
  share_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A code that can be used to share the collection (optional)',
    }),
  ),
  share_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The browser URL that can be used to share the collection (optional)',
    }),
  ),
  total_item_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of items in the collection',
  }),
  updated_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The last time the collection was update (other than changes to the items in it)',
    }),
  ),
}).annotate({
  description: 'Metadata about a collection of assets',
  jsonSchemaExamples: [
    {
      cover_item: { id: '297886754' },
      id: '293542904',
      items_updated_time: '2021-05-20T16:15:22-04:00',
      name: 'My collection',
      total_item_count: 85,
    },
  ],
})

export type Collection = Schema.Schema.Type<typeof CollectionSchema>

export const CollectionCreateRequestSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the collection' }),
}).annotate({
  description: 'Collection creation request',
  jsonSchemaExamples: [{ name: 'Test Collection 19cf' }],
})

export type CollectionCreateRequest = Schema.Schema.Type<typeof CollectionCreateRequestSchema>

export const CollectionCreateResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'ID of the new collection' }),
}).annotate({
  description: 'Collection creation response',
  jsonSchemaExamples: [{ id: '48433105' }],
})

export type CollectionCreateResponse = Schema.Schema.Type<typeof CollectionCreateResponseSchema>

export const CollectionDataListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(CollectionSchema).annotate({ description: 'Collections' })),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Error list; appears only if there was an error',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Server-generated message, if any' }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The current page of results' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The number of results per page' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of results across all pages',
    }),
  ),
}).annotate({
  description: 'List of collections',
  jsonSchemaExamples: [
    {
      data: [
        {
          cover_item: { id: '297886754' },
          id: '293542904',
          items_updated_time: '2021-05-20T16:15:22-04:00',
          name: 'My collection',
          total_item_count: 85,
        },
      ],
      page: 1,
      per_page: 100,
      total_count: 1,
    },
  ],
})

export type CollectionDataList = Schema.Schema.Type<typeof CollectionDataListSchema>

export const CollectionItemDataListSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(CollectionItemSchema).annotate({ description: 'Assets in the collection' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Error list; appears only if there was an error',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Server-generated message, if any' }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The current page of results' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The number of results per page' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of results across all pages',
    }),
  ),
}).annotate({
  description: 'List of items in a collection',
  jsonSchemaExamples: [
    {
      data: [
        { added_time: '2021-07-08T12:33:37.000Z', id: '1690105108', media_type: 'image' },
        { added_time: '2021-07-08T12:31:43.000Z', id: '1468703072', media_type: 'image' },
      ],
      page: 1,
      per_page: 2,
      total_count: 82,
    },
  ],
})

export type CollectionItemDataList = Schema.Schema.Type<typeof CollectionItemDataListSchema>

export const CollectionItemRequestSchema = Schema.Struct({
  items: Schema.Array(CollectionItemSchema).annotate({ description: 'List of items' }),
}).annotate({
  description: 'Request to get a list of items in a collection',
  jsonSchemaExamples: [
    { items: [{ added_time: '2020-05-29T12:10:22-05:00', id: '1690105108', media_type: 'image' }] },
  ],
})

export type CollectionItemRequest = Schema.Schema.Type<typeof CollectionItemRequestSchema>

export const CollectionUpdateRequestSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The new name of the collection' }),
}).annotate({
  description: 'Collection update request',
  jsonSchemaExamples: [{ name: 'My collection with a new name' }],
})

export type CollectionUpdateRequest = Schema.Schema.Type<typeof CollectionUpdateRequestSchema>

export const ComputerVisionImageCreateResponseSchema = Schema.Struct({
  upload_id: Schema.String,
}).annotate({
  description: 'Asset upload information',
  jsonSchemaExamples: [{ upload_id: 'Udb14e1c3540bdbf82b4b3fe12d3a44f2' }],
})

export type ComputerVisionImageCreateResponse = Schema.Schema.Type<
  typeof ComputerVisionImageCreateResponseSchema
>

export const ContributorProfileSocialMediaSchema = Schema.Struct({
  facebook: Schema.optionalKey(
    Schema.String.annotate({ description: 'Facebook link for contributor' }),
  ),
  google_plus: Schema.optionalKey(
    Schema.String.annotate({ description: 'Google+ link for contributor' }),
  ),
  linkedin: Schema.optionalKey(
    Schema.String.annotate({ description: 'LinkedIn link for contributor' }),
  ),
  pinterest: Schema.optionalKey(
    Schema.String.annotate({ description: 'Pinterest page for contributor' }),
  ),
  tumblr: Schema.optionalKey(
    Schema.String.annotate({ description: 'Tumblr link for contributor' }),
  ),
  twitter: Schema.optionalKey(
    Schema.String.annotate({ description: 'Twitter link for contributor' }),
  ),
}).annotate({
  description: 'Contributor profile social media links',
  jsonSchemaExamples: [
    {
      facebook: 'http://example.com/jdoe',
      google_plus: 'http://example.com/jdoe',
      linkedin: 'http://example.com/jdoe',
      pinterest: 'http://example.com/jdoe',
      tumblr: 'http://example.com/jdoe',
      twitter: 'http://example.com/jdoe',
    },
  ],
})

export type ContributorProfileSocialMedia = Schema.Schema.Type<
  typeof ContributorProfileSocialMediaSchema
>

export const ContributorProfileSchema = Schema.Struct({
  about: Schema.optionalKey(
    Schema.String.annotate({ description: "Short description of the contributors' library" }),
  ),
  contributor_type: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Type of content that the contributor specializes in (photographer, illustrator, etc)',
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Preferred name to be displayed for the contributor' }),
  ),
  equipment: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of equipment used by the contributor (Canon EOS 5D Mark II, etc)',
    }),
  ),
  id: Schema.String.annotate({ description: 'Contributor ID' }),
  location: Schema.optionalKey(
    Schema.String.annotate({ description: "Country code representing the contributor's locale" }),
  ),
  portfolio_url: Schema.optionalKey(
    Schema.String.annotate({ description: "Web URL for the contributors' profile" }),
  ),
  social_media: Schema.optionalKey(ContributorProfileSocialMediaSchema),
  styles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of styles that the contributor specializes in (lifestyle, mixed media, etc)',
    }),
  ),
  subjects: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Generic list of subjects for contributors' work (food_and_drink, holiday, people, etc)",
    }),
  ),
  website: Schema.optionalKey(
    Schema.String.annotate({ description: 'Personal website for the contributor' }),
  ),
}).annotate({
  description: 'Contributor profile data',
  jsonSchemaExamples: [
    {
      about: "John Doe's photographs",
      contributor_type: ['photographer'],
      display_name: 'John Doe',
      equipment: ['Nikon', 'Fuji'],
      id: '12345678',
      location: 'US',
      portfolio_url: 'https://www.shutterstock.com/g/jdoe',
      social_media: {
        facebook: 'http://example.com/jdoe',
        google_plus: 'http://example.com/jdoe',
        linkedin: 'http://example.com/jdoe',
        pinterest: 'http://example.com/jdoe',
        tumblr: 'http://example.com/jdoe',
        twitter: 'http://example.com/jdoe',
      },
      styles: ['landscape', 'nature', 'footage_travel'],
      subjects: ['animals', 'landmarks', 'nature', 'objects', 'recreation'],
      website: 'http://example.com/profiles/jdoe',
    },
  ],
})

export type ContributorProfile = Schema.Schema.Type<typeof ContributorProfileSchema>

export const ContributorProfileDataListSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(ContributorProfileSchema).annotate({ description: 'Conributor profiles' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Error list; appears only if there was an error',
    }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Error message' })),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Page of response' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of contributors per page',
    }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total count of contributors for this request',
    }),
  ),
}).annotate({
  description: 'List of contributor profiles',
  jsonSchemaExamples: [
    {
      data: [
        {
          about: "John Doe's photographs",
          contributor_type: ['photographer'],
          display_name: 'John Doe',
          equipment: ['Nikon', 'Fuji'],
          id: '12345678',
          location: 'US',
          portfolio_url: 'https://www.shutterstock.com/g/jdoe',
          social_media: {
            facebook: 'http://example.com/jdoe',
            google_plus: 'http://example.com/jdoe',
            linkedin: 'http://example.com/jdoe',
            pinterest: 'http://example.com/jdoe',
            tumblr: 'http://example.com/jdoe',
            twitter: 'http://example.com/jdoe',
          },
          styles: ['landscape', 'nature', 'footage_travel'],
          subjects: ['animals', 'landmarks', 'nature', 'objects', 'recreation'],
          website: 'http://example.com/profiles/jdoe',
        },
      ],
      page: 1,
      per_page: 5,
      total_count: 15,
    },
  ],
})

export type ContributorProfileDataList = Schema.Schema.Type<typeof ContributorProfileDataListSchema>

export const CookieSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'The name of the cookie' }),
  value: Schema.String.annotate({ description: 'The value of the cookie' }),
}).annotate({
  description: 'Cookie object',
  jsonSchemaExamples: [{ name: 'The name of the cookie', value: 'The value of the cookie' }],
})

export type Cookie = Schema.Schema.Type<typeof CookieSchema>

export const CreateAudioRenderSchema = Schema.Struct({
  filename: Schema.String.annotate({
    description:
      'A user-specified file name suggestion; this file name becomes the filename property of the Content-Disposition header when the user downloads the rendered audio file',
    jsonSchemaExamples: ['My Project.mp3'],
  }),
  preset: Schema.Literals(['MASTER_MP3', 'MASTER_WAV', 'STEMS_WAV']).annotate({
    description: 'File format, such as MP3 file, combined WAV file, or individual track WAV files',
    jsonSchemaExamples: ['MASTER_MP3'],
  }),
  timeline: AudioRenderTimelineSchema.annotate({
    description: 'The timeline data with which to generate the render',
  }),
}).annotate({
  description: 'Data required to create an audio render',
  jsonSchemaExamples: [
    {
      filename: 'My Project.mp3',
      preset: 'MASTER_MP3',
      timeline: {
        spans: [
          {
            id: 111,
            instrument_groups: [
              { instrument_group: 'roomy_kit', statuses: [{ beat: 12, status: 'active' }] },
            ],
            regions: [
              {
                beat: 12,
                descriptor: 'cinematic_minimal_tense',
                end_type: { beat: 24, event: 'ending', type: 'ringout' },
                id: 222,
                key: { tonic_note: 'c', tonic_quality: 'major' },
                region: 'music',
              },
            ],
            span_type: 'metered',
            tempo: 76,
            tempo_changes: [{ tempo: 86, time: 5 }],
            time: 5,
          },
          { span_type: 'unmetered', time: 20 },
        ],
      },
    },
  ],
})

export type CreateAudioRender = Schema.Schema.Type<typeof CreateAudioRenderSchema>

export const CreateAudioRendersRequestSchema = Schema.Struct({
  audio_renders: Schema.Array(CreateAudioRenderSchema).annotate({
    description: 'Parameters to create computer audio renders',
  }),
}).annotate({
  description: 'Render request data',
  jsonSchemaExamples: [
    {
      audio_renders: [
        {
          filename: 'My Project.mp3',
          preset: 'MASTER_MP3',
          timeline: {
            spans: [
              {
                id: 111,
                instrument_groups: [
                  { instrument_group: 'roomy_kit', statuses: [{ beat: 12, status: 'active' }] },
                ],
                regions: [
                  {
                    beat: 12,
                    descriptor: 'cinematic_minimal_tense',
                    end_type: { beat: 24, event: 'ending', type: 'ringout' },
                    id: 222,
                    key: { tonic_note: 'c', tonic_quality: 'major' },
                    region: 'music',
                  },
                ],
                span_type: 'metered',
                tempo: 76,
                tempo_changes: [{ tempo: 86, time: 5 }],
                time: 5,
              },
              { span_type: 'unmetered', time: 20 },
            ],
          },
        },
      ],
    },
  ],
})

export type CreateAudioRendersRequest = Schema.Schema.Type<typeof CreateAudioRendersRequestSchema>

export const CreateCatalogCollectionItemSchema = Schema.Struct({
  asset: Schema.Struct({ id: Schema.optionalKey(Schema.String), type: Schema.String }),
}).annotate({ jsonSchemaExamples: [{ asset: { id: '1690105108', type: 'image' } }] })

export type CreateCatalogCollectionItem = Schema.Schema.Type<
  typeof CreateCatalogCollectionItemSchema
>

export const CreateCatalogCollectionSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(CreateCatalogCollectionItemSchema).check(Schema.isMaxLength(50)),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100000, {
      expected: 'a string of at most 100000 characters',
    }),
  ),
  visibility: Schema.Literals(['private', 'public']).pipe(
    Schema.withDecodingDefault(Effect.succeed('private')),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      items: [{ asset: { id: '1690105108', type: 'image' } }],
      name: 'New Collection',
      visibility: 'public',
    },
  ],
})

export type CreateCatalogCollection = Schema.Schema.Type<typeof CreateCatalogCollectionSchema>

export const CreateCatalogCollectionItemsSchema = Schema.Struct({
  items: Schema.Array(CreateCatalogCollectionItemSchema).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(50),
  ),
}).annotate({ jsonSchemaExamples: [{ items: [{ asset: { id: '1690105108', type: 'image' } }] }] })

export type CreateCatalogCollectionItems = Schema.Schema.Type<
  typeof CreateCatalogCollectionItemsSchema
>

export const CustomSizeDimensionsSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(100)).annotate({
      description: 'Custom height to resize the image to',
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(100)).annotate({
      description: 'Custom width to resize the image to',
    }),
  ),
}).annotate({
  description:
    'A custom height or a custom width to resize the image to, but not both (experimental)',
  jsonSchemaExamples: [{ height: 600, width: 800 }],
})

export type CustomSizeDimensions = Schema.Schema.Type<typeof CustomSizeDimensionsSchema>

export const InstrumentsSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The string id of the instrument' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The string name of the instrument' }),
  ),
}).annotate({
  description: 'Instruments',
  jsonSchemaExamples: [{ id: 'bright_roomy_kit', name: 'Bright Roomy Kit' }],
})

export type Instruments = Schema.Schema.Type<typeof InstrumentsSchema>

export const PreviewSchema = Schema.Struct({
  content_type: Schema.optionalKey(
    Schema.Literal('audio/mp3').annotate({
      description: 'Content type of the preview, currently audio/mp3',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: "Url of the instrument's preview file" }),
  ),
}).annotate({
  description: 'Preview information',
  jsonSchemaExamples: [
    {
      content_type: 'audio/mp3',
      url: 'https://public-cdn.ampermusic.com/instruments/previews/roomy_kit_v1.mp3',
    },
  ],
})

export type Preview = Schema.Schema.Type<typeof PreviewSchema>

export const DescriptorsSchema = Schema.Struct({
  average_render_speed: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The average ratio of the length of the music to the time it takes to render; for example, a render speed of 3.0 generates 30 seconds of music in about 10 seconds',
    }),
  ),
  bands: Schema.optionalKey(
    Schema.Array(BandsSchema).annotate({
      description: 'The bands that are available to use this descriptor',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the descriptor' })),
  instruments: Schema.optionalKey(
    Schema.Array(InstrumentsSchema).annotate({
      description: 'The instruments that can play with this descriptor',
    }),
  ),
  max_tempo: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The maximum beats per minute that the descriptor is intended to be used with',
    }),
  ),
  min_tempo: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The minimum beats per minute that the descriptor is intended to be used with',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the descriptor' })),
  previews: Schema.optionalKey(
    Schema.Array(PreviewSchema).annotate({ description: 'Preview of the descriptor' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Tags that describe the descriptor' }),
  ),
}).annotate({
  description: 'Information about a descriptor',
  jsonSchemaExamples: [
    {
      average_render_speed: 8.242664029014177,
      bands: [
        { id: 'cinematic_minimal_tense_band_1', name: 'Cinematic Minimal Tense Band 1' },
        { id: 'cinematic_minimal_tense_band_2', name: 'Cinematic Minimal Tense Band 2' },
      ],
      id: 'cinematic_minimal_tense',
      instruments: [
        { id: 'blue_synth_pad', name: 'Warm Pad - Lush' },
        { id: 'direct_round_1_synth_bass', name: 'Direct Round 1 Synth Bass' },
        { id: 'direct_crystal_breath_mid_pad', name: 'Direct Crystal Breath Mid Pad' },
      ],
      max_tempo: 76,
      min_tempo: 58,
      name: 'Cinematic Minimal Tense',
      previews: [
        {
          content_type: 'audio/mp3',
          url: 'https://public-cdn.ampermusic.com/bands/previews/cinematic_minimal_tense_band_1_v1.mp3',
        },
        {
          content_type: 'audio/mp3',
          url: 'https://public-cdn.ampermusic.com/bands/previews/cinematic_minimal_tense_band_2_v1.mp3',
        },
      ],
      tags: [
        'Tense',
        'Cinematic',
        'Negative',
        'Simple Meter',
        '4/4',
        'Natural Minor',
        'Dorian',
        'Minimal',
        'Adagio',
        'Single Region',
        'Main',
        'Entertainment',
        'Politics',
        'Keys',
        'Mid Pads',
        'Fast',
        'Slow',
        'Slow',
        'Voice',
        'Medium Bright',
        'Non Noisy',
        'Medium Thick',
        'Angelic',
        'Direct',
        'Percussion',
        'Perc FX',
        'Misc',
        'Acoustic Pianos',
        'Grand',
        'Nice',
        'Roomy',
        'Pop',
        'Upright',
        'Clean',
        'Classic',
        'Keyboards',
        'Digital Keyboard',
        'Strings',
        'Synth Basses',
        'Fast',
        'Dark',
        'Thick',
        'Sub',
        'Synth Mallets',
        'Dull',
        'Mid Synth Beds',
        'Slow',
        'None',
        'Medium Noisy',
        'Harsh',
        'Fast',
        'Airy',
        'Long Textures',
        'Ambience',
        'Synth Texture',
        'Ethereal',
        'Set Kicks',
        'Processed',
        'Hubcap Mallet',
        'Wide',
        'Tickie',
        'Airy',
        'Chamber',
        'Thin',
        'Organ',
        'Cello Ensemble',
        'Sweet',
        'Big',
        'Di',
        'Raw',
        'Bright',
        'Tight',
        'Chorus',
        'Buzzy',
        'Huge',
        'Warm',
        'Jazz',
        'Brass',
        'String',
        'Hollow',
        'Woodwind',
        'Breathy',
        'Crystal',
        'Rhodes',
        'Synth Piano',
        'Noisy',
        'Woody',
        'Metallic',
        'Reverse Piano',
        'Full',
        'Foley',
        'Piano',
        'Clean',
        'Delayed',
        'Reverb',
        'Low Passed',
        'Large',
        'Medium',
        'Small',
      ],
    },
  ],
})

export type Descriptors = Schema.Schema.Type<typeof DescriptorsSchema>

export const DescriptorsListResultSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(DescriptorsSchema).annotate({ description: 'List of descriptors' }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page that is returned' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
}).annotate({
  description: 'List Descriptors results',
  jsonSchemaExamples: [
    {
      data: [
        {
          average_render_speed: 8.242664029014177,
          bands: [
            { id: 'cinematic_minimal_tense_band_1', name: 'Cinematic Minimal Tense Band 1' },
            { id: 'cinematic_minimal_tense_band_2', name: 'Cinematic Minimal Tense Band 2' },
          ],
          id: 'cinematic_minimal_tense',
          instruments: [
            { id: 'blue_synth_pad', name: 'Warm Pad - Lush' },
            { id: 'direct_round_1_synth_bass', name: 'Direct Round 1 Synth Bass' },
            { id: 'direct_crystal_breath_mid_pad', name: 'Direct Crystal Breath Mid Pad' },
          ],
          max_tempo: 76,
          min_tempo: 58,
          name: 'Cinematic Minimal Tense',
          previews: [
            {
              content_type: 'audio/mp3',
              url: 'https://public-cdn.ampermusic.com/bands/previews/cinematic_minimal_tense_band_1_v1.mp3',
            },
            {
              content_type: 'audio/mp3',
              url: 'https://public-cdn.ampermusic.com/bands/previews/cinematic_minimal_tense_band_2_v1.mp3',
            },
          ],
          tags: [
            'Tense',
            'Cinematic',
            'Negative',
            'Simple Meter',
            '4/4',
            'Natural Minor',
            'Dorian',
            'Minimal',
            'Adagio',
            'Single Region',
            'Main',
            'Entertainment',
            'Politics',
            'Keys',
            'Mid Pads',
            'Fast',
            'Slow',
            'Slow',
            'Voice',
            'Medium Bright',
            'Non Noisy',
            'Medium Thick',
            'Angelic',
            'Direct',
            'Percussion',
            'Perc FX',
            'Misc',
            'Acoustic Pianos',
            'Grand',
            'Nice',
            'Roomy',
            'Pop',
            'Upright',
            'Clean',
            'Classic',
            'Keyboards',
            'Digital Keyboard',
            'Strings',
            'Synth Basses',
            'Fast',
            'Dark',
            'Thick',
            'Sub',
            'Synth Mallets',
            'Dull',
            'Mid Synth Beds',
            'Slow',
            'None',
            'Medium Noisy',
            'Harsh',
            'Fast',
            'Airy',
            'Long Textures',
            'Ambience',
            'Synth Texture',
            'Ethereal',
            'Set Kicks',
            'Processed',
            'Hubcap Mallet',
            'Wide',
            'Tickie',
            'Airy',
            'Chamber',
            'Thin',
            'Organ',
            'Cello Ensemble',
            'Sweet',
            'Big',
            'Di',
            'Raw',
            'Bright',
            'Tight',
            'Chorus',
            'Buzzy',
            'Huge',
            'Warm',
            'Jazz',
            'Brass',
            'String',
            'Hollow',
            'Woodwind',
            'Breathy',
            'Crystal',
            'Rhodes',
            'Synth Piano',
            'Noisy',
            'Woody',
            'Metallic',
            'Reverse Piano',
            'Full',
            'Foley',
            'Piano',
            'Clean',
            'Delayed',
            'Reverb',
            'Low Passed',
            'Large',
            'Medium',
            'Small',
          ],
        },
      ],
      page: 1,
      per_page: 1,
    },
  ],
})

export type DescriptorsListResult = Schema.Schema.Type<typeof DescriptorsListResultSchema>

export const DownloadHistoryFormatDetailsSchema = Schema.Struct({
  format: Schema.optionalKey(
    Schema.String.annotate({ description: 'The format of the downloaded media' }),
  ),
  size: Schema.optionalKey(
    Schema.String.annotate({ description: 'The size of the downloaded media' }),
  ),
}).annotate({
  description: 'Information about the format of a download',
  jsonSchemaExamples: [{ format: 'jpg', size: 'medium' }],
})

export type DownloadHistoryFormatDetails = Schema.Schema.Type<
  typeof DownloadHistoryFormatDetailsSchema
>

export const DownloadHistoryMediaDetailsSchema = Schema.Struct({
  format: Schema.optionalKey(DownloadHistoryFormatDetailsSchema),
  id: Schema.String.annotate({ description: 'ID of the download history media details' }),
}).annotate({
  description: 'Information about the downloaded media',
  jsonSchemaExamples: [{ format: { format: 'jpg', size: 'medium' }, id: '1234567' }],
})

export type DownloadHistoryMediaDetails = Schema.Schema.Type<
  typeof DownloadHistoryMediaDetailsSchema
>

export const DownloadHistoryRevshareDetailsSchema = Schema.Struct({
  purchase_amount: Schema.String.annotate({ description: 'The amount charged for the license' }),
  purchase_currency: Schema.String.annotate({
    description: 'The currency the amount was charged in',
  }),
}).annotate({
  description: 'Pricing information for revenue-sharing transactions',
  jsonSchemaExamples: [{ purchase_amount: '8.65', purchase_currency: 'USD' }],
})

export type DownloadHistoryRevshareDetails = Schema.Schema.Type<
  typeof DownloadHistoryRevshareDetailsSchema
>

export const DownloadHistoryUserDetailsSchema = Schema.Struct({
  username: Schema.String.annotate({ description: 'The name of the user who downloaded the item' }),
}).annotate({ description: 'Information about a user', jsonSchemaExamples: [{ username: 'jdoe' }] })

export type DownloadHistoryUserDetails = Schema.Schema.Type<typeof DownloadHistoryUserDetailsSchema>

export const DownloadHistorySchema = Schema.Struct({
  audio: Schema.optionalKey(DownloadHistoryMediaDetailsSchema),
  download_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Date the media was downloaded the first time' }),
  id: Schema.String.annotate({ description: 'ID of the download' }),
  image: Schema.optionalKey(DownloadHistoryMediaDetailsSchema),
  is_downloadable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Specifies if the media is downloadable via its respective downloads endpoint',
    }),
  ),
  license: Schema.String.annotate({ description: 'The name of the license of this download' }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The metadata that was passed in the original licensing request',
    }),
  ),
  revshare: Schema.optionalKey(DownloadHistoryRevshareDetailsSchema),
  subscription_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the subscription used to perform this download' }),
  ),
  user: Schema.optionalKey(DownloadHistoryUserDetailsSchema),
  video: Schema.optionalKey(DownloadHistoryMediaDetailsSchema),
}).annotate({
  description:
    "Information about a downloaded media item. Applicable for all media types, only one of 'audio', 'image' or 'video' will be in a single DownloadHistory object",
  jsonSchemaExamples: [
    {
      download_time: '2021-05-20T20:31:46.000Z',
      id: 'a24499ca3ccd912a6d8316d45f953ef092',
      image: { format: { size: 'medium' }, id: '1234567' },
      is_downloadable: true,
      license: 'standard',
      subscription_id: 's12345678',
      user: { username: 'jdoe' },
    },
  ],
})

export type DownloadHistory = Schema.Schema.Type<typeof DownloadHistorySchema>

export const DownloadHistoryDataListSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(DownloadHistorySchema).annotate({ description: 'Download events' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Error list; appears only if there was an error',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Server-generated message, if any' }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The current page of results' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The number of results per page' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of results across all pages',
    }),
  ),
}).annotate({
  description: 'List of download events',
  jsonSchemaExamples: [
    {
      data: [
        {
          download_time: '2021-07-15T15:46:34.000Z',
          id: 'e1eba3833793e77188d22caae8bac9f2cd',
          image: { format: { size: 'original' }, id: '9763363ao' },
          is_downloadable: false,
          license: 'premier_editorial_all_digital',
          metadata: {
            client: 'Company A',
            job: 'Important project',
            other: 'Important media',
            purchase_order: '123456',
          },
          subscription_id: 's12345678',
          user: { username: 'editorial_test_account_002' },
        },
      ],
      page: 1,
      per_page: 1,
      total_count: 2890,
    },
  ],
})

export type DownloadHistoryDataList = Schema.Schema.Type<typeof DownloadHistoryDataListSchema>

export const EditorialAssetsSchema = Schema.Struct({
  medium_jpg: Schema.optionalKey(ImageSizeDetailsSchema),
  original: Schema.optionalKey(ImageSizeDetailsSchema),
  small_jpg: Schema.optionalKey(ImageSizeDetailsSchema),
  thumb_170: Schema.optionalKey(ThumbnailSchema),
  thumb_220: Schema.optionalKey(ThumbnailSchema),
  watermark_1500: Schema.optionalKey(ThumbnailSchema),
  watermark_450: Schema.optionalKey(ThumbnailSchema),
}).annotate({
  description: 'Asset information, including size and thumbnail URLs',
  jsonSchemaExamples: [
    {
      medium_jpg: { display_name: 'Med', height: 617, is_licensable: true, width: 1000 },
      original: { display_name: 'Original', height: 3693, is_licensable: true, width: 5985 },
      small_jpg: { display_name: 'Small', height: 309, is_licensable: true, width: 500 },
      thumb_170: {
        height: 105,
        url: 'https://editorial01.qa.shuttercorp.net/thumb/10687730b/272a999e/Shutterstock_10687730b.jpg',
        width: 170,
      },
      thumb_220: {
        height: 136,
        url: 'https://editorial01.qa.shuttercorp.net/thumb-220/10687730b/927a6ebe/Shutterstock_10687730b.jpg',
        width: 220,
      },
      watermark_1500: {
        height: 926,
        url: 'https://editorial01.qa.shuttercorp.net/wm-preview-1500/10687730b/ee2d7ae1/Shutterstock_10687730b.jpg',
        width: 1500,
      },
      watermark_450: {
        height: 278,
        url: 'https://editorial01.qa.shuttercorp.net/wm-preview-450/10687730b/ff2443ad/Shutterstock_10687730b.jpg',
        width: 450,
      },
    },
  ],
})

export type EditorialAssets = Schema.Schema.Type<typeof EditorialAssetsSchema>

export const EditorialCategorySchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'Name of an editorial category',
  jsonSchemaExamples: [{ name: 'Awards' }],
})

export type EditorialCategory = Schema.Schema.Type<typeof EditorialCategorySchema>

export const EditorialCategoryResultsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(EditorialCategorySchema).annotate({ description: 'List of editorial categories' }),
  ),
}).annotate({
  description: 'List of editorial categories',
  jsonSchemaExamples: [{ data: [{ name: 'Animal' }, { name: 'Awards' }, { name: 'Art' }] }],
})

export type EditorialCategoryResults = Schema.Schema.Type<typeof EditorialCategoryResultsSchema>

export const EditorialContentSchema = Schema.Struct({
  aspect: Schema.optionalKey(Schema.Number),
  assets: Schema.optionalKey(EditorialAssetsSchema),
  byline: Schema.optionalKey(Schema.String),
  caption: Schema.optionalKey(Schema.String),
  categories: Schema.optionalKey(
    Schema.Array(EditorialCategorySchema).annotate({ description: 'List of categories' }),
  ),
  date_taken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.String,
  keywords: Schema.optionalKey(Schema.Array(Schema.String)),
  special_instructions: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'Metadata about editorial content',
  jsonSchemaExamples: [
    {
      aspect: 1.621,
      assets: {
        medium_jpg: { display_name: 'Med', height: 617, is_licensable: true, width: 1000 },
        original: { display_name: 'Original', height: 3693, is_licensable: true, width: 5985 },
        small_jpg: { display_name: 'Small', height: 309, is_licensable: true, width: 500 },
        thumb_170: {
          height: 105,
          url: 'https://editorial01.qa.shuttercorp.net/thumb/10687730b/272a999e/Shutterstock_10687730b.jpg',
          width: 170,
        },
        thumb_220: {
          height: 136,
          url: 'https://editorial01.qa.shuttercorp.net/thumb-220/10687730b/927a6ebe/Shutterstock_10687730b.jpg',
          width: 220,
        },
        watermark_1500: {
          height: 926,
          url: 'https://editorial01.qa.shuttercorp.net/wm-preview-1500/10687730b/ee2d7ae1/Shutterstock_10687730b.jpg',
          width: 1500,
        },
        watermark_450: {
          height: 278,
          url: 'https://editorial01.qa.shuttercorp.net/wm-preview-450/10687730b/ff2443ad/Shutterstock_10687730b.jpg',
          width: 450,
        },
      },
      byline: 'Jon Super/AP/Shutterstock',
      caption: '',
      categories: [{ name: 'Sport' }],
      date_taken: '2021-05-11',
      description:
        "Security and stewards stand outside the Old Trafford stadium in Manchester, England, ahead of the English Premier League soccer match between Manchester United and Leicester City. This is the first Manchester United home match since fans protested against American owner Joel Glazer, forcing the postponement of the team's Premier League game against Liverpool. The protests prompted Glazer to publish a letter in which he pledged to accelerate discussions with fans about supporters being able to have a greater say at the club",
      id: '10687730b',
      keywords: [
        'england',
        'europe',
        'leicester city fc',
        'manchester',
        'manchester united fc',
        "men's soccer",
        "men's sports",
        'premier league',
        'professional soccer',
        'soccer',
        'sports',
        'united kingdom',
        'western europe',
        'wsoc',
      ],
      title: 'Soccer Premier League, Manchester, United Kingdom - 11 May 2021',
    },
  ],
})

export type EditorialContent = Schema.Schema.Type<typeof EditorialContentSchema>

export const EditorialContentDataListSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(EditorialContentSchema).annotate({ description: 'Editorial items' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Error list; appears only if there was an error',
    }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Optional error message' })),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page of the response' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count of all results' }),
  ),
}).annotate({
  description: 'List of editorial items',
  jsonSchemaExamples: [
    {
      data: [
        {
          aspect: 1.621,
          assets: {
            medium_jpg: { display_name: 'Med', height: 617, is_licensable: true, width: 1000 },
            original: { display_name: 'Original', height: 3693, is_licensable: true, width: 5985 },
            small_jpg: { display_name: 'Small', height: 309, is_licensable: true, width: 500 },
            thumb_170: {
              height: 105,
              url: 'https://editorial01.qa.shuttercorp.net/thumb/10687730b/272a999e/Shutterstock_10687730b.jpg',
              width: 170,
            },
            thumb_220: {
              height: 136,
              url: 'https://editorial01.qa.shuttercorp.net/thumb-220/10687730b/927a6ebe/Shutterstock_10687730b.jpg',
              width: 220,
            },
            watermark_1500: {
              height: 926,
              url: 'https://editorial01.qa.shuttercorp.net/wm-preview-1500/10687730b/ee2d7ae1/Shutterstock_10687730b.jpg',
              width: 1500,
            },
            watermark_450: {
              height: 278,
              url: 'https://editorial01.qa.shuttercorp.net/wm-preview-450/10687730b/ff2443ad/Shutterstock_10687730b.jpg',
              width: 450,
            },
          },
          byline: 'Jon Super/AP/Shutterstock',
          caption: '',
          categories: [{ name: 'Sport' }],
          date_taken: '2021-05-11',
          description:
            "Security and stewards stand outside the Old Trafford stadium in Manchester, England, ahead of the English Premier League soccer match between Manchester United and Leicester City. This is the first Manchester United home match since fans protested against American owner Joel Glazer, forcing the postponement of the team's Premier League game against Liverpool. The protests prompted Glazer to publish a letter in which he pledged to accelerate discussions with fans about supporters being able to have a greater say at the club",
          id: '10687730b',
          keywords: [
            'england',
            'europe',
            'leicester city fc',
            'manchester',
            'manchester united fc',
            "men's soccer",
            "men's sports",
            'premier league',
            'professional soccer',
            'soccer',
            'sports',
            'united kingdom',
            'western europe',
            'wsoc',
          ],
          title: 'Soccer Premier League, Manchester, United Kingdom - 11 May 2021',
        },
      ],
      page: 1,
      per_page: 5,
      total_count: 16,
    },
  ],
})

export type EditorialContentDataList = Schema.Schema.Type<typeof EditorialContentDataListSchema>

export const EditorialCoverItemSchema = Schema.Struct({
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.String,
  url: Schema.String,
  width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({
  description: 'Cover image for editorial livefeed',
  jsonSchemaExamples: [
    {
      height: 117,
      id: '9763363q',
      url: 'https://editorial01.qa.shuttercorp.net/thumb/9763363q/51e28f39/Shutterstock_9763363q.jpg',
      width: 170,
    },
  ],
})

export type EditorialCoverItem = Schema.Schema.Type<typeof EditorialCoverItemSchema>

export const EditorialImageCategoryResultsSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(EditorialCategorySchema)),
}).annotate({
  description: 'List of editorial categories',
  jsonSchemaExamples: [
    { data: [{ name: 'Animal' }, { name: 'Awards' }, { name: 'Art' }, { name: 'Film Stills' }] },
  ],
})

export type EditorialImageCategoryResults = Schema.Schema.Type<
  typeof EditorialImageCategoryResultsSchema
>

export const EditorialImageContentDataListSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(EditorialContentSchema).annotate({ description: 'Editorial items' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Error list; appears only if there was an error',
    }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Optional error message' })),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page of the response' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count of all results' }),
  ),
}).annotate({
  description: 'List of editorial items',
  jsonSchemaExamples: [
    {
      data: [
        {
          aspect: 1.621,
          assets: {
            medium_jpg: { display_name: 'Med', height: 617, is_licensable: true, width: 1000 },
            original: { display_name: 'Original', height: 3693, is_licensable: true, width: 5985 },
            small_jpg: { display_name: 'Small', height: 309, is_licensable: true, width: 500 },
            thumb_170: {
              height: 105,
              url: 'https://editorial01.qa.shuttercorp.net/thumb/10687730b/272a999e/Shutterstock_10687730b.jpg',
              width: 170,
            },
            thumb_220: {
              height: 136,
              url: 'https://editorial01.qa.shuttercorp.net/thumb-220/10687730b/927a6ebe/Shutterstock_10687730b.jpg',
              width: 220,
            },
            watermark_1500: {
              height: 926,
              url: 'https://editorial01.qa.shuttercorp.net/wm-preview-1500/10687730b/ee2d7ae1/Shutterstock_10687730b.jpg',
              width: 1500,
            },
            watermark_450: {
              height: 278,
              url: 'https://editorial01.qa.shuttercorp.net/wm-preview-450/10687730b/ff2443ad/Shutterstock_10687730b.jpg',
              width: 450,
            },
          },
          byline: 'Jon Super/AP/Shutterstock',
          caption: '',
          categories: [{ name: 'Sport' }],
          date_taken: '2021-05-11',
          description:
            "Security and stewards stand outside the Old Trafford stadium in Manchester, England, ahead of the English Premier League soccer match between Manchester United and Leicester City. This is the first Manchester United home match since fans protested against American owner Joel Glazer, forcing the postponement of the team's Premier League game against Liverpool. The protests prompted Glazer to publish a letter in which he pledged to accelerate discussions with fans about supporters being able to have a greater say at the club",
          id: '10687730b',
          keywords: [
            'england',
            'europe',
            'leicester city fc',
            'manchester',
            'manchester united fc',
            "men's soccer",
            "men's sports",
            'premier league',
            'professional soccer',
            'soccer',
            'sports',
            'united kingdom',
            'western europe',
            'wsoc',
          ],
          title: 'Soccer Premier League, Manchester, United Kingdom - 11 May 2021',
        },
      ],
      page: 1,
      per_page: 1,
      total_count: 23,
    },
  ],
})

export type EditorialImageContentDataList = Schema.Schema.Type<
  typeof EditorialImageContentDataListSchema
>

export const EditorialImageLivefeedSchema = Schema.Struct({
  cover_item: Schema.optionalKey(EditorialCoverItemSchema),
  created_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the livefeed was initially created' }),
  ),
  id: Schema.String.annotate({ description: 'Livefeed ID' }),
  name: Schema.String.annotate({ description: 'Name of the livefeed' }),
  total_item_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total count of items in the livefeed',
  }),
}).annotate({
  description: 'Metadata about editorial livefeed',
  jsonSchemaExamples: [
    {
      cover_item: {
        height: 117,
        id: '9763363q',
        url: 'https://editorial01.qa.shuttercorp.net/thumb/9763363q/51e28f39/Shutterstock_9763363q.jpg',
        width: 170,
      },
      created_time: '2018-07-17T12:42:03+00:00',
      id: '2018%2F07%2F17%2FPrince%20Charles%20and%20Camilla%20Duchess%20of%20Cornwall%20visit%20to%20Cornwall%2C%20Day%202',
      name: 'Prince Charles and Camilla Duchess of Cornwall visit to Cornwall, Day 2',
      total_item_count: 38,
    },
  ],
})

export type EditorialImageLivefeed = Schema.Schema.Type<typeof EditorialImageLivefeedSchema>

export const EditorialLivefeedSchema = Schema.Struct({
  cover_item: Schema.optionalKey(EditorialCoverItemSchema),
  created_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the livefeed was initially created' }),
  ),
  id: Schema.String.annotate({ description: 'Livefeed ID' }),
  name: Schema.String.annotate({ description: 'Name of the livefeed' }),
  total_item_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total count of items in the livefeed',
  }),
}).annotate({
  description: 'Metadata about editorial livefeed',
  jsonSchemaExamples: [
    {
      cover_item: {
        height: 117,
        id: '9763363q',
        url: 'https://editorial01.qa.shuttercorp.net/thumb/9763363q/51e28f39/Shutterstock_9763363q.jpg',
        width: 170,
      },
      created_time: '2018-07-17T12:42:03+00:00',
      id: '2018%2F07%2F17%2FPrince%20Charles%20and%20Camilla%20Duchess%20of%20Cornwall%20visit%20to%20Cornwall%2C%20Day%202',
      name: 'Prince Charles and Camilla Duchess of Cornwall visit to Cornwall, Day 2',
      total_item_count: 38,
    },
  ],
})

export type EditorialLivefeed = Schema.Schema.Type<typeof EditorialLivefeedSchema>

export const EditorialImageLivefeedListSchema = Schema.Struct({
  data: Schema.Array(EditorialLivefeedSchema).annotate({ description: 'Editorial livefeeds' }),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Optional error message' })),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page of the response' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
  total_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total count of all results',
  }),
}).annotate({
  description: 'List of editorial livefeeds',
  jsonSchemaExamples: [
    {
      data: [
        {
          cover_item: {
            height: 117,
            id: '9763363q',
            url: 'https://editorial01.qa.shuttercorp.net/thumb/9763363q/51e28f39/Shutterstock_9763363q.jpg',
            width: 170,
          },
          created_time: '2018-07-17T12:42:03+00:00',
          id: '2018%2F07%2F17%2FPrince%20Charles%20and%20Camilla%20Duchess%20of%20Cornwall%20visit%20to%20Cornwall%2C%20Day%202',
          name: 'Prince Charles and Camilla Duchess of Cornwall visit to Cornwall, Day 2',
          total_item_count: 38,
        },
      ],
      page: 1,
      per_page: 1,
      total_count: 5300,
    },
  ],
})

export type EditorialImageLivefeedList = Schema.Schema.Type<typeof EditorialImageLivefeedListSchema>

export const EditorialLivefeedListSchema = Schema.Struct({
  data: Schema.Array(EditorialLivefeedSchema).annotate({ description: 'Editorial livefeeds' }),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Optional error message' })),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page of the response' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
  total_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total count of all results',
  }),
}).annotate({
  description: 'List of editorial livefeeds',
  jsonSchemaExamples: [
    {
      data: [
        {
          cover_item: {
            height: 117,
            id: '9763363q',
            url: 'https://editorial01.qa.shuttercorp.net/thumb/9763363q/51e28f39/Shutterstock_9763363q.jpg',
            width: 170,
          },
          created_time: '2018-07-17T12:42:03+00:00',
          id: '2018%2F07%2F17%2FPrince%20Charles%20and%20Camilla%20Duchess%20of%20Cornwall%20visit%20to%20Cornwall%2C%20Day%202',
          name: 'Prince Charles and Camilla Duchess of Cornwall visit to Cornwall, Day 2',
          total_item_count: 38,
        },
      ],
      page: 1,
      per_page: 1,
      total_count: 56,
    },
  ],
})

export type EditorialLivefeedList = Schema.Schema.Type<typeof EditorialLivefeedListSchema>

export const EditorialSearchResultsSchema = Schema.Struct({
  data: Schema.Array(EditorialContentSchema).annotate({ description: 'Editorial items' }),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Optional error message' })),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cursor value that represents the next page of results',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page of the response' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
  prev: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cursor value that represents the previous page of results',
    }),
  ),
  search_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the search request' }),
  ),
  total_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total count of all results',
  }),
}).annotate({
  description: 'Editorial search results',
  jsonSchemaExamples: [
    {
      data: [
        {
          aspect: 1.621,
          assets: {
            medium_jpg: { display_name: 'Med', height: 617, is_licensable: true, width: 1000 },
            original: { display_name: 'Original', height: 3693, is_licensable: true, width: 5985 },
            small_jpg: { display_name: 'Small', height: 309, is_licensable: true, width: 500 },
            thumb_170: {
              height: 105,
              url: 'https://editorial01.qa.shuttercorp.net/thumb/10687730b/272a999e/Shutterstock_10687730b.jpg',
              width: 170,
            },
            thumb_220: {
              height: 136,
              url: 'https://editorial01.qa.shuttercorp.net/thumb-220/10687730b/927a6ebe/Shutterstock_10687730b.jpg',
              width: 220,
            },
            watermark_1500: {
              height: 926,
              url: 'https://editorial01.qa.shuttercorp.net/wm-preview-1500/10687730b/ee2d7ae1/Shutterstock_10687730b.jpg',
              width: 1500,
            },
            watermark_450: {
              height: 278,
              url: 'https://editorial01.qa.shuttercorp.net/wm-preview-450/10687730b/ff2443ad/Shutterstock_10687730b.jpg',
              width: 450,
            },
          },
          byline: 'Jon Super/AP/Shutterstock',
          caption: '',
          categories: [{ name: 'Sport' }],
          date_taken: '2021-05-11',
          description:
            "Security and stewards stand outside the Old Trafford stadium in Manchester, England, ahead of the English Premier League soccer match between Manchester United and Leicester City. This is the first Manchester United home match since fans protested against American owner Joel Glazer, forcing the postponement of the team's Premier League game against Liverpool. The protests prompted Glazer to publish a letter in which he pledged to accelerate discussions with fans about supporters being able to have a greater say at the club",
          id: '10687730b',
          keywords: [
            'england',
            'europe',
            'leicester city fc',
            'manchester',
            'manchester united fc',
            "men's soccer",
            "men's sports",
            'premier league',
            'professional soccer',
            'soccer',
            'sports',
            'united kingdom',
            'western europe',
            'wsoc',
          ],
          title: 'Soccer Premier League, Manchester, United Kingdom - 11 May 2021',
        },
      ],
      next: 'eyJ2IjoyLCJzIjoxLCJwIjpbMF19',
      per_page: 1,
      prev: '',
      search_id: 'BaMzOAkpHIvfnuWVRFs1ag',
      total_count: 46845,
    },
  ],
})

export type EditorialSearchResults = Schema.Schema.Type<typeof EditorialSearchResultsSchema>

export const EditorialUpdatedContentSchema = Schema.Struct({
  aspect: Schema.optionalKey(Schema.Number),
  assets: Schema.optionalKey(EditorialAssetsSchema),
  byline: Schema.optionalKey(Schema.String),
  caption: Schema.optionalKey(Schema.String),
  categories: Schema.optionalKey(
    Schema.Array(EditorialCategorySchema).annotate({ description: 'List of categories' }),
  ),
  commercial_status: Schema.optionalKey(
    Schema.Struct({
      reason: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
  created_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  date_taken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.String,
  keywords: Schema.optionalKey(Schema.Array(Schema.String)),
  rights: Schema.optionalKey(Schema.Struct({ countries: Schema.optionalKey(Schema.String) })),
  special_instructions: Schema.optionalKey(Schema.String),
  supplier_code: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  updated_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updates: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  description: 'Metadata about updated editorial content',
  jsonSchemaExamples: [
    {
      aspect: 1.481,
      assets: {
        medium_jpg: { display_name: 'Med', height: 675, is_licensable: true, width: 1000 },
        original: { display_name: 'Original', height: 3263, is_licensable: true, width: 4831 },
        small_jpg: { display_name: 'Small', height: 337, is_licensable: true, width: 500 },
        thumb_170: {
          height: 115,
          url: 'https://editorial01.shutterstock.com/thumb/9804979n/c4377a53/Shutterstock_9804979n.jpg',
          width: 170,
        },
        thumb_220: {
          height: 149,
          url: 'https://editorial01.shutterstock.com/thumb-220/9804979n/c57a68c7/Shutterstock_9804979n.jpg',
          width: 220,
        },
        watermark_1500: {
          height: 1500,
          url: 'https://editorial01.shutterstock.com/wm-preview-1500/9933285a/ab82fea4/Shutterstock_9933285a.jpg',
          width: 1040,
        },
        watermark_450: {
          height: 304,
          url: 'https://editorial01.shutterstock.com/wm-preview-450/9804979n/37d19dce/Shutterstock_9804979n.jpg',
          width: 450,
        },
      },
      byline: 'ALEX HOFFORD/EPA-EFE/Shutterstock',
      caption: '',
      categories: [],
      commercial_status: { status: 'available' },
      date_taken: '2018-08-24',
      description:
        'Members of the TyLoo e-Sports team from China prepare to face off against the Kinguin e-Sports team from Poland at the ICBC (Asia) e-Sports and Music Festival Hong Kong 2018, Hong Kong, China, 24 August 2018. The festival runs from 24 to 26 August with professional gamers from around the world competing in international e-sports tournaments.',
      id: '9804979n',
      keywords: [],
      rights: { countries: 'CAN,+DEU,+GBR,+USA,-*' },
      supplier_code: 'EPA',
      title: 'Hong Kong kicks off international e-Sports competition, China - 24 Aug 2018',
      updated_time: '2019-07-15T20:04:44-04:00',
      updates: ['addition'],
    },
  ],
})

export type EditorialUpdatedContent = Schema.Schema.Type<typeof EditorialUpdatedContentSchema>

export const EditorialUpdatedResultsSchema = Schema.Struct({
  data: Schema.Array(EditorialUpdatedContentSchema).annotate({
    description: 'Editorial updated items',
  }),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Optional error message' })),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cursor value that represents the next page of results',
    }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
  prev: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cursor value that represents the previous page of results',
    }),
  ),
}).annotate({
  description: 'Editorial updated results',
  jsonSchemaExamples: [
    {
      data: [
        {
          aspect: 1.481,
          assets: {
            medium_jpg: { display_name: 'Med', height: 675, is_licensable: true, width: 1000 },
            original: { display_name: 'Original', height: 3263, is_licensable: true, width: 4831 },
            small_jpg: { display_name: 'Small', height: 337, is_licensable: true, width: 500 },
            thumb_170: {
              height: 115,
              url: 'https://editorial01.shutterstock.com/thumb/9804979n/c4377a53/Shutterstock_9804979n.jpg',
              width: 170,
            },
            thumb_220: {
              height: 149,
              url: 'https://editorial01.shutterstock.com/thumb-220/9804979n/c57a68c7/Shutterstock_9804979n.jpg',
              width: 220,
            },
            watermark_1500: {
              height: 1500,
              url: 'https://editorial01.shutterstock.com/wm-preview-1500/9933285a/ab82fea4/Shutterstock_9933285a.jpg',
              width: 1040,
            },
            watermark_450: {
              height: 304,
              url: 'https://editorial01.shutterstock.com/wm-preview-450/9804979n/37d19dce/Shutterstock_9804979n.jpg',
              width: 450,
            },
          },
          byline: 'ALEX HOFFORD/EPA-EFE/Shutterstock',
          caption: '',
          categories: [],
          commercial_status: { status: 'available' },
          date_taken: '2018-08-24',
          description:
            'Members of the TyLoo e-Sports team from China prepare to face off against the Kinguin e-Sports team from Poland at the ICBC (Asia) e-Sports and Music Festival Hong Kong 2018, Hong Kong, China, 24 August 2018. The festival runs from 24 to 26 August with professional gamers from around the world competing in international e-sports tournaments.',
          id: '9804979n',
          keywords: [],
          rights: { countries: 'CAN,+DEU,+GBR,+USA,-*' },
          supplier_code: 'EPA',
          title: 'Hong Kong kicks off international e-Sports competition, China - 24 Aug 2018',
          updated_time: '2019-07-15T20:04:44-04:00',
          updates: ['addition'],
        },
      ],
      next: 'eyJ2IjoxLCJzIjoxfQ==',
      per_page: 1,
      prev: '',
    },
  ],
})

export type EditorialUpdatedResults = Schema.Schema.Type<typeof EditorialUpdatedResultsSchema>

export const VideoSizeDetailsSchema = Schema.Struct({
  display_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name of this video size' }),
  ),
  file_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'File size (in bytes) of this video size',
    }),
  ),
  format: Schema.optionalKey(Schema.String.annotate({ description: 'Format of this video size' })),
  fps: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Frames per second of this video size' }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Height of this video size' }),
  ),
  is_licensable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not videos can be licensed in this video size',
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Width of this video size' }),
  ),
}).annotate({
  description: 'Video asset information',
  jsonSchemaExamples: [
    {
      display_name: 'Original HD',
      file_size: 110359552,
      format: 'avc1',
      fps: 29.97,
      height: 1080,
      is_licensable: true,
      width: 1920,
    },
  ],
})

export type VideoSizeDetails = Schema.Schema.Type<typeof VideoSizeDetailsSchema>

export const VideoPreviewUrlSchema = Schema.Struct({
  url: Schema.String.annotate({ description: 'Direct URL to the image' }),
}).annotate({
  description: 'Video preview information',
  jsonSchemaExamples: [
    {
      url: 'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/stock-footage-camera-follows-hipster-millennial-young-woman-in-orange-jacket-running-up-on-top-of-mountain-summit.mp4',
    },
  ],
})

export type VideoPreviewUrl = Schema.Schema.Type<typeof VideoPreviewUrlSchema>

export const EditorialVideoAssetsSchema = Schema.Struct({
  original: Schema.optionalKey(VideoSizeDetailsSchema),
  preview_mp4: Schema.optionalKey(VideoPreviewUrlSchema),
  preview_webm: Schema.optionalKey(VideoPreviewUrlSchema),
  thumb_jpg: Schema.optionalKey(VideoPreviewUrlSchema),
}).annotate({
  description: 'Asset information, including size and thumbnail URLs',
  jsonSchemaExamples: [
    {
      original: {
        display_name: 'HD',
        file_size: 82233387,
        format: 'avc1',
        fps: 30,
        height: 1080,
        is_licensable: true,
        width: 1080,
      },
      preview_mp4: {
        url: 'https://qa.editorial-cdn.shuttercorp.net/wm-preview-mp4/10679854a/M0T7A13aNej2g82bMTI4NjY=/Shutterstock_10679854a.mp4',
      },
      preview_webm: {
        url: 'https://qa.editorial-cdn.shuttercorp.net/wm-preview-webm/10679854a/M4T6A63fN2j5g929MTI4NjY=/Shutterstock_10679854a.webm',
      },
      thumb_jpg: {
        url: 'https://qa.editorial-cdn.shuttercorp.net/thumb-1/10679854a/M5TcAf30Ncjcge2eMTI4NjY=/Shutterstock_10679854a.jpg',
      },
    },
  ],
})

export type EditorialVideoAssets = Schema.Schema.Type<typeof EditorialVideoAssetsSchema>

export const EditorialVideoCategoryResultsSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(EditorialCategorySchema)),
}).annotate({
  description: 'List of editorial video categories',
  jsonSchemaExamples: [
    { data: [{ name: 'Animal' }, { name: 'Awards' }, { name: 'Art' }, { name: 'Film Stills' }] },
  ],
})

export type EditorialVideoCategoryResults = Schema.Schema.Type<
  typeof EditorialVideoCategoryResultsSchema
>

export const EditorialVideoContentSchema = Schema.Struct({
  aspect: Schema.optionalKey(Schema.Number),
  assets: Schema.optionalKey(EditorialVideoAssetsSchema),
  byline: Schema.optionalKey(Schema.String),
  caption: Schema.optionalKey(Schema.String),
  categories: Schema.optionalKey(
    Schema.Array(EditorialCategorySchema).annotate({ description: 'List of categories' }),
  ),
  date_taken: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(Schema.String),
  id: Schema.String,
  keywords: Schema.optionalKey(Schema.Array(Schema.String)),
  title: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'Metadata about editorial content',
  jsonSchemaExamples: [
    {
      aspect: 1,
      assets: {
        original: {
          display_name: 'HD',
          file_size: 82233387,
          format: 'avc1',
          fps: 30,
          height: 1080,
          is_licensable: true,
          width: 1080,
        },
        preview_mp4: {
          url: 'https://qa.editorial-cdn.shuttercorp.net/wm-preview-mp4/10679854a/M0T7A13aNej2g82bMTI4NjY=/Shutterstock_10679854a.mp4',
        },
        preview_webm: {
          url: 'https://qa.editorial-cdn.shuttercorp.net/wm-preview-webm/10679854a/M4T6A63fN2j5g929MTI4NjY=/Shutterstock_10679854a.webm',
        },
        thumb_jpg: {
          url: 'https://qa.editorial-cdn.shuttercorp.net/thumb-1/10679854a/M5TcAf30Ncjcge2eMTI4NjY=/Shutterstock_10679854a.jpg',
        },
      },
      byline: 'ViralHog/Shutterstock',
      caption: '',
      categories: [],
      date_taken: '2020-11-13',
      description:
        'Info from Licensor: "Peeps the Canadian Goose has been raised with our family since a gosling. Peeps has made appearances on our local news channels, TV shows, and local newspapers. He has been trained to fly next to four wheelers, jet ski\'s, and boats. He has brought joy to many people during the pandemic including those with cancer."',
      id: '10679854a',
      keywords: [
        '2020',
        'adorable',
        'birds',
        'bizarre',
        'canadian goose',
        'cute',
        'domesticated animals',
        'entertainment',
        'feel good',
        'flew',
        'flies',
        'fly',
        'flying',
        'fun',
        'goose',
        'jet skis',
        'nature',
        'odd',
        'pets',
        'played',
        'playing',
        'plays',
        'prior lake',
        'sports',
        'strange',
        'sweet',
        'usa',
        'viralhog',
        'virals',
        'water sports',
        'weird',
      ],
      title: 'Peeps the Goose Has a Blast on a Jet Ski, Prior Lake, Minnesota, USA - 13 Nov 2020',
    },
  ],
})

export type EditorialVideoContent = Schema.Schema.Type<typeof EditorialVideoContentSchema>

export const EditorialVideoSearchResultsSchema = Schema.Struct({
  data: Schema.Array(EditorialVideoContentSchema).annotate({ description: 'Editorial items' }),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Optional error message' })),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cursor value that represents the next page of results',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page of the response' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
  prev: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Cursor value that represents the previous page of results',
    }),
  ),
  search_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the search request' }),
  ),
  total_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total count of all results',
  }),
}).annotate({
  description: 'Editorial search results',
  jsonSchemaExamples: [
    {
      data: [
        {
          aspect: 1,
          assets: {
            original: {
              display_name: 'HD',
              file_size: 82233387,
              format: 'avc1',
              fps: 30,
              height: 1080,
              is_licensable: true,
              width: 1080,
            },
            preview_mp4: {
              url: 'https://qa.editorial-cdn.shuttercorp.net/wm-preview-mp4/10679854a/M0T7A13aNej2g82bMTI4NjY=/Shutterstock_10679854a.mp4',
            },
            preview_webm: {
              url: 'https://qa.editorial-cdn.shuttercorp.net/wm-preview-webm/10679854a/M4T6A63fN2j5g929MTI4NjY=/Shutterstock_10679854a.webm',
            },
            thumb_jpg: {
              url: 'https://qa.editorial-cdn.shuttercorp.net/thumb-1/10679854a/M5TcAf30Ncjcge2eMTI4NjY=/Shutterstock_10679854a.jpg',
            },
          },
          byline: 'ViralHog/Shutterstock',
          caption: '',
          categories: [],
          date_taken: '2020-11-13',
          description:
            'Info from Licensor: "Peeps the Canadian Goose has been raised with our family since a gosling. Peeps has made appearances on our local news channels, TV shows, and local newspapers. He has been trained to fly next to four wheelers, jet ski\'s, and boats. He has brought joy to many people during the pandemic including those with cancer."',
          id: '10679854a',
          keywords: [
            '2020',
            'adorable',
            'birds',
            'bizarre',
            'canadian goose',
            'cute',
            'domesticated animals',
            'entertainment',
            'feel good',
            'flew',
            'flies',
            'fly',
            'flying',
            'fun',
            'goose',
            'jet skis',
            'nature',
            'odd',
            'pets',
            'played',
            'playing',
            'plays',
            'prior lake',
            'sports',
            'strange',
            'sweet',
            'usa',
            'viralhog',
            'virals',
            'water sports',
            'weird',
          ],
          title:
            'Peeps the Goose Has a Blast on a Jet Ski, Prior Lake, Minnesota, USA - 13 Nov 2020',
        },
      ],
      next: 'eyJ2IjoyLCJzIjoyMCwicCI6WzBdfQ==',
      per_page: 1,
      prev: '',
      search_id: 'zhmz9zLmpQehdTPvg8cacQ',
      total_count: 331,
    },
  ],
})

export type EditorialVideoSearchResults = Schema.Schema.Type<
  typeof EditorialVideoSearchResultsSchema
>

export const FeaturedCollectionCoverItemSchema = Schema.Struct({
  url: Schema.String.annotate({ description: 'URL of the collection cover item' }),
}).annotate({
  description: 'Featured collection cover item metadata',
  jsonSchemaExamples: [
    {
      url: 'https://ak.picdn.net/assets/cms/b467415246debdab45825d915a548f8f79b57882-Collection_1_Thumnail.jpg',
    },
  ],
})

export type FeaturedCollectionCoverItem = Schema.Schema.Type<
  typeof FeaturedCollectionCoverItemSchema
>

export const FeaturedCollectionSchema = Schema.Struct({
  cover_item: Schema.optionalKey(FeaturedCollectionCoverItemSchema),
  created_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date that the collection was created' }),
  ),
  hero_item: Schema.optionalKey(
    FeaturedCollectionCoverItemSchema.annotate({
      description:
        'Top-level item that is meant as a cover asset, as the first asset seen to represent the collection',
    }),
  ),
  id: Schema.String.annotate({ description: 'Collection ID' }),
  items_updated_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date that an item in the collection was last added or removed' }),
  ),
  name: Schema.String.annotate({ description: 'Name of the collection' }),
  share_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique share url for the collection' }),
  ),
  total_item_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of items in the collection',
  }),
  updated_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date that the collection was last modified' }),
  ),
}).annotate({
  description: 'Metadata about a featured collection',
  jsonSchemaExamples: [
    {
      cover_item: {
        url: 'https://ak.picdn.net/assets/cms/b467415246debdab45825d915a548f8f79b57882-Collection_1_Thumnail.jpg',
      },
      created_time: '2021-07-07T13:10:24.000Z',
      id: '19853',
      items_updated_time: '2021-07-08T12:33:37.000Z',
      name: 'Exercise & Fitness',
      total_item_count: 82,
      updated_time: '2021-07-07T13:10:24.000Z',
    },
  ],
})

export type FeaturedCollection = Schema.Schema.Type<typeof FeaturedCollectionSchema>

export const FeaturedCollectionDataListSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(FeaturedCollectionSchema).annotate({ description: 'Featured collections' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Error list; appears only if there was an error',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Server-generated message, if any' }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page that is returned' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total count of all results across all pages',
    }),
  ),
}).annotate({
  description: 'List of featured collections',
  jsonSchemaExamples: [
    {
      data: [
        {
          cover_item: {
            url: 'https://ak.picdn.net/assets/cms/b467415246debdab45825d915a548f8f79b57882-Collection_1_Thumnail.jpg',
          },
          created_time: '2021-07-07T13:10:24.000Z',
          id: '19853',
          items_updated_time: '2021-07-08T12:33:37.000Z',
          name: 'Exercise & Fitness',
          total_item_count: 82,
          updated_time: '2021-07-07T13:10:24.000Z',
        },
      ],
      page: 1,
      per_page: 5,
      total_count: 123455,
    },
  ],
})

export type FeaturedCollectionDataList = Schema.Schema.Type<typeof FeaturedCollectionDataListSchema>

export const GenreListSchema = Schema.StructWithRest(
  Schema.Struct({ data: Schema.Array(Schema.String).annotate({ description: 'List of genres' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['data'].includes(key))))
  .annotate({
    description: 'List of audio genres',
    jsonSchemaExamples: [
      { data: ['Rock', 'Pop > Singer-Songwriter', 'Pop > Synth Pop', 'Production / Film Scores'] },
    ],
  })

export type GenreList = Schema.Schema.Type<typeof GenreListSchema>

export const ISOCountryCodeSchema = Schema.Union([
  Schema.Literals([
    'ABW',
    'AFG',
    'AGO',
    'AIA',
    'ALA',
    'ALB',
    'AND',
    'ARE',
    'ARG',
    'ARM',
    'ASM',
    'ATA',
    'ATF',
    'ATG',
    'AUS',
    'AUT',
    'AZE',
    'BDI',
    'BEL',
    'BEN',
    'BES',
    'BFA',
    'BGD',
    'BGR',
    'BHR',
    'BHS',
    'BIH',
    'BLM',
    'BLR',
    'BLZ',
    'BMU',
    'BOL',
    'BRA',
    'BRB',
    'BRN',
    'BTN',
    'BVT',
    'BWA',
    'CAF',
    'CAN',
    'CCK',
    'CHE',
    'CHL',
    'CHN',
    'CIV',
    'CMR',
    'COD',
    'COG',
    'COK',
    'COL',
    'COM',
    'CPV',
    'CRI',
    'CUB',
    'CUW',
    'CXR',
    'CYM',
    'CYP',
    'CZE',
    'DEU',
    'DJI',
    'DMA',
    'DNK',
    'DOM',
    'DZA',
    'ECU',
    'EGY',
    'ERI',
    'ESH',
    'ESP',
    'EST',
    'ETH',
    'FIN',
    'FJI',
    'FLK',
    'FRA',
    'FRO',
    'FSM',
    'GAB',
    'GBR',
    'GEO',
    'GGY',
    'GHA',
    'GIB',
    'GIN',
    'GLP',
    'GMB',
    'GNB',
    'GNQ',
    'GRC',
    'GRD',
    'GRL',
    'GTM',
    'GUF',
    'GUM',
    'GUY',
    'HKG',
    'HMD',
    'HND',
    'HRV',
    'HTI',
    'HUN',
    'IDN',
    'IMN',
    'IND',
    'IOT',
    'IRL',
    'IRN',
    'IRQ',
    'ISL',
    'ISR',
    'ITA',
    'JAM',
    'JEY',
    'JOR',
    'JPN',
    'KAZ',
    'KEN',
    'KGZ',
    'KHM',
    'KIR',
    'KNA',
    'KOR',
    'KWT',
    'LAO',
    'LBN',
    'LBR',
    'LBY',
    'LCA',
    'LIE',
    'LKA',
    'LSO',
    'LTU',
    'LUX',
    'LVA',
    'MAC',
    'MAF',
    'MAR',
    'MCO',
    'MDA',
    'MDG',
    'MDV',
    'MEX',
    'MHL',
    'MKD',
    'MLI',
    'MLT',
    'MMR',
    'MNE',
    'MNG',
    'MNP',
    'MOZ',
    'MRT',
    'MSR',
    'MTQ',
    'MUS',
    'MWI',
    'MYS',
    'MYT',
    'NAM',
    'NCL',
    'NER',
    'NFK',
    'NGA',
    'NIC',
    'NIU',
    'NLD',
    'NOR',
    'NPL',
    'NRU',
    'NZL',
    'OMN',
    'PAK',
    'PAN',
    'PCN',
    'PER',
    'PHL',
    'PLW',
    'PNG',
    'POL',
    'PRI',
    'PRK',
    'PRT',
    'PRY',
    'PSE',
    'PYF',
    'QAT',
    'REU',
    'ROU',
    'RUS',
    'RWA',
    'SAU',
    'SDN',
    'SEN',
    'SGP',
    'SGS',
    'SHN',
    'SJM',
    'SLB',
    'SLE',
    'SLV',
    'SMR',
    'SOM',
    'SPM',
    'SRB',
    'SSD',
    'STP',
    'SUR',
    'SVK',
    'SVN',
    'SWE',
    'SWZ',
    'SXM',
    'SYC',
    'SYR',
    'TCA',
    'TCD',
    'TGO',
    'THA',
    'TJK',
    'TKL',
    'TKM',
    'TLS',
    'TON',
    'TTO',
    'TUN',
    'TUR',
    'TUV',
    'TWN',
    'TZA',
    'UGA',
    'UKR',
    'UMI',
    'URY',
    'USA',
    'UZB',
    'VAT',
    'VCT',
    'VEN',
    'VGB',
    'VIR',
    'VNM',
    'VUT',
    'WLF',
    'WSM',
    'YEM',
    'ZAF',
    'ZMB',
    'ZWE',
  ]),
  Schema.Literals([
    'AF',
    'AX',
    'AL',
    'DZ',
    'AS',
    'AD',
    'AO',
    'AI',
    'AQ',
    'AG',
    'AR',
    'AM',
    'AW',
    'AU',
    'AT',
    'AZ',
    'BS',
    'BH',
    'BD',
    'BB',
    'BY',
    'BE',
    'BZ',
    'BJ',
    'BM',
    'BT',
    'BO',
    'BA',
    'BW',
    'BV',
    'BR',
    'IO',
    'BN',
    'BG',
    'BF',
    'BI',
    'KH',
    'CM',
    'CA',
    'CV',
    'KY',
    'CF',
    'TD',
    'CL',
    'CN',
    'CX',
    'CC',
    'CO',
    'KM',
    'CG',
    'CD',
    'CK',
    'CR',
    'CI',
    'HR',
    'CU',
    'CY',
    'CZ',
    'DK',
    'DJ',
    'DM',
    'DO',
    'EC',
    'EG',
    'SV',
    'GQ',
    'ER',
    'EE',
    'ET',
    'FK',
    'FO',
    'FJ',
    'FI',
    'FR',
    'GF',
    'PF',
    'TF',
    'GA',
    'GM',
    'GE',
    'DE',
    'GH',
    'GI',
    'GR',
    'GL',
    'GD',
    'GP',
    'GU',
    'GT',
    'GG',
    'GN',
    'GW',
    'GY',
    'HT',
    'HM',
    'VA',
    'HN',
    'HK',
    'HU',
    'IS',
    'IN',
    'ID',
    'IR',
    'IQ',
    'IE',
    'IM',
    'IL',
    'IT',
    'JM',
    'JP',
    'JE',
    'JO',
    'KZ',
    'KE',
    'KI',
    'KR',
    'KW',
    'KG',
    'LA',
    'LV',
    'LB',
    'LS',
    'LR',
    'LY',
    'LI',
    'LT',
    'LU',
    'MO',
    'MK',
    'MG',
    'MW',
    'MY',
    'MV',
    'ML',
    'MT',
    'MH',
    'MQ',
    'MR',
    'MU',
    'YT',
    'MX',
    'FM',
    'MD',
    'MC',
    'MN',
    'ME',
    'MS',
    'MA',
    'MZ',
    'MM',
    'NA',
    'NR',
    'NP',
    'NL',
    'AN',
    'NC',
    'NZ',
    'NI',
    'NE',
    'NG',
    'NU',
    'NF',
    'MP',
    'NO',
    'OM',
    'PK',
    'PW',
    'PS',
    'PA',
    'PG',
    'PY',
    'PE',
    'PH',
    'PN',
    'PL',
    'PT',
    'PR',
    'QA',
    'RE',
    'RO',
    'RU',
    'RW',
    'BL',
    'SH',
    'KN',
    'LC',
    'MF',
    'PM',
    'VC',
    'WS',
    'SM',
    'ST',
    'SA',
    'SN',
    'RS',
    'SC',
    'SL',
    'SG',
    'SK',
    'SI',
    'SB',
    'SO',
    'ZA',
    'GS',
    'ES',
    'LK',
    'SD',
    'SR',
    'SJ',
    'SZ',
    'SE',
    'CH',
    'SY',
    'TW',
    'TJ',
    'TZ',
    'TH',
    'TL',
    'TG',
    'TK',
    'TO',
    'TT',
    'TN',
    'TR',
    'TM',
    'TC',
    'TV',
    'UG',
    'UA',
    'AE',
    'GB',
    'US',
    'UM',
    'UY',
    'UZ',
    'VU',
    'VE',
    'VN',
    'VG',
    'VI',
    'WF',
    'EH',
    'YE',
    'ZM',
    'ZW',
  ]),
]).annotate({
  description: 'A valid ISO 3166-1 Alpha-2 or ISO 3166-1 Alpha-3 code.',
  jsonSchemaExamples: ['USA'],
})

export type ISOCountryCode = Schema.Schema.Type<typeof ISOCountryCodeSchema>

export const ImageCreateRequestSchema = Schema.Struct({
  base64_image: Schema.String.annotate({
    description:
      'A Base 64 encoded jpeg or png; images can be no larger than 10mb and can be no larger than 10,000 pixels in width or height',
  }),
}).annotate({
  description: 'Request to upload an image',
  jsonSchemaExamples: [
    {
      base64_image:
        'R0lGODlhgACAAPcAAEwiBLyaLOzNUNmWFNjOrNSuN7x6PPzqeOTMgfKSDMyuTPzwsdi2dHwuBPzbVu',
    },
  ],
})

export type ImageCreateRequest = Schema.Schema.Type<typeof ImageCreateRequestSchema>

export const ImageCreateResponseSchema = Schema.Struct({ id: Schema.String }).annotate({
  description: 'Image upload information',
  jsonSchemaExamples: [{ id: 'Udb14e1c3540bdbf82b4b3fe12d3a44f2' }],
})

export type ImageCreateResponse = Schema.Schema.Type<typeof ImageCreateResponseSchema>

export const ImageDataListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ImageSchema).annotate({ description: 'Images' })),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Error list; appears only if there was an error',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Server-generated message, if any' }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page that is returned' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total count of all results across all pages',
    }),
  ),
}).annotate({
  description: 'List of images',
  jsonSchemaExamples: [
    {
      data: [
        {
          aspect: 1.5,
          assets: {
            huge_thumb: {
              height: 260,
              url: 'https://image.shutterstock.com/image-photo/cropped-image-woman-gardening-260nw-1572478477.jpg',
              width: 390,
            },
            large_thumb: {
              height: 100,
              url: 'https://thumb7.shutterstock.com/thumb_large/250738318/1572478477/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
              width: 150,
            },
            preview: {
              height: 300,
              url: 'https://image.shutterstock.com/display_pic_with_logo/250738318/1572478477/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
              width: 450,
            },
            preview_1000: {
              height: 667,
              url: 'https://ak.picdn.net/shutterstock/photos/1572478477/watermark_1000/1706028c641ea2f443057287c67d9b91/preview_1000-1572478477.jpg',
              width: 1000,
            },
            preview_1500: {
              height: 1000,
              url: 'https://image.shutterstock.com/z/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
              width: 1500,
            },
            small_thumb: {
              height: 67,
              url: 'https://thumb7.shutterstock.com/thumb_small/250738318/1572478477/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
              width: 100,
            },
          },
          contributor: { id: '250738318' },
          description: 'cropped image of woman gardening',
          has_model_release: true,
          id: '1572478477',
          image_type: 'photo',
          media_type: 'image',
        },
      ],
      page: 1,
      per_page: 5,
      total_count: 123455,
    },
  ],
})

export type ImageDataList = Schema.Schema.Type<typeof ImageDataListSchema>

export const InstrumentSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the instrument' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the instrument' })),
  previews: Schema.optionalKey(
    Schema.Array(PreviewSchema).annotate({ description: 'Preview of the instrument' }),
  ),
  tags: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: 'List of tags' })),
}).annotate({
  description: 'Information about an musical instrument',
  jsonSchemaExamples: [
    {
      id: 'bright_roomy_kit',
      name: 'Bright Roomy Kit',
      previews: [
        {
          content_type: 'audio/mp3',
          url: 'https://public-cdn.ampermusic.com/instruments/previews/bright_roomy_kit_v1.mp3',
        },
      ],
      tags: [
        'Percussion',
        'Aux Percs',
        'Set Cymbals',
        'Crash',
        'Open',
        'Ride',
        'Set Hi-Hat',
        'Set Kicks',
        'Stick Snare',
        'Quad Toms',
        'Roto Toms',
      ],
    },
  ],
})

export type Instrument = Schema.Schema.Type<typeof InstrumentSchema>

export const InstrumentListSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Array(Schema.String).annotate({ description: 'List of instruments' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['data'].includes(key))))
  .annotate({
    description: 'List of instruments',
    jsonSchemaExamples: [{ data: ['Orchestra', 'Organ', 'Oud', 'Pads', 'Electric Guitar'] }],
  })

export type InstrumentList = Schema.Schema.Type<typeof InstrumentListSchema>

export const InstrumentsListResultSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(InstrumentSchema).annotate({ description: 'List of instrumnets' }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page that is returned' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
}).annotate({
  description: 'Image search results',
  jsonSchemaExamples: [
    {
      data: [
        {
          id: 'bright_roomy_kit',
          name: 'Bright Roomy Kit',
          previews: [
            {
              content_type: 'audio/mp3',
              url: 'https://public-cdn.ampermusic.com/instruments/previews/bright_roomy_kit_v1.mp3',
            },
          ],
          tags: [
            'Percussion',
            'Aux Percs',
            'Set Cymbals',
            'Crash',
            'Open',
            'Ride',
            'Set Hi-Hat',
            'Set Kicks',
            'Stick Snare',
            'Quad Toms',
            'Roto Toms',
          ],
        },
      ],
      page: 1,
      per_page: 5,
    },
  ],
})

export type InstrumentsListResult = Schema.Schema.Type<typeof InstrumentsListResultSchema>

export const KeywordDataListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: 'Keywords' })),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Error list; appears only if there was an error',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Server-generated message, if any' }),
  ),
}).annotate({
  description: 'List of keywords',
  jsonSchemaExamples: [
    {
      data: [
        'nature',
        'wildlife',
        'animal',
        'cute',
        'bamboo',
        'panda',
        'china',
        'wild',
        'endangered',
        'black',
        'bear',
      ],
    },
  ],
})

export type KeywordDataList = Schema.Schema.Type<typeof KeywordDataListSchema>

export const LicenseAudioSchema = Schema.Struct({
  audio_id: Schema.String.annotate({ description: 'ID of the track being licensed' }),
  license: Schema.optionalKey(
    Schema.Literals([
      'audio_platform',
      'premier_music_basic',
      'premier_music_extended',
      'premier_music_pro',
      'premier_music_comp',
      'asset_all_music',
    ]).annotate({ description: 'Type of license' }),
  ),
  search_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the search that led to this licensing event' }),
  ),
}).annotate({
  description: 'An audio track in a licensing request',
  jsonSchemaExamples: [
    { audio_id: '123456789', license: 'audio_platform', search_id: '987654321' },
  ],
})

export type LicenseAudio = Schema.Schema.Type<typeof LicenseAudioSchema>

export const LicenseAudioRequestSchema = Schema.Struct({
  audio: Schema.Array(LicenseAudioSchema)
    .check(Schema.isMaxLength(50))
    .annotate({ description: 'List of audio tracks to license' }),
}).annotate({
  description: 'Audio license request data',
  jsonSchemaExamples: [
    {
      audio: [
        { audio_id: '591623', license: 'audio_platform', metadata: { customer_id: '12345' } },
      ],
    },
  ],
})

export type LicenseAudioRequest = Schema.Schema.Type<typeof LicenseAudioRequestSchema>

export const LicenseAudioResultSchema = Schema.Struct({
  allotment_charge: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of credits that this licensing event used' }),
  ),
  audio_id: Schema.String.annotate({ description: 'ID of the track that was licensed' }),
  download: Schema.optionalKey(AudioUrlSchema),
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error information if applicable' }),
  ),
  license_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the license event' }),
  ),
}).annotate({
  description: 'The response to a licensing request for an audio track',
  jsonSchemaExamples: [
    {
      allotment_charge: 1,
      audio_id: '123456789',
      download: { url: 'http://download2.dev.shutterstock.com/gatekeeper/abc/original.wav' },
      license_id: 'abcdef123456789ghijklmn',
    },
  ],
})

export type LicenseAudioResult = Schema.Schema.Type<typeof LicenseAudioResultSchema>

export const LicenseAudioResultDataListSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(LicenseAudioResultSchema).annotate({ description: 'License results' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Error list; appears only if there was an error',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Server-generated message, if any' }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page that is returned' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total count of all results across all pages',
    }),
  ),
}).annotate({
  description: 'List of audio license results',
  jsonSchemaExamples: [
    {
      data: [
        {
          allotment_charge: 1,
          audio_id: '123456789',
          download: { url: 'http://download2.dev.shutterstock.com/gatekeeper/abc/original.wav' },
          license_id: 'abcdef123456789ghijklmn',
        },
      ],
    },
  ],
})

export type LicenseAudioResultDataList = Schema.Schema.Type<typeof LicenseAudioResultDataListSchema>

export const LicenseRequestMetadataSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(Schema.makeFilter((input) => Object.keys(input).length <= 4))
  .annotate({
    description:
      'Additional information for license requests for enterprise accounts and API subscriptions, 4 fields maximum; which fields are required is set by the account holder',
    jsonSchemaExamples: [
      { customer_id: '12345', geo_location: 'US', number_viewed: '15', search_term: 'dog' },
    ],
  })

export type LicenseRequestMetadata = Schema.Schema.Type<typeof LicenseRequestMetadataSchema>

export const LicenseEditorialContentSchema = Schema.Struct({
  editorial_id: Schema.String.annotate({ description: 'Editorial ID' }),
  license: Schema.String.annotate({ description: 'License agreement to use for licensing' }),
  metadata: Schema.optionalKey(LicenseRequestMetadataSchema),
  size: Schema.Literals(['small', 'medium', 'original'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('original')))
    .annotate({ description: 'Asset size to download' }),
}).annotate({
  description: 'Individual editorial content to license',
  jsonSchemaExamples: [
    {
      editorial_id: '10687730b',
      license: 'premier_editorial_comp',
      metadata: {
        customer_id: '12345',
        geo_location: 'US',
        number_viewed: '15',
        search_term: 'dog',
      },
      size: 'original',
    },
  ],
})

export type LicenseEditorialContent = Schema.Schema.Type<typeof LicenseEditorialContentSchema>

export const LicenseEditorialContentRequestSchema = Schema.Struct({
  country: ISOCountryCodeSchema.annotate({
    description:
      'Mandatory country code for where the editorial content will be distributed; this value is used for rights checks',
    jsonSchemaExamples: ['USA'],
  }),
  editorial: Schema.Array(LicenseEditorialContentSchema).annotate({
    description: 'Editorial content to license',
  }),
}).annotate({
  description: 'License editorial content request',
  jsonSchemaExamples: [
    {
      country: 'USA',
      editorial: [
        {
          editorial_id: '10687730b',
          license: 'premier_editorial_comp',
          metadata: {
            customer_id: '12345',
            geo_location: 'US',
            number_viewed: '15',
            search_term: 'dog',
          },
          size: 'original',
        },
      ],
    },
  ],
})

export type LicenseEditorialContentRequest = Schema.Schema.Type<
  typeof LicenseEditorialContentRequestSchema
>

export const UrlSchema = Schema.Struct({
  url: Schema.String.annotate({
    description: 'URL that can be used to download the unwatermarked, licensed asset',
  }),
}).annotate({
  description: 'URL object',
  jsonSchemaExamples: [
    {
      url: 'https://download.shutterstock.com/gatekeeper/[random-characters]/shutterstock_59656357.jpg',
    },
  ],
})

export type Url = Schema.Schema.Type<typeof UrlSchema>

export const LicenseEditorialContentResultSchema = Schema.Struct({
  allotment_charge: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'For pre-paid plans, how many credits were used for the item license',
    }),
  ),
  download: Schema.optionalKey(
    UrlSchema.annotate({ description: 'Information that is needed to download the image' }),
  ),
  editorial_id: Schema.String.annotate({ description: 'Editorial ID' }),
  error: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'The response to a licensing request for editorial content',
  jsonSchemaExamples: [
    {
      allotment_charge: 1,
      download: {
        url: 'https://s3-eu-west-1.amazonaws.com/api-downloads.rexfeatures.com/[random-characters].jpg?Expires=1524717323',
      },
      editorial_id: '69656358',
    },
  ],
})

export type LicenseEditorialContentResult = Schema.Schema.Type<
  typeof LicenseEditorialContentResultSchema
>

export const LicenseEditorialContentResultsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(LicenseEditorialContentResultSchema).annotate({ description: 'License results' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Error list; appears only if there was an error',
    }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Optional error message' })),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page of the response' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Total count of all results' }),
  ),
}).annotate({
  description: 'List of editorial license results',
  jsonSchemaExamples: [
    {
      data: [
        {
          allotment_charge: 1,
          download: {
            url: 'https://s3-eu-west-1.amazonaws.com/api-downloads.rexfeatures.com/[random-characters].jpg?Expires=1524717323',
          },
          editorial_id: '69656358',
        },
      ],
      page: 1,
      per_page: 1,
      total_count: 12,
    },
  ],
})

export type LicenseEditorialContentResults = Schema.Schema.Type<
  typeof LicenseEditorialContentResultsSchema
>

export const LicenseEditorialVideoContentSchema = Schema.Struct({
  editorial_id: Schema.String.annotate({ description: 'Editorial ID' }),
  license: Schema.Literals([
    'premier_editorial_video_digital_only',
    'premier_editorial_video_all_media',
    'premier_editorial_video_all_media_single_territory',
    'premier_editorial_video_comp',
  ]).annotate({ description: 'License agreement to use for licensing' }),
  metadata: Schema.optionalKey(LicenseRequestMetadataSchema),
  size: Schema.Literal('original')
    .pipe(Schema.withDecodingDefault(Effect.succeed('original')))
    .annotate({ description: 'Asset size to download' }),
}).annotate({
  description: 'Individual editorial video content to license',
  jsonSchemaExamples: [
    {
      editorial_id: '10679854a',
      license: 'premier_editorial_video_digital_only',
      metadata: { purchase_order: '12345' },
      size: 'original',
    },
  ],
})

export type LicenseEditorialVideoContent = Schema.Schema.Type<
  typeof LicenseEditorialVideoContentSchema
>

export const LicenseEditorialVideoContentRequestSchema = Schema.Struct({
  country: ISOCountryCodeSchema.annotate({
    description:
      'Mandatory country code for where the editorial content will be distributed; this value is used for rights checks',
    jsonSchemaExamples: ['USA'],
  }),
  editorial: Schema.Array(LicenseEditorialVideoContentSchema).annotate({
    description: 'Editorial content to license',
  }),
}).annotate({
  description: 'License editorial video content request',
  jsonSchemaExamples: [
    {
      country: 'USA',
      editorial: [
        {
          editorial_id: '10679854a',
          license: 'premier_editorial_video_digital_only',
          metadata: { purchase_order: '12345' },
          size: 'original',
        },
      ],
    },
  ],
})

export type LicenseEditorialVideoContentRequest = Schema.Schema.Type<
  typeof LicenseEditorialVideoContentRequestSchema
>

export const LicenseFormatSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the license' }),
  ),
  format: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Format or extension of the media, such as mpeg for videos or jpeg for images',
    }),
  ),
  media_type: Schema.optionalKey(
    Schema.Literals(['image', 'video', 'audio', 'editorial']).annotate({
      description: 'Media type of the license',
    }),
  ),
  min_resolution: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Width of the media, in pixels, allowed by this license',
    }),
  ),
  size: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Keyword that details the size of the media, such as hd or sd for video, huge or vector for images',
    }),
  ),
}).annotate({
  description: 'Description of a license',
  jsonSchemaExamples: [
    {
      description: 'Med',
      format: 'jpg',
      media_type: 'image',
      min_resolution: 1000,
      size: 'medium',
    },
  ],
})

export type LicenseFormat = Schema.Schema.Type<typeof LicenseFormatSchema>

export const LicenseImageSchema = Schema.Struct({
  auth_cookie: Schema.optionalKey(CookieSchema.annotate({ description: 'Cookie object' })),
  custom_dimensions: Schema.optionalKey(CustomSizeDimensionsSchema),
  editorial_acknowledgement: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Set to true to acknowledge the editorial agreement' }),
  ),
  format: Schema.Literal('jpg')
    .pipe(Schema.withDecodingDefault(Effect.succeed('jpg')))
    .annotate({ description: '(Deprecated) Image format to download' }),
  image_id: Schema.String.annotate({ description: 'Image ID' }),
  metadata: Schema.optionalKey(LicenseRequestMetadataSchema),
  price: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'For revenue-sharing transactions, the final cost to the end customer as a floating-point number in the transaction currency, such as 12.34',
    }),
  ),
  search_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the search that led to this licensing transaction',
    }),
  ),
  show_modal: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '(Deprecated)', jsonSchemaDeprecated: true }),
  ),
  size: Schema.optionalKey(
    Schema.Literals(['small', 'medium', 'huge', 'custom']).annotate({
      description: 'Image size to download',
    }),
  ),
  subscription_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the subscription to use for the download.' }),
  ),
  verification_code: Schema.optionalKey(
    Schema.String.annotate({ description: '(Deprecated)', jsonSchemaDeprecated: true }),
  ),
}).annotate({
  description: 'Data required to license an image',
  jsonSchemaExamples: [
    {
      editorial_acknowledgement: true,
      format: 'jpg',
      image_id: '123456789',
      metadata: {
        customer_id: '12345',
        geo_location: 'US',
        number_viewed: '15',
        search_term: 'dog',
      },
      price: 12.34,
      show_modal: true,
      size: 'small',
      subscription_id: 's12345678',
    },
  ],
})

export type LicenseImage = Schema.Schema.Type<typeof LicenseImageSchema>

export const LicenseImageVectorSchema = Schema.Struct({
  auth_cookie: Schema.optionalKey(CookieSchema.annotate({ description: 'Cookie object' })),
  editorial_acknowledgement: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Set to true to acknowledge the editorial agreement' }),
  ),
  format: Schema.Literal('eps')
    .pipe(Schema.withDecodingDefault(Effect.succeed('eps')))
    .annotate({ description: '(Deprecated) Image format to download' }),
  image_id: Schema.String.annotate({ description: 'Image ID' }),
  metadata: Schema.optionalKey(LicenseRequestMetadataSchema),
  price: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'For revenue-sharing transactions, the final cost to the end customer as a floating-point number in the transaction currency, such as 12.34',
    }),
  ),
  search_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the search that led to this licensing transaction',
    }),
  ),
  show_modal: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '(Deprecated)', jsonSchemaDeprecated: true }),
  ),
  size: Schema.optionalKey(
    Schema.Literal('vector').annotate({ description: 'Image size to download' }),
  ),
  subscription_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the subscription to use for the download.' }),
  ),
  verification_code: Schema.optionalKey(
    Schema.String.annotate({ description: '(Deprecated)', jsonSchemaDeprecated: true }),
  ),
}).annotate({
  description: 'Data required to license an image',
  jsonSchemaExamples: [
    {
      editorial_acknowledgement: true,
      format: 'eps',
      image_id: '123456789',
      metadata: {
        customer_id: '12345',
        geo_location: 'US',
        number_viewed: '15',
        search_term: 'dog',
      },
      price: 12.34,
      show_modal: true,
      size: 'vector',
      subscription_id: 's12345678',
    },
  ],
})

export type LicenseImageVector = Schema.Schema.Type<typeof LicenseImageVectorSchema>

export const LicenseImageRequestSchema = Schema.Struct({
  images: Schema.Array(Schema.Union([LicenseImageSchema, LicenseImageVectorSchema]))
    .check(Schema.isMaxLength(50))
    .annotate({ description: 'Images to create licenses for' }),
}).annotate({
  description: 'Image license request data',
  jsonSchemaExamples: [
    {
      images: [
        {
          editorial_acknowledgement: true,
          format: 'jpg',
          image_id: '123456789',
          metadata: {
            customer_id: '12345',
            geo_location: 'US',
            number_viewed: '15',
            search_term: 'dog',
          },
          price: 12.34,
          show_modal: true,
          size: 'small',
          subscription_id: 's12345678',
        },
      ],
    },
  ],
})

export type LicenseImageRequest = Schema.Schema.Type<typeof LicenseImageRequestSchema>

export const PriceSchema = Schema.Struct({
  local_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Floating-point amount of the calculated rev-share price in the currency local_currency',
    }),
  ),
  local_currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'Currency of the rev-share price that was calculated' }),
  ),
}).annotate({
  description: 'Price',
  jsonSchemaExamples: [{ local_amount: 12.34, local_currency: 'EUR' }],
})

export type Price = Schema.Schema.Type<typeof PriceSchema>

export const LicenseImageResultSchema = Schema.Struct({
  allotment_charge: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of credits that this licensing event used',
    }),
  ),
  download: Schema.optionalKey(
    UrlSchema.annotate({ description: 'Information that is needed to download the image' }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message, appears only if there was an error' }),
  ),
  image_id: Schema.String.annotate({ description: 'Image ID that was licensed' }),
  license_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the license event' }),
  ),
  price: Schema.optionalKey(
    PriceSchema.annotate({
      description: 'Wholesale price information; only for rev-share partners',
    }),
  ),
}).annotate({
  description: 'The response to a licensing request for an image',
  jsonSchemaExamples: [
    {
      allotment_charge: 1,
      download: {
        url: 'https://download.shutterstock.com/gatekeeper/[random-characters]/shutterstock_59656357.jpg',
      },
      image_id: '59656357',
      price: { local_amount: 12.34, local_currency: 'EUR' },
    },
  ],
})

export type LicenseImageResult = Schema.Schema.Type<typeof LicenseImageResultSchema>

export const LicenseImageResultDataListSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(LicenseImageResultSchema).annotate({ description: 'License results' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Error list; appears only if there was an error',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Server-generated message, if any' }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page that is returned' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total count of all results across all pages',
    }),
  ),
}).annotate({
  description: 'List of information about licensed images',
  jsonSchemaExamples: [
    {
      data: [
        {
          allotment_charge: 1,
          download: {
            url: 'https://download.shutterstock.com/gatekeeper/[random-characters]/shutterstock_59656357.jpg',
          },
          image_id: '59656357',
        },
      ],
      page: 1,
      per_page: 5,
      total_count: 23,
    },
  ],
})

export type LicenseImageResultDataList = Schema.Schema.Type<typeof LicenseImageResultDataListSchema>

export const LicenseSFXSchema = Schema.Struct({
  audio_layout: Schema.optionalKey(Schema.Literals(['ambisonic', '5.1', 'stereo'])),
  format: Schema.optionalKey(Schema.Literals(['wav', 'mp3'])),
  search_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the search that led to this licensing event' }),
  ),
  sfx_id: Schema.String.annotate({ description: 'ID of the sounds effect being licensed' }),
  subscription_id: Schema.String.annotate({
    description: 'ID of the subscription to use for the download.',
  }),
}).annotate({
  description: '',
  jsonSchemaExamples: [
    {
      format: 'wav',
      metadata: {
        customer_id: '12345',
        geo_location: 'US',
        number_viewed: '15',
        search_term: 'dog',
      },
      sfx_id: '123456789',
      show_modal: true,
      size: 'ambisonic',
      subscription_id: 's12345678',
    },
  ],
})

export type LicenseSFX = Schema.Schema.Type<typeof LicenseSFXSchema>

export const LicenseSFXRequestSchema = Schema.Struct({
  sound_effects: Schema.Array(LicenseSFXSchema).annotate({
    description: 'Sound effects to license for',
  }),
}).annotate({
  description: 'License sounds effect asset request body',
  jsonSchemaExamples: [
    {
      sound_effects: [
        {
          format: 'wav',
          metadata: {
            customer_id: '12345',
            geo_location: 'US',
            number_viewed: '15',
            search_term: 'dog',
          },
          sfx_id: '123456789',
          show_modal: true,
          size: 'ambisonic',
          subscription_id: 's12345678',
        },
      ],
    },
  ],
})

export type LicenseSFXRequest = Schema.Schema.Type<typeof LicenseSFXRequestSchema>

export const LicenseSFXResultSchema = Schema.Struct({
  allotment_charge: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of credits that this licensing event used',
    }),
  ),
  download: Schema.optionalKey(
    UrlSchema.annotate({ description: 'Information that is needed to download the sound effects' }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message, appears only if there was an error' }),
  ),
  license_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the license event' }),
  ),
  sfx_id: Schema.String.annotate({ description: 'Sound effects ID that was licensed' }),
}).annotate({
  description: 'The response to a licensing request for an sound effects',
  jsonSchemaExamples: [
    {
      allotment_charge: 1,
      download: {
        url: 'https://download.shutterstock.com/gatekeeper/[random-characters]/shutterstock_59656357.wav',
      },
      sfx_id: '59656357',
    },
  ],
})

export type LicenseSFXResult = Schema.Schema.Type<typeof LicenseSFXResultSchema>

export const LicenseSFXResultDataListSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(LicenseSFXResultSchema).annotate({ description: 'Sound effects license results' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Error list; appears only if there was an error',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Server-generated message, if any' }),
  ),
}).annotate({
  description: 'List of information about licensed sound effects',
  jsonSchemaExamples: [
    {
      data: [
        {
          allotment_charge: 1,
          download: {
            url: 'https://download.shutterstock.com/gatekeeper/[random-characters]/shutterstock_59656357.mp3',
          },
          sfx_id: '123456789',
        },
      ],
      page: 1,
      per_page: 5,
      total_count: 123455,
    },
  ],
})

export type LicenseSFXResultDataList = Schema.Schema.Type<typeof LicenseSFXResultDataListSchema>

export const LicenseVideoSchema = Schema.Struct({
  auth_cookie: Schema.optionalKey(CookieSchema),
  editorial_acknowledgement: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not this item is editorial content' }),
  ),
  metadata: Schema.optionalKey(LicenseRequestMetadataSchema),
  price: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Retail price amount as a floating-point number in the transaction currency, such as 12.34; only for rev-share partners',
    }),
  ),
  search_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the search that led to this licensing event' }),
  ),
  show_modal: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '(Deprecated)', jsonSchemaDeprecated: true }),
  ),
  size: Schema.optionalKey(
    Schema.Literals(['web', 'sd', 'hd', '4k']).annotate({
      description: 'Size of the video being licensed',
    }),
  ),
  subscription_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the subscription used for this license' }),
  ),
  video_id: Schema.String.annotate({ description: 'ID of the video being licensed' }),
}).annotate({
  description: 'Data required to license a video',
  jsonSchemaExamples: [{ size: 'hd', subscription_id: 's12345678', video_id: '2140697' }],
})

export type LicenseVideo = Schema.Schema.Type<typeof LicenseVideoSchema>

export const LicenseVideoRequestSchema = Schema.Struct({
  videos: Schema.Array(LicenseVideoSchema)
    .check(Schema.isMaxLength(50))
    .annotate({ description: 'Videos to license' }),
}).annotate({
  description: 'List of videos to license',
  jsonSchemaExamples: [
    { videos: [{ size: 'hd', subscription_id: 's12345678', video_id: '2140697' }] },
  ],
})

export type LicenseVideoRequest = Schema.Schema.Type<typeof LicenseVideoRequestSchema>

export const LicenseVideoResultSchema = Schema.Struct({
  allotment_charge: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of credits that this licensing event used',
    }),
  ),
  download: Schema.optionalKey(UrlSchema),
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Potential error that occurred during licensing' }),
  ),
  license_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the license event' }),
  ),
  price: Schema.optionalKey(
    PriceSchema.annotate({
      description: 'Wholesale price information; only for rev-share partners only',
    }),
  ),
  video_id: Schema.String.annotate({ description: 'ID of the video that was licensed' }),
}).annotate({
  description: 'The response to a licensing request for a video',
  jsonSchemaExamples: [
    {
      allotment_charge: 1,
      download: {
        url: 'https://download.shutterstock.com/gatekeeper/[random-characters]/shutterstock_59656357.mp4',
      },
      price: { local_amount: 12.34, local_currency: 'EUR' },
      video_id: '123456789',
    },
  ],
})

export type LicenseVideoResult = Schema.Schema.Type<typeof LicenseVideoResultSchema>

export const LicenseVideoResultDataListSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(LicenseVideoResultSchema).annotate({ description: 'License results' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Error list; appears only if there was an error',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Server-generated message, if any' }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page that is returned' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total count of all results across all pages',
    }),
  ),
}).annotate({
  description: 'List of video license results',
  jsonSchemaExamples: [
    {
      data: [
        {
          allotment_charge: 1,
          download: {
            url: 'https://download.shutterstock.com/gatekeeper/[random-characters]/shutterstock_59656357.mp4',
          },
          price: { local_amount: 12.34, local_currency: 'EUR' },
          video_id: '123456789',
        },
      ],
      page: 1,
      per_page: 5,
      total_count: 123455,
    },
  ],
})

export type LicenseVideoResultDataList = Schema.Schema.Type<typeof LicenseVideoResultDataListSchema>

export const MoodListSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Array(Schema.String).annotate({ description: 'List of audio moods' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['data'].includes(key))))
  .annotate({
    description: 'List of audio moods',
    jsonSchemaExamples: [
      { data: ['Action / Sports', 'Adventure / Discovery', 'Aerobics / Workout', 'Aggressive'] },
    ],
  })

export type MoodList = Schema.Schema.Type<typeof MoodListSchema>

export const OauthAccessTokenResponseSchema = Schema.Struct({
  access_token: Schema.String.annotate({
    description: 'Access token that can be used for future requests',
  }),
  expires_in: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of seconds before token expires, only present for expiring tokens',
    }),
  ),
  refresh_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A refresh token that can be used to renew the access_token when it expires, only present for expiring tokens',
    }),
  ),
  token_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Bearer'))).annotate({
    description: 'Type of token',
  }),
  user_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Metadata about the access_token, only present for expiring tokens',
    }),
  ),
}).annotate({
  description: 'Access token response to client apps',
  jsonSchemaExamples: [
    {
      access_token:
        'v2/NmQwOTc0NTBiMjA5YzZkY2Q4NTkvMTA4OTg1MDk5L2N1c3RvbWVyLzIvZjB2a0RseGo4Rkt6ZjRmVWJNMm10V2VzcHh1NTBlZWJ6andUQU1NeTVYYnNFTDVWOFRJakItS2RnZTlmbEY1Y3haNWdXLUtYc2JhaXo5djk0V0p2QzZUUWZ4c2FNWm41NkdLYUgyVWlCaVUtQTNVMV9YQWpzd3lpblI3SlZEem8wSG1qQ2NzSkJlX3VQTnNXenBIdkd4SXViVi1rRGJTVENCV0g1U3U0RXRJSV9rSm5lQkl5QXlvbm5JN241UUhv',
      token_type: 'Bearer',
    },
  ],
})

export type OauthAccessTokenResponse = Schema.Schema.Type<typeof OauthAccessTokenResponseSchema>

export const RecommendationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Media ID' }),
}).annotate({ description: 'Media Recommendation', jsonSchemaExamples: [{ id: '123456789' }] })

export type Recommendation = Schema.Schema.Type<typeof RecommendationSchema>

export const RecommendationDataListSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(RecommendationSchema).annotate({ description: 'Recommended images' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Error list; appears only if there was an error',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Server-generated message, if any' }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page that is returned' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total count of all results across all pages',
    }),
  ),
}).annotate({
  description: 'List of recommended images',
  jsonSchemaExamples: [
    {
      data: [{ id: '123456789' }, { id: '99379946' }, { id: '133918412' }],
      page: 1,
      per_page: 5,
      total_count: 12,
    },
  ],
})

export type RecommendationDataList = Schema.Schema.Type<typeof RecommendationDataListSchema>

export const RedownloadImageSchema = Schema.Struct({
  auth_cookie: Schema.optionalKey(
    CookieSchema.annotate({ description: '(Deprecated)', jsonSchemaDeprecated: true }),
  ),
  show_modal: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '(Deprecated)', jsonSchemaDeprecated: true }),
  ),
  size: Schema.optionalKey(
    Schema.Literals(['small', 'medium', 'huge', 'supersize', 'vector']).annotate({
      description: 'Size of the image',
    }),
  ),
  verification_code: Schema.optionalKey(
    Schema.String.annotate({ description: '(Deprecated)', jsonSchemaDeprecated: true }),
  ),
}).annotate({
  description: 'Data required to redownload an image',
  jsonSchemaExamples: [{ size: 'small' }],
})

export type RedownloadImage = Schema.Schema.Type<typeof RedownloadImageSchema>

export const RedownloadVideoSchema = Schema.Struct({
  auth_cookie: Schema.optionalKey(
    CookieSchema.annotate({ description: '(Deprecated)', jsonSchemaDeprecated: true }),
  ),
  show_modal: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '(Deprecated)', jsonSchemaDeprecated: true }),
  ),
  size: Schema.optionalKey(
    Schema.Literals(['web', 'sd', 'hd', '4k']).annotate({ description: 'Size of the video' }),
  ),
  verification_code: Schema.optionalKey(
    Schema.String.annotate({ description: '(Deprecated)', jsonSchemaDeprecated: true }),
  ),
}).annotate({
  description: 'Data required to redownload a video',
  jsonSchemaExamples: [{ size: 'web' }],
})

export type RedownloadVideo = Schema.Schema.Type<typeof RedownloadVideoSchema>

export const RemoveCatalogCollectionItemSchema = Schema.Struct({ id: Schema.String }).annotate({
  jsonSchemaExamples: [{ id: '123' }],
})

export type RemoveCatalogCollectionItem = Schema.Schema.Type<
  typeof RemoveCatalogCollectionItemSchema
>

export const RemoveCatalogCollectionItemsSchema = Schema.Struct({
  items: Schema.Array(RemoveCatalogCollectionItemSchema).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(50),
  ),
}).annotate({ jsonSchemaExamples: [{ items: [{ id: '123' }] }] })

export type RemoveCatalogCollectionItems = Schema.Schema.Type<
  typeof RemoveCatalogCollectionItemsSchema
>

export const SFXAssetDetailsSchema = Schema.Struct({
  file_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'File size of the sound effect' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL the sound effect is available at' }),
  ),
}).annotate({
  description: 'Information about a file that is part of an sound effect asset',
  jsonSchemaExamples: [
    {
      file_size: 123,
      url: 'https://cdn.shutterstock.com/shutterstock/sfx/11222/preview_ecom_ster/hand-throw-catch-cellphone.mp3',
    },
  ],
})

export type SFXAssetDetails = Schema.Schema.Type<typeof SFXAssetDetailsSchema>

export const SFXAssetsSchema = Schema.Struct({
  preview_mp3: Schema.optionalKey(SFXAssetDetailsSchema),
  waveform: Schema.optionalKey(SFXAssetDetailsSchema),
}).annotate({
  description: 'Files that are available as part of an sound effect asset',
  jsonSchemaExamples: [
    {
      preview_mp3: {
        file_size: 123,
        url: 'https://cdn.shutterstock.com/shutterstock/sfx/11222/preview_ecom_ster/hand-throw-catch-cellphone.mp3',
      },
      waveform: {
        file_size: 123,
        url: 'https://cdn.shutterstock.com/shutterstock/sfx/11222/preview_ecom_ster/hand-throw-catch-cellphone.mp3',
      },
    },
  ],
})

export type SFXAssets = Schema.Schema.Type<typeof SFXAssetsSchema>

export const SFXSchema = Schema.Struct({
  added_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date this sound effect was added to the Shutterstock library' }),
  ),
  affiliate_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Affiliate referral link; appears only for registered affiliate partners',
    }),
  ),
  artist: Schema.optionalKey(Schema.String.annotate({ description: 'Artist of the sound effect' })),
  assets: Schema.optionalKey(SFXAssetsSchema),
  contributor: ContributorSchema,
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of this sound effect' }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Duration of this sound effect in seconds' }),
  ),
  id: Schema.String.annotate({ description: 'Shutterstock ID of this sound effect' }),
  keywords: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Keyword for this track' })).annotate({
      description: 'List of all keywords for this sound effect',
    }),
  ),
  media_type: Schema.String.annotate({
    description: 'Media type of this track; should always be "sfx"',
  }),
  releases: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Release of this sound effect' })).annotate({
      description: 'List of all releases of this sound effect',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of this sound effect' })),
  updated_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time this sound effect was last updated' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: '' })),
}).annotate({
  description: 'SFX metadata',
  jsonSchemaExamples: [{ contributor: { id: '1234' }, id: '123', media_type: 'sfx' }],
})

export type SFX = Schema.Schema.Type<typeof SFXSchema>

export const SFXDataListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SFXSchema).annotate({ description: 'Sound Effects' })),
}).annotate({
  description: 'List of sound effects',
  jsonSchemaExamples: [{ data: [{ contributor: { id: '1234' }, id: '123', media_type: 'sfx' }] }],
})

export type SFXDataList = Schema.Schema.Type<typeof SFXDataListSchema>

export const SFXSearchResultsSchema = Schema.Struct({
  data: Schema.Array(SFXSchema).annotate({ description: 'List of tracks' }),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Server-generated message, if any' }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page that is returned' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
  search_id: Schema.String.annotate({ description: 'ID of the search' }),
  total_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total count of all results across all pages',
  }),
}).annotate({
  description: 'Sound effects search results',
  jsonSchemaExamples: [
    {
      data: [
        {
          added_date: '2022-07-29',
          assets: {
            preview_mp3: {
              url: 'https://cdn.shutterstock.com/shutterstock/sfx/21230/preview_ecom_ster/heavy-duty-interface-feedback.mp3',
            },
            waveform: {
              url: 'https://cdn.shutterstock.com/shutterstock/sfx/21230/wvfm_img/heavy-duty-interface-feedback.png',
            },
          },
          contributor: { id: '321402911' },
          description:
            'User interface calculations, scanning, thinking, text displayed on screen. Screen gak or garble.',
          id: '123',
          media_type: 'sfx',
          title: 'Heavy Duty Interface Feedback',
          updated_time: '2022-08-04T15:11:15.711Z',
        },
      ],
      search_id: 'e6f84c4c-ffdd-499b-ad89-72c65a896ead',
      total_count: 14881,
    },
  ],
})

export type SFXSearchResults = Schema.Schema.Type<typeof SFXSearchResultsSchema>

export const SearchEntitiesRequestSchema = Schema.Struct({
  text: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100000, {
      expected: 'a string of at most 100000 characters',
    }),
  ).annotate({ description: 'Plain text to extract keywords from' }),
}).annotate({
  description: 'Search entity request data',
  jsonSchemaExamples: [
    { text: 'Planting flowers is a great way to make springtime more beautiful.' },
  ],
})

export type SearchEntitiesRequest = Schema.Schema.Type<typeof SearchEntitiesRequestSchema>

export const SearchEntitiesResponseSchema = Schema.Struct({
  keywords: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The top keywords from the submitted text',
    }),
  ),
}).annotate({
  description: 'The response to a request for keyword analysis',
  jsonSchemaExamples: [{ keywords: ['planting', 'flowers', 'springtime', 'beautiful'] }],
})

export type SearchEntitiesResponse = Schema.Schema.Type<typeof SearchEntitiesResponseSchema>

export const SfxUrlSchema = Schema.Struct({
  url: Schema.String.annotate({
    description: 'URL that can be used to download the unwatermarked, licensed asset',
  }),
}).annotate({
  description: 'Sound effect license URL object',
  jsonSchemaExamples: [{ $ref: '#/components/schemas/Url/example' }],
})

export type SfxUrl = Schema.Schema.Type<typeof SfxUrlSchema>

export const SubscriptionMetadataSchema = Schema.Struct({}).annotate({
  description: 'Subscription metadata; different for each customer',
  jsonSchemaExamples: [
    {
      client: { is_required: false, name: 'purchase_order' },
      job: { is_required: true, name: 'client_name' },
      other: { is_required: false, name: 'custom_value' },
    },
  ],
})

export type SubscriptionMetadata = Schema.Schema.Type<typeof SubscriptionMetadataSchema>

export const SubscriptionSchema = Schema.Struct({
  allotment: Schema.optionalKey(AllotmentSchema),
  asset_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier for the type of assets associated with this subscription (images, videos, audio, editorial)',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the subscription' }),
  ),
  expiration_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date the subscription ends' }),
  ),
  formats: Schema.optionalKey(
    Schema.Array(LicenseFormatSchema).annotate({
      description: 'List of formats that are licensable for the subscription',
    }),
  ),
  id: Schema.String.annotate({ description: 'Unique internal identifier for the subscription' }),
  license: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal identifier for the type of subscription' }),
  ),
  metadata: Schema.optionalKey(SubscriptionMetadataSchema),
  price_per_download: Schema.optionalKey(PriceSchema),
}).annotate({
  description: 'Subscription information',
  jsonSchemaExamples: [
    {
      allotment: {
        downloads_left: 5,
        downloads_limit: 10,
        end_time: '2020-05-29T12:10:22-05:00',
        start_time: '2020-05-29T12:10:22-05:00',
      },
      asset_type: 'images',
      description: 'Annual Subscription',
      expiration_time: '2020-05-29T12:10:22-05:00',
      formats: [
        {
          description: 'Small',
          format: 'jpg',
          media_type: 'image',
          min_resolution: 500,
          size: 'small',
        },
        {
          description: 'Med',
          format: 'jpg',
          media_type: 'image',
          min_resolution: 1000,
          size: 'medium',
        },
        { description: 'Vector', format: 'eps', media_type: 'image', size: 'vector' },
      ],
      id: 's8906043',
      license: 'standard',
      metadata: {},
    },
  ],
})

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const SubscriptionDataListSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(SubscriptionSchema).annotate({
      description: 'Subscriptions retrieved from this user',
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Error list; appears only if there was an error',
    }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Optional error message' })),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Current page that is being queried',
    }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Amount of subscriptions to show per page',
    }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of subscriptions for this user',
    }),
  ),
}).annotate({
  description: 'List of subscriptions',
  jsonSchemaExamples: [
    {
      data: [
        {
          allotment: {
            downloads_left: 5,
            downloads_limit: 10,
            end_time: '2020-05-29T12:10:22-05:00',
            start_time: '2020-05-29T12:10:22-05:00',
          },
          asset_type: 'images',
          description: 'Annual Subscription',
          expiration_time: '2020-05-29T12:10:22-05:00',
          formats: [
            {
              description: 'Small',
              format: 'jpg',
              media_type: 'image',
              min_resolution: 500,
              size: 'small',
            },
            {
              description: 'Med',
              format: 'jpg',
              media_type: 'image',
              min_resolution: 1000,
              size: 'medium',
            },
            { description: 'Vector', format: 'eps', media_type: 'image', size: 'vector' },
          ],
          id: 's8906043',
          license: 'standard',
          metadata: {},
        },
      ],
      page: 1,
      per_page: 5,
      total_count: 123455,
    },
  ],
})

export type SubscriptionDataList = Schema.Schema.Type<typeof SubscriptionDataListSchema>

export const SuggestionsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Search suggestions' }),
  ),
}).annotate({
  description: 'List of search suggestions',
  jsonSchemaExamples: [
    {
      data: [
        'cat scan',
        'cats and dogs',
        'cats playing',
        'catsuit',
        'cat silhouette',
        'catskills',
        'cats eyes',
        'cat sitting',
        'cat sleeping',
        'cats eye',
      ],
    },
  ],
})

export type Suggestions = Schema.Schema.Type<typeof SuggestionsSchema>

export const TestEchoSchema = Schema.Struct({ text: Schema.optionalKey(Schema.String) }).annotate({
  description: 'Text to echo in the response',
  jsonSchemaExamples: [{ text: 'Test string' }],
})

export type TestEcho = Schema.Schema.Type<typeof TestEchoSchema>

export const TestValidateHeaderSchema = Schema.Struct({
  'user-agent': Schema.optionalKey(
    Schema.String.annotate({ description: 'User agent to expect in the response' }),
  ),
}).annotate({
  description: 'Validation results',
  jsonSchemaExamples: [
    {
      'user-agent':
        'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/51.0.2704.103 Safari/537.36',
    },
  ],
})

export type TestValidateHeader = Schema.Schema.Type<typeof TestValidateHeaderSchema>

export const TestValidateQuerySchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Integer ID that was passed in the request',
  }),
  tag: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of tags that were passed in the request',
    }),
  ),
}).annotate({
  description: 'Validation results',
  jsonSchemaExamples: [{ id: 123456, tag: ['string'] }],
})

export type TestValidateQuery = Schema.Schema.Type<typeof TestValidateQuerySchema>

export const TestValidateSchema = Schema.Struct({
  header: Schema.optionalKey(
    TestValidateHeaderSchema.annotate({ description: 'Headers as included in the request' }),
  ),
  query: Schema.optionalKey(
    TestValidateQuerySchema.annotate({ description: 'Query as included in the request' }),
  ),
}).annotate({
  description: 'Validation results',
  jsonSchemaExamples: [
    {
      header: {
        'user-agent':
          'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/51.0.2704.103 Safari/537.36',
      },
      query: { id: 123456, tag: ['Test string'] },
    },
  ],
})

export type TestValidate = Schema.Schema.Type<typeof TestValidateSchema>

export const UpdateCatalogCollectionSchema = Schema.Struct({
  cover_asset: Schema.optionalKey(Schema.Struct({ id: Schema.String })),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100000, {
        expected: 'a string of at most 100000 characters',
      }),
    ),
  ),
  visibility: Schema.optionalKey(Schema.Literals(['private', 'public'])),
}).annotate({
  jsonSchemaExamples: [{ cover_asset: { id: '123' }, name: 'My Collection', visibility: 'public' }],
})

export type UpdateCatalogCollection = Schema.Schema.Type<typeof UpdateCatalogCollectionSchema>

export const UpdatedMediaSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'ID of the media' }),
  updated_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Date that the media was updated' }),
  updates: Schema.Array(Schema.String).annotate({
    description: 'Types of updates that were made to the piece of media',
  }),
}).annotate({
  description: 'Information about a piece of updated media',
  jsonSchemaExamples: [
    { id: '123456789', updated_time: '2020-05-29T12:10:22-05:00', updates: ['addition', 'edit'] },
  ],
})

export type UpdatedMedia = Schema.Schema.Type<typeof UpdatedMediaSchema>

export const UpdatedMediaDataListSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(UpdatedMediaSchema).annotate({ description: 'Updated media items' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Error list; appears only if there was an error',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Server-generated message, if any' }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page that is returned' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total count of all results across all pages',
    }),
  ),
}).annotate({
  description: 'List of updated media',
  jsonSchemaExamples: [
    {
      data: [
        {
          id: '123456789',
          updated_time: '2020-05-29T12:10:22-05:00',
          updates: ['addition', 'edit'],
        },
      ],
      page: 1,
      per_page: 5,
      total_count: 13,
    },
  ],
})

export type UpdatedMediaDataList = Schema.Schema.Type<typeof UpdatedMediaDataListSchema>

export const UrlsSchema = Schema.Struct({
  urls: Schema.Array(Schema.String).annotate({ description: 'URLs' }),
}).annotate({ description: 'List of URLs', jsonSchemaExamples: [{ urls: ['string'] }] })

export type Urls = Schema.Schema.Type<typeof UrlsSchema>

export const UserDetailsSchema = Schema.Struct({
  contributor_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique internal identifier of the user, as a contributor',
    }),
  ),
  customer_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique internal identifier of the user, as a purchaser',
    }),
  ),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'Email address of the user' })),
  first_name: Schema.optionalKey(Schema.String.annotate({ description: 'First name of the user' })),
  full_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Full name including first, middle, and last name of the user',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique internal identifier for the user, not tied to contributor or purchasing customer',
    }),
  ),
  is_premier: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the user has access to the Premier collection, false otherwise',
    }),
  ),
  is_premier_parent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the user has access to the Premier collection and also has child users',
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({ description: 'Main language of the user account' }),
  ),
  last_name: Schema.optionalKey(Schema.String.annotate({ description: 'Last name of the user' })),
  only_enhanced_license: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the user has an enterprise license, false otherwise',
    }),
  ),
  only_sensitive_use: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the user has access to sensitive use only, false otherwise',
    }),
  ),
  organization_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Unique internal identifier for the user's organization, specific to Premier users",
    }),
  ),
  premier_permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of permissions allowed through the Premier client',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'User name associated to the user' }),
  ),
}).annotate({
  description: 'User details',
  jsonSchemaExamples: [
    {
      contributor_id: '212',
      first_name: 'John',
      full_name: 'John Doe',
      id: '101782699',
      language: 'es',
      last_name: 'Doe',
      username: 'jdoe',
    },
  ],
})

export type UserDetails = Schema.Schema.Type<typeof UserDetailsSchema>

export const VideoAssetsSchema = Schema.Struct({
  '4k': Schema.optionalKey(VideoSizeDetailsSchema),
  hd: Schema.optionalKey(VideoSizeDetailsSchema),
  preview_jpg: Schema.optionalKey(UrlSchema),
  preview_mp4: Schema.optionalKey(UrlSchema),
  preview_webm: Schema.optionalKey(UrlSchema),
  sd: Schema.optionalKey(VideoSizeDetailsSchema),
  thumb_jpg: Schema.optionalKey(UrlSchema),
  thumb_jpgs: Schema.optionalKey(UrlsSchema),
  thumb_mp4: Schema.optionalKey(UrlSchema),
  thumb_webm: Schema.optionalKey(UrlSchema),
  web: Schema.optionalKey(VideoSizeDetailsSchema),
}).annotate({
  description: 'Video asset information',
  jsonSchemaExamples: [
    {
      hd: {
        display_name: 'Original HD',
        file_size: 110359552,
        format: 'avc1',
        fps: 29.97,
        height: 1080,
        is_licensable: true,
        width: 1920,
      },
      original_filename: '123.mp4',
      preview_jpg: { url: 'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/12.jpg' },
      preview_mp4: {
        url: 'https://ak.picdn.net/shutterstock/videos/1033184651/preview/stock-footage-camera-follows-hipster-millennial-young-woman-in-orange-jacket-running-up-on-top-of-mountain-summit.mp4',
      },
      preview_webm: {
        url: 'https://ak.picdn.net/shutterstock/videos/1033184651/preview/stock-footage-camera-follows-hipster-millennial-young-woman-in-orange-jacket-running-up-on-top-of-mountain-summit.webm',
      },
      sd: {
        display_name: 'Standard Definition MPEG',
        file_size: 4577280,
        format: 'mov',
        fps: 29.97,
        height: 480,
        is_licensable: true,
        width: 852,
      },
      thumb_jpg: { url: 'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/12.jpg' },
      thumb_jpgs: {
        urls: [
          'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/1.jpg',
          'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/2.jpg',
          'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/3.jpg',
          'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/4.jpg',
          'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/5.jpg',
          'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/6.jpg',
          'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/7.jpg',
          'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/8.jpg',
          'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/9.jpg',
          'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/10.jpg',
          'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/11.jpg',
          'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/12.jpg',
        ],
      },
      thumb_mp4: {
        url: 'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/stock-footage-camera-follows-hipster-millennial-young-woman-in-orange-jacket-running-up-on-top-of-mountain-summit.mp4',
      },
      thumb_webm: {
        url: 'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/stock-footage-camera-follows-hipster-millennial-young-woman-in-orange-jacket-running-up-on-top-of-mountain-summit.webm',
      },
      web: {
        display_name: 'Low Resolution MPEG',
        file_size: 1291264,
        format: 'mov',
        fps: 29.97,
        height: 240,
        is_licensable: true,
        width: 426,
      },
    },
  ],
})

export type VideoAssets = Schema.Schema.Type<typeof VideoAssetsSchema>

export const VideoSchema = Schema.Struct({
  added_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date this video was added to the Shutterstock library' }),
  ),
  affiliate_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Affiliate referral link; appears only for registered affiliate partners',
    }),
  ),
  aspect: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Aspect ratio of this video in decimal format, such as 0.6667',
    }),
  ),
  aspect_ratio: Schema.optionalKey(
    Schema.String.annotate({ description: 'Aspect ratio of the video as a ratio, such as 16:9' }),
  ),
  assets: Schema.optionalKey(VideoAssetsSchema),
  categories: Schema.optionalKey(
    Schema.Array(CategorySchema).annotate({ description: 'List of categories' }),
  ),
  contributor: ContributorSchema,
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of this video' }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Duration of this video, in seconds' }),
  ),
  has_model_release: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not this video has been released for use by the model appearing in it',
    }),
  ),
  has_property_release: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not this video has received a release to show the landmark or property appearing in it',
    }),
  ),
  id: Schema.String.annotate({ description: 'ID of the video' }),
  is_adult: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not this video contains adult content' }),
  ),
  is_editorial: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not this video is editorial content' }),
  ),
  keywords: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Keywords associated with the content of this video',
    }),
  ),
  media_type: Schema.String.annotate({
    description: 'Media type of this video, should always be "video"',
  }),
  models: Schema.optionalKey(
    Schema.Array(ModelSchema).annotate({ description: 'List of models in this video' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to video information page; included only for certain accounts',
    }),
  ),
}).annotate({
  description: 'Information about a video',
  jsonSchemaExamples: [
    {
      added_date: '2019-07-13',
      aspect: 1.778,
      aspect_ratio: '16:9',
      assets: {
        hd: {
          display_name: 'Original HD',
          file_size: 110359552,
          format: 'avc1',
          fps: 29.97,
          height: 1080,
          is_licensable: true,
          width: 1920,
        },
        preview_jpg: { url: 'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/12.jpg' },
        preview_mp4: {
          url: 'https://ak.picdn.net/shutterstock/videos/1033184651/preview/stock-footage-camera-follows-hipster-millennial-young-woman-in-orange-jacket-running-up-on-top-of-mountain-summit.mp4',
        },
        preview_webm: {
          url: 'https://ak.picdn.net/shutterstock/videos/1033184651/preview/stock-footage-camera-follows-hipster-millennial-young-woman-in-orange-jacket-running-up-on-top-of-mountain-summit.webm',
        },
        sd: {
          display_name: 'Standard Definition MPEG',
          file_size: 4577280,
          format: 'mov',
          fps: 29.97,
          height: 480,
          is_licensable: true,
          width: 852,
        },
        thumb_jpg: { url: 'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/12.jpg' },
        thumb_jpgs: {
          urls: [
            'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/1.jpg',
            'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/2.jpg',
            'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/3.jpg',
            'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/4.jpg',
            'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/5.jpg',
            'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/6.jpg',
            'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/7.jpg',
            'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/8.jpg',
            'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/9.jpg',
            'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/10.jpg',
            'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/11.jpg',
            'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/12.jpg',
          ],
        },
        thumb_mp4: {
          url: 'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/stock-footage-camera-follows-hipster-millennial-young-woman-in-orange-jacket-running-up-on-top-of-mountain-summit.mp4',
        },
        thumb_webm: {
          url: 'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/stock-footage-camera-follows-hipster-millennial-young-woman-in-orange-jacket-running-up-on-top-of-mountain-summit.webm',
        },
        web: {
          display_name: 'Low Resolution MPEG',
          file_size: 1291264,
          format: 'mov',
          fps: 29.97,
          height: 240,
          is_licensable: true,
          width: 426,
        },
      },
      categories: [
        { id: '12', name: 'Nature' },
        { id: '13', name: 'People' },
      ],
      contributor: { id: '4411978' },
      description:
        'Camera follows hipster millennial young woman in orange jacket running up on top of mountain summit at sunset, jumps on top of rocks, raises arms into air, happy and drunk on life, youth and happiness',
      duration: 14.081,
      has_model_release: true,
      has_property_release: false,
      id: '1033184651',
      is_adult: false,
      is_editorial: false,
      keywords: [
        'active',
        'activity',
        'adventure',
        'arms',
        'backpacker',
        'carefree',
        'celebrating',
        'cliff',
        'climate',
        'cloud',
        'discovery',
        'escape',
        'explore',
        'extreme',
        'free',
        'freedom',
        'girl',
        'happy',
        'high',
        'hiker',
        'hiking',
        'hill',
        'independent',
        'inspiration',
        'landscape',
        'leisure',
        'lifestyle',
        'mountain',
        'mountains',
        'nature',
        'outdoor',
        'peak',
        'person',
        'rock',
        'scenic',
        'sky',
        'sport',
        'success',
        'summer',
        'summit',
        'sun',
        'sunset',
        'top',
        'tourism',
        'travel',
        'trekking',
        'vacation',
        'view',
        'winning',
        'woman',
      ],
      media_type: 'video',
      models: [{ id: '33233810' }, { id: '25487168' }],
    },
  ],
})

export type Video = Schema.Schema.Type<typeof VideoSchema>

export const VideoCollectionItemDataListSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(CollectionItemSchema).annotate({ description: 'Assets in the collection' }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Error list; appears only if there was an error',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Server-generated message, if any' }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The current page of results' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The number of results per page' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of results across all pages',
    }),
  ),
}).annotate({
  description: 'List of items in a collection',
  jsonSchemaExamples: [
    {
      data: [
        { added_time: '2016-08-18T18:52:59-04:00', id: '76688182', media_type: 'video' },
        { added_time: '2016-08-18T18:52:59-04:00', id: '40005859', media_type: 'video' },
      ],
      page: 1,
      per_page: 100,
    },
  ],
})

export type VideoCollectionItemDataList = Schema.Schema.Type<
  typeof VideoCollectionItemDataListSchema
>

export const VideoDataListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(VideoSchema).annotate({ description: 'Videos' })),
  errors: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'Error list; appears only if there was an error',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Server-generated message, if any' }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page that is returned' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total count of all results across all pages',
    }),
  ),
}).annotate({
  description: 'List of videos',
  jsonSchemaExamples: [
    {
      data: [
        {
          added_date: '2019-07-13',
          aspect: 1.778,
          aspect_ratio: '16:9',
          assets: {
            hd: {
              display_name: 'Original HD',
              file_size: 110359552,
              format: 'avc1',
              fps: 29.97,
              height: 1080,
              is_licensable: true,
              width: 1920,
            },
            preview_jpg: {
              url: 'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/12.jpg',
            },
            preview_mp4: {
              url: 'https://ak.picdn.net/shutterstock/videos/1033184651/preview/stock-footage-camera-follows-hipster-millennial-young-woman-in-orange-jacket-running-up-on-top-of-mountain-summit.mp4',
            },
            preview_webm: {
              url: 'https://ak.picdn.net/shutterstock/videos/1033184651/preview/stock-footage-camera-follows-hipster-millennial-young-woman-in-orange-jacket-running-up-on-top-of-mountain-summit.webm',
            },
            sd: {
              display_name: 'Standard Definition MPEG',
              file_size: 4577280,
              format: 'mov',
              fps: 29.97,
              height: 480,
              is_licensable: true,
              width: 852,
            },
            thumb_jpg: { url: 'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/12.jpg' },
            thumb_jpgs: {
              urls: [
                'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/1.jpg',
                'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/2.jpg',
                'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/3.jpg',
                'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/4.jpg',
                'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/5.jpg',
                'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/6.jpg',
                'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/7.jpg',
                'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/8.jpg',
                'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/9.jpg',
                'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/10.jpg',
                'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/11.jpg',
                'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/12.jpg',
              ],
            },
            thumb_mp4: {
              url: 'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/stock-footage-camera-follows-hipster-millennial-young-woman-in-orange-jacket-running-up-on-top-of-mountain-summit.mp4',
            },
            thumb_webm: {
              url: 'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/stock-footage-camera-follows-hipster-millennial-young-woman-in-orange-jacket-running-up-on-top-of-mountain-summit.webm',
            },
            web: {
              display_name: 'Low Resolution MPEG',
              file_size: 1291264,
              format: 'mov',
              fps: 29.97,
              height: 240,
              is_licensable: true,
              width: 426,
            },
          },
          categories: [
            { id: '12', name: 'Nature' },
            { id: '13', name: 'People' },
          ],
          contributor: { id: '4411978' },
          description:
            'Camera follows hipster millennial young woman in orange jacket running up on top of mountain summit at sunset, jumps on top of rocks, raises arms into air, happy and drunk on life, youth and happiness',
          duration: 14.081,
          has_model_release: true,
          has_property_release: false,
          id: '1033184651',
          is_adult: false,
          is_editorial: false,
          keywords: [
            'active',
            'activity',
            'adventure',
            'arms',
            'backpacker',
            'carefree',
            'celebrating',
            'cliff',
            'climate',
            'cloud',
            'discovery',
            'escape',
            'explore',
            'extreme',
            'free',
            'freedom',
            'girl',
            'happy',
            'high',
            'hiker',
            'hiking',
            'hill',
            'independent',
            'inspiration',
            'landscape',
            'leisure',
            'lifestyle',
            'mountain',
            'mountains',
            'nature',
            'outdoor',
            'peak',
            'person',
            'rock',
            'scenic',
            'sky',
            'sport',
            'success',
            'summer',
            'summit',
            'sun',
            'sunset',
            'top',
            'tourism',
            'travel',
            'trekking',
            'vacation',
            'view',
            'winning',
            'woman',
          ],
          media_type: 'video',
          models: [{ id: '33233810' }, { id: '25487168' }],
        },
      ],
      page: 1,
      per_page: 5,
      total_count: 25,
    },
  ],
})

export type VideoDataList = Schema.Schema.Type<typeof VideoDataListSchema>

export const VideoSearchResultsSchema = Schema.Struct({
  data: Schema.Array(VideoSchema).annotate({ description: 'List of videos' }),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Server-generated message, if any' }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page that is returned' }),
  ),
  per_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of results per page' }),
  ),
  search_id: Schema.String.annotate({ description: 'Unique identifier for the search request' }),
  total_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total count of all results across all pages',
  }),
}).annotate({
  description: 'Video search results',
  jsonSchemaExamples: [
    {
      data: [
        {
          aspect: 1.778,
          aspect_ratio: '16:9',
          assets: {
            preview_jpg: {
              url: 'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/12.jpg',
            },
            preview_mp4: {
              url: 'https://ak.picdn.net/shutterstock/videos/1033184651/preview/stock-footage-camera-follows-hipster-millennial-young-woman-in-orange-jacket-running-up-on-top-of-mountain-summit.mp4',
            },
            preview_webm: {
              url: 'https://ak.picdn.net/shutterstock/videos/1033184651/preview/stock-footage-camera-follows-hipster-millennial-young-woman-in-orange-jacket-running-up-on-top-of-mountain-summit.webm',
            },
            thumb_jpg: { url: 'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/12.jpg' },
            thumb_mp4: {
              url: 'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/stock-footage-camera-follows-hipster-millennial-young-woman-in-orange-jacket-running-up-on-top-of-mountain-summit.mp4',
            },
            thumb_webm: {
              url: 'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/stock-footage-camera-follows-hipster-millennial-young-woman-in-orange-jacket-running-up-on-top-of-mountain-summit.webm',
            },
          },
          contributor: { id: '4411978' },
          description:
            'Camera follows hipster millennial young woman in orange jacket running up on top of mountain summit at sunset, jumps on top of rocks, raises arms into air, happy and drunk on life, youth and happiness',
          duration: 14.081,
          has_model_release: true,
          id: '1033184651',
          media_type: 'video',
        },
      ],
      page: 1,
      per_page: 5,
      search_id: '749090bb-2967-4a20-b22e-c800dc845e10',
      total_count: 123,
    },
  ],
})

export type VideoSearchResults = Schema.Schema.Type<typeof VideoSearchResultsSchema>

export const BasicSecurityScheme = { scheme: 'basic', type: 'http' }
export const CustomerAccessCodeSecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.shutterstock.com/oauth/authorize',
      scopes: {
        'collections.edit':
          'Grant the ability to create new collections, edit a collection, and modify the contents of a collection',
        'collections.view': 'Grant read-only access to a collection and its contents.',
        'licenses.create': 'Grant the ability to download and license media on behalf of the user.',
        'licenses.view': "Grant read-only access to a user's licenses.",
        'purchases.view': "Grant read-only access to a user's purchase history.",
        'user.view': '*Originally missing*',
      },
      tokenUrl: 'https://api.shutterstock.com/v2/oauth/access_token',
    },
  },
  type: 'oauth2',
  'x-shutterstock-realm': 'customer',
}

export const getV2AiAudioDescriptorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      render_speed_over: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      band_id: Schema.optionalKey(Schema.String),
      band_name: Schema.optionalKey(Schema.String),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(20))),
        ),
      ),
      instrument_name: Schema.optionalKey(Schema.String),
      instrument_id: Schema.optionalKey(Schema.String),
      tempo: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      tempo_to: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      tempo_from: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      name: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DescriptorsListResultSchema),
})

export const getV2AiAudioInstrumentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      name: Schema.optionalKey(Schema.String),
      tag: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(InstrumentsListResultSchema),
})

export const getV2AiAudioRendersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AudioRendersListResultsSchema),
})

export const postV2AiAudioRendersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateAudioRendersRequestSchema),
  response: Schema.toStandardSchemaV1(AudioRendersListResultsSchema),
})

export const getV2AudioHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(Schema.String.check(Schema.isPattern(/^[1-9]\d*$/))).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(500),
          ),
        ),
      ),
      view: Schema.Literals(['minimal', 'full']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('minimal')),
      ),
      search_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AudioDataListSchema),
})

export const getV2AudioCollectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(150))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      embed: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['share_code', 'share_url']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionDataListSchema),
})

export const postV2AudioCollectionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CollectionCreateRequestSchema),
  response: Schema.toStandardSchemaV1(CollectionCreateResponseSchema),
})

export const getV2AudioCollectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      embed: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['share_code', 'share_url']))),
        ),
      ),
      share_code: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionSchema),
})

export const postV2AudioCollectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(CollectionUpdateRequestSchema),
})

export const deleteV2AudioCollectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getV2AudioCollectionsIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(150))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      share_code: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['newest', 'oldest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('oldest')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionItemDataListSchema),
})

export const postV2AudioCollectionsIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(CollectionItemRequestSchema),
})

export const deleteV2AudioCollectionsIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      item_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
})

export const getV2AudioGenresHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ language: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(GenreListSchema),
})

export const getV2AudioInstrumentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ language: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(InstrumentListSchema),
})

export const getV2AudioLicensesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      audio_id: Schema.optionalKey(Schema.String),
      license: Schema.optionalKey(Schema.String),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      sort: Schema.Literals(['newest', 'oldest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('newest')),
      ),
      username: Schema.optionalKey(Schema.String),
      start_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      download_availability: Schema.Literals(['all', 'downloadable', 'non_downloadable']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      team_history: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DownloadHistoryDataListSchema),
})

export const postV2AudioLicensesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      license: Schema.optionalKey(
        Schema.Literals([
          'audio_platform',
          'premier_music_basic',
          'premier_music_extended',
          'premier_music_pro',
          'premier_music_comp',
          'asset_all_music',
        ]),
      ),
      search_id: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LicenseAudioRequestSchema),
  response: Schema.toStandardSchemaV1(LicenseAudioResultDataListSchema),
})

export const postV2AudioLicensesIdDownloadsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(AudioUrlSchema),
})

export const getV2AudioMoodsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ language: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(MoodListSchema),
})

export const getV2AudioSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      artists: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      bpm: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      bpm_from: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      bpm_to: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      duration: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      duration_from: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      duration_to: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      genre: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      is_instrumental: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      instruments: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      moods: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      query: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(
        Schema.Literals([
          'score',
          'ranking_all',
          'artist',
          'title',
          'bpm',
          'freshness',
          'duration',
        ]),
      ),
      sort_order: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
      vocal_description: Schema.optionalKey(Schema.String),
      view: Schema.Literals(['minimal', 'full']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('minimal')),
      ),
      fields: Schema.optionalKey(Schema.String),
      library: Schema.Literals(['shutterstock', 'premier']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('premier')),
      ),
      language: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AudioSearchResultsSchema),
})

export const getV2AudioIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      view: Schema.Literals(['minimal', 'full']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('full')),
      ),
      search_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AudioSchema),
})

export const postV2BulkSearchImagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      added_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      added_date_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      aspect_ratio_min: Schema.optionalKey(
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
          .check(Schema.isGreaterThan(0)),
      ),
      aspect_ratio_max: Schema.optionalKey(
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
          .check(Schema.isGreaterThan(0)),
      ),
      aspect_ratio: Schema.optionalKey(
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
          .check(Schema.isGreaterThan(0)),
      ),
      added_date_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      category: Schema.optionalKey(Schema.String),
      color: Schema.optionalKey(Schema.String),
      contributor: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      contributor_country: Schema.optionalKey(
        Schema.Union([
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ]),
      ),
      fields: Schema.optionalKey(Schema.String),
      height: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      height_from: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      height_to: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      image_type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['photo', 'illustration', 'vector']))),
        ),
      ),
      keyword_safe_search: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      language: Schema.optionalKey(LanguageSchema),
      license: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals(['commercial', 'editorial', 'enhanced']).pipe(
              Schema.withDecodingDefaultType(Effect.succeed('commercial')),
            ),
          ),
        ),
      ),
      model: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      orientation: Schema.optionalKey(Schema.Literals(['horizontal', 'vertical'])),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(20))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      people_model_released: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      people_age: Schema.optionalKey(
        Schema.Literals([
          'infants',
          'children',
          'teenagers',
          '20s',
          '30s',
          '40s',
          '50s',
          '60s',
          'older',
        ]),
      ),
      people_ethnicity: Schema.optionalKey(
        Schema.Unknown.pipe(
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
                'african',
                'african_american',
                'black',
                'brazilian',
                'chinese',
                'caucasian',
                'east_asian',
                'hispanic',
                'japanese',
                'middle_eastern',
                'native_american',
                'pacific_islander',
                'south_asian',
                'southeast_asian',
                'other',
                'NOT african',
                'NOT african_american',
                'NOT black',
                'NOT brazilian',
                'NOT chinese',
                'NOT caucasian',
                'NOT east_asian',
                'NOT hispanic',
                'NOT japanese',
                'NOT middle_eastern',
                'NOT native_american',
                'NOT pacific_islander',
                'NOT south_asian',
                'NOT southeast_asian',
                'NOT other',
              ]),
            ),
          ),
        ),
      ),
      people_gender: Schema.optionalKey(Schema.Literals(['male', 'female', 'both'])),
      people_number: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(4)),
      ),
      region: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
            ),
          ),
        ]),
      ),
      safe: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      sort: Schema.Literals(['newest', 'popular', 'relevance', 'random']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('popular')),
      ),
      spellcheck_query: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      view: Schema.Literals(['minimal', 'full']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('minimal')),
      ),
      width: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      width_from: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      width_to: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BulkImageSearchRequestSchema),
  response: Schema.toStandardSchemaV1(BulkImageSearchResultsSchema),
})

export const getV2CatalogCollectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      sort: Schema.Literals(['newest', 'oldest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('newest')),
      ),
      shared: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(CatalogCollectionDataListSchema),
})

export const postV2CatalogCollectionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateCatalogCollectionSchema),
  response: Schema.toStandardSchemaV1(CatalogCollectionSchema),
})

export const deleteV2CatalogCollectionsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String })),
})

export const patchV2CatalogCollectionsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateCatalogCollectionSchema),
  response: Schema.toStandardSchemaV1(CatalogCollectionSchema),
})

export const postV2CatalogCollectionsCollectionIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateCatalogCollectionItemsSchema),
  response: Schema.toStandardSchemaV1(CatalogCollectionSchema),
})

export const deleteV2CatalogCollectionsCollectionIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection_id: Schema.String })),
  json: Schema.toStandardSchemaV1(RemoveCatalogCollectionItemsSchema),
  response: Schema.toStandardSchemaV1(CatalogCollectionSchema),
})

export const getV2CatalogSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.Literals(['newest', 'oldest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('newest')),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      query: Schema.optionalKey(Schema.String),
      collection_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(50))),
        ).annotate({ jsonSchemaExamples: [['123456', '456789', '13579']] }),
      ),
      asset_type: Schema.optionalKey(
        Schema.Unknown.pipe(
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
                'image',
                'video',
                'audio',
                'elements',
                'editorial-image',
                'editorial-video',
              ]),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [['image', 'editorial-image']] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CatalogCollectionItemDataListSchema),
})

export const getV2ContributorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContributorProfileDataListSchema),
})

export const getV2ContributorsContributorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contributor_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ContributorProfileSchema),
})

export const getV2ContributorsContributorIdCollectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contributor_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.optionalKey(Schema.Literals(['newest', 'last_updated', 'item_count'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionDataListSchema),
})

export const getV2ContributorsContributorIdCollectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ contributor_id: Schema.String, id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(CollectionSchema),
})

export const getV2ContributorsContributorIdCollectionsIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ contributor_id: Schema.String, id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      sort: Schema.optionalKey(Schema.Literals(['newest', 'oldest'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionItemDataListSchema),
})

export const postV2CvImagesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ImageCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ComputerVisionImageCreateResponseSchema),
})

export const getV2CvKeywordsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ asset_id: Schema.Union([Schema.String, Schema.String]) }),
  ),
  response: Schema.toStandardSchemaV1(KeywordDataListSchema),
})

export const getV2CvSimilarImagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      asset_id: Schema.String,
      license: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Literals(['commercial', 'editorial']))),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['commercial']))),
      safe: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      language: Schema.optionalKey(LanguageSchema),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      view: Schema.Literals(['minimal', 'full']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('minimal')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImageSearchResultsSchema),
})

export const getV2CvSimilarVideosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      asset_id: Schema.String,
      license: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Literals(['commercial', 'editorial']))),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['commercial']))),
      safe: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      language: Schema.optionalKey(LanguageSchema),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      view: Schema.Literals(['minimal', 'full']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('minimal')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSearchResultsSchema),
})

export const getV2EditorialCategoriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EditorialCategoryResultsSchema),
})

export const getV2EditorialImagesCategoriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EditorialImageCategoryResultsSchema),
})

export const getV2EditorialImagesLicensesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      image_id: Schema.optionalKey(Schema.String),
      license: Schema.optionalKey(Schema.String),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      sort: Schema.Literals(['newest', 'oldest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('newest')),
      ),
      username: Schema.optionalKey(Schema.String),
      start_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      download_availability: Schema.Literals(['all', 'downloadable', 'non_downloadable']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      team_history: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DownloadHistoryDataListSchema),
})

export const postV2EditorialImagesLicensesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LicenseEditorialContentRequestSchema),
  response: Schema.toStandardSchemaV1(LicenseEditorialContentResultsSchema),
})

export const getV2EditorialImagesLivefeedsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.String,
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EditorialImageLivefeedListSchema),
})

export const getV2EditorialImagesLivefeedsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })),
  response: Schema.toStandardSchemaV1(EditorialImageLivefeedSchema),
})

export const getV2EditorialImagesLivefeedsIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })),
  response: Schema.toStandardSchemaV1(EditorialImageContentDataListSchema),
})

export const getV2EditorialImagesSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['relevant', 'newest', 'oldest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('relevant')),
      ),
      category: Schema.optionalKey(Schema.String),
      country: Schema.String,
      supplier_code: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      date_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      date_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EditorialSearchResultsSchema),
})

export const getV2EditorialImagesUpdatedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['edit', 'addition']),
      date_updated_start: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      date_updated_end: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      date_taken_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      date_taken_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      cursor: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['newest', 'oldest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('newest')),
      ),
      supplier_code: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 5, {
                  expected: 'a string of at most 5 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      country: Schema.String,
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(100), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(500))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EditorialUpdatedResultsSchema),
})

export const getV2EditorialImagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })),
  response: Schema.toStandardSchemaV1(EditorialContentSchema),
})

export const postV2EditorialLicensesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LicenseEditorialContentRequestSchema),
  response: Schema.toStandardSchemaV1(LicenseEditorialContentResultsSchema),
})

export const getV2EditorialLivefeedsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      country: Schema.String,
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EditorialLivefeedListSchema),
})

export const getV2EditorialLivefeedsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })),
  response: Schema.toStandardSchemaV1(EditorialLivefeedSchema),
})

export const getV2EditorialLivefeedsIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String })),
  response: Schema.toStandardSchemaV1(EditorialContentDataListSchema),
})

export const getV2EditorialSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['relevant', 'newest', 'oldest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('relevant')),
      ),
      category: Schema.optionalKey(Schema.String),
      country: Schema.String,
      supplier_code: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      date_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      date_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EditorialSearchResultsSchema),
})

export const getV2EditorialUpdatedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['edit', 'addition']),
      date_updated_start: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      date_updated_end: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      date_taken_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      date_taken_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      cursor: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['newest', 'oldest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('newest')),
      ),
      supplier_code: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 5, {
                  expected: 'a string of at most 5 characters',
                }),
              ),
            ),
          ),
        ),
      ),
      country: Schema.String,
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(100), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(500))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EditorialUpdatedResultsSchema),
})

export const getV2EditorialVideosCategoriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EditorialVideoCategoryResultsSchema),
})

export const getV2EditorialVideosLicensesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.optionalKey(Schema.String),
      license: Schema.optionalKey(Schema.String),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      sort: Schema.Literals(['newest', 'oldest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('newest')),
      ),
      username: Schema.optionalKey(Schema.String),
      start_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      download_availability: Schema.Literals(['all', 'downloadable', 'non_downloadable']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      team_history: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DownloadHistoryDataListSchema),
})

export const postV2EditorialVideosLicensesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LicenseEditorialVideoContentRequestSchema),
  response: Schema.toStandardSchemaV1(LicenseEditorialContentResultsSchema),
})

export const getV2EditorialVideosSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['relevant', 'newest', 'oldest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('relevant')),
      ),
      category: Schema.optionalKey(Schema.String),
      country: Schema.String,
      supplier_code: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      date_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      date_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      resolution: Schema.optionalKey(
        Schema.Literals(['4k', 'high_definition', 'standard_definition']),
      ),
      fps: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EditorialVideoSearchResultsSchema),
})

export const getV2EditorialVideosIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ country: Schema.String, search_id: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(EditorialVideoContentSchema),
})

export const getV2EditorialIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ country: Schema.String, search_id: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(EditorialContentSchema),
})

export const getV2ImagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(500))),
      ),
      view: Schema.Literals(['minimal', 'full']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('minimal')),
      ),
      search_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImageDataListSchema),
})

export const postV2ImagesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ImageCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ImageCreateResponseSchema),
})

export const getV2ImagesCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ language: Schema.optionalKey(LanguageSchema) })),
  response: Schema.toStandardSchemaV1(CategoryDataListSchema),
})

export const getV2ImagesCollectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      embed: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['share_code', 'share_url']))),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(150))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionDataListSchema),
})

export const postV2ImagesCollectionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CollectionCreateRequestSchema),
  response: Schema.toStandardSchemaV1(CollectionCreateResponseSchema),
})

export const getV2ImagesCollectionsFeaturedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      embed: Schema.optionalKey(Schema.Literal('share_url')),
      type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['photo', 'editorial', 'vector']))),
        ),
      ),
      asset_hint: Schema.Literals(['1x', '2x']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('1x')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FeaturedCollectionDataListSchema),
})

export const getV2ImagesCollectionsFeaturedIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      embed: Schema.optionalKey(Schema.Literal('share_url')),
      asset_hint: Schema.Literals(['1x', '2x']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('1x')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FeaturedCollectionSchema),
})

export const getV2ImagesCollectionsFeaturedIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(150))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionItemDataListSchema),
})

export const getV2ImagesCollectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      embed: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['share_code', 'share_url']))),
        ),
      ),
      share_code: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionSchema),
})

export const postV2ImagesCollectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(CollectionUpdateRequestSchema),
})

export const deleteV2ImagesCollectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getV2ImagesCollectionsIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(150))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      share_code: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['newest', 'oldest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('oldest')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionItemDataListSchema),
})

export const postV2ImagesCollectionsIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(CollectionItemRequestSchema),
})

export const deleteV2ImagesCollectionsIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      item_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
})

export const getV2ImagesLicensesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      image_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[1-9]\d*$/))),
      license: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^.+$/))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      sort: Schema.Literals(['newest', 'oldest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('newest')),
      ),
      username: Schema.optionalKey(Schema.String),
      start_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      download_availability: Schema.Literals(['all', 'downloadable', 'non_downloadable']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      team_history: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DownloadHistoryDataListSchema),
})

export const postV2ImagesLicensesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      subscription_id: Schema.optionalKey(Schema.String),
      format: Schema.optionalKey(Schema.Literals(['eps', 'jpg'])),
      size: Schema.Literals(['small', 'medium', 'huge', 'vector', 'custom']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('huge')),
      ),
      search_id: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LicenseImageRequestSchema),
  response: Schema.toStandardSchemaV1(LicenseImageResultDataListSchema),
})

export const postV2ImagesLicensesIdDownloadsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(RedownloadImageSchema),
  response: Schema.toStandardSchemaV1(UrlSchema),
})

export const getV2ImagesRecommendationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      max_items: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      safe: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(RecommendationDataListSchema),
})

export const getV2ImagesSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      added_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      added_date_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      aspect_ratio_min: Schema.optionalKey(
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
          .check(Schema.isGreaterThan(0)),
      ),
      aspect_ratio_max: Schema.optionalKey(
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
          .check(Schema.isGreaterThan(0)),
      ),
      aspect_ratio: Schema.optionalKey(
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
          .check(Schema.isGreaterThan(0)),
      ),
      ai_search: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ai_labels_limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      ai_industry: Schema.optionalKey(
        Schema.Literals(['automotive', 'cpg', 'finance', 'healthcare', 'retail', 'technology']),
      ),
      ai_objective: Schema.optionalKey(Schema.Literals(['awareness', 'traffic', 'conversions'])),
      added_date_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      category: Schema.optionalKey(Schema.String),
      color: Schema.optionalKey(Schema.String),
      contributor: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      contributor_country: Schema.optionalKey(
        Schema.Union([
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ]),
      ),
      fields: Schema.optionalKey(Schema.String),
      height: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      height_from: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      height_to: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      image_type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['photo', 'illustration', 'vector']))),
        ),
      ),
      keyword_safe_search: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      language: Schema.optionalKey(LanguageSchema),
      license: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals(['commercial', 'editorial', 'enhanced']).pipe(
              Schema.withDecodingDefaultType(Effect.succeed('commercial')),
            ),
          ),
        ),
      ),
      model: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      orientation: Schema.optionalKey(Schema.Literals(['horizontal', 'vertical'])),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      people_model_released: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      people_age: Schema.optionalKey(
        Schema.Literals([
          'infants',
          'children',
          'teenagers',
          '20s',
          '30s',
          '40s',
          '50s',
          '60s',
          'older',
        ]),
      ),
      people_ethnicity: Schema.optionalKey(
        Schema.Unknown.pipe(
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
                'african',
                'african_american',
                'black',
                'brazilian',
                'chinese',
                'caucasian',
                'east_asian',
                'hispanic',
                'japanese',
                'middle_eastern',
                'native_american',
                'pacific_islander',
                'south_asian',
                'southeast_asian',
                'other',
                'NOT african',
                'NOT african_american',
                'NOT black',
                'NOT brazilian',
                'NOT chinese',
                'NOT caucasian',
                'NOT east_asian',
                'NOT hispanic',
                'NOT japanese',
                'NOT middle_eastern',
                'NOT native_american',
                'NOT pacific_islander',
                'NOT south_asian',
                'NOT southeast_asian',
                'NOT other',
              ]),
            ),
          ),
        ),
      ),
      people_gender: Schema.optionalKey(Schema.Literals(['male', 'female', 'both'])),
      people_number: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(4)),
      ),
      query: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(
        Schema.Union([
          Schema.String,
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
            ),
          ),
        ]),
      ),
      safe: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      sort: Schema.Literals(['newest', 'popular', 'relevance', 'random']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('popular')),
      ),
      spellcheck_query: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      view: Schema.Literals(['minimal', 'full']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('minimal')),
      ),
      width: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      width_from: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      width_to: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImageSearchResultsSchema),
})

export const getV2ImagesSearchSuggestionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String,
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(25))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(SuggestionsSchema),
})

export const postV2ImagesSearchSuggestionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SearchEntitiesRequestSchema),
  response: Schema.toStandardSchemaV1(SearchEntitiesResponseSchema),
})

export const getV2ImagesUpdatedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['addition', 'deletion', 'edit']))),
        ),
      ),
      start_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      end_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      interval: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1 HOUR'))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(2000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      sort: Schema.Literals(['newest', 'oldest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('newest')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UpdatedMediaDataListSchema),
})

export const getV2ImagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.optionalKey(LanguageSchema),
      view: Schema.Literals(['minimal', 'full']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('full')),
      ),
      search_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImageSchema),
})

export const getV2ImagesIdSimilarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^([1-9]\d*)|(U[a-zA-Z0-9]+)$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.optionalKey(LanguageSchema),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      view: Schema.Literals(['minimal', 'full']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('minimal')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImageSearchResultsSchema),
})

export const postV2OauthAccessTokenHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.String.annotate({
        description: 'Client ID (Consumer Key) of your application',
      }),
      client_secret: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Client Secret (Consumer Secret) of your application',
        }),
      ),
      code: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Response code from the /oauth/authorize flow; required if grant_type=authorization_code',
        }),
      ),
      expires: Schema.Literals(['true', 'false'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('false')))
        .annotate({
          description:
            'Whether or not the token expires, expiring tokens come with a refresh_token to renew the access_token',
        }),
      grant_type: Schema.Literals([
        'authorization_code',
        'client_credentials',
        'refresh_token',
      ]).annotate({
        description:
          'Grant type: authorization_code generates user tokens, client_credentials generates short-lived client grants',
      }),
      realm: Schema.Literals(['customer', 'contributor'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('customer')))
        .annotate({ description: "User type to be authorized (usually 'customer')" }),
      refresh_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pass this along with grant_type=refresh_token to get a fresh access token',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.String.annotate({
        description: 'Client ID (Consumer Key) of your application',
      }),
      client_secret: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Client Secret (Consumer Secret) of your application',
        }),
      ),
      code: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Response code from the /oauth/authorize flow; required if grant_type=authorization_code',
        }),
      ),
      expires: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description:
          'Whether or not the token expires, expiring tokens come with a refresh_token to renew the access_token',
      }),
      grant_type: Schema.Literals([
        'authorization_code',
        'client_credentials',
        'refresh_token',
      ]).annotate({
        description:
          'Grant type: authorization_code generates user tokens, client_credentials generates short-lived client grants',
      }),
      realm: Schema.Literals(['customer', 'contributor'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('customer')))
        .annotate({ description: "User type to be authorized (usually 'customer')" }),
      refresh_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pass this along with grant_type=refresh_token to get a fresh access token',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OauthAccessTokenResponseSchema),
})

export const getV2OauthAuthorizeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      client_id: Schema.String,
      realm: Schema.Literals(['customer', 'contributor']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('customer')),
      ),
      redirect_uri: Schema.String,
      response_type: Schema.Literal('code'),
      scope: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('user.view'))),
      state: Schema.String,
    }),
  ),
})

export const getV2SfxHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(500))),
      ),
      view: Schema.Literals(['minimal', 'full']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('minimal')),
      ),
      language: Schema.optionalKey(LanguageSchema),
      library: Schema.optionalKey(Schema.Literals(['shutterstock', 'premier', 'premiumbeat'])),
      search_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SFXDataListSchema),
})

export const getV2SfxLicensesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sfx_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[1-9]\d*$/))),
      license: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^.+$/))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      sort: Schema.Literals(['newest', 'oldest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('newest')),
      ),
      username: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^.+$/))),
      start_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      license_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^.+$/))),
      download_availability: Schema.Literals(['all', 'downloadable', 'non_downloadable']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      team_history: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DownloadHistoryDataListSchema),
})

export const postV2SfxLicensesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LicenseSFXRequestSchema),
  response: Schema.toStandardSchemaV1(LicenseSFXResultDataListSchema),
})

export const postV2SfxLicensesIdDownloadsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SfxUrlSchema),
})

export const getV2SfxSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      added_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      added_date_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      added_date_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      duration: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      duration_from: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      duration_to: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      query: Schema.optionalKey(Schema.String),
      safe: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      sort: Schema.Literals(['popular', 'newest', 'relevance', 'random', 'oldest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('popular')),
      ),
      view: Schema.Literals(['minimal', 'full']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('minimal')),
      ),
      language: Schema.optionalKey(LanguageSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(SFXSearchResultsSchema),
})

export const getV2SfxIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.optionalKey(LanguageSchema),
      view: Schema.Literals(['minimal', 'full']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('minimal')),
      ),
      library: Schema.optionalKey(Schema.Literals(['shutterstock', 'premier', 'premiumbeat'])),
      search_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SFXSchema),
})

export const getV2TestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      text: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('ok'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TestEchoSchema),
})

export const getV2TestValidateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      tag: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'user-agent': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(TestValidateSchema),
})

export const getV2UserHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UserDetailsSchema),
})

export const getV2UserAccessTokenHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AccessTokenDetailsSchema),
})

export const getV2UserSubscriptionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SubscriptionDataListSchema),
})

export const getV2VideosHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(500)),
        ),
      ),
      view: Schema.Literals(['minimal', 'full']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('minimal')),
      ),
      search_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoDataListSchema),
})

export const getV2VideosCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ language: Schema.optionalKey(LanguageSchema) })),
  response: Schema.toStandardSchemaV1(CategoryDataListSchema),
})

export const getV2VideosCollectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(150))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      embed: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['share_code', 'share_url']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionDataListSchema),
})

export const postV2VideosCollectionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CollectionCreateRequestSchema),
  response: Schema.toStandardSchemaV1(CollectionCreateResponseSchema),
})

export const getV2VideosCollectionsFeaturedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ embed: Schema.optionalKey(Schema.Literal('share_url')) }),
  ),
  response: Schema.toStandardSchemaV1(FeaturedCollectionDataListSchema),
})

export const getV2VideosCollectionsFeaturedIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ embed: Schema.optionalKey(Schema.Literal('share_url')) }),
  ),
  response: Schema.toStandardSchemaV1(FeaturedCollectionSchema),
})

export const getV2VideosCollectionsFeaturedIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(150))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoCollectionItemDataListSchema),
})

export const getV2VideosCollectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      embed: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['share_code', 'share_url']))),
        ),
      ),
      share_code: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionSchema),
})

export const postV2VideosCollectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(CollectionUpdateRequestSchema),
})

export const deleteV2VideosCollectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getV2VideosCollectionsIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(150))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      share_code: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['newest', 'oldest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('oldest')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionItemDataListSchema),
})

export const postV2VideosCollectionsIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(CollectionItemRequestSchema),
})

export const deleteV2VideosCollectionsIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      item_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
})

export const getV2VideosLicensesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      video_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[1-9]\d*$/))),
      license: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^.+$/))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      sort: Schema.Literals(['newest', 'oldest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('newest')),
      ),
      username: Schema.optionalKey(Schema.String),
      start_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      download_availability: Schema.Literals(['all', 'downloadable', 'non_downloadable']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      team_history: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DownloadHistoryDataListSchema),
})

export const postV2VideosLicensesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      subscription_id: Schema.optionalKey(Schema.String),
      size: Schema.Literals(['web', 'sd', 'hd', '4k']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('web')),
      ),
      search_id: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LicenseVideoRequestSchema),
  response: Schema.toStandardSchemaV1(LicenseVideoResultDataListSchema),
})

export const postV2VideosLicensesIdDownloadsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(RedownloadVideoSchema),
  response: Schema.toStandardSchemaV1(UrlSchema),
})

export const getV2VideosSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      added_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      added_date_start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      added_date_end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      aspect_ratio: Schema.optionalKey(Schema.Literals(['4_3', '16_9', 'nonstandard'])),
      category: Schema.optionalKey(Schema.String),
      contributor: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      contributor_country: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      duration: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      duration_from: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      duration_to: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fps: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      fps_from: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      fps_to: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      keyword_safe_search: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      language: Schema.optionalKey(LanguageSchema),
      license: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals(['commercial', 'editorial']).pipe(
              Schema.withDecodingDefaultType(Effect.succeed('commercial')),
            ),
          ),
        ),
      ),
      model: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      people_age: Schema.optionalKey(
        Schema.Literals([
          'infants',
          'children',
          'teenagers',
          '20s',
          '30s',
          '40s',
          '50s',
          '60s',
          'older',
        ]),
      ),
      people_ethnicity: Schema.optionalKey(
        Schema.Unknown.pipe(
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
                'african',
                'african_american',
                'black',
                'brazilian',
                'chinese',
                'caucasian',
                'east_asian',
                'hispanic',
                'japanese',
                'middle_eastern',
                'native_american',
                'pacific_islander',
                'south_asian',
                'southeast_asian',
                'other',
              ]),
            ),
          ),
        ),
      ),
      people_gender: Schema.optionalKey(Schema.Literals(['male', 'female', 'both'])),
      people_number: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(4)),
      ),
      people_model_released: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      query: Schema.optionalKey(Schema.String),
      resolution: Schema.optionalKey(
        Schema.Literals(['4k', 'standard_definition', 'high_definition']),
      ),
      safe: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      sort: Schema.Literals(['newest', 'popular', 'relevance', 'random']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('popular')),
      ),
      view: Schema.Literals(['minimal', 'full']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('minimal')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSearchResultsSchema),
})

export const getV2VideosSearchSuggestionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String,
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(25))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(SuggestionsSchema),
})

export const getV2VideosUpdatedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      end_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      interval: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1 HOUR'))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(2000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      sort: Schema.Literals(['newest', 'oldest']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('newest')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UpdatedMediaDataListSchema),
})

export const getV2VideosIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.optionalKey(LanguageSchema),
      view: Schema.Literals(['minimal', 'full']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('full')),
      ),
      search_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSchema),
})

export const getV2VideosIdSimilarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      language: Schema.optionalKey(LanguageSchema),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      view: Schema.Literals(['minimal', 'full']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('minimal')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoSearchResultsSchema),
})
