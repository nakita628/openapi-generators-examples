import { t } from 'elysia'

export const AccessTokenDetailsSchema = t.Object(
  {
    client_id: t.Optional(t.String({ description: 'Client ID that is associated with the user' })),
    contributor_id: t.Optional(
      t.String({ description: 'Contributor ID that is associated with the user' }),
    ),
    customer_id: t.Optional(
      t.String({ description: 'Customer ID that is associated with the user' }),
    ),
    expires_in: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Number of seconds until the access token expires; no expiration if this value is null',
      }),
    ),
    organization_id: t.Optional(
      t.String({ description: 'Organization ID that is associated with the user' }),
    ),
    realm: t.Optional(
      t.UnionEnum(['customer', 'contributor'], {
        description: 'Type of access token',
        default: undefined,
      }),
    ),
    scopes: t.Optional(
      t.Array(t.String(), {
        description: 'Scopes that this access token provides when used as authentication',
      }),
    ),
    user_id: t.Optional(t.String({ description: 'User ID that is associated with the user' })),
    username: t.Optional(t.String({ description: 'User name that is associated with the user' })),
  },
  {
    example: {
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
    description: 'Access token details that are currently associated with this user',
  },
)

export const AlbumSchema = t.Object(
  {
    id: t.String({ description: 'The album ID' }),
    title: t.String({ description: 'The album title' }),
  },
  {
    additionalProperties: false,
    example: { id: '1234567', title: 'Happy Music' },
    description: 'Album metadata',
  },
)

export const AllotmentSchema = t.Object(
  {
    downloads_left: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of credits remaining in the subscription',
      }),
    ),
    downloads_limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of credits available to this subscription',
      }),
    ),
    end_time: t.Optional(t.Date({ description: 'Date the subscription ends' })),
    start_time: t.Optional(t.Date({ description: 'Date the subscription started' })),
  },
  {
    example: {
      downloads_left: 5,
      downloads_limit: 10,
      end_time: '2020-05-29T12:10:22-05:00',
      start_time: '2020-05-29T12:10:22-05:00',
    },
    description: 'An allotment of credits as part of a subscription',
  },
)

export const ArtistSchema = t.Object(
  { name: t.String({ description: "The artist's name" }) },
  {
    example: { name: 'The Happy Tunes Band' },
    description: 'Metadata about the artist that created the media',
  },
)

export const AudioAssetDetailsSchema = t.Object(
  {
    file_size: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'File size of the track' }),
    ),
    url: t.Optional(t.String({ description: 'URL the track is available at' })),
  },
  {
    example: {
      file_size: 4453197,
      url: 'https://ak.picdn.net/shutterstock/audio/442583/preview/preview.mp3',
    },
    description: 'Information about a file that is part of an audio asset',
  },
)

export const ShortsLoopsStemsSchema = t.Object(
  {
    loops: t.Optional(t.Record(t.String(), t.Object({ url: t.Optional(t.String()) }))),
    shorts: t.Optional(t.Record(t.String(), t.Object({ url: t.Optional(t.String()) }))),
    stems: t.Optional(t.Record(t.String(), t.Object({ url: t.Optional(t.String()) }))),
  },
  {
    example: {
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
    description: 'Links for Shorts, Loops and Stems previews',
  },
)

export const AudioAssetsSchema = t.Object(
  {
    album_art: t.Optional(AudioAssetDetailsSchema),
    clean_audio: t.Optional(AudioAssetDetailsSchema),
    original_audio: t.Optional(AudioAssetDetailsSchema),
    preview_mp3: t.Optional(AudioAssetDetailsSchema),
    preview_ogg: t.Optional(AudioAssetDetailsSchema),
    shorts_loops_stems: t.Optional(ShortsLoopsStemsSchema),
    waveform: t.Optional(AudioAssetDetailsSchema),
  },
  {
    example: {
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
    description: 'Files that are available as part of an audio asset',
  },
)

export const ContributorSchema = t.Object(
  { id: t.String({ description: 'ID of the contributor' }) },
  { example: { id: '12345678' }, description: 'Information about a contributor' },
)

export const ModelReleaseSchema = t.Object(
  { id: t.Optional(t.String({ description: 'ID of the model or property release' })) },
  { example: { id: '123456789' }, description: 'Model and property release metadata' },
)

export const AudioSchema = t.Object(
  {
    added_date: t.Optional(
      t.Date({ description: 'Date this track was added to the Shutterstock library' }),
    ),
    affiliate_url: t.Optional(
      t.String({
        description: 'Affiliate referral link; appears only for registered affiliate partners',
      }),
    ),
    album: t.Optional(AlbumSchema),
    artists: t.Optional(t.Array(ArtistSchema, { description: 'List of artists' })),
    assets: t.Optional(AudioAssetsSchema),
    bpm: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'BPM (beats per minute) of this track' }),
    ),
    contributor: ContributorSchema,
    deleted_time: t.Optional(t.Date()),
    description: t.Optional(t.String({ description: 'Description of this track' })),
    duration: t.Optional(t.Number({ description: 'Duration of this track in seconds' })),
    genres: t.Optional(
      t.Array(t.String({ description: 'Genre that is associated with this track' }), {
        description: 'List of all genres for this track',
      }),
    ),
    id: t.String({ description: 'Shutterstock ID of this track' }),
    instruments: t.Optional(
      t.Array(t.String({ description: 'Instrument that appears in this track' }), {
        description: 'List of all instruments that appear in this track',
      }),
    ),
    is_adult: t.Optional(
      t.Boolean({ description: 'Whether or not this track contains adult content' }),
    ),
    is_instrumental: t.Optional(
      t.Boolean({
        description: 'Whether or not this track is purely instrumental (lacking lyrics)',
      }),
    ),
    isrc: t.Optional(t.String({ description: '' })),
    keywords: t.Optional(
      t.Array(t.String({ description: 'Keyword for this track' }), {
        description: 'List of all keywords for this track',
      }),
    ),
    language: t.Optional(t.String({ description: "Language of this track's lyrics" })),
    lyrics: t.Optional(t.String({ description: 'Lyrics of this track' })),
    media_type: t.String({ description: 'Media type of this track; should always be "audio"' }),
    model_releases: t.Optional(
      t.Array(ModelReleaseSchema, { description: 'List of all model releases for this track' }),
    ),
    moods: t.Optional(
      t.Array(t.String({ description: 'Mood of this track' }), {
        description: 'List of all moods of this track',
      }),
    ),
    published_time: t.Optional(t.Date({ description: 'Time this track was published' })),
    recording_version: t.Optional(t.String({ description: 'Recording version of this track' })),
    releases: t.Optional(
      t.Array(t.String({ description: 'Release of this track' }), {
        description: 'List of all releases of this track',
      }),
    ),
    similar_artists: t.Optional(
      t.Array(ArtistSchema, { description: 'List of all similar artists of this track' }),
    ),
    submitted_time: t.Optional(t.Date({ description: 'Time this track was submitted' })),
    title: t.Optional(t.String({ description: 'Title of this track' })),
    updated_time: t.Optional(t.Date({ description: 'Time this track was last updated' })),
    url: t.Optional(t.String({ description: '' })),
    vocal_description: t.Optional(t.String({ description: 'Vocal description of this track' })),
  },
  {
    example: {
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
    description: 'Audio metadata',
  },
)

export const ErrorSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'The error code of this error' })),
    data: t.Optional(t.String({ description: 'Debugging information about the error' })),
    items: t.Optional(
      t.Array(t.Object({}), { description: 'A list of items that produced the error' }),
    ),
    message: t.String({ description: 'Specific details about this error' }),
    path: t.Optional(
      t.String({ description: 'Internal code reference to the source of the error' }),
    ),
  },
  {
    example: {
      code: 'VALIDATION_INVALID_TYPE',
      data: "'10'",
      message: 'Invalid type: string should be integer',
      path: '$.query.page',
    },
    description: 'Error object',
  },
)

export const AudioDataListSchema = t.Object(
  {
    data: t.Optional(t.Array(AudioSchema, { description: 'Tracks' })),
    errors: t.Optional(
      t.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: t.Optional(t.String({ description: 'Server-generated message, if any' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page that is returned' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total count of all results across all pages',
      }),
    ),
  },
  {
    example: {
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
    description: 'List of tracks',
  },
)

export const AudioRendersFilesListSchema = t.Object(
  {
    bits_sample: t.Number({ description: 'The bit depth of the audio files in bits/sample' }),
    content_type: t.String({ description: 'The content-type of the file' }),
    download_url: t.String({
      description:
        'The internet-accessible URL from which the file can be downloaded. Any redirects encountered when using this URL must be followed',
    }),
    filename: t.String({
      description:
        'The user-specified file name suggestion from the render request; this file name becomes the filename property of the Content-Disposition header when the user downloads the rendered audio file',
    }),
    frequency_hz: t.Number({ description: 'The Sample rate of the audio files in Hertz (Hz)' }),
    kbits_second: t.Number({ description: 'The data rate of the audio files in kilobits/second' }),
    size_bytes: t.Number({ description: 'Size of the file in bytes' }),
    tracks: t.Array(t.String(), { description: 'An array of track names included in the file' }),
  },
  {
    example: {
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
    description: 'Files associated with the render',
  },
)

export const AudioRenderTimelineSpanInstrumentGroupStatusSchema = t.Object(
  {
    beat: t.Number({ description: 'The beat, relative to the span, at which the status begins' }),
    status: t.UnionEnum(['active', 'inactive'], {
      description: 'Whether the instrument is playing or not',
      default: undefined,
    }),
  },
  {
    example: { beat: 12, status: 'active' },
    description: 'The status of an instrument at a specific beat',
  },
)

export const AudioRenderTimelineSpanInstrumentGroupSchema = t.Object(
  {
    instrument_group: t.String({ description: 'The instrument ID' }),
    statuses: t.Optional(
      t.Array(AudioRenderTimelineSpanInstrumentGroupStatusSchema, {
        description: 'An array of status objects',
      }),
    ),
  },
  {
    example: { instrument_group: 'bright_roomy_kit', statuses: [{ beat: 12, status: 'active' }] },
    description: 'An instrument and the status objects that specify when that instrument plays',
  },
)

export const AudioRenderTimelineSpanRegionSchema = t.Object(
  {
    beat: t.Integer({
      maximum: 9007199254740991,
      description: "The beat, relative to the span, at which the region object's music begins",
    }),
    descriptor: t.String({ description: 'The descriptor ID needed to compose the music' }),
    end_type: t.Optional(
      t.Object(
        {
          beat: t.Number({
            description:
              'The beat, relative to the start of the active region, at which the end_type begins; in other words, the ending starts on this beat of the region',
          }),
          event: t.UnionEnum(['ending', 'transition'], {
            description: 'The type of event',
            default: undefined,
          }),
          type: t.UnionEnum(['ringout', 'cut'], {
            description:
              'The specific action to perform; if the event type is "ending" then this must be "ringout" and if event type is "transition" this must be "cut"',
            default: undefined,
          }),
        },
        { description: 'A high-level description of how a region ends' },
      ),
    ),
    id: t.Number({ description: 'An identifier which must be unique within the parent span' }),
    key: t.Optional(
      t.Object(
        {
          tonic_accidental: t.Optional(
            t.UnionEnum(['double flat', 'flat', 'natural', 'sharp', 'double sharp'], {
              description:
                'A text representation of the accidental; if this field is specified, the tonic_note field should also be specified',
              default: undefined,
            }),
          ),
          tonic_note: t.Optional(
            t.UnionEnum(['c', 'd', 'e', 'f', 'g', 'a', 'b'], {
              description:
                'A text representation of the musical note; if this field is specified, the tonic_accidental field should also be specified',
              default: undefined,
            }),
          ),
          tonic_quality: t.Optional(
            t.UnionEnum(
              [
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
              ],
              {
                example: 'major',
                description:
                  'The scale quality; if this field is not specified, the API selects the quality automatically',
                default: undefined,
              },
            ),
          ),
        },
        { description: 'The key signature active at the beginning of the region' },
      ),
    ),
    region: t.UnionEnum(['music', 'silence'], {
      description: 'The type of region',
      default: undefined,
    }),
  },
  {
    example: {
      beat: 12,
      descriptor: 'cinematic_minimal_tense',
      end_type: { beat: 24, event: 'ending', type: 'ringout' },
      id: 222,
      key: { tonic_note: 'c', tonic_quality: 'major' },
      region: 'music',
    },
    description: 'A period of music or silence, measured in beats',
  },
)

export const AudioRenderTimelineSpanTempoChangesSchema = t.Object(
  {
    tempo: t.Number({ description: 'The tempo, in beats per minute, active at this time' }),
    time: t.Number({ description: 'The time, in seconds, at which the tempo exists' }),
  },
  {
    example: { tempo: 86, time: 5 },
    description:
      'An inflection point in a tempo curve; the API creates the overall tempo by using a linear interpolation of the time between each tempo change',
  },
)

export const AudioRenderTimelineSpanSchema = t.Object(
  {
    id: t.Optional(
      t.Number({ description: 'An identifier which must be unique within the parent span' }),
    ),
    instrument_groups: t.Optional(
      t.Array(AudioRenderTimelineSpanInstrumentGroupSchema, {
        description: 'An array of instrument_group objects that are used in this span',
      }),
    ),
    regions: t.Optional(
      t.Array(AudioRenderTimelineSpanRegionSchema, {
        description: 'An array of region objects within the span',
      }),
    ),
    span_type: t.UnionEnum(['metered', 'unmetered'], {
      description:
        'Type of span; metered spans represent a pariod of time with music, and unmetered spans denote the end of the prior metered span',
      default: undefined,
    }),
    tempo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The tempo, in beats per minute, at the start of the span; if not provided, the API selects a random tempo',
      }),
    ),
    tempo_changes: t.Optional(
      t.Array(AudioRenderTimelineSpanTempoChangesSchema, {
        description:
          'Two or more inflection points in a tempo curve; the API creates a smoothly changing tempo by using a linear interpolation of the time between each tempo change',
      }),
    ),
    time: t.Integer({
      maximum: 9007199254740991,
      description: 'The absolute time, in seconds, at which the span starts',
    }),
  },
  {
    example: {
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
    description: 'The beginning of a non-overlapping period of absolute time',
  },
)

export const AudioRenderTimelineSchema = t.Object(
  {
    spans: t.Optional(
      t.Array(AudioRenderTimelineSpanSchema, {
        description: 'A span object that represents the beginning of a period of absolute time',
      }),
    ),
  },
  {
    example: {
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
    description:
      'A timeline object that represents either a request for music to be created or an entire music composition',
  },
)

export const AudioRenderResultSchema = t.Object(
  {
    created_date: t.Optional(
      t.Date({ description: 'The time the render was submitted to the API' }),
    ),
    files: t.Optional(
      t.Array(AudioRendersFilesListSchema, { description: 'The files associated with the render' }),
    ),
    id: t.String({ description: 'The alphanumeric ID of the simple render' }),
    preset: t.Optional(
      t.UnionEnum(['MASTER_MP3', 'MASTER_WAV', 'STEMS_WAV'], {
        description: 'The file format preset',
        default: undefined,
      }),
    ),
    progress_percent: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The current progress of the render as a percentage',
      }),
    ),
    status: t.UnionEnum(
      [
        'WAITING_COMPOSE',
        'RUNNING_COMPOSE',
        'WAITING_RENDER',
        'RUNNING_RENDER',
        'CREATED',
        'FAILED_CREATE',
      ],
      { description: 'A coarse progress indicator', default: undefined },
    ),
    timeline: AudioRenderTimelineSchema,
    updated_date: t.Optional(
      t.Date({ description: 'The time that the audio output was uploaded' }),
    ),
  },
  {
    example: {
      created_date: '2021-07-13T16:19:30-04:00',
      files: [],
      id: '2yZp13IhLqnjfh2KquDTOHUHzTiP',
      preset: 'MASTER_MP3',
      progress_percent: 0,
      status: 'WAITING_COMPOSE',
      timeline: {},
      updated_date: '2021-07-13T16:19:30-04:00',
    },
    description: 'The output of an audio render in WAV or MP3 format',
  },
)

export const AudioRendersListResultsSchema = t.Object(
  { audio_renders: t.Array(AudioRenderResultSchema, { description: 'Audio render results' }) },
  {
    example: {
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
    description: 'Audio render data',
  },
)

export const AudioSearchResultsSchema = t.Object(
  {
    data: t.Array(AudioSchema, { description: 'List of tracks' }),
    message: t.Optional(t.String({ description: 'Server-generated message, if any' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page that is returned' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    ),
    search_id: t.String({ description: 'ID of the search' }),
    total_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Total count of all results across all pages',
    }),
  },
  {
    example: {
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
    description: 'Audio search results',
  },
)

export const AudioUrlSchema = t.Object(
  {
    shorts_loops_stems: t.Optional(
      t.String({
        description:
          'URL that can be used to download the .zip file containing shorts, loops, and stems',
      }),
    ),
    url: t.String({
      description: 'URL that can be used to download the unwatermarked, licensed asset',
    }),
  },
  {
    example: { $ref: '#/components/schemas/Url/example' },
    description: 'Audio License URL object',
  },
)

export const AuthorizeResponseSchema = t.String({
  example:
    'Moved temporarily. Redirecting to https://accounts.shutterstock.com/login?next=%2Foauth%2Fauthorize%3Fresponse_type%3Dcode%26state%3D1539619928633%26scope%3Dlicenses.create%20licenses.view%20purchases.view%26client_id%3D6d097450b209c6dcd859%26redirect_uri%3Dhttp%3A%2F%2Flocalhost%3A3000%2Fmyapp%2Fauth%2Fcallback%26realm%3Dcustomer',
  description: "HTML redirect URL that contains the application authorization 'code'",
})

export const BandsSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The ID of the band' })),
    name: t.Optional(t.String({ description: 'The name of the band' })),
  },
  {
    example: { id: '1234567', name: 'The Happy Tunes Band' },
    description: 'A band that can be used to generate music',
  },
)

export const LanguageSchema = t.UnionEnum(
  [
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
  ],
  { example: 'cs', title: 'language', description: 'Language code', default: undefined },
)

export const SearchImageSchema = t.Object(
  {
    added_date: t.Optional(t.Date({ description: 'Show images added on the specified date' })),
    added_date_end: t.Optional(
      t.Date({ description: 'Show images added before the specified date' }),
    ),
    added_date_start: t.Optional(
      t.Date({ description: 'Show images added on or after the specified date' }),
    ),
    aspect_ratio: t.Optional(
      t.Number({
        description:
          'Show images with the specified aspect ratio, using a positive decimal of the width divided by the height, such as 1.7778 for a 16:9 image',
      }),
    ),
    aspect_ratio_max: t.Optional(
      t.Number({
        minimum: 0,
        description:
          'Show images with the specified aspect ratio or lower, using a positive decimal of the width divided by the height, such as 1.7778 for a 16:9 image',
      }),
    ),
    aspect_ratio_min: t.Optional(
      t.Number({
        minimum: 0,
        description:
          'Show images with the specified aspect ratio or higher, using a positive decimal of the width divided by the height, such as 1.7778 for a 16:9 image',
      }),
    ),
    authentic: t.Optional(t.Boolean({ description: 'Show only authentic images' })),
    category: t.Optional(
      t.String({
        description:
          'Show images with the specified Shutterstock-defined category; specify a category name or ID',
      }),
    ),
    color: t.Optional(
      t.String({
        description:
          "Specify either a hexadecimal color in the format '4F21EA' or 'grayscale'; the API returns images that use similar colors",
      }),
    ),
    contributor: t.Optional(
      t.Array(t.String(), {
        description: 'Show images with the specified contributor names or IDs, allows multiple',
      }),
    ),
    contributor_country: t.Optional(
      t.Union([t.Array(t.String()), t.Array(t.String())], {
        description:
          'Show images from contributors in one or more specified countries, or start with NOT to exclude a country from the search',
      }),
    ),
    fields: t.Optional(
      t.String({
        description:
          'Fields to display in the response; see the documentation for the fields parameter in the overview section',
      }),
    ),
    height: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '(Deprecated; use height_from and height_to instead) Show images with the specified height',
      }),
    ),
    height_from: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Show images with the specified height or larger, in pixels',
      }),
    ),
    height_to: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Show images with the specified height or smaller, in pixels',
      }),
    ),
    image_type: t.Optional(
      t.Array(t.UnionEnum(['photo', 'illustration', 'vector'], { default: undefined }), {
        description: 'Show images of the specified type',
      }),
    ),
    keyword_safe_search: t.Optional(
      t.Boolean({ description: 'Hide results with potentially unsafe keywords', default: true }),
    ),
    language: t.Optional(LanguageSchema),
    license: t.Optional(
      t.Array(t.UnionEnum(['commercial', 'editorial', 'enhanced'], { default: undefined }), {
        description: 'Show only images with the specified license',
        default: ['commercial'],
      }),
    ),
    model: t.Optional(
      t.Array(t.String(), { description: 'Show image results with the specified model IDs' }),
    ),
    orientation: t.Optional(
      t.UnionEnum(['horizontal', 'vertical'], {
        description: 'Show image results with horizontal or vertical orientation',
        default: undefined,
      }),
    ),
    page: t.Optional(
      t.Integer({ minimum: 1, maximum: 9007199254740991, description: 'Page number', default: 1 }),
    ),
    people_age: t.Optional(
      t.UnionEnum(
        ['infants', 'children', 'teenagers', '20s', '30s', '40s', '50s', '60s', 'older'],
        {
          description: 'Show images that feature people of the specified age category',
          default: undefined,
        },
      ),
    ),
    people_ethnicity: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'Show images with people of the specified ethnicities, or start with NOT to show images without those ethnicities',
        },
      ),
    ),
    people_gender: t.Optional(
      t.UnionEnum(['male', 'female', 'both'], {
        description: 'Show images with people of the specified gender',
        default: undefined,
      }),
    ),
    people_model_released: t.Optional(
      t.Boolean({ description: 'Show images of people with a signed model release' }),
    ),
    people_number: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 4,
        description: 'Show images with the specified number of people',
      }),
    ),
    per_page: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 20,
        description: 'Number of results per page',
        default: 20,
      }),
    ),
    query: t.Optional(
      t.String({
        description:
          'One or more search terms separated by spaces; you can use NOT to filter out images that match a term',
      }),
    ),
    region: t.Optional(
      t.Union([t.String(), t.String({ format: 'ipv4' })], {
        description:
          "Raise or lower search result rankings based on the result's relevance to a specified region; you can provide a country code or an IP address from which the API infers a country",
      }),
    ),
    safe: t.Optional(t.Boolean({ description: 'Enable or disable safe search', default: true })),
    sort: t.Optional(
      t.UnionEnum(['newest', 'popular', 'relevance', 'random'], {
        description: 'Sort by',
        default: 'popular',
      }),
    ),
    spellcheck_query: t.Optional(
      t.Boolean({
        description: 'Spellcheck the search query and return results on suggested spellings',
        default: true,
      }),
    ),
    view: t.Optional(
      t.UnionEnum(['minimal', 'full'], {
        description: 'Amount of detail to render in the response',
        default: 'minimal',
      }),
    ),
    width: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '(Deprecated; use width_from and width_to instead) Show images with the specified width',
      }),
    ),
    width_from: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Show images with the specified width or larger, in pixels',
      }),
    ),
    width_to: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Show images with the specified width or smaller, in pixels',
      }),
    ),
  },
  {
    example: { license: ['editorial'], query: 'cat', sort: 'popular' },
    description: 'Data required to search for an image',
  },
)

export const BulkImageSearchRequestSchema = t.Array(SearchImageSchema, {
  maxItems: 5,
  example: [
    { license: ['editorial'], query: 'cat', sort: 'popular' },
    { orientation: 'horizontal', query: 'dog' },
  ],
  description: 'List of searches',
})

export const ImageSizeDetailsSchema = t.Object(
  {
    display_name: t.Optional(t.String({ description: 'Display name of this image size' })),
    dpi: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    file_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'File size (in bytes) of this image size',
      }),
    ),
    format: t.Optional(t.String({ description: 'Format of this image size' })),
    height: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Height of this image size' }),
    ),
    is_licensable: t.Optional(
      t.Boolean({ description: 'Whether or not this image can be licensed in this image size' }),
    ),
    width: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Width of this image size' }),
    ),
  },
  {
    example: {
      display_name: 'Med',
      dpi: 300,
      file_size: 860200,
      format: 'jpg',
      height: 667,
      is_licensable: true,
      width: 1000,
    },
    description: 'Image size information',
  },
)

export const ThumbnailSchema = t.Object(
  {
    height: t.Integer({
      maximum: 9007199254740991,
      description: 'Height in pixels of the image thumbnail',
    }),
    url: t.String({ description: 'Direct URL to the image' }),
    width: t.Integer({
      maximum: 9007199254740991,
      description: 'Width in pixels of the image thumbnail',
    }),
  },
  {
    example: {
      height: 100,
      url: 'https://thumb7.shutterstock.com/thumb_large/250738318/1572478477/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
      width: 150,
    },
    description: 'Image thumbnail information',
  },
)

export const ImageAssetsSchema = t.Object(
  {
    huge_jpg: t.Optional(ImageSizeDetailsSchema),
    huge_thumb: t.Optional(ThumbnailSchema),
    large_thumb: t.Optional(ThumbnailSchema),
    medium_jpg: t.Optional(ImageSizeDetailsSchema),
    preview: t.Optional(ThumbnailSchema),
    preview_1000: t.Optional(ThumbnailSchema),
    preview_1500: t.Optional(ThumbnailSchema),
    small_jpg: t.Optional(ImageSizeDetailsSchema),
    small_thumb: t.Optional(ThumbnailSchema),
    supersize_jpg: t.Optional(ImageSizeDetailsSchema),
    vector_eps: t.Optional(ImageSizeDetailsSchema),
  },
  {
    example: {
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
    description: 'Information about the assets that are part of an image',
  },
)

export const CategorySchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Category ID' })),
    name: t.Optional(t.String({ description: 'Category name' })),
  },
  { example: { id: '1', name: 'Animals/Wildlife' }, description: 'Category information' },
)

export const ModelSchema = t.Object(
  { id: t.String({ description: 'ID of the model' }) },
  {
    example: { id: '123456789' },
    description:
      'Information about a human model or property that appears in media; used to search for assets that this model is in',
  },
)

export const ImageSchema = t.Object(
  {
    added_date: t.Optional(
      t.Date({ description: 'Date that the image was added by the contributor' }),
    ),
    affiliate_url: t.Optional(
      t.String({
        format: 'uri',
        description: 'Affiliate referral link; appears only for registered affiliate partners',
      }),
    ),
    aspect: t.Optional(
      t.Number({ description: 'Aspect ratio of the image in decimal format, such as 0.6667' }),
    ),
    assets: t.Optional(ImageAssetsSchema),
    categories: t.Optional(
      t.Array(CategorySchema, { description: 'Categories that this image is a part of' }),
    ),
    contributor: ContributorSchema,
    description: t.Optional(t.String({ description: 'Detailed description of the image' })),
    has_model_release: t.Optional(
      t.Boolean({ description: 'Indicates whether there are model releases for the image' }),
    ),
    has_property_release: t.Optional(
      t.Boolean({ description: 'Indicates whether there are property releases for the image' }),
    ),
    id: t.String({ description: 'Image ID' }),
    image_type: t.Optional(t.String({ description: 'Type of image' })),
    insights: t.Optional(
      t.Object(
        { labels: t.Optional(t.Array(t.String())) },
        {
          description:
            'AI-powered insights about how the asset will perform for the objective and audience',
        },
      ),
    ),
    is_adult: t.Optional(
      t.Boolean({ description: 'Whether or not this image contains adult content' }),
    ),
    is_editorial: t.Optional(
      t.Boolean({ description: 'Whether or not this image is editorial content' }),
    ),
    is_illustration: t.Optional(
      t.Boolean({ description: 'Whether or not this image is an illustration' }),
    ),
    keywords: t.Optional(
      t.Array(t.String(), { description: 'Keywords associated with the content of this image' }),
    ),
    media_type: t.String({ description: 'Media type of this image, should always be "image"' }),
    model_releases: t.Optional(
      t.Array(ModelReleaseSchema, { description: 'List of model releases' }),
    ),
    models: t.Optional(t.Array(ModelSchema, { description: 'List of models' })),
    releases: t.Optional(
      t.Array(t.String(), { description: 'List of all releases of this image' }),
    ),
    url: t.Optional(
      t.String({
        description: 'Link to image information page; included only for certain accounts',
      }),
    ),
  },
  {
    example: {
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
    description: 'Information about an image',
  },
)

export const InsightsSchema = t.Object(
  {
    label_performance: t.Array(
      t.Object({ name: t.Optional(t.String()), percentile_performance: t.Optional(t.Number()) }),
      {
        description:
          'How effective the AI thinks an asset in the category is for the specified audience and objective, expressed as a percentile compared to other images',
      },
    ),
  },
  {
    example: {
      label_performance: [
        { name: 'Nature', percentile_performance: 98.82123565673828 },
        { name: 'Outdoors', percentile_performance: 98.63294982910156 },
      ],
    },
    description:
      'AI-powered insights about an asset, based on the specified audience and objective',
  },
)

export const ImageSearchResultsSchema = t.Object(
  {
    data: t.Array(ImageSchema, { description: 'List of images' }),
    insights: t.Optional(InsightsSchema),
    message: t.Optional(t.String({ description: 'Server-generated message, if any' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page that is returned' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    ),
    search_id: t.String({ description: 'Unique identifier for the search request' }),
    spellcheck_info: t.Optional(
      t.Object(
        {},
        {
          description:
            'Returns information if search phrase has potentially been mistyped or another query would lead to better search results',
        },
      ),
    ),
    total_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Total count of all results across all pages',
    }),
  },
  {
    example: {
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
    description: 'Image search results',
  },
)

export const BulkImageSearchResultsSchema = t.Object(
  {
    bulk_search_id: t.Optional(
      t.String({ description: 'Unique identifier for the search request' }),
    ),
    results: t.Optional(
      t.Array(ImageSearchResultsSchema, { description: 'List of image search results' }),
    ),
  },
  {
    example: {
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
    description: 'List of search results for each given query',
  },
)

export const CatalogCollectionItemSchema = t.Object(
  {
    asset: t.Object({
      id: t.Optional(t.String()),
      name: t.Optional(t.String()),
      type: t.UnionEnum(['image', 'video', 'audio', 'editorial-image', 'editorial-video'], {
        default: undefined,
      }),
    }),
    collection_ids: t.Optional(
      t.Array(t.String(), { description: 'The collection IDs that this asset belongs to' }),
    ),
    created_time: t.Date(),
    id: t.String(),
  },
  {
    example: {
      asset: { id: '1690105108', name: 'Young couple playing tennis at the court', type: 'image' },
      collection_ids: ['126351028'],
      created_time: '2021-06-10T13:26:09-04:00',
      id: '123',
    },
    description: 'Metadata about an item that is part of a collection',
  },
)

export const CatalogCollectionRoleSchema = t.Object(
  { email: t.String(), id: t.String(), type: t.Literal('USER') },
  {
    example: { email: 'user123@org.com', id: '123', type: 'USER' },
    description: 'A user that has access to a catalog collection',
  },
)

export const CatalogCollectionRoleAssignmentsSchema = t.Object(
  {
    collection_id: t.String(),
    roles: t.Object({
      editors: t.Optional(t.Array(CatalogCollectionRoleSchema)),
      owners: t.Optional(t.Array(CatalogCollectionRoleSchema)),
      viewers: t.Optional(t.Array(CatalogCollectionRoleSchema)),
    }),
  },
  {
    example: {
      collection_id: '126351028',
      roles: {
        editors: [{ email: 'userTwo@org.com', id: '987', type: 'USER' }],
        owners: [{ email: 'userOne@org.com', id: '321', type: 'USER' }],
        viewers: [],
      },
    },
    description: 'List of role assignments for a catalog collection',
  },
)

export const CatalogCollectionSchema = t.Object(
  {
    cover_asset: t.Optional(CatalogCollectionItemSchema),
    created_time: t.Date(),
    id: t.String(),
    name: t.String(),
    role_assignments: CatalogCollectionRoleAssignmentsSchema,
    total_item_count: t.Number(),
    updated_time: t.Date(),
    visibility: t.UnionEnum(['private', 'public'], { default: undefined }),
  },
  {
    example: {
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
    description: 'Catalog collection',
  },
)

export const CatalogCollectionDataListSchema = t.Object(
  {
    data: t.Array(CatalogCollectionSchema, { description: 'List of catalog collections' }),
    page: t.Number(),
    per_page: t.Number(),
    total_count: t.Number(),
  },
  {
    example: {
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
    description: 'List of catalog collections',
  },
)

export const CatalogCollectionItemDataListSchema = t.Object(
  {
    data: t.Array(CatalogCollectionItemSchema, { description: 'List of catalog collection items' }),
    page: t.Number(),
    per_page: t.Number(),
    total_count: t.Number(),
  },
  {
    example: {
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
    description: 'List of catalog collection items',
  },
)

export const CategoryDataListSchema = t.Object(
  {
    data: t.Optional(t.Array(CategorySchema, { description: 'Categories' })),
    errors: t.Optional(
      t.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: t.Optional(t.String({ description: 'Server-generated message, if any' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The current page of results' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The number of results per page' }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of results across all pages',
      }),
    ),
  },
  {
    example: {
      data: [
        { id: '1', name: 'Animals/Wildlife' },
        { id: '11', name: 'The Arts' },
      ],
      page: 1,
      per_page: 2,
      total_count: 13,
    },
    description: 'List of categories that images can belong to',
  },
)

export const CollectionItemSchema = t.Object(
  {
    added_time: t.Optional(
      t.Date({ description: 'The date the item was added to the collection' }),
    ),
    id: t.String({ description: 'ID of the item' }),
    media_type: t.Optional(
      t.String({ description: 'The media type of the item, such as image, video, or audio' }),
    ),
  },
  {
    example: { added_time: '2020-05-29T12:10:22-05:00', id: '1690105108', media_type: 'image' },
    description: 'Metadata about an item that is part of a collection',
  },
)

export const CollectionSchema = t.Object(
  {
    cover_item: t.Optional(CollectionItemSchema),
    created_time: t.Optional(t.Date({ description: 'When the collection was created' })),
    id: t.String({ description: 'The collection ID' }),
    items_updated_time: t.Optional(
      t.Date({ description: "The last time this collection's items were updated" }),
    ),
    name: t.String({ description: 'The name of the collection' }),
    share_code: t.Optional(
      t.String({ description: 'A code that can be used to share the collection (optional)' }),
    ),
    share_url: t.Optional(
      t.String({
        description: 'The browser URL that can be used to share the collection (optional)',
      }),
    ),
    total_item_count: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of items in the collection',
    }),
    updated_time: t.Optional(
      t.Date({
        description:
          'The last time the collection was update (other than changes to the items in it)',
      }),
    ),
  },
  {
    example: {
      cover_item: { id: '297886754' },
      id: '293542904',
      items_updated_time: '2021-05-20T16:15:22-04:00',
      name: 'My collection',
      total_item_count: 85,
    },
    description: 'Metadata about a collection of assets',
  },
)

export const CollectionCreateRequestSchema = t.Object(
  { name: t.String({ description: 'The name of the collection' }) },
  { example: { name: 'Test Collection 19cf' }, description: 'Collection creation request' },
)

export const CollectionCreateResponseSchema = t.Object(
  { id: t.String({ description: 'ID of the new collection' }) },
  { example: { id: '48433105' }, description: 'Collection creation response' },
)

export const CollectionDataListSchema = t.Object(
  {
    data: t.Optional(t.Array(CollectionSchema, { description: 'Collections' })),
    errors: t.Optional(
      t.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: t.Optional(t.String({ description: 'Server-generated message, if any' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The current page of results' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The number of results per page' }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of results across all pages',
      }),
    ),
  },
  {
    example: {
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
    description: 'List of collections',
  },
)

export const CollectionItemDataListSchema = t.Object(
  {
    data: t.Optional(t.Array(CollectionItemSchema, { description: 'Assets in the collection' })),
    errors: t.Optional(
      t.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: t.Optional(t.String({ description: 'Server-generated message, if any' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The current page of results' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The number of results per page' }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of results across all pages',
      }),
    ),
  },
  {
    example: {
      data: [
        { added_time: '2021-07-08T12:33:37.000Z', id: '1690105108', media_type: 'image' },
        { added_time: '2021-07-08T12:31:43.000Z', id: '1468703072', media_type: 'image' },
      ],
      page: 1,
      per_page: 2,
      total_count: 82,
    },
    description: 'List of items in a collection',
  },
)

export const CollectionItemRequestSchema = t.Object(
  { items: t.Array(CollectionItemSchema, { description: 'List of items' }) },
  {
    example: {
      items: [{ added_time: '2020-05-29T12:10:22-05:00', id: '1690105108', media_type: 'image' }],
    },
    description: 'Request to get a list of items in a collection',
  },
)

export const CollectionUpdateRequestSchema = t.Object(
  { name: t.String({ description: 'The new name of the collection' }) },
  { example: { name: 'My collection with a new name' }, description: 'Collection update request' },
)

export const ComputerVisionImageCreateResponseSchema = t.Object(
  { upload_id: t.String() },
  {
    example: { upload_id: 'Udb14e1c3540bdbf82b4b3fe12d3a44f2' },
    description: 'Asset upload information',
  },
)

export const ContributorProfileSocialMediaSchema = t.Object(
  {
    facebook: t.Optional(t.String({ description: 'Facebook link for contributor' })),
    google_plus: t.Optional(t.String({ description: 'Google+ link for contributor' })),
    linkedin: t.Optional(t.String({ description: 'LinkedIn link for contributor' })),
    pinterest: t.Optional(t.String({ description: 'Pinterest page for contributor' })),
    tumblr: t.Optional(t.String({ description: 'Tumblr link for contributor' })),
    twitter: t.Optional(t.String({ description: 'Twitter link for contributor' })),
  },
  {
    example: {
      facebook: 'http://example.com/jdoe',
      google_plus: 'http://example.com/jdoe',
      linkedin: 'http://example.com/jdoe',
      pinterest: 'http://example.com/jdoe',
      tumblr: 'http://example.com/jdoe',
      twitter: 'http://example.com/jdoe',
    },
    description: 'Contributor profile social media links',
  },
)

export const ContributorProfileSchema = t.Object(
  {
    about: t.Optional(t.String({ description: "Short description of the contributors' library" })),
    contributor_type: t.Optional(
      t.Array(t.String(), {
        description:
          'Type of content that the contributor specializes in (photographer, illustrator, etc)',
      }),
    ),
    display_name: t.Optional(
      t.String({ description: 'Preferred name to be displayed for the contributor' }),
    ),
    equipment: t.Optional(
      t.Array(t.String(), {
        description: 'List of equipment used by the contributor (Canon EOS 5D Mark II, etc)',
      }),
    ),
    id: t.String({ description: 'Contributor ID' }),
    location: t.Optional(
      t.String({ description: "Country code representing the contributor's locale" }),
    ),
    portfolio_url: t.Optional(t.String({ description: "Web URL for the contributors' profile" })),
    social_media: t.Optional(ContributorProfileSocialMediaSchema),
    styles: t.Optional(
      t.Array(t.String(), {
        description:
          'List of styles that the contributor specializes in (lifestyle, mixed media, etc)',
      }),
    ),
    subjects: t.Optional(
      t.Array(t.String(), {
        description:
          "Generic list of subjects for contributors' work (food_and_drink, holiday, people, etc)",
      }),
    ),
    website: t.Optional(t.String({ description: 'Personal website for the contributor' })),
  },
  {
    example: {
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
    description: 'Contributor profile data',
  },
)

export const ContributorProfileDataListSchema = t.Object(
  {
    data: t.Optional(t.Array(ContributorProfileSchema, { description: 'Conributor profiles' })),
    errors: t.Optional(
      t.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: t.Optional(t.String({ description: 'Error message' })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Page of response' })),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of contributors per page' }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total count of contributors for this request',
      }),
    ),
  },
  {
    example: {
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
    description: 'List of contributor profiles',
  },
)

export const CookieSchema = t.Object(
  {
    name: t.String({ description: 'The name of the cookie' }),
    value: t.String({ description: 'The value of the cookie' }),
  },
  {
    example: { name: 'The name of the cookie', value: 'The value of the cookie' },
    description: 'Cookie object',
  },
)

export const CreateAudioRenderSchema = t.Object(
  {
    filename: t.String({
      example: 'My Project.mp3',
      description:
        'A user-specified file name suggestion; this file name becomes the filename property of the Content-Disposition header when the user downloads the rendered audio file',
    }),
    preset: t.UnionEnum(['MASTER_MP3', 'MASTER_WAV', 'STEMS_WAV'], {
      example: 'MASTER_MP3',
      description:
        'File format, such as MP3 file, combined WAV file, or individual track WAV files',
      default: undefined,
    }),
    timeline: AudioRenderTimelineSchema,
  },
  {
    example: {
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
    description: 'Data required to create an audio render',
  },
)

export const CreateAudioRendersRequestSchema = t.Object(
  {
    audio_renders: t.Array(CreateAudioRenderSchema, {
      description: 'Parameters to create computer audio renders',
    }),
  },
  {
    example: {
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
    description: 'Render request data',
  },
)

export const CreateCatalogCollectionItemSchema = t.Object(
  { asset: t.Object({ id: t.Optional(t.String()), type: t.String() }) },
  { example: { asset: { id: '1690105108', type: 'image' } } },
)

export const CreateCatalogCollectionSchema = t.Object(
  {
    items: t.Optional(t.Array(CreateCatalogCollectionItemSchema, { maxItems: 50 })),
    name: t.String({ minLength: 1, maxLength: 100000 }),
    visibility: t.Optional(t.UnionEnum(['private', 'public'], { default: 'private' })),
  },
  {
    example: {
      items: [{ asset: { id: '1690105108', type: 'image' } }],
      name: 'New Collection',
      visibility: 'public',
    },
  },
)

export const CreateCatalogCollectionItemsSchema = t.Object(
  { items: t.Array(CreateCatalogCollectionItemSchema, { minItems: 1, maxItems: 50 }) },
  { example: { items: [{ asset: { id: '1690105108', type: 'image' } }] } },
)

export const CustomSizeDimensionsSchema = t.Object(
  {
    height: t.Optional(
      t.Integer({
        minimum: 100,
        maximum: 9007199254740991,
        description: 'Custom height to resize the image to',
      }),
    ),
    width: t.Optional(
      t.Integer({
        minimum: 100,
        maximum: 9007199254740991,
        description: 'Custom width to resize the image to',
      }),
    ),
  },
  {
    example: { height: 600, width: 800 },
    description:
      'A custom height or a custom width to resize the image to, but not both (experimental)',
  },
)

export const InstrumentsSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The string id of the instrument' })),
    name: t.Optional(t.String({ description: 'The string name of the instrument' })),
  },
  { example: { id: 'bright_roomy_kit', name: 'Bright Roomy Kit' }, description: 'Instruments' },
)

export const PreviewSchema = t.Object(
  {
    content_type: t.Optional(
      t.Literal('audio/mp3', { description: 'Content type of the preview, currently audio/mp3' }),
    ),
    url: t.Optional(t.String({ description: "Url of the instrument's preview file" })),
  },
  {
    example: {
      content_type: 'audio/mp3',
      url: 'https://public-cdn.ampermusic.com/instruments/previews/roomy_kit_v1.mp3',
    },
    description: 'Preview information',
  },
)

export const DescriptorsSchema = t.Object(
  {
    average_render_speed: t.Optional(
      t.Number({
        description:
          'The average ratio of the length of the music to the time it takes to render; for example, a render speed of 3.0 generates 30 seconds of music in about 10 seconds',
      }),
    ),
    bands: t.Optional(
      t.Array(BandsSchema, { description: 'The bands that are available to use this descriptor' }),
    ),
    id: t.Optional(t.String({ description: 'The ID of the descriptor' })),
    instruments: t.Optional(
      t.Array(InstrumentsSchema, {
        description: 'The instruments that can play with this descriptor',
      }),
    ),
    max_tempo: t.Optional(
      t.Number({
        description: 'The maximum beats per minute that the descriptor is intended to be used with',
      }),
    ),
    min_tempo: t.Optional(
      t.Number({
        description: 'The minimum beats per minute that the descriptor is intended to be used with',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the descriptor' })),
    previews: t.Optional(t.Array(PreviewSchema, { description: 'Preview of the descriptor' })),
    tags: t.Optional(t.Array(t.String(), { description: 'Tags that describe the descriptor' })),
  },
  {
    example: {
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
    description: 'Information about a descriptor',
  },
)

export const DescriptorsListResultSchema = t.Object(
  {
    data: t.Optional(t.Array(DescriptorsSchema, { description: 'List of descriptors' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page that is returned' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    ),
  },
  {
    example: {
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
    description: 'List Descriptors results',
  },
)

export const DownloadHistoryFormatDetailsSchema = t.Object(
  {
    format: t.Optional(t.String({ description: 'The format of the downloaded media' })),
    size: t.Optional(t.String({ description: 'The size of the downloaded media' })),
  },
  {
    example: { format: 'jpg', size: 'medium' },
    description: 'Information about the format of a download',
  },
)

export const DownloadHistoryMediaDetailsSchema = t.Object(
  {
    format: t.Optional(DownloadHistoryFormatDetailsSchema),
    id: t.String({ description: 'ID of the download history media details' }),
  },
  {
    example: { format: { format: 'jpg', size: 'medium' }, id: '1234567' },
    description: 'Information about the downloaded media',
  },
)

export const DownloadHistoryRevshareDetailsSchema = t.Object(
  {
    purchase_amount: t.String({ description: 'The amount charged for the license' }),
    purchase_currency: t.String({ description: 'The currency the amount was charged in' }),
  },
  {
    example: { purchase_amount: '8.65', purchase_currency: 'USD' },
    description: 'Pricing information for revenue-sharing transactions',
  },
)

export const DownloadHistoryUserDetailsSchema = t.Object(
  { username: t.String({ description: 'The name of the user who downloaded the item' }) },
  { example: { username: 'jdoe' }, description: 'Information about a user' },
)

export const DownloadHistorySchema = t.Object(
  {
    audio: t.Optional(DownloadHistoryMediaDetailsSchema),
    download_time: t.Date({ description: 'Date the media was downloaded the first time' }),
    id: t.String({ description: 'ID of the download' }),
    image: t.Optional(DownloadHistoryMediaDetailsSchema),
    is_downloadable: t.Optional(
      t.Boolean({
        description: 'Specifies if the media is downloadable via its respective downloads endpoint',
      }),
    ),
    license: t.String({ description: 'The name of the license of this download' }),
    metadata: t.Optional(
      t.Object(
        {},
        { description: 'The metadata that was passed in the original licensing request' },
      ),
    ),
    revshare: t.Optional(DownloadHistoryRevshareDetailsSchema),
    subscription_id: t.Optional(
      t.String({ description: 'ID of the subscription used to perform this download' }),
    ),
    user: t.Optional(DownloadHistoryUserDetailsSchema),
    video: t.Optional(DownloadHistoryMediaDetailsSchema),
  },
  {
    example: {
      download_time: '2021-05-20T20:31:46.000Z',
      id: 'a24499ca3ccd912a6d8316d45f953ef092',
      image: { format: { size: 'medium' }, id: '1234567' },
      is_downloadable: true,
      license: 'standard',
      subscription_id: 's12345678',
      user: { username: 'jdoe' },
    },
    description:
      "Information about a downloaded media item. Applicable for all media types, only one of 'audio', 'image' or 'video' will be in a single DownloadHistory object",
  },
)

export const DownloadHistoryDataListSchema = t.Object(
  {
    data: t.Optional(t.Array(DownloadHistorySchema, { description: 'Download events' })),
    errors: t.Optional(
      t.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: t.Optional(t.String({ description: 'Server-generated message, if any' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The current page of results' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The number of results per page' }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of results across all pages',
      }),
    ),
  },
  {
    example: {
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
    description: 'List of download events',
  },
)

export const EditorialAssetsSchema = t.Object(
  {
    medium_jpg: t.Optional(ImageSizeDetailsSchema),
    original: t.Optional(ImageSizeDetailsSchema),
    small_jpg: t.Optional(ImageSizeDetailsSchema),
    thumb_170: t.Optional(ThumbnailSchema),
    thumb_220: t.Optional(ThumbnailSchema),
    watermark_1500: t.Optional(ThumbnailSchema),
    watermark_450: t.Optional(ThumbnailSchema),
  },
  {
    example: {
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
    description: 'Asset information, including size and thumbnail URLs',
  },
)

export const EditorialCategorySchema = t.Object(
  { name: t.Optional(t.String()) },
  { example: { name: 'Awards' }, description: 'Name of an editorial category' },
)

export const EditorialCategoryResultsSchema = t.Object(
  {
    data: t.Optional(
      t.Array(EditorialCategorySchema, { description: 'List of editorial categories' }),
    ),
  },
  {
    example: { data: [{ name: 'Animal' }, { name: 'Awards' }, { name: 'Art' }] },
    description: 'List of editorial categories',
  },
)

export const EditorialContentSchema = t.Object(
  {
    aspect: t.Optional(t.Number()),
    assets: t.Optional(EditorialAssetsSchema),
    byline: t.Optional(t.String()),
    caption: t.Optional(t.String()),
    categories: t.Optional(t.Array(EditorialCategorySchema, { description: 'List of categories' })),
    date_taken: t.Optional(t.Date()),
    description: t.Optional(t.String()),
    id: t.String(),
    keywords: t.Optional(t.Array(t.String())),
    special_instructions: t.Optional(t.String()),
    title: t.Optional(t.String()),
  },
  {
    example: {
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
    description: 'Metadata about editorial content',
  },
)

export const EditorialContentDataListSchema = t.Object(
  {
    data: t.Optional(t.Array(EditorialContentSchema, { description: 'Editorial items' })),
    errors: t.Optional(
      t.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: t.Optional(t.String({ description: 'Optional error message' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page of the response' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    ),
    total_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total count of all results' }),
    ),
  },
  {
    example: {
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
    description: 'List of editorial items',
  },
)

export const EditorialCoverItemSchema = t.Object(
  {
    height: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id: t.String(),
    url: t.String(),
    width: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  {
    example: {
      height: 117,
      id: '9763363q',
      url: 'https://editorial01.qa.shuttercorp.net/thumb/9763363q/51e28f39/Shutterstock_9763363q.jpg',
      width: 170,
    },
    description: 'Cover image for editorial livefeed',
  },
)

export const EditorialImageCategoryResultsSchema = t.Object(
  { data: t.Optional(t.Array(EditorialCategorySchema)) },
  {
    example: {
      data: [{ name: 'Animal' }, { name: 'Awards' }, { name: 'Art' }, { name: 'Film Stills' }],
    },
    description: 'List of editorial categories',
  },
)

export const EditorialImageContentDataListSchema = t.Object(
  {
    data: t.Optional(t.Array(EditorialContentSchema, { description: 'Editorial items' })),
    errors: t.Optional(
      t.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: t.Optional(t.String({ description: 'Optional error message' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page of the response' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    ),
    total_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total count of all results' }),
    ),
  },
  {
    example: {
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
    description: 'List of editorial items',
  },
)

export const EditorialImageLivefeedSchema = t.Object(
  {
    cover_item: t.Optional(EditorialCoverItemSchema),
    created_time: t.Optional(t.Date({ description: 'When the livefeed was initially created' })),
    id: t.String({ description: 'Livefeed ID' }),
    name: t.String({ description: 'Name of the livefeed' }),
    total_item_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Total count of items in the livefeed',
    }),
  },
  {
    example: {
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
    description: 'Metadata about editorial livefeed',
  },
)

export const EditorialLivefeedSchema = t.Object(
  {
    cover_item: t.Optional(EditorialCoverItemSchema),
    created_time: t.Optional(t.Date({ description: 'When the livefeed was initially created' })),
    id: t.String({ description: 'Livefeed ID' }),
    name: t.String({ description: 'Name of the livefeed' }),
    total_item_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Total count of items in the livefeed',
    }),
  },
  {
    example: {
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
    description: 'Metadata about editorial livefeed',
  },
)

export const EditorialImageLivefeedListSchema = t.Object(
  {
    data: t.Array(EditorialLivefeedSchema, { description: 'Editorial livefeeds' }),
    message: t.Optional(t.String({ description: 'Optional error message' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page of the response' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    ),
    total_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Total count of all results',
    }),
  },
  {
    example: {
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
    description: 'List of editorial livefeeds',
  },
)

export const EditorialLivefeedListSchema = t.Object(
  {
    data: t.Array(EditorialLivefeedSchema, { description: 'Editorial livefeeds' }),
    message: t.Optional(t.String({ description: 'Optional error message' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page of the response' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    ),
    total_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Total count of all results',
    }),
  },
  {
    example: {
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
    description: 'List of editorial livefeeds',
  },
)

export const EditorialSearchResultsSchema = t.Object(
  {
    data: t.Array(EditorialContentSchema, { description: 'Editorial items' }),
    message: t.Optional(t.String({ description: 'Optional error message' })),
    next: t.Optional(
      t.String({ description: 'Cursor value that represents the next page of results' }),
    ),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page of the response' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    ),
    prev: t.Optional(
      t.String({ description: 'Cursor value that represents the previous page of results' }),
    ),
    search_id: t.Optional(t.String({ description: 'Unique identifier for the search request' })),
    total_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Total count of all results',
    }),
  },
  {
    example: {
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
    description: 'Editorial search results',
  },
)

export const EditorialUpdatedContentSchema = t.Object(
  {
    aspect: t.Optional(t.Number()),
    assets: t.Optional(EditorialAssetsSchema),
    byline: t.Optional(t.String()),
    caption: t.Optional(t.String()),
    categories: t.Optional(t.Array(EditorialCategorySchema, { description: 'List of categories' })),
    commercial_status: t.Optional(
      t.Object({ reason: t.Optional(t.String()), status: t.Optional(t.String()) }),
    ),
    created_time: t.Optional(t.Date()),
    date_taken: t.Optional(t.Date()),
    description: t.Optional(t.String()),
    id: t.String(),
    keywords: t.Optional(t.Array(t.String())),
    rights: t.Optional(t.Object({ countries: t.Optional(t.String()) })),
    special_instructions: t.Optional(t.String()),
    supplier_code: t.Optional(t.String()),
    title: t.Optional(t.String()),
    updated_time: t.Optional(t.Date()),
    updates: t.Optional(t.Array(t.String())),
  },
  {
    example: {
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
    description: 'Metadata about updated editorial content',
  },
)

export const EditorialUpdatedResultsSchema = t.Object(
  {
    data: t.Array(EditorialUpdatedContentSchema, { description: 'Editorial updated items' }),
    message: t.Optional(t.String({ description: 'Optional error message' })),
    next: t.Optional(
      t.String({ description: 'Cursor value that represents the next page of results' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    ),
    prev: t.Optional(
      t.String({ description: 'Cursor value that represents the previous page of results' }),
    ),
  },
  {
    example: {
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
    description: 'Editorial updated results',
  },
)

export const VideoSizeDetailsSchema = t.Object(
  {
    display_name: t.Optional(t.String({ description: 'Display name of this video size' })),
    file_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'File size (in bytes) of this video size',
      }),
    ),
    format: t.Optional(t.String({ description: 'Format of this video size' })),
    fps: t.Optional(t.Number({ description: 'Frames per second of this video size' })),
    height: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Height of this video size' }),
    ),
    is_licensable: t.Optional(
      t.Boolean({ description: 'Whether or not videos can be licensed in this video size' }),
    ),
    width: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Width of this video size' }),
    ),
  },
  {
    example: {
      display_name: 'Original HD',
      file_size: 110359552,
      format: 'avc1',
      fps: 29.97,
      height: 1080,
      is_licensable: true,
      width: 1920,
    },
    description: 'Video asset information',
  },
)

export const VideoPreviewUrlSchema = t.Object(
  { url: t.String({ description: 'Direct URL to the image' }) },
  {
    example: {
      url: 'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/stock-footage-camera-follows-hipster-millennial-young-woman-in-orange-jacket-running-up-on-top-of-mountain-summit.mp4',
    },
    description: 'Video preview information',
  },
)

export const EditorialVideoAssetsSchema = t.Object(
  {
    original: t.Optional(VideoSizeDetailsSchema),
    preview_mp4: t.Optional(VideoPreviewUrlSchema),
    preview_webm: t.Optional(VideoPreviewUrlSchema),
    thumb_jpg: t.Optional(VideoPreviewUrlSchema),
  },
  {
    example: {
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
    description: 'Asset information, including size and thumbnail URLs',
  },
)

export const EditorialVideoCategoryResultsSchema = t.Object(
  { data: t.Optional(t.Array(EditorialCategorySchema)) },
  {
    example: {
      data: [{ name: 'Animal' }, { name: 'Awards' }, { name: 'Art' }, { name: 'Film Stills' }],
    },
    description: 'List of editorial video categories',
  },
)

export const EditorialVideoContentSchema = t.Object(
  {
    aspect: t.Optional(t.Number()),
    assets: t.Optional(EditorialVideoAssetsSchema),
    byline: t.Optional(t.String()),
    caption: t.Optional(t.String()),
    categories: t.Optional(t.Array(EditorialCategorySchema, { description: 'List of categories' })),
    date_taken: t.Optional(t.Date()),
    description: t.Optional(t.String()),
    id: t.String(),
    keywords: t.Optional(t.Array(t.String())),
    title: t.Optional(t.String()),
  },
  {
    example: {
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
    description: 'Metadata about editorial content',
  },
)

export const EditorialVideoSearchResultsSchema = t.Object(
  {
    data: t.Array(EditorialVideoContentSchema, { description: 'Editorial items' }),
    message: t.Optional(t.String({ description: 'Optional error message' })),
    next: t.Optional(
      t.String({ description: 'Cursor value that represents the next page of results' }),
    ),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page of the response' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    ),
    prev: t.Optional(
      t.String({ description: 'Cursor value that represents the previous page of results' }),
    ),
    search_id: t.Optional(t.String({ description: 'Unique identifier for the search request' })),
    total_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Total count of all results',
    }),
  },
  {
    example: {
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
    description: 'Editorial search results',
  },
)

export const FeaturedCollectionCoverItemSchema = t.Object(
  { url: t.String({ description: 'URL of the collection cover item' }) },
  {
    example: {
      url: 'https://ak.picdn.net/assets/cms/b467415246debdab45825d915a548f8f79b57882-Collection_1_Thumnail.jpg',
    },
    description: 'Featured collection cover item metadata',
  },
)

export const FeaturedCollectionSchema = t.Object(
  {
    cover_item: t.Optional(FeaturedCollectionCoverItemSchema),
    created_time: t.Optional(t.Date({ description: 'Date that the collection was created' })),
    hero_item: t.Optional(FeaturedCollectionCoverItemSchema),
    id: t.String({ description: 'Collection ID' }),
    items_updated_time: t.Optional(
      t.Date({ description: 'Date that an item in the collection was last added or removed' }),
    ),
    name: t.String({ description: 'Name of the collection' }),
    share_url: t.Optional(t.String({ description: 'Unique share url for the collection' })),
    total_item_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of items in the collection',
    }),
    updated_time: t.Optional(t.Date({ description: 'Date that the collection was last modified' })),
  },
  {
    example: {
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
    description: 'Metadata about a featured collection',
  },
)

export const FeaturedCollectionDataListSchema = t.Object(
  {
    data: t.Optional(t.Array(FeaturedCollectionSchema, { description: 'Featured collections' })),
    errors: t.Optional(
      t.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: t.Optional(t.String({ description: 'Server-generated message, if any' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page that is returned' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total count of all results across all pages',
      }),
    ),
  },
  {
    example: {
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
    description: 'List of featured collections',
  },
)

export const GenreListSchema = t.Object(
  { data: t.Array(t.String(), { description: 'List of genres' }) },
  {
    additionalProperties: false,
    example: {
      data: ['Rock', 'Pop > Singer-Songwriter', 'Pop > Synth Pop', 'Production / Film Scores'],
    },
    description: 'List of audio genres',
  },
)

export const ISOCountryCodeSchema = t.Union(
  [
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ],
  { example: 'USA', description: 'A valid ISO 3166-1 Alpha-2 or ISO 3166-1 Alpha-3 code.' },
)

export const ImageCreateRequestSchema = t.Object(
  {
    base64_image: t.String({
      description:
        'A Base 64 encoded jpeg or png; images can be no larger than 10mb and can be no larger than 10,000 pixels in width or height',
    }),
  },
  {
    example: {
      base64_image:
        'R0lGODlhgACAAPcAAEwiBLyaLOzNUNmWFNjOrNSuN7x6PPzqeOTMgfKSDMyuTPzwsdi2dHwuBPzbVu',
    },
    description: 'Request to upload an image',
  },
)

export const ImageCreateResponseSchema = t.Object(
  { id: t.String() },
  { example: { id: 'Udb14e1c3540bdbf82b4b3fe12d3a44f2' }, description: 'Image upload information' },
)

export const ImageDataListSchema = t.Object(
  {
    data: t.Optional(t.Array(ImageSchema, { description: 'Images' })),
    errors: t.Optional(
      t.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: t.Optional(t.String({ description: 'Server-generated message, if any' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page that is returned' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total count of all results across all pages',
      }),
    ),
  },
  {
    example: {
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
    description: 'List of images',
  },
)

export const InstrumentSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The id of the instrument' })),
    name: t.Optional(t.String({ description: 'Name of the instrument' })),
    previews: t.Optional(t.Array(PreviewSchema, { description: 'Preview of the instrument' })),
    tags: t.Optional(t.Array(t.String(), { description: 'List of tags' })),
  },
  {
    example: {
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
    description: 'Information about an musical instrument',
  },
)

export const InstrumentListSchema = t.Object(
  { data: t.Array(t.String(), { description: 'List of instruments' }) },
  {
    additionalProperties: false,
    example: { data: ['Orchestra', 'Organ', 'Oud', 'Pads', 'Electric Guitar'] },
    description: 'List of instruments',
  },
)

export const InstrumentsListResultSchema = t.Object(
  {
    data: t.Optional(t.Array(InstrumentSchema, { description: 'List of instrumnets' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page that is returned' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    ),
  },
  {
    example: {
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
    description: 'Image search results',
  },
)

export const KeywordDataListSchema = t.Object(
  {
    data: t.Optional(t.Array(t.String(), { description: 'Keywords' })),
    errors: t.Optional(
      t.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: t.Optional(t.String({ description: 'Server-generated message, if any' })),
  },
  {
    example: {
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
    description: 'List of keywords',
  },
)

export const LicenseAudioSchema = t.Object(
  {
    audio_id: t.String({ description: 'ID of the track being licensed' }),
    license: t.Optional(
      t.UnionEnum(
        [
          'audio_platform',
          'premier_music_basic',
          'premier_music_extended',
          'premier_music_pro',
          'premier_music_comp',
          'asset_all_music',
        ],
        { description: 'Type of license', default: undefined },
      ),
    ),
    search_id: t.Optional(
      t.String({ description: 'ID of the search that led to this licensing event' }),
    ),
  },
  {
    example: { audio_id: '123456789', license: 'audio_platform', search_id: '987654321' },
    description: 'An audio track in a licensing request',
  },
)

export const LicenseAudioRequestSchema = t.Object(
  {
    audio: t.Array(LicenseAudioSchema, {
      maxItems: 50,
      description: 'List of audio tracks to license',
    }),
  },
  {
    example: {
      audio: [
        { audio_id: '591623', license: 'audio_platform', metadata: { customer_id: '12345' } },
      ],
    },
    description: 'Audio license request data',
  },
)

export const LicenseAudioResultSchema = t.Object(
  {
    allotment_charge: t.Optional(
      t.Number({ description: 'Number of credits that this licensing event used' }),
    ),
    audio_id: t.String({ description: 'ID of the track that was licensed' }),
    download: t.Optional(AudioUrlSchema),
    error: t.Optional(t.String({ description: 'Error information if applicable' })),
    license_id: t.Optional(t.String({ description: 'ID of the license event' })),
  },
  {
    example: {
      allotment_charge: 1,
      audio_id: '123456789',
      download: { url: 'http://download2.dev.shutterstock.com/gatekeeper/abc/original.wav' },
      license_id: 'abcdef123456789ghijklmn',
    },
    description: 'The response to a licensing request for an audio track',
  },
)

export const LicenseAudioResultDataListSchema = t.Object(
  {
    data: t.Optional(t.Array(LicenseAudioResultSchema, { description: 'License results' })),
    errors: t.Optional(
      t.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: t.Optional(t.String({ description: 'Server-generated message, if any' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page that is returned' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total count of all results across all pages',
      }),
    ),
  },
  {
    example: {
      data: [
        {
          allotment_charge: 1,
          audio_id: '123456789',
          download: { url: 'http://download2.dev.shutterstock.com/gatekeeper/abc/original.wav' },
          license_id: 'abcdef123456789ghijklmn',
        },
      ],
    },
    description: 'List of audio license results',
  },
)

export const LicenseRequestMetadataSchema = t.Object(
  {},
  {
    maxProperties: 4,
    example: { customer_id: '12345', geo_location: 'US', number_viewed: '15', search_term: 'dog' },
    description:
      'Additional information for license requests for enterprise accounts and API subscriptions, 4 fields maximum; which fields are required is set by the account holder',
  },
)

export const LicenseEditorialContentSchema = t.Object(
  {
    editorial_id: t.String({ description: 'Editorial ID' }),
    license: t.String({ description: 'License agreement to use for licensing' }),
    metadata: t.Optional(LicenseRequestMetadataSchema),
    size: t.Optional(
      t.UnionEnum(['small', 'medium', 'original'], {
        description: 'Asset size to download',
        default: 'original',
      }),
    ),
  },
  {
    example: {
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
    description: 'Individual editorial content to license',
  },
)

export const LicenseEditorialContentRequestSchema = t.Object(
  {
    country: ISOCountryCodeSchema,
    editorial: t.Array(LicenseEditorialContentSchema, {
      description: 'Editorial content to license',
    }),
  },
  {
    example: {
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
    description: 'License editorial content request',
  },
)

export const UrlSchema = t.Object(
  {
    url: t.String({
      description: 'URL that can be used to download the unwatermarked, licensed asset',
    }),
  },
  {
    example: {
      url: 'https://download.shutterstock.com/gatekeeper/[random-characters]/shutterstock_59656357.jpg',
    },
    description: 'URL object',
  },
)

export const LicenseEditorialContentResultSchema = t.Object(
  {
    allotment_charge: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'For pre-paid plans, how many credits were used for the item license',
      }),
    ),
    download: t.Optional(UrlSchema),
    editorial_id: t.String({ description: 'Editorial ID' }),
    error: t.Optional(t.String()),
  },
  {
    example: {
      allotment_charge: 1,
      download: {
        url: 'https://s3-eu-west-1.amazonaws.com/api-downloads.rexfeatures.com/[random-characters].jpg?Expires=1524717323',
      },
      editorial_id: '69656358',
    },
    description: 'The response to a licensing request for editorial content',
  },
)

export const LicenseEditorialContentResultsSchema = t.Object(
  {
    data: t.Optional(
      t.Array(LicenseEditorialContentResultSchema, { description: 'License results' }),
    ),
    errors: t.Optional(
      t.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: t.Optional(t.String({ description: 'Optional error message' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page of the response' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    ),
    total_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total count of all results' }),
    ),
  },
  {
    example: {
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
    description: 'List of editorial license results',
  },
)

export const LicenseEditorialVideoContentSchema = t.Object(
  {
    editorial_id: t.String({ description: 'Editorial ID' }),
    license: t.UnionEnum(
      [
        'premier_editorial_video_digital_only',
        'premier_editorial_video_all_media',
        'premier_editorial_video_all_media_single_territory',
        'premier_editorial_video_comp',
      ],
      { description: 'License agreement to use for licensing', default: undefined },
    ),
    metadata: t.Optional(LicenseRequestMetadataSchema),
    size: t.Optional(
      t.Literal('original', { description: 'Asset size to download', default: 'original' }),
    ),
  },
  {
    example: {
      editorial_id: '10679854a',
      license: 'premier_editorial_video_digital_only',
      metadata: { purchase_order: '12345' },
      size: 'original',
    },
    description: 'Individual editorial video content to license',
  },
)

export const LicenseEditorialVideoContentRequestSchema = t.Object(
  {
    country: ISOCountryCodeSchema,
    editorial: t.Array(LicenseEditorialVideoContentSchema, {
      description: 'Editorial content to license',
    }),
  },
  {
    example: {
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
    description: 'License editorial video content request',
  },
)

export const LicenseFormatSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Description of the license' })),
    format: t.Optional(
      t.String({
        description: 'Format or extension of the media, such as mpeg for videos or jpeg for images',
      }),
    ),
    media_type: t.Optional(
      t.UnionEnum(['image', 'video', 'audio', 'editorial'], {
        description: 'Media type of the license',
        default: undefined,
      }),
    ),
    min_resolution: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Width of the media, in pixels, allowed by this license',
      }),
    ),
    size: t.Optional(
      t.String({
        description:
          'Keyword that details the size of the media, such as hd or sd for video, huge or vector for images',
      }),
    ),
  },
  {
    example: {
      description: 'Med',
      format: 'jpg',
      media_type: 'image',
      min_resolution: 1000,
      size: 'medium',
    },
    description: 'Description of a license',
  },
)

export const LicenseImageSchema = t.Object(
  {
    auth_cookie: t.Optional(CookieSchema),
    custom_dimensions: t.Optional(CustomSizeDimensionsSchema),
    editorial_acknowledgement: t.Optional(
      t.Boolean({ description: 'Set to true to acknowledge the editorial agreement' }),
    ),
    format: t.Optional(
      t.Literal('jpg', { description: '(Deprecated) Image format to download', default: 'jpg' }),
    ),
    image_id: t.String({ description: 'Image ID' }),
    metadata: t.Optional(LicenseRequestMetadataSchema),
    price: t.Optional(
      t.Number({
        description:
          'For revenue-sharing transactions, the final cost to the end customer as a floating-point number in the transaction currency, such as 12.34',
      }),
    ),
    search_id: t.Optional(
      t.String({ description: 'ID of the search that led to this licensing transaction' }),
    ),
    show_modal: t.Optional(t.Boolean({ description: '(Deprecated)', deprecated: true })),
    size: t.Optional(
      t.UnionEnum(['small', 'medium', 'huge', 'custom'], {
        description: 'Image size to download',
        default: undefined,
      }),
    ),
    subscription_id: t.Optional(
      t.String({ description: 'ID of the subscription to use for the download.' }),
    ),
    verification_code: t.Optional(t.String({ description: '(Deprecated)', deprecated: true })),
  },
  {
    example: {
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
    description: 'Data required to license an image',
  },
)

export const LicenseImageVectorSchema = t.Object(
  {
    auth_cookie: t.Optional(CookieSchema),
    editorial_acknowledgement: t.Optional(
      t.Boolean({ description: 'Set to true to acknowledge the editorial agreement' }),
    ),
    format: t.Optional(
      t.Literal('eps', { description: '(Deprecated) Image format to download', default: 'eps' }),
    ),
    image_id: t.String({ description: 'Image ID' }),
    metadata: t.Optional(LicenseRequestMetadataSchema),
    price: t.Optional(
      t.Number({
        description:
          'For revenue-sharing transactions, the final cost to the end customer as a floating-point number in the transaction currency, such as 12.34',
      }),
    ),
    search_id: t.Optional(
      t.String({ description: 'ID of the search that led to this licensing transaction' }),
    ),
    show_modal: t.Optional(t.Boolean({ description: '(Deprecated)', deprecated: true })),
    size: t.Optional(t.Literal('vector', { description: 'Image size to download' })),
    subscription_id: t.Optional(
      t.String({ description: 'ID of the subscription to use for the download.' }),
    ),
    verification_code: t.Optional(t.String({ description: '(Deprecated)', deprecated: true })),
  },
  {
    example: {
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
    description: 'Data required to license an image',
  },
)

export const LicenseImageRequestSchema = t.Object(
  {
    images: t.Array(t.Union([LicenseImageSchema, LicenseImageVectorSchema]), {
      maxItems: 50,
      description: 'Images to create licenses for',
    }),
  },
  {
    example: {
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
    description: 'Image license request data',
  },
)

export const PriceSchema = t.Object(
  {
    local_amount: t.Optional(
      t.Number({
        description:
          'Floating-point amount of the calculated rev-share price in the currency local_currency',
      }),
    ),
    local_currency: t.Optional(
      t.String({ description: 'Currency of the rev-share price that was calculated' }),
    ),
  },
  { example: { local_amount: 12.34, local_currency: 'EUR' }, description: 'Price' },
)

export const LicenseImageResultSchema = t.Object(
  {
    allotment_charge: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of credits that this licensing event used',
      }),
    ),
    download: t.Optional(UrlSchema),
    error: t.Optional(
      t.String({ description: 'Error message, appears only if there was an error' }),
    ),
    image_id: t.String({ description: 'Image ID that was licensed' }),
    license_id: t.Optional(t.String({ description: 'ID of the license event' })),
    price: t.Optional(PriceSchema),
  },
  {
    example: {
      allotment_charge: 1,
      download: {
        url: 'https://download.shutterstock.com/gatekeeper/[random-characters]/shutterstock_59656357.jpg',
      },
      image_id: '59656357',
      price: { local_amount: 12.34, local_currency: 'EUR' },
    },
    description: 'The response to a licensing request for an image',
  },
)

export const LicenseImageResultDataListSchema = t.Object(
  {
    data: t.Optional(t.Array(LicenseImageResultSchema, { description: 'License results' })),
    errors: t.Optional(
      t.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: t.Optional(t.String({ description: 'Server-generated message, if any' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page that is returned' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total count of all results across all pages',
      }),
    ),
  },
  {
    example: {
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
    description: 'List of information about licensed images',
  },
)

export const LicenseSFXSchema = t.Object(
  {
    audio_layout: t.Optional(t.UnionEnum(['ambisonic', '5.1', 'stereo'], { default: undefined })),
    format: t.Optional(t.UnionEnum(['wav', 'mp3'], { default: undefined })),
    search_id: t.Optional(
      t.String({ description: 'ID of the search that led to this licensing event' }),
    ),
    sfx_id: t.String({ description: 'ID of the sounds effect being licensed' }),
    subscription_id: t.String({ description: 'ID of the subscription to use for the download.' }),
  },
  {
    example: {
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
    description: '',
  },
)

export const LicenseSFXRequestSchema = t.Object(
  { sound_effects: t.Array(LicenseSFXSchema, { description: 'Sound effects to license for' }) },
  {
    example: {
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
    description: 'License sounds effect asset request body',
  },
)

export const LicenseSFXResultSchema = t.Object(
  {
    allotment_charge: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of credits that this licensing event used',
      }),
    ),
    download: t.Optional(UrlSchema),
    error: t.Optional(
      t.String({ description: 'Error message, appears only if there was an error' }),
    ),
    license_id: t.Optional(t.String({ description: 'ID of the license event' })),
    sfx_id: t.String({ description: 'Sound effects ID that was licensed' }),
  },
  {
    example: {
      allotment_charge: 1,
      download: {
        url: 'https://download.shutterstock.com/gatekeeper/[random-characters]/shutterstock_59656357.wav',
      },
      sfx_id: '59656357',
    },
    description: 'The response to a licensing request for an sound effects',
  },
)

export const LicenseSFXResultDataListSchema = t.Object(
  {
    data: t.Optional(
      t.Array(LicenseSFXResultSchema, { description: 'Sound effects license results' }),
    ),
    errors: t.Optional(
      t.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: t.Optional(t.String({ description: 'Server-generated message, if any' })),
  },
  {
    example: {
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
    description: 'List of information about licensed sound effects',
  },
)

export const LicenseVideoSchema = t.Object(
  {
    auth_cookie: t.Optional(CookieSchema),
    editorial_acknowledgement: t.Optional(
      t.Boolean({ description: 'Whether or not this item is editorial content' }),
    ),
    metadata: t.Optional(LicenseRequestMetadataSchema),
    price: t.Optional(
      t.Number({
        description:
          'Retail price amount as a floating-point number in the transaction currency, such as 12.34; only for rev-share partners',
      }),
    ),
    search_id: t.Optional(
      t.String({ description: 'ID of the search that led to this licensing event' }),
    ),
    show_modal: t.Optional(t.Boolean({ description: '(Deprecated)', deprecated: true })),
    size: t.Optional(
      t.UnionEnum(['web', 'sd', 'hd', '4k'], {
        description: 'Size of the video being licensed',
        default: undefined,
      }),
    ),
    subscription_id: t.Optional(
      t.String({ description: 'ID of the subscription used for this license' }),
    ),
    video_id: t.String({ description: 'ID of the video being licensed' }),
  },
  {
    example: { size: 'hd', subscription_id: 's12345678', video_id: '2140697' },
    description: 'Data required to license a video',
  },
)

export const LicenseVideoRequestSchema = t.Object(
  { videos: t.Array(LicenseVideoSchema, { maxItems: 50, description: 'Videos to license' }) },
  {
    example: { videos: [{ size: 'hd', subscription_id: 's12345678', video_id: '2140697' }] },
    description: 'List of videos to license',
  },
)

export const LicenseVideoResultSchema = t.Object(
  {
    allotment_charge: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of credits that this licensing event used',
      }),
    ),
    download: t.Optional(UrlSchema),
    error: t.Optional(t.String({ description: 'Potential error that occurred during licensing' })),
    license_id: t.Optional(t.String({ description: 'ID of the license event' })),
    price: t.Optional(PriceSchema),
    video_id: t.String({ description: 'ID of the video that was licensed' }),
  },
  {
    example: {
      allotment_charge: 1,
      download: {
        url: 'https://download.shutterstock.com/gatekeeper/[random-characters]/shutterstock_59656357.mp4',
      },
      price: { local_amount: 12.34, local_currency: 'EUR' },
      video_id: '123456789',
    },
    description: 'The response to a licensing request for a video',
  },
)

export const LicenseVideoResultDataListSchema = t.Object(
  {
    data: t.Optional(t.Array(LicenseVideoResultSchema, { description: 'License results' })),
    errors: t.Optional(
      t.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: t.Optional(t.String({ description: 'Server-generated message, if any' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page that is returned' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total count of all results across all pages',
      }),
    ),
  },
  {
    example: {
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
    description: 'List of video license results',
  },
)

export const MoodListSchema = t.Object(
  { data: t.Array(t.String(), { description: 'List of audio moods' }) },
  {
    additionalProperties: false,
    example: {
      data: ['Action / Sports', 'Adventure / Discovery', 'Aerobics / Workout', 'Aggressive'],
    },
    description: 'List of audio moods',
  },
)

export const OauthAccessTokenResponseSchema = t.Object(
  {
    access_token: t.String({ description: 'Access token that can be used for future requests' }),
    expires_in: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of seconds before token expires, only present for expiring tokens',
      }),
    ),
    refresh_token: t.Optional(
      t.String({
        description:
          'A refresh token that can be used to renew the access_token when it expires, only present for expiring tokens',
      }),
    ),
    token_type: t.String({ description: 'Type of token', default: 'Bearer' }),
    user_token: t.Optional(
      t.String({
        description: 'Metadata about the access_token, only present for expiring tokens',
      }),
    ),
  },
  {
    example: {
      access_token:
        'v2/NmQwOTc0NTBiMjA5YzZkY2Q4NTkvMTA4OTg1MDk5L2N1c3RvbWVyLzIvZjB2a0RseGo4Rkt6ZjRmVWJNMm10V2VzcHh1NTBlZWJ6andUQU1NeTVYYnNFTDVWOFRJakItS2RnZTlmbEY1Y3haNWdXLUtYc2JhaXo5djk0V0p2QzZUUWZ4c2FNWm41NkdLYUgyVWlCaVUtQTNVMV9YQWpzd3lpblI3SlZEem8wSG1qQ2NzSkJlX3VQTnNXenBIdkd4SXViVi1rRGJTVENCV0g1U3U0RXRJSV9rSm5lQkl5QXlvbm5JN241UUhv',
      token_type: 'Bearer',
    },
    description: 'Access token response to client apps',
  },
)

export const RecommendationSchema = t.Object(
  { id: t.String({ description: 'Media ID' }) },
  { example: { id: '123456789' }, description: 'Media Recommendation' },
)

export const RecommendationDataListSchema = t.Object(
  {
    data: t.Optional(t.Array(RecommendationSchema, { description: 'Recommended images' })),
    errors: t.Optional(
      t.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: t.Optional(t.String({ description: 'Server-generated message, if any' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page that is returned' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total count of all results across all pages',
      }),
    ),
  },
  {
    example: {
      data: [{ id: '123456789' }, { id: '99379946' }, { id: '133918412' }],
      page: 1,
      per_page: 5,
      total_count: 12,
    },
    description: 'List of recommended images',
  },
)

export const RedownloadImageSchema = t.Object(
  {
    auth_cookie: t.Optional(CookieSchema),
    show_modal: t.Optional(t.Boolean({ description: '(Deprecated)', deprecated: true })),
    size: t.Optional(
      t.UnionEnum(['small', 'medium', 'huge', 'supersize', 'vector'], {
        description: 'Size of the image',
        default: undefined,
      }),
    ),
    verification_code: t.Optional(t.String({ description: '(Deprecated)', deprecated: true })),
  },
  { example: { size: 'small' }, description: 'Data required to redownload an image' },
)

export const RedownloadVideoSchema = t.Object(
  {
    auth_cookie: t.Optional(CookieSchema),
    show_modal: t.Optional(t.Boolean({ description: '(Deprecated)', deprecated: true })),
    size: t.Optional(
      t.UnionEnum(['web', 'sd', 'hd', '4k'], {
        description: 'Size of the video',
        default: undefined,
      }),
    ),
    verification_code: t.Optional(t.String({ description: '(Deprecated)', deprecated: true })),
  },
  { example: { size: 'web' }, description: 'Data required to redownload a video' },
)

export const RemoveCatalogCollectionItemSchema = t.Object(
  { id: t.String() },
  { example: { id: '123' } },
)

export const RemoveCatalogCollectionItemsSchema = t.Object(
  { items: t.Array(RemoveCatalogCollectionItemSchema, { minItems: 1, maxItems: 50 }) },
  { example: { items: [{ id: '123' }] } },
)

export const SFXAssetDetailsSchema = t.Object(
  {
    file_size: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'File size of the sound effect' }),
    ),
    url: t.Optional(t.String({ description: 'URL the sound effect is available at' })),
  },
  {
    example: {
      file_size: 123,
      url: 'https://cdn.shutterstock.com/shutterstock/sfx/11222/preview_ecom_ster/hand-throw-catch-cellphone.mp3',
    },
    description: 'Information about a file that is part of an sound effect asset',
  },
)

export const SFXAssetsSchema = t.Object(
  { preview_mp3: t.Optional(SFXAssetDetailsSchema), waveform: t.Optional(SFXAssetDetailsSchema) },
  {
    example: {
      preview_mp3: {
        file_size: 123,
        url: 'https://cdn.shutterstock.com/shutterstock/sfx/11222/preview_ecom_ster/hand-throw-catch-cellphone.mp3',
      },
      waveform: {
        file_size: 123,
        url: 'https://cdn.shutterstock.com/shutterstock/sfx/11222/preview_ecom_ster/hand-throw-catch-cellphone.mp3',
      },
    },
    description: 'Files that are available as part of an sound effect asset',
  },
)

export const SFXSchema = t.Object(
  {
    added_date: t.Optional(
      t.Date({ description: 'Date this sound effect was added to the Shutterstock library' }),
    ),
    affiliate_url: t.Optional(
      t.String({
        description: 'Affiliate referral link; appears only for registered affiliate partners',
      }),
    ),
    artist: t.Optional(t.String({ description: 'Artist of the sound effect' })),
    assets: t.Optional(SFXAssetsSchema),
    contributor: ContributorSchema,
    description: t.Optional(t.String({ description: 'Description of this sound effect' })),
    duration: t.Optional(t.Number({ description: 'Duration of this sound effect in seconds' })),
    id: t.String({ description: 'Shutterstock ID of this sound effect' }),
    keywords: t.Optional(
      t.Array(t.String({ description: 'Keyword for this track' }), {
        description: 'List of all keywords for this sound effect',
      }),
    ),
    media_type: t.String({ description: 'Media type of this track; should always be "sfx"' }),
    releases: t.Optional(
      t.Array(t.String({ description: 'Release of this sound effect' }), {
        description: 'List of all releases of this sound effect',
      }),
    ),
    title: t.Optional(t.String({ description: 'Title of this sound effect' })),
    updated_time: t.Optional(t.Date({ description: 'Time this sound effect was last updated' })),
    url: t.Optional(t.String({ description: '' })),
  },
  {
    example: { contributor: { id: '1234' }, id: '123', media_type: 'sfx' },
    description: 'SFX metadata',
  },
)

export const SFXDataListSchema = t.Object(
  { data: t.Optional(t.Array(SFXSchema, { description: 'Sound Effects' })) },
  {
    example: { data: [{ contributor: { id: '1234' }, id: '123', media_type: 'sfx' }] },
    description: 'List of sound effects',
  },
)

export const SFXSearchResultsSchema = t.Object(
  {
    data: t.Array(SFXSchema, { description: 'List of tracks' }),
    message: t.Optional(t.String({ description: 'Server-generated message, if any' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page that is returned' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    ),
    search_id: t.String({ description: 'ID of the search' }),
    total_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Total count of all results across all pages',
    }),
  },
  {
    example: {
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
    description: 'Sound effects search results',
  },
)

export const SearchEntitiesRequestSchema = t.Object(
  {
    text: t.String({
      minLength: 1,
      maxLength: 100000,
      description: 'Plain text to extract keywords from',
    }),
  },
  {
    example: { text: 'Planting flowers is a great way to make springtime more beautiful.' },
    description: 'Search entity request data',
  },
)

export const SearchEntitiesResponseSchema = t.Object(
  {
    keywords: t.Optional(
      t.Array(t.String(), { description: 'The top keywords from the submitted text' }),
    ),
  },
  {
    example: { keywords: ['planting', 'flowers', 'springtime', 'beautiful'] },
    description: 'The response to a request for keyword analysis',
  },
)

export const SfxUrlSchema = t.Object(
  {
    url: t.String({
      description: 'URL that can be used to download the unwatermarked, licensed asset',
    }),
  },
  {
    example: { $ref: '#/components/schemas/Url/example' },
    description: 'Sound effect license URL object',
  },
)

export const SubscriptionMetadataSchema = t.Object(
  {},
  {
    example: {
      client: { is_required: false, name: 'purchase_order' },
      job: { is_required: true, name: 'client_name' },
      other: { is_required: false, name: 'custom_value' },
    },
    description: 'Subscription metadata; different for each customer',
  },
)

export const SubscriptionSchema = t.Object(
  {
    allotment: t.Optional(AllotmentSchema),
    asset_type: t.Optional(
      t.String({
        description:
          'Identifier for the type of assets associated with this subscription (images, videos, audio, editorial)',
      }),
    ),
    description: t.Optional(t.String({ description: 'Description of the subscription' })),
    expiration_time: t.Optional(t.Date({ description: 'Date the subscription ends' })),
    formats: t.Optional(
      t.Array(LicenseFormatSchema, {
        description: 'List of formats that are licensable for the subscription',
      }),
    ),
    id: t.String({ description: 'Unique internal identifier for the subscription' }),
    license: t.Optional(
      t.String({ description: 'Internal identifier for the type of subscription' }),
    ),
    metadata: t.Optional(SubscriptionMetadataSchema),
    price_per_download: t.Optional(PriceSchema),
  },
  {
    example: {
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
    description: 'Subscription information',
  },
)

export const SubscriptionDataListSchema = t.Object(
  {
    data: t.Optional(
      t.Array(SubscriptionSchema, { description: 'Subscriptions retrieved from this user' }),
    ),
    errors: t.Optional(
      t.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: t.Optional(t.String({ description: 'Optional error message' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page that is being queried' }),
    ),
    per_page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Amount of subscriptions to show per page',
      }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of subscriptions for this user',
      }),
    ),
  },
  {
    example: {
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
    description: 'List of subscriptions',
  },
)

export const SuggestionsSchema = t.Object(
  { data: t.Optional(t.Array(t.String(), { description: 'Search suggestions' })) },
  {
    example: {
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
    description: 'List of search suggestions',
  },
)

export const TestEchoSchema = t.Object(
  { text: t.Optional(t.String()) },
  { example: { text: 'Test string' }, description: 'Text to echo in the response' },
)

export const TestValidateHeaderSchema = t.Object(
  { 'user-agent': t.Optional(t.String({ description: 'User agent to expect in the response' })) },
  {
    example: {
      'user-agent':
        'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/51.0.2704.103 Safari/537.36',
    },
    description: 'Validation results',
  },
)

export const TestValidateQuerySchema = t.Object(
  {
    id: t.Integer({
      maximum: 9007199254740991,
      description: 'Integer ID that was passed in the request',
    }),
    tag: t.Optional(
      t.Array(t.String(), { description: 'List of tags that were passed in the request' }),
    ),
  },
  { example: { id: 123456, tag: ['string'] }, description: 'Validation results' },
)

export const TestValidateSchema = t.Object(
  { header: t.Optional(TestValidateHeaderSchema), query: t.Optional(TestValidateQuerySchema) },
  {
    example: {
      header: {
        'user-agent':
          'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/51.0.2704.103 Safari/537.36',
      },
      query: { id: 123456, tag: ['Test string'] },
    },
    description: 'Validation results',
  },
)

export const UpdateCatalogCollectionSchema = t.Object(
  {
    cover_asset: t.Optional(t.Object({ id: t.String() })),
    name: t.Optional(t.String({ minLength: 1, maxLength: 100000 })),
    visibility: t.Optional(t.UnionEnum(['private', 'public'], { default: undefined })),
  },
  { example: { cover_asset: { id: '123' }, name: 'My Collection', visibility: 'public' } },
)

export const UpdatedMediaSchema = t.Object(
  {
    id: t.String({ description: 'ID of the media' }),
    updated_time: t.Date({ description: 'Date that the media was updated' }),
    updates: t.Array(t.String(), {
      description: 'Types of updates that were made to the piece of media',
    }),
  },
  {
    example: {
      id: '123456789',
      updated_time: '2020-05-29T12:10:22-05:00',
      updates: ['addition', 'edit'],
    },
    description: 'Information about a piece of updated media',
  },
)

export const UpdatedMediaDataListSchema = t.Object(
  {
    data: t.Optional(t.Array(UpdatedMediaSchema, { description: 'Updated media items' })),
    errors: t.Optional(
      t.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: t.Optional(t.String({ description: 'Server-generated message, if any' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page that is returned' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total count of all results across all pages',
      }),
    ),
  },
  {
    example: {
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
    description: 'List of updated media',
  },
)

export const UrlsSchema = t.Object(
  { urls: t.Array(t.String(), { description: 'URLs' }) },
  { example: { urls: ['string'] }, description: 'List of URLs' },
)

export const UserDetailsSchema = t.Object(
  {
    contributor_id: t.Optional(
      t.String({ description: 'Unique internal identifier of the user, as a contributor' }),
    ),
    customer_id: t.Optional(
      t.String({ description: 'Unique internal identifier of the user, as a purchaser' }),
    ),
    email: t.Optional(t.String({ description: 'Email address of the user' })),
    first_name: t.Optional(t.String({ description: 'First name of the user' })),
    full_name: t.Optional(
      t.String({ description: 'Full name including first, middle, and last name of the user' }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Unique internal identifier for the user, not tied to contributor or purchasing customer',
      }),
    ),
    is_premier: t.Optional(
      t.Boolean({
        description: 'True if the user has access to the Premier collection, false otherwise',
      }),
    ),
    is_premier_parent: t.Optional(
      t.Boolean({
        description:
          'True if the user has access to the Premier collection and also has child users',
      }),
    ),
    language: t.Optional(t.String({ description: 'Main language of the user account' })),
    last_name: t.Optional(t.String({ description: 'Last name of the user' })),
    only_enhanced_license: t.Optional(
      t.Boolean({ description: 'True if the user has an enterprise license, false otherwise' }),
    ),
    only_sensitive_use: t.Optional(
      t.Boolean({
        description: 'True if the user has access to sensitive use only, false otherwise',
      }),
    ),
    organization_id: t.Optional(
      t.String({
        description:
          "Unique internal identifier for the user's organization, specific to Premier users",
      }),
    ),
    premier_permissions: t.Optional(
      t.Array(t.String(), {
        description: 'List of permissions allowed through the Premier client',
      }),
    ),
    username: t.Optional(t.String({ description: 'User name associated to the user' })),
  },
  {
    example: {
      contributor_id: '212',
      first_name: 'John',
      full_name: 'John Doe',
      id: '101782699',
      language: 'es',
      last_name: 'Doe',
      username: 'jdoe',
    },
    description: 'User details',
  },
)

export const VideoAssetsSchema = t.Object(
  {
    '4k': t.Optional(VideoSizeDetailsSchema),
    hd: t.Optional(VideoSizeDetailsSchema),
    preview_jpg: t.Optional(UrlSchema),
    preview_mp4: t.Optional(UrlSchema),
    preview_webm: t.Optional(UrlSchema),
    sd: t.Optional(VideoSizeDetailsSchema),
    thumb_jpg: t.Optional(UrlSchema),
    thumb_jpgs: t.Optional(UrlsSchema),
    thumb_mp4: t.Optional(UrlSchema),
    thumb_webm: t.Optional(UrlSchema),
    web: t.Optional(VideoSizeDetailsSchema),
  },
  {
    example: {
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
    description: 'Video asset information',
  },
)

export const VideoSchema = t.Object(
  {
    added_date: t.Optional(
      t.Date({ description: 'Date this video was added to the Shutterstock library' }),
    ),
    affiliate_url: t.Optional(
      t.String({
        format: 'uri',
        description: 'Affiliate referral link; appears only for registered affiliate partners',
      }),
    ),
    aspect: t.Optional(
      t.Number({ description: 'Aspect ratio of this video in decimal format, such as 0.6667' }),
    ),
    aspect_ratio: t.Optional(
      t.String({ description: 'Aspect ratio of the video as a ratio, such as 16:9' }),
    ),
    assets: t.Optional(VideoAssetsSchema),
    categories: t.Optional(t.Array(CategorySchema, { description: 'List of categories' })),
    contributor: ContributorSchema,
    description: t.Optional(t.String({ description: 'Description of this video' })),
    duration: t.Optional(t.Number({ description: 'Duration of this video, in seconds' })),
    has_model_release: t.Optional(
      t.Boolean({
        description:
          'Whether or not this video has been released for use by the model appearing in it',
      }),
    ),
    has_property_release: t.Optional(
      t.Boolean({
        description:
          'Whether or not this video has received a release to show the landmark or property appearing in it',
      }),
    ),
    id: t.String({ description: 'ID of the video' }),
    is_adult: t.Optional(
      t.Boolean({ description: 'Whether or not this video contains adult content' }),
    ),
    is_editorial: t.Optional(
      t.Boolean({ description: 'Whether or not this video is editorial content' }),
    ),
    keywords: t.Optional(
      t.Array(t.String(), { description: 'Keywords associated with the content of this video' }),
    ),
    media_type: t.String({ description: 'Media type of this video, should always be "video"' }),
    models: t.Optional(t.Array(ModelSchema, { description: 'List of models in this video' })),
    url: t.Optional(
      t.String({
        description: 'Link to video information page; included only for certain accounts',
      }),
    ),
  },
  {
    example: {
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
    description: 'Information about a video',
  },
)

export const VideoCollectionItemDataListSchema = t.Object(
  {
    data: t.Optional(t.Array(CollectionItemSchema, { description: 'Assets in the collection' })),
    errors: t.Optional(
      t.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: t.Optional(t.String({ description: 'Server-generated message, if any' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The current page of results' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The number of results per page' }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of results across all pages',
      }),
    ),
  },
  {
    example: {
      data: [
        { added_time: '2016-08-18T18:52:59-04:00', id: '76688182', media_type: 'video' },
        { added_time: '2016-08-18T18:52:59-04:00', id: '40005859', media_type: 'video' },
      ],
      page: 1,
      per_page: 100,
    },
    description: 'List of items in a collection',
  },
)

export const VideoDataListSchema = t.Object(
  {
    data: t.Optional(t.Array(VideoSchema, { description: 'Videos' })),
    errors: t.Optional(
      t.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: t.Optional(t.String({ description: 'Server-generated message, if any' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page that is returned' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total count of all results across all pages',
      }),
    ),
  },
  {
    example: {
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
    description: 'List of videos',
  },
)

export const VideoSearchResultsSchema = t.Object(
  {
    data: t.Array(VideoSchema, { description: 'List of videos' }),
    message: t.Optional(t.String({ description: 'Server-generated message, if any' })),
    page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current page that is returned' }),
    ),
    per_page: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of results per page' }),
    ),
    search_id: t.String({ description: 'Unique identifier for the search request' }),
    total_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Total count of all results across all pages',
    }),
  },
  {
    example: {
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
    description: 'Video search results',
  },
)
