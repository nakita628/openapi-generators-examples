import { Type, type Static } from 'typebox'

export const AccessTokenDetailsSchema = Type.Object(
  {
    client_id: Type.Optional(
      Type.String({ description: 'Client ID that is associated with the user' }),
    ),
    contributor_id: Type.Optional(
      Type.String({ description: 'Contributor ID that is associated with the user' }),
    ),
    customer_id: Type.Optional(
      Type.String({ description: 'Customer ID that is associated with the user' }),
    ),
    expires_in: Type.Optional(
      Type.Integer({
        description:
          'Number of seconds until the access token expires; no expiration if this value is null',
      }),
    ),
    organization_id: Type.Optional(
      Type.String({ description: 'Organization ID that is associated with the user' }),
    ),
    realm: Type.Optional(
      Type.Union([Type.Literal('customer'), Type.Literal('contributor')], {
        description: 'Type of access token',
      }),
    ),
    scopes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Scopes that this access token provides when used as authentication',
      }),
    ),
    user_id: Type.Optional(
      Type.String({ description: 'User ID that is associated with the user' }),
    ),
    username: Type.Optional(
      Type.String({ description: 'User name that is associated with the user' }),
    ),
  },
  {
    ref: 'AccessTokenDetails',
    description: 'Access token details that are currently associated with this user',
    examples: [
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
  },
)

export type AccessTokenDetails = Static<typeof AccessTokenDetailsSchema>

export const AlbumSchema = Type.Object(
  {
    id: Type.String({ description: 'The album ID' }),
    title: Type.String({ description: 'The album title' }),
  },
  {
    ref: 'Album',
    additionalProperties: false,
    description: 'Album metadata',
    examples: [{ id: '1234567', title: 'Happy Music' }],
  },
)

export type Album = Static<typeof AlbumSchema>

export const AllotmentSchema = Type.Object(
  {
    downloads_left: Type.Optional(
      Type.Integer({ description: 'Number of credits remaining in the subscription' }),
    ),
    downloads_limit: Type.Optional(
      Type.Integer({ description: 'Total number of credits available to this subscription' }),
    ),
    end_time: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date the subscription ends' }),
    ),
    start_time: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date the subscription started' }),
    ),
  },
  {
    ref: 'Allotment',
    description: 'An allotment of credits as part of a subscription',
    examples: [
      {
        downloads_left: 5,
        downloads_limit: 10,
        end_time: '2020-05-29T12:10:22-05:00',
        start_time: '2020-05-29T12:10:22-05:00',
      },
    ],
  },
)

export type Allotment = Static<typeof AllotmentSchema>

export const ArtistSchema = Type.Object(
  { name: Type.String({ description: "The artist's name" }) },
  {
    ref: 'Artist',
    description: 'Metadata about the artist that created the media',
    examples: [{ name: 'The Happy Tunes Band' }],
  },
)

export type Artist = Static<typeof ArtistSchema>

export const AudioAssetDetailsSchema = Type.Object(
  {
    file_size: Type.Optional(Type.Integer({ description: 'File size of the track' })),
    url: Type.Optional(Type.String({ description: 'URL the track is available at' })),
  },
  {
    ref: 'AudioAssetDetails',
    description: 'Information about a file that is part of an audio asset',
    examples: [
      {
        file_size: 4453197,
        url: 'https://ak.picdn.net/shutterstock/audio/442583/preview/preview.mp3',
      },
    ],
  },
)

export type AudioAssetDetails = Static<typeof AudioAssetDetailsSchema>

export const ShortsLoopsStemsSchema = Type.Object(
  {
    loops: Type.Optional(
      Type.Record(Type.String(), Type.Object({ url: Type.Optional(Type.String()) })),
    ),
    shorts: Type.Optional(
      Type.Record(Type.String(), Type.Object({ url: Type.Optional(Type.String()) })),
    ),
    stems: Type.Optional(
      Type.Record(Type.String(), Type.Object({ url: Type.Optional(Type.String()) })),
    ),
  },
  {
    ref: 'ShortsLoopsStems',
    description: 'Links for Shorts, Loops and Stems previews',
    examples: [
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
  },
)

export type ShortsLoopsStems = Static<typeof ShortsLoopsStemsSchema>

export const AudioAssetsSchema = Type.Object(
  {
    album_art: Type.Optional(AudioAssetDetailsSchema),
    clean_audio: Type.Optional(AudioAssetDetailsSchema),
    original_audio: Type.Optional(AudioAssetDetailsSchema),
    preview_mp3: Type.Optional(AudioAssetDetailsSchema),
    preview_ogg: Type.Optional(AudioAssetDetailsSchema),
    shorts_loops_stems: Type.Optional(ShortsLoopsStemsSchema),
    waveform: Type.Optional(AudioAssetDetailsSchema),
  },
  {
    ref: 'AudioAssets',
    description: 'Files that are available as part of an audio asset',
    examples: [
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
  },
)

export type AudioAssets = Static<typeof AudioAssetsSchema>

export const ContributorSchema = Type.Object(
  { id: Type.String({ description: 'ID of the contributor' }) },
  {
    ref: 'Contributor',
    description: 'Information about a contributor',
    examples: [{ id: '12345678' }],
  },
)

export type Contributor = Static<typeof ContributorSchema>

export const ModelReleaseSchema = Type.Object(
  { id: Type.Optional(Type.String({ description: 'ID of the model or property release' })) },
  {
    ref: 'ModelRelease',
    description: 'Model and property release metadata',
    examples: [{ id: '123456789' }],
  },
)

export type ModelRelease = Static<typeof ModelReleaseSchema>

export const AudioSchema = Type.Object(
  {
    added_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Date this track was added to the Shutterstock library',
      }),
    ),
    affiliate_url: Type.Optional(
      Type.String({
        description: 'Affiliate referral link; appears only for registered affiliate partners',
      }),
    ),
    album: Type.Optional(AlbumSchema),
    artists: Type.Optional(Type.Array(ArtistSchema, { description: 'List of artists' })),
    assets: Type.Optional(AudioAssetsSchema),
    bpm: Type.Optional(Type.Integer({ description: 'BPM (beats per minute) of this track' })),
    contributor: ContributorSchema,
    deleted_time: Type.Optional(Type.String({ format: 'date-time' })),
    description: Type.Optional(Type.String({ description: 'Description of this track' })),
    duration: Type.Optional(Type.Number({ description: 'Duration of this track in seconds' })),
    genres: Type.Optional(
      Type.Array(Type.String({ description: 'Genre that is associated with this track' }), {
        description: 'List of all genres for this track',
      }),
    ),
    id: Type.String({ description: 'Shutterstock ID of this track' }),
    instruments: Type.Optional(
      Type.Array(Type.String({ description: 'Instrument that appears in this track' }), {
        description: 'List of all instruments that appear in this track',
      }),
    ),
    is_adult: Type.Optional(
      Type.Boolean({ description: 'Whether or not this track contains adult content' }),
    ),
    is_instrumental: Type.Optional(
      Type.Boolean({
        description: 'Whether or not this track is purely instrumental (lacking lyrics)',
      }),
    ),
    isrc: Type.Optional(Type.String({ description: '' })),
    keywords: Type.Optional(
      Type.Array(Type.String({ description: 'Keyword for this track' }), {
        description: 'List of all keywords for this track',
      }),
    ),
    language: Type.Optional(Type.String({ description: "Language of this track's lyrics" })),
    lyrics: Type.Optional(Type.String({ description: 'Lyrics of this track' })),
    media_type: Type.String({ description: 'Media type of this track; should always be "audio"' }),
    model_releases: Type.Optional(
      Type.Array(ModelReleaseSchema, { description: 'List of all model releases for this track' }),
    ),
    moods: Type.Optional(
      Type.Array(Type.String({ description: 'Mood of this track' }), {
        description: 'List of all moods of this track',
      }),
    ),
    published_time: Type.Optional(
      Type.String({ format: 'date-time', description: 'Time this track was published' }),
    ),
    recording_version: Type.Optional(
      Type.String({ description: 'Recording version of this track' }),
    ),
    releases: Type.Optional(
      Type.Array(Type.String({ description: 'Release of this track' }), {
        description: 'List of all releases of this track',
      }),
    ),
    similar_artists: Type.Optional(
      Type.Array(ArtistSchema, { description: 'List of all similar artists of this track' }),
    ),
    submitted_time: Type.Optional(
      Type.String({ format: 'date-time', description: 'Time this track was submitted' }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of this track' })),
    updated_time: Type.Optional(
      Type.String({ format: 'date-time', description: 'Time this track was last updated' }),
    ),
    url: Type.Optional(Type.String({ description: '' })),
    vocal_description: Type.Optional(
      Type.String({ description: 'Vocal description of this track' }),
    ),
  },
  {
    ref: 'Audio',
    description: 'Audio metadata',
    examples: [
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
  },
)

export type Audio = Static<typeof AudioSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: 'The error code of this error' })),
    data: Type.Optional(Type.String({ description: 'Debugging information about the error' })),
    items: Type.Optional(
      Type.Array(Type.Object({}), { description: 'A list of items that produced the error' }),
    ),
    message: Type.String({ description: 'Specific details about this error' }),
    path: Type.Optional(
      Type.String({ description: 'Internal code reference to the source of the error' }),
    ),
  },
  {
    ref: 'Error',
    description: 'Error object',
    examples: [
      {
        code: 'VALIDATION_INVALID_TYPE',
        data: "'10'",
        message: 'Invalid type: string should be integer',
        path: '$.query.page',
      },
    ],
  },
)

export type Error = Static<typeof ErrorSchema>

export const AudioDataListSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(AudioSchema, { description: 'Tracks' })),
    errors: Type.Optional(
      Type.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: Type.Optional(Type.String({ description: 'Server-generated message, if any' })),
    page: Type.Optional(Type.Integer({ description: 'Current page that is returned' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
    total_count: Type.Optional(
      Type.Integer({ description: 'Total count of all results across all pages' }),
    ),
  },
  {
    ref: 'AudioDataList',
    description: 'List of tracks',
    examples: [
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
  },
)

export type AudioDataList = Static<typeof AudioDataListSchema>

export const AudioRendersFilesListSchema = Type.Object(
  {
    bits_sample: Type.Number({ description: 'The bit depth of the audio files in bits/sample' }),
    content_type: Type.String({ description: 'The content-type of the file' }),
    download_url: Type.String({
      description:
        'The internet-accessible URL from which the file can be downloaded. Any redirects encountered when using this URL must be followed',
    }),
    filename: Type.String({
      description:
        'The user-specified file name suggestion from the render request; this file name becomes the filename property of the Content-Disposition header when the user downloads the rendered audio file',
    }),
    frequency_hz: Type.Number({ description: 'The Sample rate of the audio files in Hertz (Hz)' }),
    kbits_second: Type.Number({
      description: 'The data rate of the audio files in kilobits/second',
    }),
    size_bytes: Type.Number({ description: 'Size of the file in bytes' }),
    tracks: Type.Array(Type.String(), {
      description: 'An array of track names included in the file',
    }),
  },
  {
    ref: 'AudioRendersFilesList',
    description: 'Files associated with the render',
    examples: [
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
  },
)

export type AudioRendersFilesList = Static<typeof AudioRendersFilesListSchema>

export const AudioRenderTimelineSpanInstrumentGroupStatusSchema = Type.Object(
  {
    beat: Type.Number({
      description: 'The beat, relative to the span, at which the status begins',
    }),
    status: Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
      description: 'Whether the instrument is playing or not',
    }),
  },
  {
    ref: 'AudioRenderTimelineSpanInstrumentGroupStatus',
    description: 'The status of an instrument at a specific beat',
    examples: [{ beat: 12, status: 'active' }],
  },
)

export type AudioRenderTimelineSpanInstrumentGroupStatus = Static<
  typeof AudioRenderTimelineSpanInstrumentGroupStatusSchema
>

export const AudioRenderTimelineSpanInstrumentGroupSchema = Type.Object(
  {
    instrument_group: Type.String({ description: 'The instrument ID' }),
    statuses: Type.Optional(
      Type.Array(AudioRenderTimelineSpanInstrumentGroupStatusSchema, {
        description: 'An array of status objects',
      }),
    ),
  },
  {
    ref: 'AudioRenderTimelineSpanInstrumentGroup',
    description: 'An instrument and the status objects that specify when that instrument plays',
    examples: [
      { instrument_group: 'bright_roomy_kit', statuses: [{ beat: 12, status: 'active' }] },
    ],
  },
)

export type AudioRenderTimelineSpanInstrumentGroup = Static<
  typeof AudioRenderTimelineSpanInstrumentGroupSchema
>

export const AudioRenderTimelineSpanRegionSchema = Type.Object(
  {
    beat: Type.Integer({
      description: "The beat, relative to the span, at which the region object's music begins",
    }),
    descriptor: Type.String({ description: 'The descriptor ID needed to compose the music' }),
    end_type: Type.Optional(
      Type.Object(
        {
          beat: Type.Number({
            description:
              'The beat, relative to the start of the active region, at which the end_type begins; in other words, the ending starts on this beat of the region',
          }),
          event: Type.Union([Type.Literal('ending'), Type.Literal('transition')], {
            description: 'The type of event',
          }),
          type: Type.Union([Type.Literal('ringout'), Type.Literal('cut')], {
            description:
              'The specific action to perform; if the event type is "ending" then this must be "ringout" and if event type is "transition" this must be "cut"',
          }),
        },
        { description: 'A high-level description of how a region ends' },
      ),
    ),
    id: Type.Number({ description: 'An identifier which must be unique within the parent span' }),
    key: Type.Optional(
      Type.Object(
        {
          tonic_accidental: Type.Optional(
            Type.Union(
              [
                Type.Literal('double flat'),
                Type.Literal('flat'),
                Type.Literal('natural'),
                Type.Literal('sharp'),
                Type.Literal('double sharp'),
              ],
              {
                description:
                  'A text representation of the accidental; if this field is specified, the tonic_note field should also be specified',
              },
            ),
          ),
          tonic_note: Type.Optional(
            Type.Union(
              [
                Type.Literal('c'),
                Type.Literal('d'),
                Type.Literal('e'),
                Type.Literal('f'),
                Type.Literal('g'),
                Type.Literal('a'),
                Type.Literal('b'),
              ],
              {
                description:
                  'A text representation of the musical note; if this field is specified, the tonic_accidental field should also be specified',
              },
            ),
          ),
          tonic_quality: Type.Optional(
            Type.Union(
              [
                Type.Literal('major'),
                Type.Literal('natural_minor'),
                Type.Literal('harmonic_minor'),
                Type.Literal('melodic_minor'),
                Type.Literal('ionian'),
                Type.Literal('dorian'),
                Type.Literal('phrygian'),
                Type.Literal('lydian'),
                Type.Literal('mixolydian'),
                Type.Literal('aeolian'),
                Type.Literal('locrian'),
              ],
              {
                description:
                  'The scale quality; if this field is not specified, the API selects the quality automatically',
                examples: ['major'],
              },
            ),
          ),
        },
        { description: 'The key signature active at the beginning of the region' },
      ),
    ),
    region: Type.Union([Type.Literal('music'), Type.Literal('silence')], {
      description: 'The type of region',
    }),
  },
  {
    ref: 'AudioRenderTimelineSpanRegion',
    description: 'A period of music or silence, measured in beats',
    examples: [
      {
        beat: 12,
        descriptor: 'cinematic_minimal_tense',
        end_type: { beat: 24, event: 'ending', type: 'ringout' },
        id: 222,
        key: { tonic_note: 'c', tonic_quality: 'major' },
        region: 'music',
      },
    ],
  },
)

export type AudioRenderTimelineSpanRegion = Static<typeof AudioRenderTimelineSpanRegionSchema>

export const AudioRenderTimelineSpanTempoChangesSchema = Type.Object(
  {
    tempo: Type.Number({ description: 'The tempo, in beats per minute, active at this time' }),
    time: Type.Number({ description: 'The time, in seconds, at which the tempo exists' }),
  },
  {
    ref: 'AudioRenderTimelineSpanTempoChanges',
    description:
      'An inflection point in a tempo curve; the API creates the overall tempo by using a linear interpolation of the time between each tempo change',
    examples: [{ tempo: 86, time: 5 }],
  },
)

export type AudioRenderTimelineSpanTempoChanges = Static<
  typeof AudioRenderTimelineSpanTempoChangesSchema
>

export const AudioRenderTimelineSpanSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Number({ description: 'An identifier which must be unique within the parent span' }),
    ),
    instrument_groups: Type.Optional(
      Type.Array(AudioRenderTimelineSpanInstrumentGroupSchema, {
        description: 'An array of instrument_group objects that are used in this span',
      }),
    ),
    regions: Type.Optional(
      Type.Array(AudioRenderTimelineSpanRegionSchema, {
        description: 'An array of region objects within the span',
      }),
    ),
    span_type: Type.Union([Type.Literal('metered'), Type.Literal('unmetered')], {
      description:
        'Type of span; metered spans represent a pariod of time with music, and unmetered spans denote the end of the prior metered span',
    }),
    tempo: Type.Optional(
      Type.Integer({
        description:
          'The tempo, in beats per minute, at the start of the span; if not provided, the API selects a random tempo',
      }),
    ),
    tempo_changes: Type.Optional(
      Type.Array(AudioRenderTimelineSpanTempoChangesSchema, {
        description:
          'Two or more inflection points in a tempo curve; the API creates a smoothly changing tempo by using a linear interpolation of the time between each tempo change',
      }),
    ),
    time: Type.Integer({ description: 'The absolute time, in seconds, at which the span starts' }),
  },
  {
    ref: 'AudioRenderTimelineSpan',
    description: 'The beginning of a non-overlapping period of absolute time',
    examples: [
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
  },
)

export type AudioRenderTimelineSpan = Static<typeof AudioRenderTimelineSpanSchema>

export const AudioRenderTimelineSchema = Type.Object(
  {
    spans: Type.Optional(
      Type.Array(AudioRenderTimelineSpanSchema, {
        description: 'A span object that represents the beginning of a period of absolute time',
      }),
    ),
  },
  {
    ref: 'AudioRenderTimeline',
    description:
      'A timeline object that represents either a request for music to be created or an entire music composition',
    examples: [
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
  },
)

export type AudioRenderTimeline = Static<typeof AudioRenderTimelineSchema>

export const AudioRenderResultSchema = Type.Object(
  {
    created_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the render was submitted to the API',
      }),
    ),
    files: Type.Optional(
      Type.Array(AudioRendersFilesListSchema, {
        description: 'The files associated with the render',
      }),
    ),
    id: Type.String({ description: 'The alphanumeric ID of the simple render' }),
    preset: Type.Optional(
      Type.Union(
        [Type.Literal('MASTER_MP3'), Type.Literal('MASTER_WAV'), Type.Literal('STEMS_WAV')],
        { description: 'The file format preset' },
      ),
    ),
    progress_percent: Type.Optional(
      Type.Integer({ description: 'The current progress of the render as a percentage' }),
    ),
    status: Type.Union(
      [
        Type.Literal('WAITING_COMPOSE'),
        Type.Literal('RUNNING_COMPOSE'),
        Type.Literal('WAITING_RENDER'),
        Type.Literal('RUNNING_RENDER'),
        Type.Literal('CREATED'),
        Type.Literal('FAILED_CREATE'),
      ],
      { description: 'A coarse progress indicator' },
    ),
    timeline: AudioRenderTimelineSchema,
    updated_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time that the audio output was uploaded',
      }),
    ),
  },
  {
    ref: 'AudioRenderResult',
    description: 'The output of an audio render in WAV or MP3 format',
    examples: [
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
  },
)

export type AudioRenderResult = Static<typeof AudioRenderResultSchema>

export const AudioRendersListResultsSchema = Type.Object(
  { audio_renders: Type.Array(AudioRenderResultSchema, { description: 'Audio render results' }) },
  {
    ref: 'AudioRendersListResults',
    description: 'Audio render data',
    examples: [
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
  },
)

export type AudioRendersListResults = Static<typeof AudioRendersListResultsSchema>

export const AudioSearchResultsSchema = Type.Object(
  {
    data: Type.Array(AudioSchema, { description: 'List of tracks' }),
    message: Type.Optional(Type.String({ description: 'Server-generated message, if any' })),
    page: Type.Optional(Type.Integer({ description: 'Current page that is returned' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
    search_id: Type.String({ description: 'ID of the search' }),
    total_count: Type.Integer({ description: 'Total count of all results across all pages' }),
  },
  {
    ref: 'AudioSearchResults',
    description: 'Audio search results',
    examples: [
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
  },
)

export type AudioSearchResults = Static<typeof AudioSearchResultsSchema>

export const AudioUrlSchema = Type.Object(
  {
    shorts_loops_stems: Type.Optional(
      Type.String({
        description:
          'URL that can be used to download the .zip file containing shorts, loops, and stems',
      }),
    ),
    url: Type.String({
      description: 'URL that can be used to download the unwatermarked, licensed asset',
    }),
  },
  {
    ref: 'AudioUrl',
    description: 'Audio License URL object',
    examples: [{ $ref: '#/components/schemas/Url/example' }],
  },
)

export type AudioUrl = Static<typeof AudioUrlSchema>

export const AuthorizeResponseSchema = Type.String({
  ref: 'AuthorizeResponse',
  description: "HTML redirect URL that contains the application authorization 'code'",
  examples: [
    'Moved temporarily. Redirecting to https://accounts.shutterstock.com/login?next=%2Foauth%2Fauthorize%3Fresponse_type%3Dcode%26state%3D1539619928633%26scope%3Dlicenses.create%20licenses.view%20purchases.view%26client_id%3D6d097450b209c6dcd859%26redirect_uri%3Dhttp%3A%2F%2Flocalhost%3A3000%2Fmyapp%2Fauth%2Fcallback%26realm%3Dcustomer',
  ],
})

export type AuthorizeResponse = Static<typeof AuthorizeResponseSchema>

export const BandsSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the band' })),
    name: Type.Optional(Type.String({ description: 'The name of the band' })),
  },
  {
    ref: 'Bands',
    description: 'A band that can be used to generate music',
    examples: [{ id: '1234567', name: 'The Happy Tunes Band' }],
  },
)

export type Bands = Static<typeof BandsSchema>

export const LanguageSchema = Type.Union(
  [
    Type.Literal('ar'),
    Type.Literal('bg'),
    Type.Literal('bn'),
    Type.Literal('cs'),
    Type.Literal('da'),
    Type.Literal('de'),
    Type.Literal('el'),
    Type.Literal('en'),
    Type.Literal('es'),
    Type.Literal('fi'),
    Type.Literal('fr'),
    Type.Literal('gu'),
    Type.Literal('he'),
    Type.Literal('hi'),
    Type.Literal('hr'),
    Type.Literal('hu'),
    Type.Literal('id'),
    Type.Literal('it'),
    Type.Literal('ja'),
    Type.Literal('kn'),
    Type.Literal('ko'),
    Type.Literal('ml'),
    Type.Literal('mr'),
    Type.Literal('nb'),
    Type.Literal('nl'),
    Type.Literal('or'),
    Type.Literal('pl'),
    Type.Literal('pt'),
    Type.Literal('ro'),
    Type.Literal('ru'),
    Type.Literal('sk'),
    Type.Literal('sl'),
    Type.Literal('sv'),
    Type.Literal('ta'),
    Type.Literal('te'),
    Type.Literal('th'),
    Type.Literal('tr'),
    Type.Literal('uk'),
    Type.Literal('ur'),
    Type.Literal('vi'),
    Type.Literal('zh'),
    Type.Literal('zh-Hant'),
  ],
  { ref: 'Language', description: 'Language code', examples: ['cs'] },
)

export type Language = Static<typeof LanguageSchema>

export const SearchImageSchema = Type.Object(
  {
    added_date: Type.Optional(
      Type.String({ format: 'date', description: 'Show images added on the specified date' }),
    ),
    added_date_end: Type.Optional(
      Type.String({ format: 'date', description: 'Show images added before the specified date' }),
    ),
    added_date_start: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Show images added on or after the specified date',
      }),
    ),
    aspect_ratio: Type.Optional(
      Type.Number({
        description:
          'Show images with the specified aspect ratio, using a positive decimal of the width divided by the height, such as 1.7778 for a 16:9 image',
      }),
    ),
    aspect_ratio_max: Type.Optional(
      Type.Number({
        minimum: 0,
        description:
          'Show images with the specified aspect ratio or lower, using a positive decimal of the width divided by the height, such as 1.7778 for a 16:9 image',
      }),
    ),
    aspect_ratio_min: Type.Optional(
      Type.Number({
        minimum: 0,
        description:
          'Show images with the specified aspect ratio or higher, using a positive decimal of the width divided by the height, such as 1.7778 for a 16:9 image',
      }),
    ),
    authentic: Type.Optional(Type.Boolean({ description: 'Show only authentic images' })),
    category: Type.Optional(
      Type.String({
        description:
          'Show images with the specified Shutterstock-defined category; specify a category name or ID',
      }),
    ),
    color: Type.Optional(
      Type.String({
        description:
          "Specify either a hexadecimal color in the format '4F21EA' or 'grayscale'; the API returns images that use similar colors",
      }),
    ),
    contributor: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Show images with the specified contributor names or IDs, allows multiple',
      }),
    ),
    contributor_country: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Array(Type.String())], {
        description:
          'Show images from contributors in one or more specified countries, or start with NOT to exclude a country from the search',
      }),
    ),
    fields: Type.Optional(
      Type.String({
        description:
          'Fields to display in the response; see the documentation for the fields parameter in the overview section',
      }),
    ),
    height: Type.Optional(
      Type.Integer({
        description:
          '(Deprecated; use height_from and height_to instead) Show images with the specified height',
      }),
    ),
    height_from: Type.Optional(
      Type.Integer({ description: 'Show images with the specified height or larger, in pixels' }),
    ),
    height_to: Type.Optional(
      Type.Integer({ description: 'Show images with the specified height or smaller, in pixels' }),
    ),
    image_type: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('photo'), Type.Literal('illustration'), Type.Literal('vector')]),
        { description: 'Show images of the specified type' },
      ),
    ),
    keyword_safe_search: Type.Optional(
      Type.Boolean({ description: 'Hide results with potentially unsafe keywords', default: true }),
    ),
    language: Type.Optional(LanguageSchema),
    license: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('commercial'),
          Type.Literal('editorial'),
          Type.Literal('enhanced'),
        ]),
        { description: 'Show only images with the specified license', default: ['commercial'] },
      ),
    ),
    model: Type.Optional(
      Type.Array(Type.String(), { description: 'Show image results with the specified model IDs' }),
    ),
    orientation: Type.Optional(
      Type.Union([Type.Literal('horizontal'), Type.Literal('vertical')], {
        description: 'Show image results with horizontal or vertical orientation',
      }),
    ),
    page: Type.Optional(Type.Integer({ minimum: 1, description: 'Page number', default: 1 })),
    people_age: Type.Optional(
      Type.Union(
        [
          Type.Literal('infants'),
          Type.Literal('children'),
          Type.Literal('teenagers'),
          Type.Literal('20s'),
          Type.Literal('30s'),
          Type.Literal('40s'),
          Type.Literal('50s'),
          Type.Literal('60s'),
          Type.Literal('older'),
        ],
        { description: 'Show images that feature people of the specified age category' },
      ),
    ),
    people_ethnicity: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('african'),
          Type.Literal('african_american'),
          Type.Literal('black'),
          Type.Literal('brazilian'),
          Type.Literal('chinese'),
          Type.Literal('caucasian'),
          Type.Literal('east_asian'),
          Type.Literal('hispanic'),
          Type.Literal('japanese'),
          Type.Literal('middle_eastern'),
          Type.Literal('native_american'),
          Type.Literal('pacific_islander'),
          Type.Literal('south_asian'),
          Type.Literal('southeast_asian'),
          Type.Literal('other'),
          Type.Literal('NOT african'),
          Type.Literal('NOT african_american'),
          Type.Literal('NOT black'),
          Type.Literal('NOT brazilian'),
          Type.Literal('NOT chinese'),
          Type.Literal('NOT caucasian'),
          Type.Literal('NOT east_asian'),
          Type.Literal('NOT hispanic'),
          Type.Literal('NOT japanese'),
          Type.Literal('NOT middle_eastern'),
          Type.Literal('NOT native_american'),
          Type.Literal('NOT pacific_islander'),
          Type.Literal('NOT south_asian'),
          Type.Literal('NOT southeast_asian'),
          Type.Literal('NOT other'),
        ]),
        {
          description:
            'Show images with people of the specified ethnicities, or start with NOT to show images without those ethnicities',
        },
      ),
    ),
    people_gender: Type.Optional(
      Type.Union([Type.Literal('male'), Type.Literal('female'), Type.Literal('both')], {
        description: 'Show images with people of the specified gender',
      }),
    ),
    people_model_released: Type.Optional(
      Type.Boolean({ description: 'Show images of people with a signed model release' }),
    ),
    people_number: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 4,
        description: 'Show images with the specified number of people',
      }),
    ),
    per_page: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 20,
        description: 'Number of results per page',
        default: 20,
      }),
    ),
    query: Type.Optional(
      Type.String({
        description:
          'One or more search terms separated by spaces; you can use NOT to filter out images that match a term',
      }),
    ),
    region: Type.Optional(
      Type.Union([Type.String(), Type.String({ format: 'ipv4' })], {
        description:
          "Raise or lower search result rankings based on the result's relevance to a specified region; you can provide a country code or an IP address from which the API infers a country",
      }),
    ),
    safe: Type.Optional(
      Type.Boolean({ description: 'Enable or disable safe search', default: true }),
    ),
    sort: Type.Optional(
      Type.Union(
        [
          Type.Literal('newest'),
          Type.Literal('popular'),
          Type.Literal('relevance'),
          Type.Literal('random'),
        ],
        { description: 'Sort by', default: 'popular' },
      ),
    ),
    spellcheck_query: Type.Optional(
      Type.Boolean({
        description: 'Spellcheck the search query and return results on suggested spellings',
        default: true,
      }),
    ),
    view: Type.Optional(
      Type.Union([Type.Literal('minimal'), Type.Literal('full')], {
        description: 'Amount of detail to render in the response',
        default: 'minimal',
      }),
    ),
    width: Type.Optional(
      Type.Integer({
        description:
          '(Deprecated; use width_from and width_to instead) Show images with the specified width',
      }),
    ),
    width_from: Type.Optional(
      Type.Integer({ description: 'Show images with the specified width or larger, in pixels' }),
    ),
    width_to: Type.Optional(
      Type.Integer({ description: 'Show images with the specified width or smaller, in pixels' }),
    ),
  },
  {
    ref: 'SearchImage',
    description: 'Data required to search for an image',
    examples: [{ license: ['editorial'], query: 'cat', sort: 'popular' }],
  },
)

export type SearchImage = Static<typeof SearchImageSchema>

export const BulkImageSearchRequestSchema = Type.Array(SearchImageSchema, {
  ref: 'BulkImageSearchRequest',
  maxItems: 5,
  description: 'List of searches',
  examples: [
    [
      { license: ['editorial'], query: 'cat', sort: 'popular' },
      { orientation: 'horizontal', query: 'dog' },
    ],
  ],
})

export type BulkImageSearchRequest = Static<typeof BulkImageSearchRequestSchema>

export const ImageSizeDetailsSchema = Type.Object(
  {
    display_name: Type.Optional(Type.String({ description: 'Display name of this image size' })),
    dpi: Type.Optional(Type.Integer()),
    file_size: Type.Optional(
      Type.Integer({ description: 'File size (in bytes) of this image size' }),
    ),
    format: Type.Optional(Type.String({ description: 'Format of this image size' })),
    height: Type.Optional(Type.Integer({ description: 'Height of this image size' })),
    is_licensable: Type.Optional(
      Type.Boolean({ description: 'Whether or not this image can be licensed in this image size' }),
    ),
    width: Type.Optional(Type.Integer({ description: 'Width of this image size' })),
  },
  {
    ref: 'ImageSizeDetails',
    description: 'Image size information',
    examples: [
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
  },
)

export type ImageSizeDetails = Static<typeof ImageSizeDetailsSchema>

export const ThumbnailSchema = Type.Object(
  {
    height: Type.Integer({ description: 'Height in pixels of the image thumbnail' }),
    url: Type.String({ description: 'Direct URL to the image' }),
    width: Type.Integer({ description: 'Width in pixels of the image thumbnail' }),
  },
  {
    ref: 'Thumbnail',
    description: 'Image thumbnail information',
    examples: [
      {
        height: 100,
        url: 'https://thumb7.shutterstock.com/thumb_large/250738318/1572478477/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
        width: 150,
      },
    ],
  },
)

export type Thumbnail = Static<typeof ThumbnailSchema>

export const ImageAssetsSchema = Type.Object(
  {
    huge_jpg: Type.Optional(ImageSizeDetailsSchema),
    huge_thumb: Type.Optional(ThumbnailSchema),
    large_thumb: Type.Optional(ThumbnailSchema),
    medium_jpg: Type.Optional(ImageSizeDetailsSchema),
    preview: Type.Optional(ThumbnailSchema),
    preview_1000: Type.Optional(ThumbnailSchema),
    preview_1500: Type.Optional(ThumbnailSchema),
    small_jpg: Type.Optional(ImageSizeDetailsSchema),
    small_thumb: Type.Optional(ThumbnailSchema),
    supersize_jpg: Type.Optional(ImageSizeDetailsSchema),
    vector_eps: Type.Optional(ImageSizeDetailsSchema),
  },
  {
    ref: 'ImageAssets',
    description: 'Information about the assets that are part of an image',
    examples: [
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
  },
)

export type ImageAssets = Static<typeof ImageAssetsSchema>

export const CategorySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Category ID' })),
    name: Type.Optional(Type.String({ description: 'Category name' })),
  },
  {
    ref: 'Category',
    description: 'Category information',
    examples: [{ id: '1', name: 'Animals/Wildlife' }],
  },
)

export type Category = Static<typeof CategorySchema>

export const ModelSchema = Type.Object(
  { id: Type.String({ description: 'ID of the model' }) },
  {
    ref: 'Model',
    description:
      'Information about a human model or property that appears in media; used to search for assets that this model is in',
    examples: [{ id: '123456789' }],
  },
)

export type Model = Static<typeof ModelSchema>

export const ImageSchema = Type.Object(
  {
    added_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Date that the image was added by the contributor',
      }),
    ),
    affiliate_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Affiliate referral link; appears only for registered affiliate partners',
      }),
    ),
    aspect: Type.Optional(
      Type.Number({ description: 'Aspect ratio of the image in decimal format, such as 0.6667' }),
    ),
    assets: Type.Optional(ImageAssetsSchema),
    categories: Type.Optional(
      Type.Array(CategorySchema, { description: 'Categories that this image is a part of' }),
    ),
    contributor: ContributorSchema,
    description: Type.Optional(Type.String({ description: 'Detailed description of the image' })),
    has_model_release: Type.Optional(
      Type.Boolean({ description: 'Indicates whether there are model releases for the image' }),
    ),
    has_property_release: Type.Optional(
      Type.Boolean({ description: 'Indicates whether there are property releases for the image' }),
    ),
    id: Type.String({ description: 'Image ID' }),
    image_type: Type.Optional(Type.String({ description: 'Type of image' })),
    insights: Type.Optional(
      Type.Object(
        { labels: Type.Optional(Type.Array(Type.String())) },
        {
          description:
            'AI-powered insights about how the asset will perform for the objective and audience',
        },
      ),
    ),
    is_adult: Type.Optional(
      Type.Boolean({ description: 'Whether or not this image contains adult content' }),
    ),
    is_editorial: Type.Optional(
      Type.Boolean({ description: 'Whether or not this image is editorial content' }),
    ),
    is_illustration: Type.Optional(
      Type.Boolean({ description: 'Whether or not this image is an illustration' }),
    ),
    keywords: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Keywords associated with the content of this image',
      }),
    ),
    media_type: Type.String({ description: 'Media type of this image, should always be "image"' }),
    model_releases: Type.Optional(
      Type.Array(ModelReleaseSchema, { description: 'List of model releases' }),
    ),
    models: Type.Optional(Type.Array(ModelSchema, { description: 'List of models' })),
    releases: Type.Optional(
      Type.Array(Type.String(), { description: 'List of all releases of this image' }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'Link to image information page; included only for certain accounts',
      }),
    ),
  },
  {
    ref: 'Image',
    description: 'Information about an image',
    examples: [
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
  },
)

export type Image = Static<typeof ImageSchema>

export const InsightsSchema = Type.Object(
  {
    label_performance: Type.Array(
      Type.Object({
        name: Type.Optional(Type.String()),
        percentile_performance: Type.Optional(Type.Number()),
      }),
      {
        description:
          'How effective the AI thinks an asset in the category is for the specified audience and objective, expressed as a percentile compared to other images',
      },
    ),
  },
  {
    ref: 'Insights',
    description:
      'AI-powered insights about an asset, based on the specified audience and objective',
    examples: [
      {
        label_performance: [
          { name: 'Nature', percentile_performance: 98.82123565673828 },
          { name: 'Outdoors', percentile_performance: 98.63294982910156 },
        ],
      },
    ],
  },
)

export type Insights = Static<typeof InsightsSchema>

export const ImageSearchResultsSchema = Type.Object(
  {
    data: Type.Array(ImageSchema, { description: 'List of images' }),
    insights: Type.Optional(InsightsSchema),
    message: Type.Optional(Type.String({ description: 'Server-generated message, if any' })),
    page: Type.Optional(Type.Integer({ description: 'Current page that is returned' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
    search_id: Type.String({ description: 'Unique identifier for the search request' }),
    spellcheck_info: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Returns information if search phrase has potentially been mistyped or another query would lead to better search results',
        },
      ),
    ),
    total_count: Type.Integer({ description: 'Total count of all results across all pages' }),
  },
  {
    ref: 'ImageSearchResults',
    description: 'Image search results',
    examples: [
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
  },
)

export type ImageSearchResults = Static<typeof ImageSearchResultsSchema>

export const BulkImageSearchResultsSchema = Type.Object(
  {
    bulk_search_id: Type.Optional(
      Type.String({ description: 'Unique identifier for the search request' }),
    ),
    results: Type.Optional(
      Type.Array(ImageSearchResultsSchema, { description: 'List of image search results' }),
    ),
  },
  {
    ref: 'BulkImageSearchResults',
    description: 'List of search results for each given query',
    examples: [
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
  },
)

export type BulkImageSearchResults = Static<typeof BulkImageSearchResultsSchema>

export const CatalogCollectionItemSchema = Type.Object(
  {
    asset: Type.Object({
      id: Type.Optional(Type.String()),
      name: Type.Optional(Type.String()),
      type: Type.Union([
        Type.Literal('image'),
        Type.Literal('video'),
        Type.Literal('audio'),
        Type.Literal('editorial-image'),
        Type.Literal('editorial-video'),
      ]),
    }),
    collection_ids: Type.Optional(
      Type.Array(Type.String(), { description: 'The collection IDs that this asset belongs to' }),
    ),
    created_time: Type.String({ format: 'date-time' }),
    id: Type.String(),
  },
  {
    ref: 'CatalogCollectionItem',
    description: 'Metadata about an item that is part of a collection',
    examples: [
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
  },
)

export type CatalogCollectionItem = Static<typeof CatalogCollectionItemSchema>

export const CatalogCollectionRoleSchema = Type.Object(
  { email: Type.String(), id: Type.String(), type: Type.Literal('USER') },
  {
    ref: 'CatalogCollectionRole',
    description: 'A user that has access to a catalog collection',
    examples: [{ email: 'user123@org.com', id: '123', type: 'USER' }],
  },
)

export type CatalogCollectionRole = Static<typeof CatalogCollectionRoleSchema>

export const CatalogCollectionRoleAssignmentsSchema = Type.Object(
  {
    collection_id: Type.String(),
    roles: Type.Object({
      editors: Type.Optional(Type.Array(CatalogCollectionRoleSchema)),
      owners: Type.Optional(Type.Array(CatalogCollectionRoleSchema)),
      viewers: Type.Optional(Type.Array(CatalogCollectionRoleSchema)),
    }),
  },
  {
    ref: 'CatalogCollectionRoleAssignments',
    description: 'List of role assignments for a catalog collection',
    examples: [
      {
        collection_id: '126351028',
        roles: {
          editors: [{ email: 'userTwo@org.com', id: '987', type: 'USER' }],
          owners: [{ email: 'userOne@org.com', id: '321', type: 'USER' }],
          viewers: [],
        },
      },
    ],
  },
)

export type CatalogCollectionRoleAssignments = Static<typeof CatalogCollectionRoleAssignmentsSchema>

export const CatalogCollectionSchema = Type.Object(
  {
    cover_asset: Type.Optional(CatalogCollectionItemSchema),
    created_time: Type.String({ format: 'date-time' }),
    id: Type.String(),
    name: Type.String(),
    role_assignments: CatalogCollectionRoleAssignmentsSchema,
    total_item_count: Type.Number(),
    updated_time: Type.String({ format: 'date-time' }),
    visibility: Type.Union([Type.Literal('private'), Type.Literal('public')]),
  },
  {
    ref: 'CatalogCollection',
    description: 'Catalog collection',
    examples: [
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
  },
)

export type CatalogCollection = Static<typeof CatalogCollectionSchema>

export const CatalogCollectionDataListSchema = Type.Object(
  {
    data: Type.Array(CatalogCollectionSchema, { description: 'List of catalog collections' }),
    page: Type.Number(),
    per_page: Type.Number(),
    total_count: Type.Number(),
  },
  {
    ref: 'CatalogCollectionDataList',
    description: 'List of catalog collections',
    examples: [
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
  },
)

export type CatalogCollectionDataList = Static<typeof CatalogCollectionDataListSchema>

export const CatalogCollectionItemDataListSchema = Type.Object(
  {
    data: Type.Array(CatalogCollectionItemSchema, {
      description: 'List of catalog collection items',
    }),
    page: Type.Number(),
    per_page: Type.Number(),
    total_count: Type.Number(),
  },
  {
    ref: 'CatalogCollectionItemDataList',
    description: 'List of catalog collection items',
    examples: [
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
  },
)

export type CatalogCollectionItemDataList = Static<typeof CatalogCollectionItemDataListSchema>

export const CategoryDataListSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(CategorySchema, { description: 'Categories' })),
    errors: Type.Optional(
      Type.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: Type.Optional(Type.String({ description: 'Server-generated message, if any' })),
    page: Type.Optional(Type.Integer({ description: 'The current page of results' })),
    per_page: Type.Optional(Type.Integer({ description: 'The number of results per page' })),
    total_count: Type.Optional(
      Type.Integer({ description: 'The total number of results across all pages' }),
    ),
  },
  {
    ref: 'CategoryDataList',
    description: 'List of categories that images can belong to',
    examples: [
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
  },
)

export type CategoryDataList = Static<typeof CategoryDataListSchema>

export const CollectionItemSchema = Type.Object(
  {
    added_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date the item was added to the collection',
      }),
    ),
    id: Type.String({ description: 'ID of the item' }),
    media_type: Type.Optional(
      Type.String({ description: 'The media type of the item, such as image, video, or audio' }),
    ),
  },
  {
    ref: 'CollectionItem',
    description: 'Metadata about an item that is part of a collection',
    examples: [{ added_time: '2020-05-29T12:10:22-05:00', id: '1690105108', media_type: 'image' }],
  },
)

export type CollectionItem = Static<typeof CollectionItemSchema>

export const CollectionSchema = Type.Object(
  {
    cover_item: Type.Optional(CollectionItemSchema),
    created_time: Type.Optional(
      Type.String({ format: 'date-time', description: 'When the collection was created' }),
    ),
    id: Type.String({ description: 'The collection ID' }),
    items_updated_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "The last time this collection's items were updated",
      }),
    ),
    name: Type.String({ description: 'The name of the collection' }),
    share_code: Type.Optional(
      Type.String({ description: 'A code that can be used to share the collection (optional)' }),
    ),
    share_url: Type.Optional(
      Type.String({
        description: 'The browser URL that can be used to share the collection (optional)',
      }),
    ),
    total_item_count: Type.Integer({ description: 'The number of items in the collection' }),
    updated_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The last time the collection was update (other than changes to the items in it)',
      }),
    ),
  },
  {
    ref: 'Collection',
    description: 'Metadata about a collection of assets',
    examples: [
      {
        cover_item: { id: '297886754' },
        id: '293542904',
        items_updated_time: '2021-05-20T16:15:22-04:00',
        name: 'My collection',
        total_item_count: 85,
      },
    ],
  },
)

export type Collection = Static<typeof CollectionSchema>

export const CollectionCreateRequestSchema = Type.Object(
  { name: Type.String({ description: 'The name of the collection' }) },
  {
    ref: 'CollectionCreateRequest',
    description: 'Collection creation request',
    examples: [{ name: 'Test Collection 19cf' }],
  },
)

export type CollectionCreateRequest = Static<typeof CollectionCreateRequestSchema>

export const CollectionCreateResponseSchema = Type.Object(
  { id: Type.String({ description: 'ID of the new collection' }) },
  {
    ref: 'CollectionCreateResponse',
    description: 'Collection creation response',
    examples: [{ id: '48433105' }],
  },
)

export type CollectionCreateResponse = Static<typeof CollectionCreateResponseSchema>

export const CollectionDataListSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(CollectionSchema, { description: 'Collections' })),
    errors: Type.Optional(
      Type.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: Type.Optional(Type.String({ description: 'Server-generated message, if any' })),
    page: Type.Optional(Type.Integer({ description: 'The current page of results' })),
    per_page: Type.Optional(Type.Integer({ description: 'The number of results per page' })),
    total_count: Type.Optional(
      Type.Integer({ description: 'The total number of results across all pages' }),
    ),
  },
  {
    ref: 'CollectionDataList',
    description: 'List of collections',
    examples: [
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
  },
)

export type CollectionDataList = Static<typeof CollectionDataListSchema>

export const CollectionItemDataListSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(CollectionItemSchema, { description: 'Assets in the collection' }),
    ),
    errors: Type.Optional(
      Type.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: Type.Optional(Type.String({ description: 'Server-generated message, if any' })),
    page: Type.Optional(Type.Integer({ description: 'The current page of results' })),
    per_page: Type.Optional(Type.Integer({ description: 'The number of results per page' })),
    total_count: Type.Optional(
      Type.Integer({ description: 'The total number of results across all pages' }),
    ),
  },
  {
    ref: 'CollectionItemDataList',
    description: 'List of items in a collection',
    examples: [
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
  },
)

export type CollectionItemDataList = Static<typeof CollectionItemDataListSchema>

export const CollectionItemRequestSchema = Type.Object(
  { items: Type.Array(CollectionItemSchema, { description: 'List of items' }) },
  {
    ref: 'CollectionItemRequest',
    description: 'Request to get a list of items in a collection',
    examples: [
      {
        items: [{ added_time: '2020-05-29T12:10:22-05:00', id: '1690105108', media_type: 'image' }],
      },
    ],
  },
)

export type CollectionItemRequest = Static<typeof CollectionItemRequestSchema>

export const CollectionUpdateRequestSchema = Type.Object(
  { name: Type.String({ description: 'The new name of the collection' }) },
  {
    ref: 'CollectionUpdateRequest',
    description: 'Collection update request',
    examples: [{ name: 'My collection with a new name' }],
  },
)

export type CollectionUpdateRequest = Static<typeof CollectionUpdateRequestSchema>

export const ComputerVisionImageCreateResponseSchema = Type.Object(
  { upload_id: Type.String() },
  {
    ref: 'ComputerVisionImageCreateResponse',
    description: 'Asset upload information',
    examples: [{ upload_id: 'Udb14e1c3540bdbf82b4b3fe12d3a44f2' }],
  },
)

export type ComputerVisionImageCreateResponse = Static<
  typeof ComputerVisionImageCreateResponseSchema
>

export const ContributorProfileSocialMediaSchema = Type.Object(
  {
    facebook: Type.Optional(Type.String({ description: 'Facebook link for contributor' })),
    google_plus: Type.Optional(Type.String({ description: 'Google+ link for contributor' })),
    linkedin: Type.Optional(Type.String({ description: 'LinkedIn link for contributor' })),
    pinterest: Type.Optional(Type.String({ description: 'Pinterest page for contributor' })),
    tumblr: Type.Optional(Type.String({ description: 'Tumblr link for contributor' })),
    twitter: Type.Optional(Type.String({ description: 'Twitter link for contributor' })),
  },
  {
    ref: 'ContributorProfileSocialMedia',
    description: 'Contributor profile social media links',
    examples: [
      {
        facebook: 'http://example.com/jdoe',
        google_plus: 'http://example.com/jdoe',
        linkedin: 'http://example.com/jdoe',
        pinterest: 'http://example.com/jdoe',
        tumblr: 'http://example.com/jdoe',
        twitter: 'http://example.com/jdoe',
      },
    ],
  },
)

export type ContributorProfileSocialMedia = Static<typeof ContributorProfileSocialMediaSchema>

export const ContributorProfileSchema = Type.Object(
  {
    about: Type.Optional(
      Type.String({ description: "Short description of the contributors' library" }),
    ),
    contributor_type: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Type of content that the contributor specializes in (photographer, illustrator, etc)',
      }),
    ),
    display_name: Type.Optional(
      Type.String({ description: 'Preferred name to be displayed for the contributor' }),
    ),
    equipment: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of equipment used by the contributor (Canon EOS 5D Mark II, etc)',
      }),
    ),
    id: Type.String({ description: 'Contributor ID' }),
    location: Type.Optional(
      Type.String({ description: "Country code representing the contributor's locale" }),
    ),
    portfolio_url: Type.Optional(
      Type.String({ description: "Web URL for the contributors' profile" }),
    ),
    social_media: Type.Optional(ContributorProfileSocialMediaSchema),
    styles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of styles that the contributor specializes in (lifestyle, mixed media, etc)',
      }),
    ),
    subjects: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Generic list of subjects for contributors' work (food_and_drink, holiday, people, etc)",
      }),
    ),
    website: Type.Optional(Type.String({ description: 'Personal website for the contributor' })),
  },
  {
    ref: 'ContributorProfile',
    description: 'Contributor profile data',
    examples: [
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
  },
)

export type ContributorProfile = Static<typeof ContributorProfileSchema>

export const ContributorProfileDataListSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(ContributorProfileSchema, { description: 'Conributor profiles' }),
    ),
    errors: Type.Optional(
      Type.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: Type.Optional(Type.String({ description: 'Error message' })),
    page: Type.Optional(Type.Integer({ description: 'Page of response' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of contributors per page' })),
    total_count: Type.Optional(
      Type.Integer({ description: 'Total count of contributors for this request' }),
    ),
  },
  {
    ref: 'ContributorProfileDataList',
    description: 'List of contributor profiles',
    examples: [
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
  },
)

export type ContributorProfileDataList = Static<typeof ContributorProfileDataListSchema>

export const CookieSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the cookie' }),
    value: Type.String({ description: 'The value of the cookie' }),
  },
  {
    ref: 'Cookie',
    description: 'Cookie object',
    examples: [{ name: 'The name of the cookie', value: 'The value of the cookie' }],
  },
)

export type Cookie = Static<typeof CookieSchema>

export const CreateAudioRenderSchema = Type.Object(
  {
    filename: Type.String({
      description:
        'A user-specified file name suggestion; this file name becomes the filename property of the Content-Disposition header when the user downloads the rendered audio file',
      examples: ['My Project.mp3'],
    }),
    preset: Type.Union(
      [Type.Literal('MASTER_MP3'), Type.Literal('MASTER_WAV'), Type.Literal('STEMS_WAV')],
      {
        description:
          'File format, such as MP3 file, combined WAV file, or individual track WAV files',
        examples: ['MASTER_MP3'],
      },
    ),
    timeline: AudioRenderTimelineSchema,
  },
  {
    ref: 'CreateAudioRender',
    description: 'Data required to create an audio render',
    examples: [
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
)

export type CreateAudioRender = Static<typeof CreateAudioRenderSchema>

export const CreateAudioRendersRequestSchema = Type.Object(
  {
    audio_renders: Type.Array(CreateAudioRenderSchema, {
      description: 'Parameters to create computer audio renders',
    }),
  },
  {
    ref: 'CreateAudioRendersRequest',
    description: 'Render request data',
    examples: [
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
  },
)

export type CreateAudioRendersRequest = Static<typeof CreateAudioRendersRequestSchema>

export const CreateCatalogCollectionItemSchema = Type.Object(
  { asset: Type.Object({ id: Type.Optional(Type.String()), type: Type.String() }) },
  {
    ref: 'CreateCatalogCollectionItem',
    examples: [{ asset: { id: '1690105108', type: 'image' } }],
  },
)

export type CreateCatalogCollectionItem = Static<typeof CreateCatalogCollectionItemSchema>

export const CreateCatalogCollectionSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(CreateCatalogCollectionItemSchema, { maxItems: 50 })),
    name: Type.String({ minLength: 1, maxLength: 100000 }),
    visibility: Type.Optional(
      Type.Union([Type.Literal('private'), Type.Literal('public')], { default: 'private' }),
    ),
  },
  {
    ref: 'CreateCatalogCollection',
    examples: [
      {
        items: [{ asset: { id: '1690105108', type: 'image' } }],
        name: 'New Collection',
        visibility: 'public',
      },
    ],
  },
)

export type CreateCatalogCollection = Static<typeof CreateCatalogCollectionSchema>

export const CreateCatalogCollectionItemsSchema = Type.Object(
  { items: Type.Array(CreateCatalogCollectionItemSchema, { minItems: 1, maxItems: 50 }) },
  {
    ref: 'CreateCatalogCollectionItems',
    examples: [{ items: [{ asset: { id: '1690105108', type: 'image' } }] }],
  },
)

export type CreateCatalogCollectionItems = Static<typeof CreateCatalogCollectionItemsSchema>

export const CustomSizeDimensionsSchema = Type.Object(
  {
    height: Type.Optional(
      Type.Integer({ minimum: 100, description: 'Custom height to resize the image to' }),
    ),
    width: Type.Optional(
      Type.Integer({ minimum: 100, description: 'Custom width to resize the image to' }),
    ),
  },
  {
    ref: 'CustomSizeDimensions',
    description:
      'A custom height or a custom width to resize the image to, but not both (experimental)',
    examples: [{ height: 600, width: 800 }],
  },
)

export type CustomSizeDimensions = Static<typeof CustomSizeDimensionsSchema>

export const InstrumentsSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The string id of the instrument' })),
    name: Type.Optional(Type.String({ description: 'The string name of the instrument' })),
  },
  {
    ref: 'Instruments',
    description: 'Instruments',
    examples: [{ id: 'bright_roomy_kit', name: 'Bright Roomy Kit' }],
  },
)

export type Instruments = Static<typeof InstrumentsSchema>

export const PreviewSchema = Type.Object(
  {
    content_type: Type.Optional(
      Type.Literal('audio/mp3', {
        description: 'Content type of the preview, currently audio/mp3',
      }),
    ),
    url: Type.Optional(Type.String({ description: "Url of the instrument's preview file" })),
  },
  {
    ref: 'Preview',
    description: 'Preview information',
    examples: [
      {
        content_type: 'audio/mp3',
        url: 'https://public-cdn.ampermusic.com/instruments/previews/roomy_kit_v1.mp3',
      },
    ],
  },
)

export type Preview = Static<typeof PreviewSchema>

export const DescriptorsSchema = Type.Object(
  {
    average_render_speed: Type.Optional(
      Type.Number({
        description:
          'The average ratio of the length of the music to the time it takes to render; for example, a render speed of 3.0 generates 30 seconds of music in about 10 seconds',
      }),
    ),
    bands: Type.Optional(
      Type.Array(BandsSchema, {
        description: 'The bands that are available to use this descriptor',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The ID of the descriptor' })),
    instruments: Type.Optional(
      Type.Array(InstrumentsSchema, {
        description: 'The instruments that can play with this descriptor',
      }),
    ),
    max_tempo: Type.Optional(
      Type.Number({
        description: 'The maximum beats per minute that the descriptor is intended to be used with',
      }),
    ),
    min_tempo: Type.Optional(
      Type.Number({
        description: 'The minimum beats per minute that the descriptor is intended to be used with',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the descriptor' })),
    previews: Type.Optional(
      Type.Array(PreviewSchema, { description: 'Preview of the descriptor' }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), { description: 'Tags that describe the descriptor' }),
    ),
  },
  {
    ref: 'Descriptors',
    description: 'Information about a descriptor',
    examples: [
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
  },
)

export type Descriptors = Static<typeof DescriptorsSchema>

export const DescriptorsListResultSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(DescriptorsSchema, { description: 'List of descriptors' })),
    page: Type.Optional(Type.Integer({ description: 'Current page that is returned' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
  },
  {
    ref: 'DescriptorsListResult',
    description: 'List Descriptors results',
    examples: [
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
  },
)

export type DescriptorsListResult = Static<typeof DescriptorsListResultSchema>

export const DownloadHistoryFormatDetailsSchema = Type.Object(
  {
    format: Type.Optional(Type.String({ description: 'The format of the downloaded media' })),
    size: Type.Optional(Type.String({ description: 'The size of the downloaded media' })),
  },
  {
    ref: 'DownloadHistoryFormatDetails',
    description: 'Information about the format of a download',
    examples: [{ format: 'jpg', size: 'medium' }],
  },
)

export type DownloadHistoryFormatDetails = Static<typeof DownloadHistoryFormatDetailsSchema>

export const DownloadHistoryMediaDetailsSchema = Type.Object(
  {
    format: Type.Optional(DownloadHistoryFormatDetailsSchema),
    id: Type.String({ description: 'ID of the download history media details' }),
  },
  {
    ref: 'DownloadHistoryMediaDetails',
    description: 'Information about the downloaded media',
    examples: [{ format: { format: 'jpg', size: 'medium' }, id: '1234567' }],
  },
)

export type DownloadHistoryMediaDetails = Static<typeof DownloadHistoryMediaDetailsSchema>

export const DownloadHistoryRevshareDetailsSchema = Type.Object(
  {
    purchase_amount: Type.String({ description: 'The amount charged for the license' }),
    purchase_currency: Type.String({ description: 'The currency the amount was charged in' }),
  },
  {
    ref: 'DownloadHistoryRevshareDetails',
    description: 'Pricing information for revenue-sharing transactions',
    examples: [{ purchase_amount: '8.65', purchase_currency: 'USD' }],
  },
)

export type DownloadHistoryRevshareDetails = Static<typeof DownloadHistoryRevshareDetailsSchema>

export const DownloadHistoryUserDetailsSchema = Type.Object(
  { username: Type.String({ description: 'The name of the user who downloaded the item' }) },
  {
    ref: 'DownloadHistoryUserDetails',
    description: 'Information about a user',
    examples: [{ username: 'jdoe' }],
  },
)

export type DownloadHistoryUserDetails = Static<typeof DownloadHistoryUserDetailsSchema>

export const DownloadHistorySchema = Type.Object(
  {
    audio: Type.Optional(DownloadHistoryMediaDetailsSchema),
    download_time: Type.String({
      format: 'date-time',
      description: 'Date the media was downloaded the first time',
    }),
    id: Type.String({ description: 'ID of the download' }),
    image: Type.Optional(DownloadHistoryMediaDetailsSchema),
    is_downloadable: Type.Optional(
      Type.Boolean({
        description: 'Specifies if the media is downloadable via its respective downloads endpoint',
      }),
    ),
    license: Type.String({ description: 'The name of the license of this download' }),
    metadata: Type.Optional(
      Type.Object(
        {},
        { description: 'The metadata that was passed in the original licensing request' },
      ),
    ),
    revshare: Type.Optional(DownloadHistoryRevshareDetailsSchema),
    subscription_id: Type.Optional(
      Type.String({ description: 'ID of the subscription used to perform this download' }),
    ),
    user: Type.Optional(DownloadHistoryUserDetailsSchema),
    video: Type.Optional(DownloadHistoryMediaDetailsSchema),
  },
  {
    ref: 'DownloadHistory',
    description:
      "Information about a downloaded media item. Applicable for all media types, only one of 'audio', 'image' or 'video' will be in a single DownloadHistory object",
    examples: [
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
  },
)

export type DownloadHistory = Static<typeof DownloadHistorySchema>

export const DownloadHistoryDataListSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(DownloadHistorySchema, { description: 'Download events' })),
    errors: Type.Optional(
      Type.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: Type.Optional(Type.String({ description: 'Server-generated message, if any' })),
    page: Type.Optional(Type.Integer({ description: 'The current page of results' })),
    per_page: Type.Optional(Type.Integer({ description: 'The number of results per page' })),
    total_count: Type.Optional(
      Type.Integer({ description: 'The total number of results across all pages' }),
    ),
  },
  {
    ref: 'DownloadHistoryDataList',
    description: 'List of download events',
    examples: [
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
  },
)

export type DownloadHistoryDataList = Static<typeof DownloadHistoryDataListSchema>

export const EditorialAssetsSchema = Type.Object(
  {
    medium_jpg: Type.Optional(ImageSizeDetailsSchema),
    original: Type.Optional(ImageSizeDetailsSchema),
    small_jpg: Type.Optional(ImageSizeDetailsSchema),
    thumb_170: Type.Optional(ThumbnailSchema),
    thumb_220: Type.Optional(ThumbnailSchema),
    watermark_1500: Type.Optional(ThumbnailSchema),
    watermark_450: Type.Optional(ThumbnailSchema),
  },
  {
    ref: 'EditorialAssets',
    description: 'Asset information, including size and thumbnail URLs',
    examples: [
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
  },
)

export type EditorialAssets = Static<typeof EditorialAssetsSchema>

export const EditorialCategorySchema = Type.Object(
  { name: Type.Optional(Type.String()) },
  {
    ref: 'EditorialCategory',
    description: 'Name of an editorial category',
    examples: [{ name: 'Awards' }],
  },
)

export type EditorialCategory = Static<typeof EditorialCategorySchema>

export const EditorialCategoryResultsSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(EditorialCategorySchema, { description: 'List of editorial categories' }),
    ),
  },
  {
    ref: 'EditorialCategoryResults',
    description: 'List of editorial categories',
    examples: [{ data: [{ name: 'Animal' }, { name: 'Awards' }, { name: 'Art' }] }],
  },
)

export type EditorialCategoryResults = Static<typeof EditorialCategoryResultsSchema>

export const EditorialContentSchema = Type.Object(
  {
    aspect: Type.Optional(Type.Number()),
    assets: Type.Optional(EditorialAssetsSchema),
    byline: Type.Optional(Type.String()),
    caption: Type.Optional(Type.String()),
    categories: Type.Optional(
      Type.Array(EditorialCategorySchema, { description: 'List of categories' }),
    ),
    date_taken: Type.Optional(Type.String({ format: 'date' })),
    description: Type.Optional(Type.String()),
    id: Type.String(),
    keywords: Type.Optional(Type.Array(Type.String())),
    special_instructions: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
  },
  {
    ref: 'EditorialContent',
    description: 'Metadata about editorial content',
    examples: [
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
  },
)

export type EditorialContent = Static<typeof EditorialContentSchema>

export const EditorialContentDataListSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(EditorialContentSchema, { description: 'Editorial items' })),
    errors: Type.Optional(
      Type.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: Type.Optional(Type.String({ description: 'Optional error message' })),
    page: Type.Optional(Type.Integer({ description: 'Current page of the response' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
    total_count: Type.Optional(Type.Integer({ description: 'Total count of all results' })),
  },
  {
    ref: 'EditorialContentDataList',
    description: 'List of editorial items',
    examples: [
      {
        data: [
          {
            aspect: 1.621,
            assets: {
              medium_jpg: { display_name: 'Med', height: 617, is_licensable: true, width: 1000 },
              original: {
                display_name: 'Original',
                height: 3693,
                is_licensable: true,
                width: 5985,
              },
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
  },
)

export type EditorialContentDataList = Static<typeof EditorialContentDataListSchema>

export const EditorialCoverItemSchema = Type.Object(
  {
    height: Type.Optional(Type.Integer()),
    id: Type.String(),
    url: Type.String(),
    width: Type.Optional(Type.Integer()),
  },
  {
    ref: 'EditorialCoverItem',
    description: 'Cover image for editorial livefeed',
    examples: [
      {
        height: 117,
        id: '9763363q',
        url: 'https://editorial01.qa.shuttercorp.net/thumb/9763363q/51e28f39/Shutterstock_9763363q.jpg',
        width: 170,
      },
    ],
  },
)

export type EditorialCoverItem = Static<typeof EditorialCoverItemSchema>

export const EditorialImageCategoryResultsSchema = Type.Object(
  { data: Type.Optional(Type.Array(EditorialCategorySchema)) },
  {
    ref: 'EditorialImageCategoryResults',
    description: 'List of editorial categories',
    examples: [
      { data: [{ name: 'Animal' }, { name: 'Awards' }, { name: 'Art' }, { name: 'Film Stills' }] },
    ],
  },
)

export type EditorialImageCategoryResults = Static<typeof EditorialImageCategoryResultsSchema>

export const EditorialImageContentDataListSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(EditorialContentSchema, { description: 'Editorial items' })),
    errors: Type.Optional(
      Type.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: Type.Optional(Type.String({ description: 'Optional error message' })),
    page: Type.Optional(Type.Integer({ description: 'Current page of the response' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
    total_count: Type.Optional(Type.Integer({ description: 'Total count of all results' })),
  },
  {
    ref: 'EditorialImageContentDataList',
    description: 'List of editorial items',
    examples: [
      {
        data: [
          {
            aspect: 1.621,
            assets: {
              medium_jpg: { display_name: 'Med', height: 617, is_licensable: true, width: 1000 },
              original: {
                display_name: 'Original',
                height: 3693,
                is_licensable: true,
                width: 5985,
              },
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
  },
)

export type EditorialImageContentDataList = Static<typeof EditorialImageContentDataListSchema>

export const EditorialImageLivefeedSchema = Type.Object(
  {
    cover_item: Type.Optional(EditorialCoverItemSchema),
    created_time: Type.Optional(
      Type.String({ format: 'date-time', description: 'When the livefeed was initially created' }),
    ),
    id: Type.String({ description: 'Livefeed ID' }),
    name: Type.String({ description: 'Name of the livefeed' }),
    total_item_count: Type.Integer({ description: 'Total count of items in the livefeed' }),
  },
  {
    ref: 'EditorialImageLivefeed',
    description: 'Metadata about editorial livefeed',
    examples: [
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
  },
)

export type EditorialImageLivefeed = Static<typeof EditorialImageLivefeedSchema>

export const EditorialLivefeedSchema = Type.Object(
  {
    cover_item: Type.Optional(EditorialCoverItemSchema),
    created_time: Type.Optional(
      Type.String({ format: 'date-time', description: 'When the livefeed was initially created' }),
    ),
    id: Type.String({ description: 'Livefeed ID' }),
    name: Type.String({ description: 'Name of the livefeed' }),
    total_item_count: Type.Integer({ description: 'Total count of items in the livefeed' }),
  },
  {
    ref: 'EditorialLivefeed',
    description: 'Metadata about editorial livefeed',
    examples: [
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
  },
)

export type EditorialLivefeed = Static<typeof EditorialLivefeedSchema>

export const EditorialImageLivefeedListSchema = Type.Object(
  {
    data: Type.Array(EditorialLivefeedSchema, { description: 'Editorial livefeeds' }),
    message: Type.Optional(Type.String({ description: 'Optional error message' })),
    page: Type.Optional(Type.Integer({ description: 'Current page of the response' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
    total_count: Type.Integer({ description: 'Total count of all results' }),
  },
  {
    ref: 'EditorialImageLivefeedList',
    description: 'List of editorial livefeeds',
    examples: [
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
  },
)

export type EditorialImageLivefeedList = Static<typeof EditorialImageLivefeedListSchema>

export const EditorialLivefeedListSchema = Type.Object(
  {
    data: Type.Array(EditorialLivefeedSchema, { description: 'Editorial livefeeds' }),
    message: Type.Optional(Type.String({ description: 'Optional error message' })),
    page: Type.Optional(Type.Integer({ description: 'Current page of the response' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
    total_count: Type.Integer({ description: 'Total count of all results' }),
  },
  {
    ref: 'EditorialLivefeedList',
    description: 'List of editorial livefeeds',
    examples: [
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
  },
)

export type EditorialLivefeedList = Static<typeof EditorialLivefeedListSchema>

export const EditorialSearchResultsSchema = Type.Object(
  {
    data: Type.Array(EditorialContentSchema, { description: 'Editorial items' }),
    message: Type.Optional(Type.String({ description: 'Optional error message' })),
    next: Type.Optional(
      Type.String({ description: 'Cursor value that represents the next page of results' }),
    ),
    page: Type.Optional(Type.Integer({ description: 'Current page of the response' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
    prev: Type.Optional(
      Type.String({ description: 'Cursor value that represents the previous page of results' }),
    ),
    search_id: Type.Optional(
      Type.String({ description: 'Unique identifier for the search request' }),
    ),
    total_count: Type.Integer({ description: 'Total count of all results' }),
  },
  {
    ref: 'EditorialSearchResults',
    description: 'Editorial search results',
    examples: [
      {
        data: [
          {
            aspect: 1.621,
            assets: {
              medium_jpg: { display_name: 'Med', height: 617, is_licensable: true, width: 1000 },
              original: {
                display_name: 'Original',
                height: 3693,
                is_licensable: true,
                width: 5985,
              },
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
  },
)

export type EditorialSearchResults = Static<typeof EditorialSearchResultsSchema>

export const EditorialUpdatedContentSchema = Type.Object(
  {
    aspect: Type.Optional(Type.Number()),
    assets: Type.Optional(EditorialAssetsSchema),
    byline: Type.Optional(Type.String()),
    caption: Type.Optional(Type.String()),
    categories: Type.Optional(
      Type.Array(EditorialCategorySchema, { description: 'List of categories' }),
    ),
    commercial_status: Type.Optional(
      Type.Object({ reason: Type.Optional(Type.String()), status: Type.Optional(Type.String()) }),
    ),
    created_time: Type.Optional(Type.String({ format: 'date-time' })),
    date_taken: Type.Optional(Type.String({ format: 'date' })),
    description: Type.Optional(Type.String()),
    id: Type.String(),
    keywords: Type.Optional(Type.Array(Type.String())),
    rights: Type.Optional(Type.Object({ countries: Type.Optional(Type.String()) })),
    special_instructions: Type.Optional(Type.String()),
    supplier_code: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    updated_time: Type.Optional(Type.String({ format: 'date-time' })),
    updates: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'EditorialUpdatedContent',
    description: 'Metadata about updated editorial content',
    examples: [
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
  },
)

export type EditorialUpdatedContent = Static<typeof EditorialUpdatedContentSchema>

export const EditorialUpdatedResultsSchema = Type.Object(
  {
    data: Type.Array(EditorialUpdatedContentSchema, { description: 'Editorial updated items' }),
    message: Type.Optional(Type.String({ description: 'Optional error message' })),
    next: Type.Optional(
      Type.String({ description: 'Cursor value that represents the next page of results' }),
    ),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
    prev: Type.Optional(
      Type.String({ description: 'Cursor value that represents the previous page of results' }),
    ),
  },
  {
    ref: 'EditorialUpdatedResults',
    description: 'Editorial updated results',
    examples: [
      {
        data: [
          {
            aspect: 1.481,
            assets: {
              medium_jpg: { display_name: 'Med', height: 675, is_licensable: true, width: 1000 },
              original: {
                display_name: 'Original',
                height: 3263,
                is_licensable: true,
                width: 4831,
              },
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
  },
)

export type EditorialUpdatedResults = Static<typeof EditorialUpdatedResultsSchema>

export const VideoSizeDetailsSchema = Type.Object(
  {
    display_name: Type.Optional(Type.String({ description: 'Display name of this video size' })),
    file_size: Type.Optional(
      Type.Integer({ description: 'File size (in bytes) of this video size' }),
    ),
    format: Type.Optional(Type.String({ description: 'Format of this video size' })),
    fps: Type.Optional(Type.Number({ description: 'Frames per second of this video size' })),
    height: Type.Optional(Type.Integer({ description: 'Height of this video size' })),
    is_licensable: Type.Optional(
      Type.Boolean({ description: 'Whether or not videos can be licensed in this video size' }),
    ),
    width: Type.Optional(Type.Integer({ description: 'Width of this video size' })),
  },
  {
    ref: 'VideoSizeDetails',
    description: 'Video asset information',
    examples: [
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
  },
)

export type VideoSizeDetails = Static<typeof VideoSizeDetailsSchema>

export const VideoPreviewUrlSchema = Type.Object(
  { url: Type.String({ description: 'Direct URL to the image' }) },
  {
    ref: 'VideoPreviewUrl',
    description: 'Video preview information',
    examples: [
      {
        url: 'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/stock-footage-camera-follows-hipster-millennial-young-woman-in-orange-jacket-running-up-on-top-of-mountain-summit.mp4',
      },
    ],
  },
)

export type VideoPreviewUrl = Static<typeof VideoPreviewUrlSchema>

export const EditorialVideoAssetsSchema = Type.Object(
  {
    original: Type.Optional(VideoSizeDetailsSchema),
    preview_mp4: Type.Optional(VideoPreviewUrlSchema),
    preview_webm: Type.Optional(VideoPreviewUrlSchema),
    thumb_jpg: Type.Optional(VideoPreviewUrlSchema),
  },
  {
    ref: 'EditorialVideoAssets',
    description: 'Asset information, including size and thumbnail URLs',
    examples: [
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
  },
)

export type EditorialVideoAssets = Static<typeof EditorialVideoAssetsSchema>

export const EditorialVideoCategoryResultsSchema = Type.Object(
  { data: Type.Optional(Type.Array(EditorialCategorySchema)) },
  {
    ref: 'EditorialVideoCategoryResults',
    description: 'List of editorial video categories',
    examples: [
      { data: [{ name: 'Animal' }, { name: 'Awards' }, { name: 'Art' }, { name: 'Film Stills' }] },
    ],
  },
)

export type EditorialVideoCategoryResults = Static<typeof EditorialVideoCategoryResultsSchema>

export const EditorialVideoContentSchema = Type.Object(
  {
    aspect: Type.Optional(Type.Number()),
    assets: Type.Optional(EditorialVideoAssetsSchema),
    byline: Type.Optional(Type.String()),
    caption: Type.Optional(Type.String()),
    categories: Type.Optional(
      Type.Array(EditorialCategorySchema, { description: 'List of categories' }),
    ),
    date_taken: Type.Optional(Type.String({ format: 'date' })),
    description: Type.Optional(Type.String()),
    id: Type.String(),
    keywords: Type.Optional(Type.Array(Type.String())),
    title: Type.Optional(Type.String()),
  },
  {
    ref: 'EditorialVideoContent',
    description: 'Metadata about editorial content',
    examples: [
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
  },
)

export type EditorialVideoContent = Static<typeof EditorialVideoContentSchema>

export const EditorialVideoSearchResultsSchema = Type.Object(
  {
    data: Type.Array(EditorialVideoContentSchema, { description: 'Editorial items' }),
    message: Type.Optional(Type.String({ description: 'Optional error message' })),
    next: Type.Optional(
      Type.String({ description: 'Cursor value that represents the next page of results' }),
    ),
    page: Type.Optional(Type.Integer({ description: 'Current page of the response' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
    prev: Type.Optional(
      Type.String({ description: 'Cursor value that represents the previous page of results' }),
    ),
    search_id: Type.Optional(
      Type.String({ description: 'Unique identifier for the search request' }),
    ),
    total_count: Type.Integer({ description: 'Total count of all results' }),
  },
  {
    ref: 'EditorialVideoSearchResults',
    description: 'Editorial search results',
    examples: [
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
  },
)

export type EditorialVideoSearchResults = Static<typeof EditorialVideoSearchResultsSchema>

export const FeaturedCollectionCoverItemSchema = Type.Object(
  { url: Type.String({ description: 'URL of the collection cover item' }) },
  {
    ref: 'FeaturedCollectionCoverItem',
    description: 'Featured collection cover item metadata',
    examples: [
      {
        url: 'https://ak.picdn.net/assets/cms/b467415246debdab45825d915a548f8f79b57882-Collection_1_Thumnail.jpg',
      },
    ],
  },
)

export type FeaturedCollectionCoverItem = Static<typeof FeaturedCollectionCoverItemSchema>

export const FeaturedCollectionSchema = Type.Object(
  {
    cover_item: Type.Optional(FeaturedCollectionCoverItemSchema),
    created_time: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date that the collection was created' }),
    ),
    hero_item: Type.Optional(FeaturedCollectionCoverItemSchema),
    id: Type.String({ description: 'Collection ID' }),
    items_updated_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date that an item in the collection was last added or removed',
      }),
    ),
    name: Type.String({ description: 'Name of the collection' }),
    share_url: Type.Optional(Type.String({ description: 'Unique share url for the collection' })),
    total_item_count: Type.Integer({ description: 'Total number of items in the collection' }),
    updated_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date that the collection was last modified',
      }),
    ),
  },
  {
    ref: 'FeaturedCollection',
    description: 'Metadata about a featured collection',
    examples: [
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
  },
)

export type FeaturedCollection = Static<typeof FeaturedCollectionSchema>

export const FeaturedCollectionDataListSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(FeaturedCollectionSchema, { description: 'Featured collections' }),
    ),
    errors: Type.Optional(
      Type.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: Type.Optional(Type.String({ description: 'Server-generated message, if any' })),
    page: Type.Optional(Type.Integer({ description: 'Current page that is returned' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
    total_count: Type.Optional(
      Type.Integer({ description: 'Total count of all results across all pages' }),
    ),
  },
  {
    ref: 'FeaturedCollectionDataList',
    description: 'List of featured collections',
    examples: [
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
  },
)

export type FeaturedCollectionDataList = Static<typeof FeaturedCollectionDataListSchema>

export const GenreListSchema = Type.Object(
  { data: Type.Array(Type.String(), { description: 'List of genres' }) },
  {
    ref: 'GenreList',
    additionalProperties: false,
    description: 'List of audio genres',
    examples: [
      { data: ['Rock', 'Pop > Singer-Songwriter', 'Pop > Synth Pop', 'Production / Film Scores'] },
    ],
  },
)

export type GenreList = Static<typeof GenreListSchema>

export const ISOCountryCodeSchema = Type.Union(
  [
    Type.Union([
      Type.Literal('ABW'),
      Type.Literal('AFG'),
      Type.Literal('AGO'),
      Type.Literal('AIA'),
      Type.Literal('ALA'),
      Type.Literal('ALB'),
      Type.Literal('AND'),
      Type.Literal('ARE'),
      Type.Literal('ARG'),
      Type.Literal('ARM'),
      Type.Literal('ASM'),
      Type.Literal('ATA'),
      Type.Literal('ATF'),
      Type.Literal('ATG'),
      Type.Literal('AUS'),
      Type.Literal('AUT'),
      Type.Literal('AZE'),
      Type.Literal('BDI'),
      Type.Literal('BEL'),
      Type.Literal('BEN'),
      Type.Literal('BES'),
      Type.Literal('BFA'),
      Type.Literal('BGD'),
      Type.Literal('BGR'),
      Type.Literal('BHR'),
      Type.Literal('BHS'),
      Type.Literal('BIH'),
      Type.Literal('BLM'),
      Type.Literal('BLR'),
      Type.Literal('BLZ'),
      Type.Literal('BMU'),
      Type.Literal('BOL'),
      Type.Literal('BRA'),
      Type.Literal('BRB'),
      Type.Literal('BRN'),
      Type.Literal('BTN'),
      Type.Literal('BVT'),
      Type.Literal('BWA'),
      Type.Literal('CAF'),
      Type.Literal('CAN'),
      Type.Literal('CCK'),
      Type.Literal('CHE'),
      Type.Literal('CHL'),
      Type.Literal('CHN'),
      Type.Literal('CIV'),
      Type.Literal('CMR'),
      Type.Literal('COD'),
      Type.Literal('COG'),
      Type.Literal('COK'),
      Type.Literal('COL'),
      Type.Literal('COM'),
      Type.Literal('CPV'),
      Type.Literal('CRI'),
      Type.Literal('CUB'),
      Type.Literal('CUW'),
      Type.Literal('CXR'),
      Type.Literal('CYM'),
      Type.Literal('CYP'),
      Type.Literal('CZE'),
      Type.Literal('DEU'),
      Type.Literal('DJI'),
      Type.Literal('DMA'),
      Type.Literal('DNK'),
      Type.Literal('DOM'),
      Type.Literal('DZA'),
      Type.Literal('ECU'),
      Type.Literal('EGY'),
      Type.Literal('ERI'),
      Type.Literal('ESH'),
      Type.Literal('ESP'),
      Type.Literal('EST'),
      Type.Literal('ETH'),
      Type.Literal('FIN'),
      Type.Literal('FJI'),
      Type.Literal('FLK'),
      Type.Literal('FRA'),
      Type.Literal('FRO'),
      Type.Literal('FSM'),
      Type.Literal('GAB'),
      Type.Literal('GBR'),
      Type.Literal('GEO'),
      Type.Literal('GGY'),
      Type.Literal('GHA'),
      Type.Literal('GIB'),
      Type.Literal('GIN'),
      Type.Literal('GLP'),
      Type.Literal('GMB'),
      Type.Literal('GNB'),
      Type.Literal('GNQ'),
      Type.Literal('GRC'),
      Type.Literal('GRD'),
      Type.Literal('GRL'),
      Type.Literal('GTM'),
      Type.Literal('GUF'),
      Type.Literal('GUM'),
      Type.Literal('GUY'),
      Type.Literal('HKG'),
      Type.Literal('HMD'),
      Type.Literal('HND'),
      Type.Literal('HRV'),
      Type.Literal('HTI'),
      Type.Literal('HUN'),
      Type.Literal('IDN'),
      Type.Literal('IMN'),
      Type.Literal('IND'),
      Type.Literal('IOT'),
      Type.Literal('IRL'),
      Type.Literal('IRN'),
      Type.Literal('IRQ'),
      Type.Literal('ISL'),
      Type.Literal('ISR'),
      Type.Literal('ITA'),
      Type.Literal('JAM'),
      Type.Literal('JEY'),
      Type.Literal('JOR'),
      Type.Literal('JPN'),
      Type.Literal('KAZ'),
      Type.Literal('KEN'),
      Type.Literal('KGZ'),
      Type.Literal('KHM'),
      Type.Literal('KIR'),
      Type.Literal('KNA'),
      Type.Literal('KOR'),
      Type.Literal('KWT'),
      Type.Literal('LAO'),
      Type.Literal('LBN'),
      Type.Literal('LBR'),
      Type.Literal('LBY'),
      Type.Literal('LCA'),
      Type.Literal('LIE'),
      Type.Literal('LKA'),
      Type.Literal('LSO'),
      Type.Literal('LTU'),
      Type.Literal('LUX'),
      Type.Literal('LVA'),
      Type.Literal('MAC'),
      Type.Literal('MAF'),
      Type.Literal('MAR'),
      Type.Literal('MCO'),
      Type.Literal('MDA'),
      Type.Literal('MDG'),
      Type.Literal('MDV'),
      Type.Literal('MEX'),
      Type.Literal('MHL'),
      Type.Literal('MKD'),
      Type.Literal('MLI'),
      Type.Literal('MLT'),
      Type.Literal('MMR'),
      Type.Literal('MNE'),
      Type.Literal('MNG'),
      Type.Literal('MNP'),
      Type.Literal('MOZ'),
      Type.Literal('MRT'),
      Type.Literal('MSR'),
      Type.Literal('MTQ'),
      Type.Literal('MUS'),
      Type.Literal('MWI'),
      Type.Literal('MYS'),
      Type.Literal('MYT'),
      Type.Literal('NAM'),
      Type.Literal('NCL'),
      Type.Literal('NER'),
      Type.Literal('NFK'),
      Type.Literal('NGA'),
      Type.Literal('NIC'),
      Type.Literal('NIU'),
      Type.Literal('NLD'),
      Type.Literal('NOR'),
      Type.Literal('NPL'),
      Type.Literal('NRU'),
      Type.Literal('NZL'),
      Type.Literal('OMN'),
      Type.Literal('PAK'),
      Type.Literal('PAN'),
      Type.Literal('PCN'),
      Type.Literal('PER'),
      Type.Literal('PHL'),
      Type.Literal('PLW'),
      Type.Literal('PNG'),
      Type.Literal('POL'),
      Type.Literal('PRI'),
      Type.Literal('PRK'),
      Type.Literal('PRT'),
      Type.Literal('PRY'),
      Type.Literal('PSE'),
      Type.Literal('PYF'),
      Type.Literal('QAT'),
      Type.Literal('REU'),
      Type.Literal('ROU'),
      Type.Literal('RUS'),
      Type.Literal('RWA'),
      Type.Literal('SAU'),
      Type.Literal('SDN'),
      Type.Literal('SEN'),
      Type.Literal('SGP'),
      Type.Literal('SGS'),
      Type.Literal('SHN'),
      Type.Literal('SJM'),
      Type.Literal('SLB'),
      Type.Literal('SLE'),
      Type.Literal('SLV'),
      Type.Literal('SMR'),
      Type.Literal('SOM'),
      Type.Literal('SPM'),
      Type.Literal('SRB'),
      Type.Literal('SSD'),
      Type.Literal('STP'),
      Type.Literal('SUR'),
      Type.Literal('SVK'),
      Type.Literal('SVN'),
      Type.Literal('SWE'),
      Type.Literal('SWZ'),
      Type.Literal('SXM'),
      Type.Literal('SYC'),
      Type.Literal('SYR'),
      Type.Literal('TCA'),
      Type.Literal('TCD'),
      Type.Literal('TGO'),
      Type.Literal('THA'),
      Type.Literal('TJK'),
      Type.Literal('TKL'),
      Type.Literal('TKM'),
      Type.Literal('TLS'),
      Type.Literal('TON'),
      Type.Literal('TTO'),
      Type.Literal('TUN'),
      Type.Literal('TUR'),
      Type.Literal('TUV'),
      Type.Literal('TWN'),
      Type.Literal('TZA'),
      Type.Literal('UGA'),
      Type.Literal('UKR'),
      Type.Literal('UMI'),
      Type.Literal('URY'),
      Type.Literal('USA'),
      Type.Literal('UZB'),
      Type.Literal('VAT'),
      Type.Literal('VCT'),
      Type.Literal('VEN'),
      Type.Literal('VGB'),
      Type.Literal('VIR'),
      Type.Literal('VNM'),
      Type.Literal('VUT'),
      Type.Literal('WLF'),
      Type.Literal('WSM'),
      Type.Literal('YEM'),
      Type.Literal('ZAF'),
      Type.Literal('ZMB'),
      Type.Literal('ZWE'),
    ]),
    Type.Union([
      Type.Literal('AF'),
      Type.Literal('AX'),
      Type.Literal('AL'),
      Type.Literal('DZ'),
      Type.Literal('AS'),
      Type.Literal('AD'),
      Type.Literal('AO'),
      Type.Literal('AI'),
      Type.Literal('AQ'),
      Type.Literal('AG'),
      Type.Literal('AR'),
      Type.Literal('AM'),
      Type.Literal('AW'),
      Type.Literal('AU'),
      Type.Literal('AT'),
      Type.Literal('AZ'),
      Type.Literal('BS'),
      Type.Literal('BH'),
      Type.Literal('BD'),
      Type.Literal('BB'),
      Type.Literal('BY'),
      Type.Literal('BE'),
      Type.Literal('BZ'),
      Type.Literal('BJ'),
      Type.Literal('BM'),
      Type.Literal('BT'),
      Type.Literal('BO'),
      Type.Literal('BA'),
      Type.Literal('BW'),
      Type.Literal('BV'),
      Type.Literal('BR'),
      Type.Literal('IO'),
      Type.Literal('BN'),
      Type.Literal('BG'),
      Type.Literal('BF'),
      Type.Literal('BI'),
      Type.Literal('KH'),
      Type.Literal('CM'),
      Type.Literal('CA'),
      Type.Literal('CV'),
      Type.Literal('KY'),
      Type.Literal('CF'),
      Type.Literal('TD'),
      Type.Literal('CL'),
      Type.Literal('CN'),
      Type.Literal('CX'),
      Type.Literal('CC'),
      Type.Literal('CO'),
      Type.Literal('KM'),
      Type.Literal('CG'),
      Type.Literal('CD'),
      Type.Literal('CK'),
      Type.Literal('CR'),
      Type.Literal('CI'),
      Type.Literal('HR'),
      Type.Literal('CU'),
      Type.Literal('CY'),
      Type.Literal('CZ'),
      Type.Literal('DK'),
      Type.Literal('DJ'),
      Type.Literal('DM'),
      Type.Literal('DO'),
      Type.Literal('EC'),
      Type.Literal('EG'),
      Type.Literal('SV'),
      Type.Literal('GQ'),
      Type.Literal('ER'),
      Type.Literal('EE'),
      Type.Literal('ET'),
      Type.Literal('FK'),
      Type.Literal('FO'),
      Type.Literal('FJ'),
      Type.Literal('FI'),
      Type.Literal('FR'),
      Type.Literal('GF'),
      Type.Literal('PF'),
      Type.Literal('TF'),
      Type.Literal('GA'),
      Type.Literal('GM'),
      Type.Literal('GE'),
      Type.Literal('DE'),
      Type.Literal('GH'),
      Type.Literal('GI'),
      Type.Literal('GR'),
      Type.Literal('GL'),
      Type.Literal('GD'),
      Type.Literal('GP'),
      Type.Literal('GU'),
      Type.Literal('GT'),
      Type.Literal('GG'),
      Type.Literal('GN'),
      Type.Literal('GW'),
      Type.Literal('GY'),
      Type.Literal('HT'),
      Type.Literal('HM'),
      Type.Literal('VA'),
      Type.Literal('HN'),
      Type.Literal('HK'),
      Type.Literal('HU'),
      Type.Literal('IS'),
      Type.Literal('IN'),
      Type.Literal('ID'),
      Type.Literal('IR'),
      Type.Literal('IQ'),
      Type.Literal('IE'),
      Type.Literal('IM'),
      Type.Literal('IL'),
      Type.Literal('IT'),
      Type.Literal('JM'),
      Type.Literal('JP'),
      Type.Literal('JE'),
      Type.Literal('JO'),
      Type.Literal('KZ'),
      Type.Literal('KE'),
      Type.Literal('KI'),
      Type.Literal('KR'),
      Type.Literal('KW'),
      Type.Literal('KG'),
      Type.Literal('LA'),
      Type.Literal('LV'),
      Type.Literal('LB'),
      Type.Literal('LS'),
      Type.Literal('LR'),
      Type.Literal('LY'),
      Type.Literal('LI'),
      Type.Literal('LT'),
      Type.Literal('LU'),
      Type.Literal('MO'),
      Type.Literal('MK'),
      Type.Literal('MG'),
      Type.Literal('MW'),
      Type.Literal('MY'),
      Type.Literal('MV'),
      Type.Literal('ML'),
      Type.Literal('MT'),
      Type.Literal('MH'),
      Type.Literal('MQ'),
      Type.Literal('MR'),
      Type.Literal('MU'),
      Type.Literal('YT'),
      Type.Literal('MX'),
      Type.Literal('FM'),
      Type.Literal('MD'),
      Type.Literal('MC'),
      Type.Literal('MN'),
      Type.Literal('ME'),
      Type.Literal('MS'),
      Type.Literal('MA'),
      Type.Literal('MZ'),
      Type.Literal('MM'),
      Type.Literal('NA'),
      Type.Literal('NR'),
      Type.Literal('NP'),
      Type.Literal('NL'),
      Type.Literal('AN'),
      Type.Literal('NC'),
      Type.Literal('NZ'),
      Type.Literal('NI'),
      Type.Literal('NE'),
      Type.Literal('NG'),
      Type.Literal('NU'),
      Type.Literal('NF'),
      Type.Literal('MP'),
      Type.Literal('NO'),
      Type.Literal('OM'),
      Type.Literal('PK'),
      Type.Literal('PW'),
      Type.Literal('PS'),
      Type.Literal('PA'),
      Type.Literal('PG'),
      Type.Literal('PY'),
      Type.Literal('PE'),
      Type.Literal('PH'),
      Type.Literal('PN'),
      Type.Literal('PL'),
      Type.Literal('PT'),
      Type.Literal('PR'),
      Type.Literal('QA'),
      Type.Literal('RE'),
      Type.Literal('RO'),
      Type.Literal('RU'),
      Type.Literal('RW'),
      Type.Literal('BL'),
      Type.Literal('SH'),
      Type.Literal('KN'),
      Type.Literal('LC'),
      Type.Literal('MF'),
      Type.Literal('PM'),
      Type.Literal('VC'),
      Type.Literal('WS'),
      Type.Literal('SM'),
      Type.Literal('ST'),
      Type.Literal('SA'),
      Type.Literal('SN'),
      Type.Literal('RS'),
      Type.Literal('SC'),
      Type.Literal('SL'),
      Type.Literal('SG'),
      Type.Literal('SK'),
      Type.Literal('SI'),
      Type.Literal('SB'),
      Type.Literal('SO'),
      Type.Literal('ZA'),
      Type.Literal('GS'),
      Type.Literal('ES'),
      Type.Literal('LK'),
      Type.Literal('SD'),
      Type.Literal('SR'),
      Type.Literal('SJ'),
      Type.Literal('SZ'),
      Type.Literal('SE'),
      Type.Literal('CH'),
      Type.Literal('SY'),
      Type.Literal('TW'),
      Type.Literal('TJ'),
      Type.Literal('TZ'),
      Type.Literal('TH'),
      Type.Literal('TL'),
      Type.Literal('TG'),
      Type.Literal('TK'),
      Type.Literal('TO'),
      Type.Literal('TT'),
      Type.Literal('TN'),
      Type.Literal('TR'),
      Type.Literal('TM'),
      Type.Literal('TC'),
      Type.Literal('TV'),
      Type.Literal('UG'),
      Type.Literal('UA'),
      Type.Literal('AE'),
      Type.Literal('GB'),
      Type.Literal('US'),
      Type.Literal('UM'),
      Type.Literal('UY'),
      Type.Literal('UZ'),
      Type.Literal('VU'),
      Type.Literal('VE'),
      Type.Literal('VN'),
      Type.Literal('VG'),
      Type.Literal('VI'),
      Type.Literal('WF'),
      Type.Literal('EH'),
      Type.Literal('YE'),
      Type.Literal('ZM'),
      Type.Literal('ZW'),
    ]),
  ],
  {
    ref: 'ISOCountryCode',
    description: 'A valid ISO 3166-1 Alpha-2 or ISO 3166-1 Alpha-3 code.',
    examples: ['USA'],
  },
)

export type ISOCountryCode = Static<typeof ISOCountryCodeSchema>

export const ImageCreateRequestSchema = Type.Object(
  {
    base64_image: Type.String({
      description:
        'A Base 64 encoded jpeg or png; images can be no larger than 10mb and can be no larger than 10,000 pixels in width or height',
    }),
  },
  {
    ref: 'ImageCreateRequest',
    description: 'Request to upload an image',
    examples: [
      {
        base64_image:
          'R0lGODlhgACAAPcAAEwiBLyaLOzNUNmWFNjOrNSuN7x6PPzqeOTMgfKSDMyuTPzwsdi2dHwuBPzbVu',
      },
    ],
  },
)

export type ImageCreateRequest = Static<typeof ImageCreateRequestSchema>

export const ImageCreateResponseSchema = Type.Object(
  { id: Type.String() },
  {
    ref: 'ImageCreateResponse',
    description: 'Image upload information',
    examples: [{ id: 'Udb14e1c3540bdbf82b4b3fe12d3a44f2' }],
  },
)

export type ImageCreateResponse = Static<typeof ImageCreateResponseSchema>

export const ImageDataListSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ImageSchema, { description: 'Images' })),
    errors: Type.Optional(
      Type.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: Type.Optional(Type.String({ description: 'Server-generated message, if any' })),
    page: Type.Optional(Type.Integer({ description: 'Current page that is returned' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
    total_count: Type.Optional(
      Type.Integer({ description: 'Total count of all results across all pages' }),
    ),
  },
  {
    ref: 'ImageDataList',
    description: 'List of images',
    examples: [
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
  },
)

export type ImageDataList = Static<typeof ImageDataListSchema>

export const InstrumentSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The id of the instrument' })),
    name: Type.Optional(Type.String({ description: 'Name of the instrument' })),
    previews: Type.Optional(
      Type.Array(PreviewSchema, { description: 'Preview of the instrument' }),
    ),
    tags: Type.Optional(Type.Array(Type.String(), { description: 'List of tags' })),
  },
  {
    ref: 'Instrument',
    description: 'Information about an musical instrument',
    examples: [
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
  },
)

export type Instrument = Static<typeof InstrumentSchema>

export const InstrumentListSchema = Type.Object(
  { data: Type.Array(Type.String(), { description: 'List of instruments' }) },
  {
    ref: 'InstrumentList',
    additionalProperties: false,
    description: 'List of instruments',
    examples: [{ data: ['Orchestra', 'Organ', 'Oud', 'Pads', 'Electric Guitar'] }],
  },
)

export type InstrumentList = Static<typeof InstrumentListSchema>

export const InstrumentsListResultSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(InstrumentSchema, { description: 'List of instrumnets' })),
    page: Type.Optional(Type.Integer({ description: 'Current page that is returned' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
  },
  {
    ref: 'InstrumentsListResult',
    description: 'Image search results',
    examples: [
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
  },
)

export type InstrumentsListResult = Static<typeof InstrumentsListResultSchema>

export const KeywordDataListSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(Type.String(), { description: 'Keywords' })),
    errors: Type.Optional(
      Type.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: Type.Optional(Type.String({ description: 'Server-generated message, if any' })),
  },
  {
    ref: 'KeywordDataList',
    description: 'List of keywords',
    examples: [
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
  },
)

export type KeywordDataList = Static<typeof KeywordDataListSchema>

export const LicenseAudioSchema = Type.Object(
  {
    audio_id: Type.String({ description: 'ID of the track being licensed' }),
    license: Type.Optional(
      Type.Union(
        [
          Type.Literal('audio_platform'),
          Type.Literal('premier_music_basic'),
          Type.Literal('premier_music_extended'),
          Type.Literal('premier_music_pro'),
          Type.Literal('premier_music_comp'),
          Type.Literal('asset_all_music'),
        ],
        { description: 'Type of license' },
      ),
    ),
    search_id: Type.Optional(
      Type.String({ description: 'ID of the search that led to this licensing event' }),
    ),
  },
  {
    ref: 'LicenseAudio',
    description: 'An audio track in a licensing request',
    examples: [{ audio_id: '123456789', license: 'audio_platform', search_id: '987654321' }],
  },
)

export type LicenseAudio = Static<typeof LicenseAudioSchema>

export const LicenseAudioRequestSchema = Type.Object(
  {
    audio: Type.Array(LicenseAudioSchema, {
      maxItems: 50,
      description: 'List of audio tracks to license',
    }),
  },
  {
    ref: 'LicenseAudioRequest',
    description: 'Audio license request data',
    examples: [
      {
        audio: [
          { audio_id: '591623', license: 'audio_platform', metadata: { customer_id: '12345' } },
        ],
      },
    ],
  },
)

export type LicenseAudioRequest = Static<typeof LicenseAudioRequestSchema>

export const LicenseAudioResultSchema = Type.Object(
  {
    allotment_charge: Type.Optional(
      Type.Number({ description: 'Number of credits that this licensing event used' }),
    ),
    audio_id: Type.String({ description: 'ID of the track that was licensed' }),
    download: Type.Optional(AudioUrlSchema),
    error: Type.Optional(Type.String({ description: 'Error information if applicable' })),
    license_id: Type.Optional(Type.String({ description: 'ID of the license event' })),
  },
  {
    ref: 'LicenseAudioResult',
    description: 'The response to a licensing request for an audio track',
    examples: [
      {
        allotment_charge: 1,
        audio_id: '123456789',
        download: { url: 'http://download2.dev.shutterstock.com/gatekeeper/abc/original.wav' },
        license_id: 'abcdef123456789ghijklmn',
      },
    ],
  },
)

export type LicenseAudioResult = Static<typeof LicenseAudioResultSchema>

export const LicenseAudioResultDataListSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(LicenseAudioResultSchema, { description: 'License results' })),
    errors: Type.Optional(
      Type.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: Type.Optional(Type.String({ description: 'Server-generated message, if any' })),
    page: Type.Optional(Type.Integer({ description: 'Current page that is returned' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
    total_count: Type.Optional(
      Type.Integer({ description: 'Total count of all results across all pages' }),
    ),
  },
  {
    ref: 'LicenseAudioResultDataList',
    description: 'List of audio license results',
    examples: [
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
  },
)

export type LicenseAudioResultDataList = Static<typeof LicenseAudioResultDataListSchema>

export const LicenseRequestMetadataSchema = Type.Object(
  {},
  {
    ref: 'LicenseRequestMetadata',
    maxProperties: 4,
    description:
      'Additional information for license requests for enterprise accounts and API subscriptions, 4 fields maximum; which fields are required is set by the account holder',
    examples: [
      { customer_id: '12345', geo_location: 'US', number_viewed: '15', search_term: 'dog' },
    ],
  },
)

export type LicenseRequestMetadata = Static<typeof LicenseRequestMetadataSchema>

export const LicenseEditorialContentSchema = Type.Object(
  {
    editorial_id: Type.String({ description: 'Editorial ID' }),
    license: Type.String({ description: 'License agreement to use for licensing' }),
    metadata: Type.Optional(LicenseRequestMetadataSchema),
    size: Type.Optional(
      Type.Union([Type.Literal('small'), Type.Literal('medium'), Type.Literal('original')], {
        description: 'Asset size to download',
        default: 'original',
      }),
    ),
  },
  {
    ref: 'LicenseEditorialContent',
    description: 'Individual editorial content to license',
    examples: [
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
)

export type LicenseEditorialContent = Static<typeof LicenseEditorialContentSchema>

export const LicenseEditorialContentRequestSchema = Type.Object(
  {
    country: ISOCountryCodeSchema,
    editorial: Type.Array(LicenseEditorialContentSchema, {
      description: 'Editorial content to license',
    }),
  },
  {
    ref: 'LicenseEditorialContentRequest',
    description: 'License editorial content request',
    examples: [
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
  },
)

export type LicenseEditorialContentRequest = Static<typeof LicenseEditorialContentRequestSchema>

export const UrlSchema = Type.Object(
  {
    url: Type.String({
      description: 'URL that can be used to download the unwatermarked, licensed asset',
    }),
  },
  {
    ref: 'Url',
    description: 'URL object',
    examples: [
      {
        url: 'https://download.shutterstock.com/gatekeeper/[random-characters]/shutterstock_59656357.jpg',
      },
    ],
  },
)

export type Url = Static<typeof UrlSchema>

export const LicenseEditorialContentResultSchema = Type.Object(
  {
    allotment_charge: Type.Optional(
      Type.Integer({
        description: 'For pre-paid plans, how many credits were used for the item license',
      }),
    ),
    download: Type.Optional(UrlSchema),
    editorial_id: Type.String({ description: 'Editorial ID' }),
    error: Type.Optional(Type.String()),
  },
  {
    ref: 'LicenseEditorialContentResult',
    description: 'The response to a licensing request for editorial content',
    examples: [
      {
        allotment_charge: 1,
        download: {
          url: 'https://s3-eu-west-1.amazonaws.com/api-downloads.rexfeatures.com/[random-characters].jpg?Expires=1524717323',
        },
        editorial_id: '69656358',
      },
    ],
  },
)

export type LicenseEditorialContentResult = Static<typeof LicenseEditorialContentResultSchema>

export const LicenseEditorialContentResultsSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(LicenseEditorialContentResultSchema, { description: 'License results' }),
    ),
    errors: Type.Optional(
      Type.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: Type.Optional(Type.String({ description: 'Optional error message' })),
    page: Type.Optional(Type.Integer({ description: 'Current page of the response' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
    total_count: Type.Optional(Type.Integer({ description: 'Total count of all results' })),
  },
  {
    ref: 'LicenseEditorialContentResults',
    description: 'List of editorial license results',
    examples: [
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
  },
)

export type LicenseEditorialContentResults = Static<typeof LicenseEditorialContentResultsSchema>

export const LicenseEditorialVideoContentSchema = Type.Object(
  {
    editorial_id: Type.String({ description: 'Editorial ID' }),
    license: Type.Union(
      [
        Type.Literal('premier_editorial_video_digital_only'),
        Type.Literal('premier_editorial_video_all_media'),
        Type.Literal('premier_editorial_video_all_media_single_territory'),
        Type.Literal('premier_editorial_video_comp'),
      ],
      { description: 'License agreement to use for licensing' },
    ),
    metadata: Type.Optional(LicenseRequestMetadataSchema),
    size: Type.Optional(
      Type.Literal('original', { description: 'Asset size to download', default: 'original' }),
    ),
  },
  {
    ref: 'LicenseEditorialVideoContent',
    description: 'Individual editorial video content to license',
    examples: [
      {
        editorial_id: '10679854a',
        license: 'premier_editorial_video_digital_only',
        metadata: { purchase_order: '12345' },
        size: 'original',
      },
    ],
  },
)

export type LicenseEditorialVideoContent = Static<typeof LicenseEditorialVideoContentSchema>

export const LicenseEditorialVideoContentRequestSchema = Type.Object(
  {
    country: ISOCountryCodeSchema,
    editorial: Type.Array(LicenseEditorialVideoContentSchema, {
      description: 'Editorial content to license',
    }),
  },
  {
    ref: 'LicenseEditorialVideoContentRequest',
    description: 'License editorial video content request',
    examples: [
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
  },
)

export type LicenseEditorialVideoContentRequest = Static<
  typeof LicenseEditorialVideoContentRequestSchema
>

export const LicenseFormatSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Description of the license' })),
    format: Type.Optional(
      Type.String({
        description: 'Format or extension of the media, such as mpeg for videos or jpeg for images',
      }),
    ),
    media_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('image'),
          Type.Literal('video'),
          Type.Literal('audio'),
          Type.Literal('editorial'),
        ],
        { description: 'Media type of the license' },
      ),
    ),
    min_resolution: Type.Optional(
      Type.Integer({ description: 'Width of the media, in pixels, allowed by this license' }),
    ),
    size: Type.Optional(
      Type.String({
        description:
          'Keyword that details the size of the media, such as hd or sd for video, huge or vector for images',
      }),
    ),
  },
  {
    ref: 'LicenseFormat',
    description: 'Description of a license',
    examples: [
      {
        description: 'Med',
        format: 'jpg',
        media_type: 'image',
        min_resolution: 1000,
        size: 'medium',
      },
    ],
  },
)

export type LicenseFormat = Static<typeof LicenseFormatSchema>

export const LicenseImageSchema = Type.Object(
  {
    auth_cookie: Type.Optional(CookieSchema),
    custom_dimensions: Type.Optional(CustomSizeDimensionsSchema),
    editorial_acknowledgement: Type.Optional(
      Type.Boolean({ description: 'Set to true to acknowledge the editorial agreement' }),
    ),
    format: Type.Optional(
      Type.Literal('jpg', { description: '(Deprecated) Image format to download', default: 'jpg' }),
    ),
    image_id: Type.String({ description: 'Image ID' }),
    metadata: Type.Optional(LicenseRequestMetadataSchema),
    price: Type.Optional(
      Type.Number({
        description:
          'For revenue-sharing transactions, the final cost to the end customer as a floating-point number in the transaction currency, such as 12.34',
      }),
    ),
    search_id: Type.Optional(
      Type.String({ description: 'ID of the search that led to this licensing transaction' }),
    ),
    show_modal: Type.Optional(Type.Boolean({ description: '(Deprecated)', deprecated: true })),
    size: Type.Optional(
      Type.Union(
        [
          Type.Literal('small'),
          Type.Literal('medium'),
          Type.Literal('huge'),
          Type.Literal('custom'),
        ],
        { description: 'Image size to download' },
      ),
    ),
    subscription_id: Type.Optional(
      Type.String({ description: 'ID of the subscription to use for the download.' }),
    ),
    verification_code: Type.Optional(
      Type.String({ description: '(Deprecated)', deprecated: true }),
    ),
  },
  {
    ref: 'LicenseImage',
    description: 'Data required to license an image',
    examples: [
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
)

export type LicenseImage = Static<typeof LicenseImageSchema>

export const LicenseImageVectorSchema = Type.Object(
  {
    auth_cookie: Type.Optional(CookieSchema),
    editorial_acknowledgement: Type.Optional(
      Type.Boolean({ description: 'Set to true to acknowledge the editorial agreement' }),
    ),
    format: Type.Optional(
      Type.Literal('eps', { description: '(Deprecated) Image format to download', default: 'eps' }),
    ),
    image_id: Type.String({ description: 'Image ID' }),
    metadata: Type.Optional(LicenseRequestMetadataSchema),
    price: Type.Optional(
      Type.Number({
        description:
          'For revenue-sharing transactions, the final cost to the end customer as a floating-point number in the transaction currency, such as 12.34',
      }),
    ),
    search_id: Type.Optional(
      Type.String({ description: 'ID of the search that led to this licensing transaction' }),
    ),
    show_modal: Type.Optional(Type.Boolean({ description: '(Deprecated)', deprecated: true })),
    size: Type.Optional(Type.Literal('vector', { description: 'Image size to download' })),
    subscription_id: Type.Optional(
      Type.String({ description: 'ID of the subscription to use for the download.' }),
    ),
    verification_code: Type.Optional(
      Type.String({ description: '(Deprecated)', deprecated: true }),
    ),
  },
  {
    ref: 'LicenseImageVector',
    description: 'Data required to license an image',
    examples: [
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
  },
)

export type LicenseImageVector = Static<typeof LicenseImageVectorSchema>

export const LicenseImageRequestSchema = Type.Object(
  {
    images: Type.Array(Type.Union([LicenseImageSchema, LicenseImageVectorSchema]), {
      maxItems: 50,
      description: 'Images to create licenses for',
    }),
  },
  {
    ref: 'LicenseImageRequest',
    description: 'Image license request data',
    examples: [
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
  },
)

export type LicenseImageRequest = Static<typeof LicenseImageRequestSchema>

export const PriceSchema = Type.Object(
  {
    local_amount: Type.Optional(
      Type.Number({
        description:
          'Floating-point amount of the calculated rev-share price in the currency local_currency',
      }),
    ),
    local_currency: Type.Optional(
      Type.String({ description: 'Currency of the rev-share price that was calculated' }),
    ),
  },
  {
    ref: 'Price',
    description: 'Price',
    examples: [{ local_amount: 12.34, local_currency: 'EUR' }],
  },
)

export type Price = Static<typeof PriceSchema>

export const LicenseImageResultSchema = Type.Object(
  {
    allotment_charge: Type.Optional(
      Type.Integer({ description: 'Number of credits that this licensing event used' }),
    ),
    download: Type.Optional(UrlSchema),
    error: Type.Optional(
      Type.String({ description: 'Error message, appears only if there was an error' }),
    ),
    image_id: Type.String({ description: 'Image ID that was licensed' }),
    license_id: Type.Optional(Type.String({ description: 'ID of the license event' })),
    price: Type.Optional(PriceSchema),
  },
  {
    ref: 'LicenseImageResult',
    description: 'The response to a licensing request for an image',
    examples: [
      {
        allotment_charge: 1,
        download: {
          url: 'https://download.shutterstock.com/gatekeeper/[random-characters]/shutterstock_59656357.jpg',
        },
        image_id: '59656357',
        price: { local_amount: 12.34, local_currency: 'EUR' },
      },
    ],
  },
)

export type LicenseImageResult = Static<typeof LicenseImageResultSchema>

export const LicenseImageResultDataListSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(LicenseImageResultSchema, { description: 'License results' })),
    errors: Type.Optional(
      Type.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: Type.Optional(Type.String({ description: 'Server-generated message, if any' })),
    page: Type.Optional(Type.Integer({ description: 'Current page that is returned' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
    total_count: Type.Optional(
      Type.Integer({ description: 'Total count of all results across all pages' }),
    ),
  },
  {
    ref: 'LicenseImageResultDataList',
    description: 'List of information about licensed images',
    examples: [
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
  },
)

export type LicenseImageResultDataList = Static<typeof LicenseImageResultDataListSchema>

export const LicenseSFXSchema = Type.Object(
  {
    audio_layout: Type.Optional(
      Type.Union([Type.Literal('ambisonic'), Type.Literal('5.1'), Type.Literal('stereo')]),
    ),
    format: Type.Optional(Type.Union([Type.Literal('wav'), Type.Literal('mp3')])),
    search_id: Type.Optional(
      Type.String({ description: 'ID of the search that led to this licensing event' }),
    ),
    sfx_id: Type.String({ description: 'ID of the sounds effect being licensed' }),
    subscription_id: Type.String({
      description: 'ID of the subscription to use for the download.',
    }),
  },
  {
    ref: 'LicenseSFX',
    description: '',
    examples: [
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
)

export type LicenseSFX = Static<typeof LicenseSFXSchema>

export const LicenseSFXRequestSchema = Type.Object(
  { sound_effects: Type.Array(LicenseSFXSchema, { description: 'Sound effects to license for' }) },
  {
    ref: 'LicenseSFXRequest',
    description: 'License sounds effect asset request body',
    examples: [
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
  },
)

export type LicenseSFXRequest = Static<typeof LicenseSFXRequestSchema>

export const LicenseSFXResultSchema = Type.Object(
  {
    allotment_charge: Type.Optional(
      Type.Integer({ description: 'Number of credits that this licensing event used' }),
    ),
    download: Type.Optional(UrlSchema),
    error: Type.Optional(
      Type.String({ description: 'Error message, appears only if there was an error' }),
    ),
    license_id: Type.Optional(Type.String({ description: 'ID of the license event' })),
    sfx_id: Type.String({ description: 'Sound effects ID that was licensed' }),
  },
  {
    ref: 'LicenseSFXResult',
    description: 'The response to a licensing request for an sound effects',
    examples: [
      {
        allotment_charge: 1,
        download: {
          url: 'https://download.shutterstock.com/gatekeeper/[random-characters]/shutterstock_59656357.wav',
        },
        sfx_id: '59656357',
      },
    ],
  },
)

export type LicenseSFXResult = Static<typeof LicenseSFXResultSchema>

export const LicenseSFXResultDataListSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(LicenseSFXResultSchema, { description: 'Sound effects license results' }),
    ),
    errors: Type.Optional(
      Type.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: Type.Optional(Type.String({ description: 'Server-generated message, if any' })),
  },
  {
    ref: 'LicenseSFXResultDataList',
    description: 'List of information about licensed sound effects',
    examples: [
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
  },
)

export type LicenseSFXResultDataList = Static<typeof LicenseSFXResultDataListSchema>

export const LicenseVideoSchema = Type.Object(
  {
    auth_cookie: Type.Optional(CookieSchema),
    editorial_acknowledgement: Type.Optional(
      Type.Boolean({ description: 'Whether or not this item is editorial content' }),
    ),
    metadata: Type.Optional(LicenseRequestMetadataSchema),
    price: Type.Optional(
      Type.Number({
        description:
          'Retail price amount as a floating-point number in the transaction currency, such as 12.34; only for rev-share partners',
      }),
    ),
    search_id: Type.Optional(
      Type.String({ description: 'ID of the search that led to this licensing event' }),
    ),
    show_modal: Type.Optional(Type.Boolean({ description: '(Deprecated)', deprecated: true })),
    size: Type.Optional(
      Type.Union(
        [Type.Literal('web'), Type.Literal('sd'), Type.Literal('hd'), Type.Literal('4k')],
        { description: 'Size of the video being licensed' },
      ),
    ),
    subscription_id: Type.Optional(
      Type.String({ description: 'ID of the subscription used for this license' }),
    ),
    video_id: Type.String({ description: 'ID of the video being licensed' }),
  },
  {
    ref: 'LicenseVideo',
    description: 'Data required to license a video',
    examples: [{ size: 'hd', subscription_id: 's12345678', video_id: '2140697' }],
  },
)

export type LicenseVideo = Static<typeof LicenseVideoSchema>

export const LicenseVideoRequestSchema = Type.Object(
  { videos: Type.Array(LicenseVideoSchema, { maxItems: 50, description: 'Videos to license' }) },
  {
    ref: 'LicenseVideoRequest',
    description: 'List of videos to license',
    examples: [{ videos: [{ size: 'hd', subscription_id: 's12345678', video_id: '2140697' }] }],
  },
)

export type LicenseVideoRequest = Static<typeof LicenseVideoRequestSchema>

export const LicenseVideoResultSchema = Type.Object(
  {
    allotment_charge: Type.Optional(
      Type.Integer({ description: 'Number of credits that this licensing event used' }),
    ),
    download: Type.Optional(UrlSchema),
    error: Type.Optional(
      Type.String({ description: 'Potential error that occurred during licensing' }),
    ),
    license_id: Type.Optional(Type.String({ description: 'ID of the license event' })),
    price: Type.Optional(PriceSchema),
    video_id: Type.String({ description: 'ID of the video that was licensed' }),
  },
  {
    ref: 'LicenseVideoResult',
    description: 'The response to a licensing request for a video',
    examples: [
      {
        allotment_charge: 1,
        download: {
          url: 'https://download.shutterstock.com/gatekeeper/[random-characters]/shutterstock_59656357.mp4',
        },
        price: { local_amount: 12.34, local_currency: 'EUR' },
        video_id: '123456789',
      },
    ],
  },
)

export type LicenseVideoResult = Static<typeof LicenseVideoResultSchema>

export const LicenseVideoResultDataListSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(LicenseVideoResultSchema, { description: 'License results' })),
    errors: Type.Optional(
      Type.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: Type.Optional(Type.String({ description: 'Server-generated message, if any' })),
    page: Type.Optional(Type.Integer({ description: 'Current page that is returned' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
    total_count: Type.Optional(
      Type.Integer({ description: 'Total count of all results across all pages' }),
    ),
  },
  {
    ref: 'LicenseVideoResultDataList',
    description: 'List of video license results',
    examples: [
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
  },
)

export type LicenseVideoResultDataList = Static<typeof LicenseVideoResultDataListSchema>

export const MoodListSchema = Type.Object(
  { data: Type.Array(Type.String(), { description: 'List of audio moods' }) },
  {
    ref: 'MoodList',
    additionalProperties: false,
    description: 'List of audio moods',
    examples: [
      { data: ['Action / Sports', 'Adventure / Discovery', 'Aerobics / Workout', 'Aggressive'] },
    ],
  },
)

export type MoodList = Static<typeof MoodListSchema>

export const OauthAccessTokenResponseSchema = Type.Object(
  {
    access_token: Type.String({ description: 'Access token that can be used for future requests' }),
    expires_in: Type.Optional(
      Type.Integer({
        description: 'Number of seconds before token expires, only present for expiring tokens',
      }),
    ),
    refresh_token: Type.Optional(
      Type.String({
        description:
          'A refresh token that can be used to renew the access_token when it expires, only present for expiring tokens',
      }),
    ),
    token_type: Type.Optional(Type.String({ description: 'Type of token', default: 'Bearer' })),
    user_token: Type.Optional(
      Type.String({
        description: 'Metadata about the access_token, only present for expiring tokens',
      }),
    ),
  },
  {
    ref: 'OauthAccessTokenResponse',
    description: 'Access token response to client apps',
    examples: [
      {
        access_token:
          'v2/NmQwOTc0NTBiMjA5YzZkY2Q4NTkvMTA4OTg1MDk5L2N1c3RvbWVyLzIvZjB2a0RseGo4Rkt6ZjRmVWJNMm10V2VzcHh1NTBlZWJ6andUQU1NeTVYYnNFTDVWOFRJakItS2RnZTlmbEY1Y3haNWdXLUtYc2JhaXo5djk0V0p2QzZUUWZ4c2FNWm41NkdLYUgyVWlCaVUtQTNVMV9YQWpzd3lpblI3SlZEem8wSG1qQ2NzSkJlX3VQTnNXenBIdkd4SXViVi1rRGJTVENCV0g1U3U0RXRJSV9rSm5lQkl5QXlvbm5JN241UUhv',
        token_type: 'Bearer',
      },
    ],
  },
)

export type OauthAccessTokenResponse = Static<typeof OauthAccessTokenResponseSchema>

export const RecommendationSchema = Type.Object(
  { id: Type.String({ description: 'Media ID' }) },
  { ref: 'Recommendation', description: 'Media Recommendation', examples: [{ id: '123456789' }] },
)

export type Recommendation = Static<typeof RecommendationSchema>

export const RecommendationDataListSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(RecommendationSchema, { description: 'Recommended images' })),
    errors: Type.Optional(
      Type.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: Type.Optional(Type.String({ description: 'Server-generated message, if any' })),
    page: Type.Optional(Type.Integer({ description: 'Current page that is returned' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
    total_count: Type.Optional(
      Type.Integer({ description: 'Total count of all results across all pages' }),
    ),
  },
  {
    ref: 'RecommendationDataList',
    description: 'List of recommended images',
    examples: [
      {
        data: [{ id: '123456789' }, { id: '99379946' }, { id: '133918412' }],
        page: 1,
        per_page: 5,
        total_count: 12,
      },
    ],
  },
)

export type RecommendationDataList = Static<typeof RecommendationDataListSchema>

export const RedownloadImageSchema = Type.Object(
  {
    auth_cookie: Type.Optional(CookieSchema),
    show_modal: Type.Optional(Type.Boolean({ description: '(Deprecated)', deprecated: true })),
    size: Type.Optional(
      Type.Union(
        [
          Type.Literal('small'),
          Type.Literal('medium'),
          Type.Literal('huge'),
          Type.Literal('supersize'),
          Type.Literal('vector'),
        ],
        { description: 'Size of the image' },
      ),
    ),
    verification_code: Type.Optional(
      Type.String({ description: '(Deprecated)', deprecated: true }),
    ),
  },
  {
    ref: 'RedownloadImage',
    description: 'Data required to redownload an image',
    examples: [{ size: 'small' }],
  },
)

export type RedownloadImage = Static<typeof RedownloadImageSchema>

export const RedownloadVideoSchema = Type.Object(
  {
    auth_cookie: Type.Optional(CookieSchema),
    show_modal: Type.Optional(Type.Boolean({ description: '(Deprecated)', deprecated: true })),
    size: Type.Optional(
      Type.Union(
        [Type.Literal('web'), Type.Literal('sd'), Type.Literal('hd'), Type.Literal('4k')],
        { description: 'Size of the video' },
      ),
    ),
    verification_code: Type.Optional(
      Type.String({ description: '(Deprecated)', deprecated: true }),
    ),
  },
  {
    ref: 'RedownloadVideo',
    description: 'Data required to redownload a video',
    examples: [{ size: 'web' }],
  },
)

export type RedownloadVideo = Static<typeof RedownloadVideoSchema>

export const RemoveCatalogCollectionItemSchema = Type.Object(
  { id: Type.String() },
  { ref: 'RemoveCatalogCollectionItem', examples: [{ id: '123' }] },
)

export type RemoveCatalogCollectionItem = Static<typeof RemoveCatalogCollectionItemSchema>

export const RemoveCatalogCollectionItemsSchema = Type.Object(
  { items: Type.Array(RemoveCatalogCollectionItemSchema, { minItems: 1, maxItems: 50 }) },
  { ref: 'RemoveCatalogCollectionItems', examples: [{ items: [{ id: '123' }] }] },
)

export type RemoveCatalogCollectionItems = Static<typeof RemoveCatalogCollectionItemsSchema>

export const SFXAssetDetailsSchema = Type.Object(
  {
    file_size: Type.Optional(Type.Integer({ description: 'File size of the sound effect' })),
    url: Type.Optional(Type.String({ description: 'URL the sound effect is available at' })),
  },
  {
    ref: 'SFXAssetDetails',
    description: 'Information about a file that is part of an sound effect asset',
    examples: [
      {
        file_size: 123,
        url: 'https://cdn.shutterstock.com/shutterstock/sfx/11222/preview_ecom_ster/hand-throw-catch-cellphone.mp3',
      },
    ],
  },
)

export type SFXAssetDetails = Static<typeof SFXAssetDetailsSchema>

export const SFXAssetsSchema = Type.Object(
  {
    preview_mp3: Type.Optional(SFXAssetDetailsSchema),
    waveform: Type.Optional(SFXAssetDetailsSchema),
  },
  {
    ref: 'SFXAssets',
    description: 'Files that are available as part of an sound effect asset',
    examples: [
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
  },
)

export type SFXAssets = Static<typeof SFXAssetsSchema>

export const SFXSchema = Type.Object(
  {
    added_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Date this sound effect was added to the Shutterstock library',
      }),
    ),
    affiliate_url: Type.Optional(
      Type.String({
        description: 'Affiliate referral link; appears only for registered affiliate partners',
      }),
    ),
    artist: Type.Optional(Type.String({ description: 'Artist of the sound effect' })),
    assets: Type.Optional(SFXAssetsSchema),
    contributor: ContributorSchema,
    description: Type.Optional(Type.String({ description: 'Description of this sound effect' })),
    duration: Type.Optional(
      Type.Number({ description: 'Duration of this sound effect in seconds' }),
    ),
    id: Type.String({ description: 'Shutterstock ID of this sound effect' }),
    keywords: Type.Optional(
      Type.Array(Type.String({ description: 'Keyword for this track' }), {
        description: 'List of all keywords for this sound effect',
      }),
    ),
    media_type: Type.String({ description: 'Media type of this track; should always be "sfx"' }),
    releases: Type.Optional(
      Type.Array(Type.String({ description: 'Release of this sound effect' }), {
        description: 'List of all releases of this sound effect',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of this sound effect' })),
    updated_time: Type.Optional(
      Type.String({ format: 'date-time', description: 'Time this sound effect was last updated' }),
    ),
    url: Type.Optional(Type.String({ description: '' })),
  },
  {
    ref: 'SFX',
    description: 'SFX metadata',
    examples: [{ contributor: { id: '1234' }, id: '123', media_type: 'sfx' }],
  },
)

export type SFX = Static<typeof SFXSchema>

export const SFXDataListSchema = Type.Object(
  { data: Type.Optional(Type.Array(SFXSchema, { description: 'Sound Effects' })) },
  {
    ref: 'SFXDataList',
    description: 'List of sound effects',
    examples: [{ data: [{ contributor: { id: '1234' }, id: '123', media_type: 'sfx' }] }],
  },
)

export type SFXDataList = Static<typeof SFXDataListSchema>

export const SFXSearchResultsSchema = Type.Object(
  {
    data: Type.Array(SFXSchema, { description: 'List of tracks' }),
    message: Type.Optional(Type.String({ description: 'Server-generated message, if any' })),
    page: Type.Optional(Type.Integer({ description: 'Current page that is returned' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
    search_id: Type.String({ description: 'ID of the search' }),
    total_count: Type.Integer({ description: 'Total count of all results across all pages' }),
  },
  {
    ref: 'SFXSearchResults',
    description: 'Sound effects search results',
    examples: [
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
  },
)

export type SFXSearchResults = Static<typeof SFXSearchResultsSchema>

export const SearchEntitiesRequestSchema = Type.Object(
  {
    text: Type.String({
      minLength: 1,
      maxLength: 100000,
      description: 'Plain text to extract keywords from',
    }),
  },
  {
    ref: 'SearchEntitiesRequest',
    description: 'Search entity request data',
    examples: [{ text: 'Planting flowers is a great way to make springtime more beautiful.' }],
  },
)

export type SearchEntitiesRequest = Static<typeof SearchEntitiesRequestSchema>

export const SearchEntitiesResponseSchema = Type.Object(
  {
    keywords: Type.Optional(
      Type.Array(Type.String(), { description: 'The top keywords from the submitted text' }),
    ),
  },
  {
    ref: 'SearchEntitiesResponse',
    description: 'The response to a request for keyword analysis',
    examples: [{ keywords: ['planting', 'flowers', 'springtime', 'beautiful'] }],
  },
)

export type SearchEntitiesResponse = Static<typeof SearchEntitiesResponseSchema>

export const SfxUrlSchema = Type.Object(
  {
    url: Type.String({
      description: 'URL that can be used to download the unwatermarked, licensed asset',
    }),
  },
  {
    ref: 'SfxUrl',
    description: 'Sound effect license URL object',
    examples: [{ $ref: '#/components/schemas/Url/example' }],
  },
)

export type SfxUrl = Static<typeof SfxUrlSchema>

export const SubscriptionMetadataSchema = Type.Object(
  {},
  {
    ref: 'SubscriptionMetadata',
    description: 'Subscription metadata; different for each customer',
    examples: [
      {
        client: { is_required: false, name: 'purchase_order' },
        job: { is_required: true, name: 'client_name' },
        other: { is_required: false, name: 'custom_value' },
      },
    ],
  },
)

export type SubscriptionMetadata = Static<typeof SubscriptionMetadataSchema>

export const SubscriptionSchema = Type.Object(
  {
    allotment: Type.Optional(AllotmentSchema),
    asset_type: Type.Optional(
      Type.String({
        description:
          'Identifier for the type of assets associated with this subscription (images, videos, audio, editorial)',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of the subscription' })),
    expiration_time: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date the subscription ends' }),
    ),
    formats: Type.Optional(
      Type.Array(LicenseFormatSchema, {
        description: 'List of formats that are licensable for the subscription',
      }),
    ),
    id: Type.String({ description: 'Unique internal identifier for the subscription' }),
    license: Type.Optional(
      Type.String({ description: 'Internal identifier for the type of subscription' }),
    ),
    metadata: Type.Optional(SubscriptionMetadataSchema),
    price_per_download: Type.Optional(PriceSchema),
  },
  {
    ref: 'Subscription',
    description: 'Subscription information',
    examples: [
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
  },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const SubscriptionDataListSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(SubscriptionSchema, { description: 'Subscriptions retrieved from this user' }),
    ),
    errors: Type.Optional(
      Type.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: Type.Optional(Type.String({ description: 'Optional error message' })),
    page: Type.Optional(Type.Integer({ description: 'Current page that is being queried' })),
    per_page: Type.Optional(
      Type.Integer({ description: 'Amount of subscriptions to show per page' }),
    ),
    total_count: Type.Optional(
      Type.Integer({ description: 'Total number of subscriptions for this user' }),
    ),
  },
  {
    ref: 'SubscriptionDataList',
    description: 'List of subscriptions',
    examples: [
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
  },
)

export type SubscriptionDataList = Static<typeof SubscriptionDataListSchema>

export const SuggestionsSchema = Type.Object(
  { data: Type.Optional(Type.Array(Type.String(), { description: 'Search suggestions' })) },
  {
    ref: 'Suggestions',
    description: 'List of search suggestions',
    examples: [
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
  },
)

export type Suggestions = Static<typeof SuggestionsSchema>

export const TestEchoSchema = Type.Object(
  { text: Type.Optional(Type.String()) },
  {
    ref: 'TestEcho',
    description: 'Text to echo in the response',
    examples: [{ text: 'Test string' }],
  },
)

export type TestEcho = Static<typeof TestEchoSchema>

export const TestValidateHeaderSchema = Type.Object(
  {
    'user-agent': Type.Optional(
      Type.String({ description: 'User agent to expect in the response' }),
    ),
  },
  {
    ref: 'TestValidateHeader',
    description: 'Validation results',
    examples: [
      {
        'user-agent':
          'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/51.0.2704.103 Safari/537.36',
      },
    ],
  },
)

export type TestValidateHeader = Static<typeof TestValidateHeaderSchema>

export const TestValidateQuerySchema = Type.Object(
  {
    id: Type.Integer({ description: 'Integer ID that was passed in the request' }),
    tag: Type.Optional(
      Type.Array(Type.String(), { description: 'List of tags that were passed in the request' }),
    ),
  },
  {
    ref: 'TestValidateQuery',
    description: 'Validation results',
    examples: [{ id: 123456, tag: ['string'] }],
  },
)

export type TestValidateQuery = Static<typeof TestValidateQuerySchema>

export const TestValidateSchema = Type.Object(
  {
    header: Type.Optional(TestValidateHeaderSchema),
    query: Type.Optional(TestValidateQuerySchema),
  },
  {
    ref: 'TestValidate',
    description: 'Validation results',
    examples: [
      {
        header: {
          'user-agent':
            'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/51.0.2704.103 Safari/537.36',
        },
        query: { id: 123456, tag: ['Test string'] },
      },
    ],
  },
)

export type TestValidate = Static<typeof TestValidateSchema>

export const UpdateCatalogCollectionSchema = Type.Object(
  {
    cover_asset: Type.Optional(Type.Object({ id: Type.String() })),
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 100000 })),
    visibility: Type.Optional(Type.Union([Type.Literal('private'), Type.Literal('public')])),
  },
  {
    ref: 'UpdateCatalogCollection',
    examples: [{ cover_asset: { id: '123' }, name: 'My Collection', visibility: 'public' }],
  },
)

export type UpdateCatalogCollection = Static<typeof UpdateCatalogCollectionSchema>

export const UpdatedMediaSchema = Type.Object(
  {
    id: Type.String({ description: 'ID of the media' }),
    updated_time: Type.String({
      format: 'date-time',
      description: 'Date that the media was updated',
    }),
    updates: Type.Array(Type.String(), {
      description: 'Types of updates that were made to the piece of media',
    }),
  },
  {
    ref: 'UpdatedMedia',
    description: 'Information about a piece of updated media',
    examples: [
      { id: '123456789', updated_time: '2020-05-29T12:10:22-05:00', updates: ['addition', 'edit'] },
    ],
  },
)

export type UpdatedMedia = Static<typeof UpdatedMediaSchema>

export const UpdatedMediaDataListSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UpdatedMediaSchema, { description: 'Updated media items' })),
    errors: Type.Optional(
      Type.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: Type.Optional(Type.String({ description: 'Server-generated message, if any' })),
    page: Type.Optional(Type.Integer({ description: 'Current page that is returned' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
    total_count: Type.Optional(
      Type.Integer({ description: 'Total count of all results across all pages' }),
    ),
  },
  {
    ref: 'UpdatedMediaDataList',
    description: 'List of updated media',
    examples: [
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
  },
)

export type UpdatedMediaDataList = Static<typeof UpdatedMediaDataListSchema>

export const UrlsSchema = Type.Object(
  { urls: Type.Array(Type.String(), { description: 'URLs' }) },
  { ref: 'Urls', description: 'List of URLs', examples: [{ urls: ['string'] }] },
)

export type Urls = Static<typeof UrlsSchema>

export const UserDetailsSchema = Type.Object(
  {
    contributor_id: Type.Optional(
      Type.String({ description: 'Unique internal identifier of the user, as a contributor' }),
    ),
    customer_id: Type.Optional(
      Type.String({ description: 'Unique internal identifier of the user, as a purchaser' }),
    ),
    email: Type.Optional(Type.String({ description: 'Email address of the user' })),
    first_name: Type.Optional(Type.String({ description: 'First name of the user' })),
    full_name: Type.Optional(
      Type.String({ description: 'Full name including first, middle, and last name of the user' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Unique internal identifier for the user, not tied to contributor or purchasing customer',
      }),
    ),
    is_premier: Type.Optional(
      Type.Boolean({
        description: 'True if the user has access to the Premier collection, false otherwise',
      }),
    ),
    is_premier_parent: Type.Optional(
      Type.Boolean({
        description:
          'True if the user has access to the Premier collection and also has child users',
      }),
    ),
    language: Type.Optional(Type.String({ description: 'Main language of the user account' })),
    last_name: Type.Optional(Type.String({ description: 'Last name of the user' })),
    only_enhanced_license: Type.Optional(
      Type.Boolean({ description: 'True if the user has an enterprise license, false otherwise' }),
    ),
    only_sensitive_use: Type.Optional(
      Type.Boolean({
        description: 'True if the user has access to sensitive use only, false otherwise',
      }),
    ),
    organization_id: Type.Optional(
      Type.String({
        description:
          "Unique internal identifier for the user's organization, specific to Premier users",
      }),
    ),
    premier_permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of permissions allowed through the Premier client',
      }),
    ),
    username: Type.Optional(Type.String({ description: 'User name associated to the user' })),
  },
  {
    ref: 'UserDetails',
    description: 'User details',
    examples: [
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
  },
)

export type UserDetails = Static<typeof UserDetailsSchema>

export const VideoAssetsSchema = Type.Object(
  {
    '4k': Type.Optional(VideoSizeDetailsSchema),
    hd: Type.Optional(VideoSizeDetailsSchema),
    preview_jpg: Type.Optional(UrlSchema),
    preview_mp4: Type.Optional(UrlSchema),
    preview_webm: Type.Optional(UrlSchema),
    sd: Type.Optional(VideoSizeDetailsSchema),
    thumb_jpg: Type.Optional(UrlSchema),
    thumb_jpgs: Type.Optional(UrlsSchema),
    thumb_mp4: Type.Optional(UrlSchema),
    thumb_webm: Type.Optional(UrlSchema),
    web: Type.Optional(VideoSizeDetailsSchema),
  },
  {
    ref: 'VideoAssets',
    description: 'Video asset information',
    examples: [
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
  },
)

export type VideoAssets = Static<typeof VideoAssetsSchema>

export const VideoSchema = Type.Object(
  {
    added_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Date this video was added to the Shutterstock library',
      }),
    ),
    affiliate_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Affiliate referral link; appears only for registered affiliate partners',
      }),
    ),
    aspect: Type.Optional(
      Type.Number({ description: 'Aspect ratio of this video in decimal format, such as 0.6667' }),
    ),
    aspect_ratio: Type.Optional(
      Type.String({ description: 'Aspect ratio of the video as a ratio, such as 16:9' }),
    ),
    assets: Type.Optional(VideoAssetsSchema),
    categories: Type.Optional(Type.Array(CategorySchema, { description: 'List of categories' })),
    contributor: ContributorSchema,
    description: Type.Optional(Type.String({ description: 'Description of this video' })),
    duration: Type.Optional(Type.Number({ description: 'Duration of this video, in seconds' })),
    has_model_release: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not this video has been released for use by the model appearing in it',
      }),
    ),
    has_property_release: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not this video has received a release to show the landmark or property appearing in it',
      }),
    ),
    id: Type.String({ description: 'ID of the video' }),
    is_adult: Type.Optional(
      Type.Boolean({ description: 'Whether or not this video contains adult content' }),
    ),
    is_editorial: Type.Optional(
      Type.Boolean({ description: 'Whether or not this video is editorial content' }),
    ),
    keywords: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Keywords associated with the content of this video',
      }),
    ),
    media_type: Type.String({ description: 'Media type of this video, should always be "video"' }),
    models: Type.Optional(Type.Array(ModelSchema, { description: 'List of models in this video' })),
    url: Type.Optional(
      Type.String({
        description: 'Link to video information page; included only for certain accounts',
      }),
    ),
  },
  {
    ref: 'Video',
    description: 'Information about a video',
    examples: [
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
  },
)

export type Video = Static<typeof VideoSchema>

export const VideoCollectionItemDataListSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(CollectionItemSchema, { description: 'Assets in the collection' }),
    ),
    errors: Type.Optional(
      Type.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: Type.Optional(Type.String({ description: 'Server-generated message, if any' })),
    page: Type.Optional(Type.Integer({ description: 'The current page of results' })),
    per_page: Type.Optional(Type.Integer({ description: 'The number of results per page' })),
    total_count: Type.Optional(
      Type.Integer({ description: 'The total number of results across all pages' }),
    ),
  },
  {
    ref: 'VideoCollectionItemDataList',
    description: 'List of items in a collection',
    examples: [
      {
        data: [
          { added_time: '2016-08-18T18:52:59-04:00', id: '76688182', media_type: 'video' },
          { added_time: '2016-08-18T18:52:59-04:00', id: '40005859', media_type: 'video' },
        ],
        page: 1,
        per_page: 100,
      },
    ],
  },
)

export type VideoCollectionItemDataList = Static<typeof VideoCollectionItemDataListSchema>

export const VideoDataListSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(VideoSchema, { description: 'Videos' })),
    errors: Type.Optional(
      Type.Array(ErrorSchema, { description: 'Error list; appears only if there was an error' }),
    ),
    message: Type.Optional(Type.String({ description: 'Server-generated message, if any' })),
    page: Type.Optional(Type.Integer({ description: 'Current page that is returned' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
    total_count: Type.Optional(
      Type.Integer({ description: 'Total count of all results across all pages' }),
    ),
  },
  {
    ref: 'VideoDataList',
    description: 'List of videos',
    examples: [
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
              thumb_jpg: {
                url: 'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/12.jpg',
              },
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
  },
)

export type VideoDataList = Static<typeof VideoDataListSchema>

export const VideoSearchResultsSchema = Type.Object(
  {
    data: Type.Array(VideoSchema, { description: 'List of videos' }),
    message: Type.Optional(Type.String({ description: 'Server-generated message, if any' })),
    page: Type.Optional(Type.Integer({ description: 'Current page that is returned' })),
    per_page: Type.Optional(Type.Integer({ description: 'Number of results per page' })),
    search_id: Type.String({ description: 'Unique identifier for the search request' }),
    total_count: Type.Integer({ description: 'Total count of all results across all pages' }),
  },
  {
    ref: 'VideoSearchResults',
    description: 'Video search results',
    examples: [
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
              thumb_jpg: {
                url: 'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/12.jpg',
              },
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
  },
)

export type VideoSearchResults = Static<typeof VideoSearchResultsSchema>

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
