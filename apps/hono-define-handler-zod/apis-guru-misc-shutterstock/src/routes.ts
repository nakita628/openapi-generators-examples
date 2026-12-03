import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccessTokenDetailsSchema = z
  .object({
    client_id: z
      .string()
      .meta({ description: 'Client ID that is associated with the user' })
      .exactOptional(),
    contributor_id: z
      .string()
      .meta({ description: 'Contributor ID that is associated with the user' })
      .exactOptional(),
    customer_id: z
      .string()
      .meta({ description: 'Customer ID that is associated with the user' })
      .exactOptional(),
    expires_in: z
      .int()
      .meta({
        description:
          'Number of seconds until the access token expires; no expiration if this value is null',
      })
      .exactOptional(),
    organization_id: z
      .string()
      .meta({ description: 'Organization ID that is associated with the user' })
      .exactOptional(),
    realm: z
      .enum(['customer', 'contributor'])
      .meta({ description: 'Type of access token' })
      .exactOptional(),
    scopes: z
      .array(z.string())
      .meta({ description: 'Scopes that this access token provides when used as authentication' })
      .exactOptional(),
    user_id: z
      .string()
      .meta({ description: 'User ID that is associated with the user' })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'User name that is associated with the user' })
      .exactOptional(),
  })
  .meta({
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
  })

export type AccessTokenDetails = z.infer<typeof AccessTokenDetailsSchema>

export const AlbumSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The album ID' }),
    title: z.string().meta({ description: 'The album title' }),
  })
  .meta({ description: 'Album metadata', examples: [{ id: '1234567', title: 'Happy Music' }] })

export type Album = z.infer<typeof AlbumSchema>

export const AllotmentSchema = z
  .object({
    downloads_left: z
      .int()
      .meta({ description: 'Number of credits remaining in the subscription' })
      .exactOptional(),
    downloads_limit: z
      .int()
      .meta({ description: 'Total number of credits available to this subscription' })
      .exactOptional(),
    end_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the subscription ends' })
      .exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the subscription started' })
      .exactOptional(),
  })
  .meta({
    description: 'An allotment of credits as part of a subscription',
    examples: [
      {
        downloads_left: 5,
        downloads_limit: 10,
        end_time: '2020-05-29T12:10:22-05:00',
        start_time: '2020-05-29T12:10:22-05:00',
      },
    ],
  })

export type Allotment = z.infer<typeof AllotmentSchema>

export const ArtistSchema = z
  .object({ name: z.string().meta({ description: "The artist's name" }) })
  .meta({
    description: 'Metadata about the artist that created the media',
    examples: [{ name: 'The Happy Tunes Band' }],
  })

export type Artist = z.infer<typeof ArtistSchema>

export const AudioAssetDetailsSchema = z
  .object({
    file_size: z.int().meta({ description: 'File size of the track' }).exactOptional(),
    url: z.string().meta({ description: 'URL the track is available at' }).exactOptional(),
  })
  .meta({
    description: 'Information about a file that is part of an audio asset',
    examples: [
      {
        file_size: 4453197,
        url: 'https://ak.picdn.net/shutterstock/audio/442583/preview/preview.mp3',
      },
    ],
  })

export type AudioAssetDetails = z.infer<typeof AudioAssetDetailsSchema>

export const ShortsLoopsStemsSchema = z
  .object({
    loops: z.record(z.string(), z.object({ url: z.string().exactOptional() })).exactOptional(),
    shorts: z.record(z.string(), z.object({ url: z.string().exactOptional() })).exactOptional(),
    stems: z.record(z.string(), z.object({ url: z.string().exactOptional() })).exactOptional(),
  })
  .meta({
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
  })

export type ShortsLoopsStems = z.infer<typeof ShortsLoopsStemsSchema>

export const AudioAssetsSchema = z
  .object({
    album_art: AudioAssetDetailsSchema.exactOptional(),
    clean_audio: AudioAssetDetailsSchema.exactOptional(),
    original_audio: AudioAssetDetailsSchema.exactOptional(),
    preview_mp3: AudioAssetDetailsSchema.exactOptional(),
    preview_ogg: AudioAssetDetailsSchema.exactOptional(),
    shorts_loops_stems: ShortsLoopsStemsSchema.exactOptional(),
    waveform: AudioAssetDetailsSchema.exactOptional(),
  })
  .meta({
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
  })

export type AudioAssets = z.infer<typeof AudioAssetsSchema>

export const ContributorSchema = z
  .object({ id: z.string().meta({ description: 'ID of the contributor' }) })
  .meta({ description: 'Information about a contributor', examples: [{ id: '12345678' }] })

export type Contributor = z.infer<typeof ContributorSchema>

export const ModelReleaseSchema = z
  .object({
    id: z.string().meta({ description: 'ID of the model or property release' }).exactOptional(),
  })
  .meta({ description: 'Model and property release metadata', examples: [{ id: '123456789' }] })

export type ModelRelease = z.infer<typeof ModelReleaseSchema>

export const AudioSchema = z
  .object({
    added_date: z.iso
      .date()
      .meta({ description: 'Date this track was added to the Shutterstock library' })
      .exactOptional(),
    affiliate_url: z
      .string()
      .meta({
        description: 'Affiliate referral link; appears only for registered affiliate partners',
      })
      .exactOptional(),
    album: AlbumSchema.exactOptional(),
    artists: z.array(ArtistSchema).meta({ description: 'List of artists' }).exactOptional(),
    assets: AudioAssetsSchema.exactOptional(),
    bpm: z.int().meta({ description: 'BPM (beats per minute) of this track' }).exactOptional(),
    contributor: ContributorSchema,
    deleted_time: z.iso.datetime({ offset: true }).exactOptional(),
    description: z.string().meta({ description: 'Description of this track' }).exactOptional(),
    duration: z.number().meta({ description: 'Duration of this track in seconds' }).exactOptional(),
    genres: z
      .array(z.string().meta({ description: 'Genre that is associated with this track' }))
      .meta({ description: 'List of all genres for this track' })
      .exactOptional(),
    id: z.string().meta({ description: 'Shutterstock ID of this track' }),
    instruments: z
      .array(z.string().meta({ description: 'Instrument that appears in this track' }))
      .meta({ description: 'List of all instruments that appear in this track' })
      .exactOptional(),
    is_adult: z
      .boolean()
      .meta({ description: 'Whether or not this track contains adult content' })
      .exactOptional(),
    is_instrumental: z
      .boolean()
      .meta({ description: 'Whether or not this track is purely instrumental (lacking lyrics)' })
      .exactOptional(),
    isrc: z.string().meta({ description: '' }).exactOptional(),
    keywords: z
      .array(z.string().meta({ description: 'Keyword for this track' }))
      .meta({ description: 'List of all keywords for this track' })
      .exactOptional(),
    language: z.string().meta({ description: "Language of this track's lyrics" }).exactOptional(),
    lyrics: z.string().meta({ description: 'Lyrics of this track' }).exactOptional(),
    media_type: z
      .string()
      .meta({ description: 'Media type of this track; should always be "audio"' }),
    model_releases: z
      .array(ModelReleaseSchema)
      .meta({ description: 'List of all model releases for this track' })
      .exactOptional(),
    moods: z
      .array(z.string().meta({ description: 'Mood of this track' }))
      .meta({ description: 'List of all moods of this track' })
      .exactOptional(),
    published_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time this track was published' })
      .exactOptional(),
    recording_version: z
      .string()
      .meta({ description: 'Recording version of this track' })
      .exactOptional(),
    releases: z
      .array(z.string().meta({ description: 'Release of this track' }))
      .meta({ description: 'List of all releases of this track' })
      .exactOptional(),
    similar_artists: z
      .array(ArtistSchema)
      .meta({ description: 'List of all similar artists of this track' })
      .exactOptional(),
    submitted_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time this track was submitted' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of this track' }).exactOptional(),
    updated_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time this track was last updated' })
      .exactOptional(),
    url: z.string().meta({ description: '' }).exactOptional(),
    vocal_description: z
      .string()
      .meta({ description: 'Vocal description of this track' })
      .exactOptional(),
  })
  .meta({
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
  })

export type Audio = z.infer<typeof AudioSchema>

export const ErrorSchema = z
  .object({
    code: z.string().meta({ description: 'The error code of this error' }).exactOptional(),
    data: z.string().meta({ description: 'Debugging information about the error' }).exactOptional(),
    items: z
      .array(z.object({}))
      .meta({ description: 'A list of items that produced the error' })
      .exactOptional(),
    message: z.string().meta({ description: 'Specific details about this error' }),
    path: z
      .string()
      .meta({ description: 'Internal code reference to the source of the error' })
      .exactOptional(),
  })
  .meta({
    description: 'Error object',
    examples: [
      {
        code: 'VALIDATION_INVALID_TYPE',
        data: "'10'",
        message: 'Invalid type: string should be integer',
        path: '$.query.page',
      },
    ],
  })

export type Error = z.infer<typeof ErrorSchema>

export const AudioDataListSchema = z
  .object({
    data: z.array(AudioSchema).meta({ description: 'Tracks' }).exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'Error list; appears only if there was an error' })
      .exactOptional(),
    message: z.string().meta({ description: 'Server-generated message, if any' }).exactOptional(),
    page: z.int().meta({ description: 'Current page that is returned' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'Total count of all results across all pages' })
      .exactOptional(),
  })
  .meta({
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
  })

export type AudioDataList = z.infer<typeof AudioDataListSchema>

export const AudioRendersFilesListSchema = z
  .object({
    bits_sample: z
      .number()
      .meta({ description: 'The bit depth of the audio files in bits/sample' }),
    content_type: z.string().meta({ description: 'The content-type of the file' }),
    download_url: z
      .string()
      .meta({
        description:
          'The internet-accessible URL from which the file can be downloaded. Any redirects encountered when using this URL must be followed',
      }),
    filename: z
      .string()
      .meta({
        description:
          'The user-specified file name suggestion from the render request; this file name becomes the filename property of the Content-Disposition header when the user downloads the rendered audio file',
      }),
    frequency_hz: z
      .number()
      .meta({ description: 'The Sample rate of the audio files in Hertz (Hz)' }),
    kbits_second: z
      .number()
      .meta({ description: 'The data rate of the audio files in kilobits/second' }),
    size_bytes: z.number().meta({ description: 'Size of the file in bytes' }),
    tracks: z
      .array(z.string())
      .meta({ description: 'An array of track names included in the file' }),
  })
  .meta({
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
  })

export type AudioRendersFilesList = z.infer<typeof AudioRendersFilesListSchema>

export const AudioRenderTimelineSpanInstrumentGroupStatusSchema = z
  .object({
    beat: z
      .number()
      .meta({ description: 'The beat, relative to the span, at which the status begins' }),
    status: z
      .enum(['active', 'inactive'])
      .meta({ description: 'Whether the instrument is playing or not' }),
  })
  .meta({
    description: 'The status of an instrument at a specific beat',
    examples: [{ beat: 12, status: 'active' }],
  })

export type AudioRenderTimelineSpanInstrumentGroupStatus = z.infer<
  typeof AudioRenderTimelineSpanInstrumentGroupStatusSchema
>

export const AudioRenderTimelineSpanInstrumentGroupSchema = z
  .object({
    instrument_group: z.string().meta({ description: 'The instrument ID' }),
    statuses: z
      .array(AudioRenderTimelineSpanInstrumentGroupStatusSchema)
      .meta({ description: 'An array of status objects' })
      .exactOptional(),
  })
  .meta({
    description: 'An instrument and the status objects that specify when that instrument plays',
    examples: [
      { instrument_group: 'bright_roomy_kit', statuses: [{ beat: 12, status: 'active' }] },
    ],
  })

export type AudioRenderTimelineSpanInstrumentGroup = z.infer<
  typeof AudioRenderTimelineSpanInstrumentGroupSchema
>

export const AudioRenderTimelineSpanRegionSchema = z
  .object({
    beat: z
      .int()
      .meta({
        description: "The beat, relative to the span, at which the region object's music begins",
      }),
    descriptor: z.string().meta({ description: 'The descriptor ID needed to compose the music' }),
    end_type: z
      .object({
        beat: z
          .number()
          .meta({
            description:
              'The beat, relative to the start of the active region, at which the end_type begins; in other words, the ending starts on this beat of the region',
          }),
        event: z.enum(['ending', 'transition']).meta({ description: 'The type of event' }),
        type: z
          .enum(['ringout', 'cut'])
          .meta({
            description:
              'The specific action to perform; if the event type is "ending" then this must be "ringout" and if event type is "transition" this must be "cut"',
          }),
      })
      .meta({ description: 'A high-level description of how a region ends' })
      .exactOptional(),
    id: z
      .number()
      .meta({ description: 'An identifier which must be unique within the parent span' }),
    key: z
      .object({
        tonic_accidental: z
          .enum(['double flat', 'flat', 'natural', 'sharp', 'double sharp'])
          .meta({
            description:
              'A text representation of the accidental; if this field is specified, the tonic_note field should also be specified',
          })
          .exactOptional(),
        tonic_note: z
          .enum(['c', 'd', 'e', 'f', 'g', 'a', 'b'])
          .meta({
            description:
              'A text representation of the musical note; if this field is specified, the tonic_accidental field should also be specified',
          })
          .exactOptional(),
        tonic_quality: z
          .enum([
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
          ])
          .meta({
            description:
              'The scale quality; if this field is not specified, the API selects the quality automatically',
            examples: ['major'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The key signature active at the beginning of the region' })
      .exactOptional(),
    region: z.enum(['music', 'silence']).meta({ description: 'The type of region' }),
  })
  .meta({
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
  })

export type AudioRenderTimelineSpanRegion = z.infer<typeof AudioRenderTimelineSpanRegionSchema>

export const AudioRenderTimelineSpanTempoChangesSchema = z
  .object({
    tempo: z.number().meta({ description: 'The tempo, in beats per minute, active at this time' }),
    time: z.number().meta({ description: 'The time, in seconds, at which the tempo exists' }),
  })
  .meta({
    description:
      'An inflection point in a tempo curve; the API creates the overall tempo by using a linear interpolation of the time between each tempo change',
    examples: [{ tempo: 86, time: 5 }],
  })

export type AudioRenderTimelineSpanTempoChanges = z.infer<
  typeof AudioRenderTimelineSpanTempoChangesSchema
>

export const AudioRenderTimelineSpanSchema = z
  .object({
    id: z
      .number()
      .meta({ description: 'An identifier which must be unique within the parent span' })
      .exactOptional(),
    instrument_groups: z
      .array(AudioRenderTimelineSpanInstrumentGroupSchema)
      .meta({ description: 'An array of instrument_group objects that are used in this span' })
      .exactOptional(),
    regions: z
      .array(AudioRenderTimelineSpanRegionSchema)
      .meta({ description: 'An array of region objects within the span' })
      .exactOptional(),
    span_type: z
      .enum(['metered', 'unmetered'])
      .meta({
        description:
          'Type of span; metered spans represent a pariod of time with music, and unmetered spans denote the end of the prior metered span',
      }),
    tempo: z
      .int()
      .meta({
        description:
          'The tempo, in beats per minute, at the start of the span; if not provided, the API selects a random tempo',
      })
      .exactOptional(),
    tempo_changes: z
      .array(AudioRenderTimelineSpanTempoChangesSchema)
      .meta({
        description:
          'Two or more inflection points in a tempo curve; the API creates a smoothly changing tempo by using a linear interpolation of the time between each tempo change',
      })
      .exactOptional(),
    time: z.int().meta({ description: 'The absolute time, in seconds, at which the span starts' }),
  })
  .meta({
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
  })

export type AudioRenderTimelineSpan = z.infer<typeof AudioRenderTimelineSpanSchema>

export const AudioRenderTimelineSchema = z
  .object({
    spans: z
      .array(AudioRenderTimelineSpanSchema)
      .meta({
        description: 'A span object that represents the beginning of a period of absolute time',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type AudioRenderTimeline = z.infer<typeof AudioRenderTimelineSchema>

export const AudioRenderResultSchema = z
  .object({
    created_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time the render was submitted to the API' })
      .exactOptional(),
    files: z
      .array(AudioRendersFilesListSchema)
      .meta({ description: 'The files associated with the render' })
      .exactOptional(),
    id: z.string().meta({ description: 'The alphanumeric ID of the simple render' }),
    preset: z
      .enum(['MASTER_MP3', 'MASTER_WAV', 'STEMS_WAV'])
      .meta({ description: 'The file format preset' })
      .exactOptional(),
    progress_percent: z
      .int()
      .meta({ description: 'The current progress of the render as a percentage' })
      .exactOptional(),
    status: z
      .enum([
        'WAITING_COMPOSE',
        'RUNNING_COMPOSE',
        'WAITING_RENDER',
        'RUNNING_RENDER',
        'CREATED',
        'FAILED_CREATE',
      ])
      .meta({ description: 'A coarse progress indicator' }),
    timeline: AudioRenderTimelineSchema,
    updated_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time that the audio output was uploaded' })
      .exactOptional(),
  })
  .meta({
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
  })

export type AudioRenderResult = z.infer<typeof AudioRenderResultSchema>

export const AudioRendersListResultsSchema = z
  .object({
    audio_renders: z.array(AudioRenderResultSchema).meta({ description: 'Audio render results' }),
  })
  .meta({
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
  })

export type AudioRendersListResults = z.infer<typeof AudioRendersListResultsSchema>

export const AudioSearchResultsSchema = z
  .object({
    data: z.array(AudioSchema).meta({ description: 'List of tracks' }),
    message: z.string().meta({ description: 'Server-generated message, if any' }).exactOptional(),
    page: z.int().meta({ description: 'Current page that is returned' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
    search_id: z.string().meta({ description: 'ID of the search' }),
    total_count: z.int().meta({ description: 'Total count of all results across all pages' }),
  })
  .meta({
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
  })

export type AudioSearchResults = z.infer<typeof AudioSearchResultsSchema>

export const AudioUrlSchema = z
  .object({
    shorts_loops_stems: z
      .string()
      .meta({
        description:
          'URL that can be used to download the .zip file containing shorts, loops, and stems',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'URL that can be used to download the unwatermarked, licensed asset' }),
  })
  .meta({
    description: 'Audio License URL object',
    examples: [{ $ref: '#/components/schemas/Url/example' }],
  })

export type AudioUrl = z.infer<typeof AudioUrlSchema>

export const AuthorizeResponseSchema = z
  .string()
  .meta({
    description: "HTML redirect URL that contains the application authorization 'code'",
    examples: [
      'Moved temporarily. Redirecting to https://accounts.shutterstock.com/login?next=%2Foauth%2Fauthorize%3Fresponse_type%3Dcode%26state%3D1539619928633%26scope%3Dlicenses.create%20licenses.view%20purchases.view%26client_id%3D6d097450b209c6dcd859%26redirect_uri%3Dhttp%3A%2F%2Flocalhost%3A3000%2Fmyapp%2Fauth%2Fcallback%26realm%3Dcustomer',
    ],
  })

export type AuthorizeResponse = z.infer<typeof AuthorizeResponseSchema>

export const BandsSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the band' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the band' }).exactOptional(),
  })
  .meta({
    description: 'A band that can be used to generate music',
    examples: [{ id: '1234567', name: 'The Happy Tunes Band' }],
  })

export type Bands = z.infer<typeof BandsSchema>

export const LanguageSchema = z
  .enum([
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
  ])
  .meta({ description: 'Language code', examples: ['cs'] })

export type Language = z.infer<typeof LanguageSchema>

export const SearchImageSchema = z
  .object({
    added_date: z.iso
      .date()
      .meta({ description: 'Show images added on the specified date' })
      .exactOptional(),
    added_date_end: z.iso
      .date()
      .meta({ description: 'Show images added before the specified date' })
      .exactOptional(),
    added_date_start: z.iso
      .date()
      .meta({ description: 'Show images added on or after the specified date' })
      .exactOptional(),
    aspect_ratio: z
      .number()
      .meta({
        description:
          'Show images with the specified aspect ratio, using a positive decimal of the width divided by the height, such as 1.7778 for a 16:9 image',
      })
      .exactOptional(),
    aspect_ratio_max: z
      .number()
      .min(0)
      .meta({
        description:
          'Show images with the specified aspect ratio or lower, using a positive decimal of the width divided by the height, such as 1.7778 for a 16:9 image',
      })
      .exactOptional(),
    aspect_ratio_min: z
      .number()
      .min(0)
      .meta({
        description:
          'Show images with the specified aspect ratio or higher, using a positive decimal of the width divided by the height, such as 1.7778 for a 16:9 image',
      })
      .exactOptional(),
    authentic: z.boolean().meta({ description: 'Show only authentic images' }).exactOptional(),
    category: z
      .string()
      .meta({
        description:
          'Show images with the specified Shutterstock-defined category; specify a category name or ID',
      })
      .exactOptional(),
    color: z
      .string()
      .meta({
        description:
          "Specify either a hexadecimal color in the format '4F21EA' or 'grayscale'; the API returns images that use similar colors",
      })
      .exactOptional(),
    contributor: z
      .array(z.string())
      .meta({
        description: 'Show images with the specified contributor names or IDs, allows multiple',
      })
      .exactOptional(),
    contributor_country: z
      .xor([z.array(z.string()), z.array(z.string())])
      .meta({
        description:
          'Show images from contributors in one or more specified countries, or start with NOT to exclude a country from the search',
      })
      .exactOptional(),
    fields: z
      .string()
      .meta({
        description:
          'Fields to display in the response; see the documentation for the fields parameter in the overview section',
      })
      .exactOptional(),
    height: z
      .int()
      .meta({
        description:
          '(Deprecated; use height_from and height_to instead) Show images with the specified height',
      })
      .exactOptional(),
    height_from: z
      .int()
      .meta({ description: 'Show images with the specified height or larger, in pixels' })
      .exactOptional(),
    height_to: z
      .int()
      .meta({ description: 'Show images with the specified height or smaller, in pixels' })
      .exactOptional(),
    image_type: z
      .array(z.enum(['photo', 'illustration', 'vector']))
      .meta({ description: 'Show images of the specified type' })
      .exactOptional(),
    keyword_safe_search: z
      .boolean()
      .default(true)
      .meta({ description: 'Hide results with potentially unsafe keywords' })
      .exactOptional(),
    language: LanguageSchema.meta({
      description: 'Set query and result language (uses Accept-Language header if not set)',
    }).exactOptional(),
    license: z
      .array(z.enum(['commercial', 'editorial', 'enhanced']))
      .default(['commercial'])
      .meta({ description: 'Show only images with the specified license' })
      .exactOptional(),
    model: z
      .array(z.string())
      .meta({ description: 'Show image results with the specified model IDs' })
      .exactOptional(),
    orientation: z
      .enum(['horizontal', 'vertical'])
      .meta({ description: 'Show image results with horizontal or vertical orientation' })
      .exactOptional(),
    page: z.int().min(1).default(1).meta({ description: 'Page number' }).exactOptional(),
    people_age: z
      .enum(['infants', 'children', 'teenagers', '20s', '30s', '40s', '50s', '60s', 'older'])
      .meta({ description: 'Show images that feature people of the specified age category' })
      .exactOptional(),
    people_ethnicity: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'Show images with people of the specified ethnicities, or start with NOT to show images without those ethnicities',
      })
      .exactOptional(),
    people_gender: z
      .enum(['male', 'female', 'both'])
      .meta({ description: 'Show images with people of the specified gender' })
      .exactOptional(),
    people_model_released: z
      .boolean()
      .meta({ description: 'Show images of people with a signed model release' })
      .exactOptional(),
    people_number: z
      .int()
      .min(0)
      .max(4)
      .meta({ description: 'Show images with the specified number of people' })
      .exactOptional(),
    per_page: z
      .int()
      .min(0)
      .max(20)
      .default(20)
      .meta({ description: 'Number of results per page' })
      .exactOptional(),
    query: z
      .string()
      .meta({
        description:
          'One or more search terms separated by spaces; you can use NOT to filter out images that match a term',
      })
      .exactOptional(),
    region: z
      .union([z.string(), z.ipv4()])
      .meta({
        description:
          "Raise or lower search result rankings based on the result's relevance to a specified region; you can provide a country code or an IP address from which the API infers a country",
      })
      .exactOptional(),
    safe: z
      .boolean()
      .default(true)
      .meta({ description: 'Enable or disable safe search' })
      .exactOptional(),
    sort: z
      .enum(['newest', 'popular', 'relevance', 'random'])
      .default('popular')
      .meta({ description: 'Sort by' })
      .exactOptional(),
    spellcheck_query: z
      .boolean()
      .default(true)
      .meta({
        description: 'Spellcheck the search query and return results on suggested spellings',
      })
      .exactOptional(),
    view: z
      .enum(['minimal', 'full'])
      .default('minimal')
      .meta({ description: 'Amount of detail to render in the response' })
      .exactOptional(),
    width: z
      .int()
      .meta({
        description:
          '(Deprecated; use width_from and width_to instead) Show images with the specified width',
      })
      .exactOptional(),
    width_from: z
      .int()
      .meta({ description: 'Show images with the specified width or larger, in pixels' })
      .exactOptional(),
    width_to: z
      .int()
      .meta({ description: 'Show images with the specified width or smaller, in pixels' })
      .exactOptional(),
  })
  .meta({
    description: 'Data required to search for an image',
    examples: [{ license: ['editorial'], query: 'cat', sort: 'popular' }],
  })

export type SearchImage = z.infer<typeof SearchImageSchema>

export const BulkImageSearchRequestSchema = z
  .array(SearchImageSchema)
  .max(5)
  .meta({
    description: 'List of searches',
    examples: [
      [
        { license: ['editorial'], query: 'cat', sort: 'popular' },
        { orientation: 'horizontal', query: 'dog' },
      ],
    ],
  })

export type BulkImageSearchRequest = z.infer<typeof BulkImageSearchRequestSchema>

export const ImageSizeDetailsSchema = z
  .object({
    display_name: z
      .string()
      .meta({ description: 'Display name of this image size' })
      .exactOptional(),
    dpi: z.int().exactOptional(),
    file_size: z
      .int()
      .meta({ description: 'File size (in bytes) of this image size' })
      .exactOptional(),
    format: z.string().meta({ description: 'Format of this image size' }).exactOptional(),
    height: z.int().meta({ description: 'Height of this image size' }).exactOptional(),
    is_licensable: z
      .boolean()
      .meta({ description: 'Whether or not this image can be licensed in this image size' })
      .exactOptional(),
    width: z.int().meta({ description: 'Width of this image size' }).exactOptional(),
  })
  .meta({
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
  })

export type ImageSizeDetails = z.infer<typeof ImageSizeDetailsSchema>

export const ThumbnailSchema = z
  .object({
    height: z.int().meta({ description: 'Height in pixels of the image thumbnail' }),
    url: z.string().meta({ description: 'Direct URL to the image' }),
    width: z.int().meta({ description: 'Width in pixels of the image thumbnail' }),
  })
  .meta({
    description: 'Image thumbnail information',
    examples: [
      {
        height: 100,
        url: 'https://thumb7.shutterstock.com/thumb_large/250738318/1572478477/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
        width: 150,
      },
    ],
  })

export type Thumbnail = z.infer<typeof ThumbnailSchema>

export const ImageAssetsSchema = z
  .object({
    huge_jpg: ImageSizeDetailsSchema.exactOptional(),
    huge_thumb: ThumbnailSchema.exactOptional(),
    large_thumb: ThumbnailSchema.exactOptional(),
    medium_jpg: ImageSizeDetailsSchema.exactOptional(),
    preview: ThumbnailSchema.exactOptional(),
    preview_1000: ThumbnailSchema.exactOptional(),
    preview_1500: ThumbnailSchema.exactOptional(),
    small_jpg: ImageSizeDetailsSchema.exactOptional(),
    small_thumb: ThumbnailSchema.exactOptional(),
    supersize_jpg: ImageSizeDetailsSchema.exactOptional(),
    vector_eps: ImageSizeDetailsSchema.exactOptional(),
  })
  .meta({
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
  })

export type ImageAssets = z.infer<typeof ImageAssetsSchema>

export const CategorySchema = z
  .object({
    id: z.string().meta({ description: 'Category ID' }).exactOptional(),
    name: z.string().meta({ description: 'Category name' }).exactOptional(),
  })
  .meta({ description: 'Category information', examples: [{ id: '1', name: 'Animals/Wildlife' }] })

export type Category = z.infer<typeof CategorySchema>

export const ModelSchema = z
  .object({ id: z.string().meta({ description: 'ID of the model' }) })
  .meta({
    description:
      'Information about a human model or property that appears in media; used to search for assets that this model is in',
    examples: [{ id: '123456789' }],
  })

export type Model = z.infer<typeof ModelSchema>

export const ImageSchema = z
  .object({
    added_date: z.iso
      .date()
      .meta({ description: 'Date that the image was added by the contributor' })
      .exactOptional(),
    affiliate_url: z
      .url()
      .meta({
        description: 'Affiliate referral link; appears only for registered affiliate partners',
      })
      .exactOptional(),
    aspect: z
      .number()
      .meta({ description: 'Aspect ratio of the image in decimal format, such as 0.6667' })
      .exactOptional(),
    assets: ImageAssetsSchema.meta({ description: 'Image asset information' }).exactOptional(),
    categories: z
      .array(CategorySchema)
      .meta({ description: 'Categories that this image is a part of' })
      .exactOptional(),
    contributor: ContributorSchema,
    description: z
      .string()
      .meta({ description: 'Detailed description of the image' })
      .exactOptional(),
    has_model_release: z
      .boolean()
      .meta({ description: 'Indicates whether there are model releases for the image' })
      .exactOptional(),
    has_property_release: z
      .boolean()
      .meta({ description: 'Indicates whether there are property releases for the image' })
      .exactOptional(),
    id: z.string().meta({ description: 'Image ID' }),
    image_type: z.string().meta({ description: 'Type of image' }).exactOptional(),
    insights: z
      .object({ labels: z.array(z.string()).exactOptional() })
      .meta({
        description:
          'AI-powered insights about how the asset will perform for the objective and audience',
      })
      .exactOptional(),
    is_adult: z
      .boolean()
      .meta({ description: 'Whether or not this image contains adult content' })
      .exactOptional(),
    is_editorial: z
      .boolean()
      .meta({ description: 'Whether or not this image is editorial content' })
      .exactOptional(),
    is_illustration: z
      .boolean()
      .meta({ description: 'Whether or not this image is an illustration' })
      .exactOptional(),
    keywords: z
      .array(z.string())
      .meta({ description: 'Keywords associated with the content of this image' })
      .exactOptional(),
    media_type: z
      .string()
      .meta({ description: 'Media type of this image, should always be "image"' }),
    model_releases: z
      .array(ModelReleaseSchema)
      .meta({ description: 'List of model releases' })
      .exactOptional(),
    models: z.array(ModelSchema).meta({ description: 'List of models' }).exactOptional(),
    releases: z
      .array(z.string())
      .meta({ description: 'List of all releases of this image' })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'Link to image information page; included only for certain accounts' })
      .exactOptional(),
  })
  .meta({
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
  })

export type Image = z.infer<typeof ImageSchema>

export const InsightsSchema = z
  .object({
    label_performance: z
      .array(
        z.object({
          name: z.string().exactOptional(),
          percentile_performance: z.number().exactOptional(),
        }),
      )
      .meta({
        description:
          'How effective the AI thinks an asset in the category is for the specified audience and objective, expressed as a percentile compared to other images',
      }),
  })
  .meta({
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
  })

export type Insights = z.infer<typeof InsightsSchema>

export const ImageSearchResultsSchema = z
  .object({
    data: z.array(ImageSchema).meta({ description: 'List of images' }),
    insights: InsightsSchema.exactOptional(),
    message: z.string().meta({ description: 'Server-generated message, if any' }).exactOptional(),
    page: z.int().meta({ description: 'Current page that is returned' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
    search_id: z.string().meta({ description: 'Unique identifier for the search request' }),
    spellcheck_info: z
      .object({})
      .meta({
        description:
          'Returns information if search phrase has potentially been mistyped or another query would lead to better search results',
      })
      .exactOptional(),
    total_count: z.int().meta({ description: 'Total count of all results across all pages' }),
  })
  .meta({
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
  })

export type ImageSearchResults = z.infer<typeof ImageSearchResultsSchema>

export const BulkImageSearchResultsSchema = z
  .object({
    bulk_search_id: z
      .string()
      .meta({ description: 'Unique identifier for the search request' })
      .exactOptional(),
    results: z
      .array(ImageSearchResultsSchema)
      .meta({ description: 'List of image search results' })
      .exactOptional(),
  })
  .meta({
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
  })

export type BulkImageSearchResults = z.infer<typeof BulkImageSearchResultsSchema>

export const CatalogCollectionItemSchema = z
  .object({
    asset: z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      type: z.enum(['image', 'video', 'audio', 'editorial-image', 'editorial-video']),
    }),
    collection_ids: z
      .array(z.string())
      .meta({ description: 'The collection IDs that this asset belongs to' })
      .exactOptional(),
    created_time: z.iso.datetime({ offset: true }),
    id: z.string(),
  })
  .meta({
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
  })

export type CatalogCollectionItem = z.infer<typeof CatalogCollectionItemSchema>

export const CatalogCollectionRoleSchema = z
  .object({ email: z.string(), id: z.string(), type: z.literal('USER') })
  .meta({
    description: 'A user that has access to a catalog collection',
    examples: [{ email: 'user123@org.com', id: '123', type: 'USER' }],
  })

export type CatalogCollectionRole = z.infer<typeof CatalogCollectionRoleSchema>

export const CatalogCollectionRoleAssignmentsSchema = z
  .object({
    collection_id: z.string(),
    roles: z.object({
      editors: z.array(CatalogCollectionRoleSchema).exactOptional(),
      owners: z.array(CatalogCollectionRoleSchema).exactOptional(),
      viewers: z.array(CatalogCollectionRoleSchema).exactOptional(),
    }),
  })
  .meta({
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
  })

export type CatalogCollectionRoleAssignments = z.infer<
  typeof CatalogCollectionRoleAssignmentsSchema
>

export const CatalogCollectionSchema = z
  .object({
    cover_asset: CatalogCollectionItemSchema.exactOptional(),
    created_time: z.iso.datetime({ offset: true }),
    id: z.string(),
    name: z.string(),
    role_assignments: CatalogCollectionRoleAssignmentsSchema,
    total_item_count: z.number(),
    updated_time: z.iso.datetime({ offset: true }),
    visibility: z.enum(['private', 'public']),
  })
  .meta({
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
  })

export type CatalogCollection = z.infer<typeof CatalogCollectionSchema>

export const CatalogCollectionDataListSchema = z
  .object({
    data: z.array(CatalogCollectionSchema).meta({ description: 'List of catalog collections' }),
    page: z.number(),
    per_page: z.number(),
    total_count: z.number(),
  })
  .meta({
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
  })

export type CatalogCollectionDataList = z.infer<typeof CatalogCollectionDataListSchema>

export const CatalogCollectionItemDataListSchema = z
  .object({
    data: z
      .array(CatalogCollectionItemSchema)
      .meta({ description: 'List of catalog collection items' }),
    page: z.number(),
    per_page: z.number(),
    total_count: z.number(),
  })
  .meta({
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
  })

export type CatalogCollectionItemDataList = z.infer<typeof CatalogCollectionItemDataListSchema>

export const CategoryDataListSchema = z
  .object({
    data: z.array(CategorySchema).meta({ description: 'Categories' }).exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'Error list; appears only if there was an error' })
      .exactOptional(),
    message: z.string().meta({ description: 'Server-generated message, if any' }).exactOptional(),
    page: z.int().meta({ description: 'The current page of results' }).exactOptional(),
    per_page: z.int().meta({ description: 'The number of results per page' }).exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'The total number of results across all pages' })
      .exactOptional(),
  })
  .meta({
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
  })

export type CategoryDataList = z.infer<typeof CategoryDataListSchema>

export const CollectionItemSchema = z
  .object({
    added_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date the item was added to the collection' })
      .exactOptional(),
    id: z.string().meta({ description: 'ID of the item' }),
    media_type: z
      .string()
      .meta({ description: 'The media type of the item, such as image, video, or audio' })
      .exactOptional(),
  })
  .meta({
    description: 'Metadata about an item that is part of a collection',
    examples: [{ added_time: '2020-05-29T12:10:22-05:00', id: '1690105108', media_type: 'image' }],
  })

export type CollectionItem = z.infer<typeof CollectionItemSchema>

export const CollectionSchema = z
  .object({
    cover_item: CollectionItemSchema.exactOptional(),
    created_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the collection was created' })
      .exactOptional(),
    id: z.string().meta({ description: 'The collection ID' }),
    items_updated_time: z.iso
      .datetime({ offset: true })
      .meta({ description: "The last time this collection's items were updated" })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the collection' }),
    share_code: z
      .string()
      .meta({ description: 'A code that can be used to share the collection (optional)' })
      .exactOptional(),
    share_url: z
      .string()
      .meta({ description: 'The browser URL that can be used to share the collection (optional)' })
      .exactOptional(),
    total_item_count: z.int().meta({ description: 'The number of items in the collection' }),
    updated_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The last time the collection was update (other than changes to the items in it)',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Collection = z.infer<typeof CollectionSchema>

export const CollectionCreateRequestSchema = z
  .object({ name: z.string().meta({ description: 'The name of the collection' }) })
  .meta({
    description: 'Collection creation request',
    examples: [{ name: 'Test Collection 19cf' }],
  })

export type CollectionCreateRequest = z.infer<typeof CollectionCreateRequestSchema>

export const CollectionCreateResponseSchema = z
  .object({ id: z.string().meta({ description: 'ID of the new collection' }) })
  .meta({ description: 'Collection creation response', examples: [{ id: '48433105' }] })

export type CollectionCreateResponse = z.infer<typeof CollectionCreateResponseSchema>

export const CollectionDataListSchema = z
  .object({
    data: z.array(CollectionSchema).meta({ description: 'Collections' }).exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'Error list; appears only if there was an error' })
      .exactOptional(),
    message: z.string().meta({ description: 'Server-generated message, if any' }).exactOptional(),
    page: z.int().meta({ description: 'The current page of results' }).exactOptional(),
    per_page: z.int().meta({ description: 'The number of results per page' }).exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'The total number of results across all pages' })
      .exactOptional(),
  })
  .meta({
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
  })

export type CollectionDataList = z.infer<typeof CollectionDataListSchema>

export const CollectionItemDataListSchema = z
  .object({
    data: z
      .array(CollectionItemSchema)
      .meta({ description: 'Assets in the collection' })
      .exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'Error list; appears only if there was an error' })
      .exactOptional(),
    message: z.string().meta({ description: 'Server-generated message, if any' }).exactOptional(),
    page: z.int().meta({ description: 'The current page of results' }).exactOptional(),
    per_page: z.int().meta({ description: 'The number of results per page' }).exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'The total number of results across all pages' })
      .exactOptional(),
  })
  .meta({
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
  })

export type CollectionItemDataList = z.infer<typeof CollectionItemDataListSchema>

export const CollectionItemRequestSchema = z
  .object({ items: z.array(CollectionItemSchema).meta({ description: 'List of items' }) })
  .meta({
    description: 'Request to get a list of items in a collection',
    examples: [
      {
        items: [{ added_time: '2020-05-29T12:10:22-05:00', id: '1690105108', media_type: 'image' }],
      },
    ],
  })

export type CollectionItemRequest = z.infer<typeof CollectionItemRequestSchema>

export const CollectionUpdateRequestSchema = z
  .object({ name: z.string().meta({ description: 'The new name of the collection' }) })
  .meta({
    description: 'Collection update request',
    examples: [{ name: 'My collection with a new name' }],
  })

export type CollectionUpdateRequest = z.infer<typeof CollectionUpdateRequestSchema>

export const ComputerVisionImageCreateResponseSchema = z
  .object({ upload_id: z.string() })
  .meta({
    description: 'Asset upload information',
    examples: [{ upload_id: 'Udb14e1c3540bdbf82b4b3fe12d3a44f2' }],
  })

export type ComputerVisionImageCreateResponse = z.infer<
  typeof ComputerVisionImageCreateResponseSchema
>

export const ContributorProfileSocialMediaSchema = z
  .object({
    facebook: z.string().meta({ description: 'Facebook link for contributor' }).exactOptional(),
    google_plus: z.string().meta({ description: 'Google+ link for contributor' }).exactOptional(),
    linkedin: z.string().meta({ description: 'LinkedIn link for contributor' }).exactOptional(),
    pinterest: z.string().meta({ description: 'Pinterest page for contributor' }).exactOptional(),
    tumblr: z.string().meta({ description: 'Tumblr link for contributor' }).exactOptional(),
    twitter: z.string().meta({ description: 'Twitter link for contributor' }).exactOptional(),
  })
  .meta({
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
  })

export type ContributorProfileSocialMedia = z.infer<typeof ContributorProfileSocialMediaSchema>

export const ContributorProfileSchema = z
  .object({
    about: z
      .string()
      .meta({ description: "Short description of the contributors' library" })
      .exactOptional(),
    contributor_type: z
      .array(z.string())
      .meta({
        description:
          'Type of content that the contributor specializes in (photographer, illustrator, etc)',
      })
      .exactOptional(),
    display_name: z
      .string()
      .meta({ description: 'Preferred name to be displayed for the contributor' })
      .exactOptional(),
    equipment: z
      .array(z.string())
      .meta({
        description: 'List of equipment used by the contributor (Canon EOS 5D Mark II, etc)',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Contributor ID' }),
    location: z
      .string()
      .meta({ description: "Country code representing the contributor's locale" })
      .exactOptional(),
    portfolio_url: z
      .string()
      .meta({ description: "Web URL for the contributors' profile" })
      .exactOptional(),
    social_media: ContributorProfileSocialMediaSchema.exactOptional(),
    styles: z
      .array(z.string())
      .meta({
        description:
          'List of styles that the contributor specializes in (lifestyle, mixed media, etc)',
      })
      .exactOptional(),
    subjects: z
      .array(z.string())
      .meta({
        description:
          "Generic list of subjects for contributors' work (food_and_drink, holiday, people, etc)",
      })
      .exactOptional(),
    website: z
      .string()
      .meta({ description: 'Personal website for the contributor' })
      .exactOptional(),
  })
  .meta({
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
  })

export type ContributorProfile = z.infer<typeof ContributorProfileSchema>

export const ContributorProfileDataListSchema = z
  .object({
    data: z
      .array(ContributorProfileSchema)
      .meta({ description: 'Conributor profiles' })
      .exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'Error list; appears only if there was an error' })
      .exactOptional(),
    message: z.string().meta({ description: 'Error message' }).exactOptional(),
    page: z.int().meta({ description: 'Page of response' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of contributors per page' }).exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'Total count of contributors for this request' })
      .exactOptional(),
  })
  .meta({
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
  })

export type ContributorProfileDataList = z.infer<typeof ContributorProfileDataListSchema>

export const CookieSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the cookie' }),
    value: z.string().meta({ description: 'The value of the cookie' }),
  })
  .meta({
    description: 'Cookie object',
    examples: [{ name: 'The name of the cookie', value: 'The value of the cookie' }],
  })

export type Cookie = z.infer<typeof CookieSchema>

export const CreateAudioRenderSchema = z
  .object({
    filename: z
      .string()
      .meta({
        description:
          'A user-specified file name suggestion; this file name becomes the filename property of the Content-Disposition header when the user downloads the rendered audio file',
        examples: ['My Project.mp3'],
      }),
    preset: z
      .enum(['MASTER_MP3', 'MASTER_WAV', 'STEMS_WAV'])
      .meta({
        description:
          'File format, such as MP3 file, combined WAV file, or individual track WAV files',
        examples: ['MASTER_MP3'],
      }),
    timeline: AudioRenderTimelineSchema.meta({
      description: 'The timeline data with which to generate the render',
    }),
  })
  .meta({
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
  })

export type CreateAudioRender = z.infer<typeof CreateAudioRenderSchema>

export const CreateAudioRendersRequestSchema = z
  .object({
    audio_renders: z
      .array(CreateAudioRenderSchema)
      .meta({ description: 'Parameters to create computer audio renders' }),
  })
  .meta({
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
  })

export type CreateAudioRendersRequest = z.infer<typeof CreateAudioRendersRequestSchema>

export const CreateCatalogCollectionItemSchema = z
  .object({ asset: z.object({ id: z.string().exactOptional(), type: z.string() }) })
  .meta({ examples: [{ asset: { id: '1690105108', type: 'image' } }] })

export type CreateCatalogCollectionItem = z.infer<typeof CreateCatalogCollectionItemSchema>

export const CreateCatalogCollectionSchema = z
  .object({
    items: z.array(CreateCatalogCollectionItemSchema).max(50).exactOptional(),
    name: z.string().min(1).max(100000),
    visibility: z.enum(['private', 'public']).default('private').exactOptional(),
  })
  .meta({
    examples: [
      {
        items: [{ asset: { id: '1690105108', type: 'image' } }],
        name: 'New Collection',
        visibility: 'public',
      },
    ],
  })

export type CreateCatalogCollection = z.infer<typeof CreateCatalogCollectionSchema>

export const CreateCatalogCollectionItemsSchema = z
  .object({ items: z.array(CreateCatalogCollectionItemSchema).min(1).max(50) })
  .meta({ examples: [{ items: [{ asset: { id: '1690105108', type: 'image' } }] }] })

export type CreateCatalogCollectionItems = z.infer<typeof CreateCatalogCollectionItemsSchema>

export const CustomSizeDimensionsSchema = z
  .object({
    height: z
      .int()
      .min(100)
      .meta({ description: 'Custom height to resize the image to' })
      .exactOptional(),
    width: z
      .int()
      .min(100)
      .meta({ description: 'Custom width to resize the image to' })
      .exactOptional(),
  })
  .meta({
    description:
      'A custom height or a custom width to resize the image to, but not both (experimental)',
    examples: [{ height: 600, width: 800 }],
  })

export type CustomSizeDimensions = z.infer<typeof CustomSizeDimensionsSchema>

export const InstrumentsSchema = z
  .object({
    id: z.string().meta({ description: 'The string id of the instrument' }).exactOptional(),
    name: z.string().meta({ description: 'The string name of the instrument' }).exactOptional(),
  })
  .meta({
    description: 'Instruments',
    examples: [{ id: 'bright_roomy_kit', name: 'Bright Roomy Kit' }],
  })

export type Instruments = z.infer<typeof InstrumentsSchema>

export const PreviewSchema = z
  .object({
    content_type: z
      .literal('audio/mp3')
      .meta({ description: 'Content type of the preview, currently audio/mp3' })
      .exactOptional(),
    url: z.string().meta({ description: "Url of the instrument's preview file" }).exactOptional(),
  })
  .meta({
    description: 'Preview information',
    examples: [
      {
        content_type: 'audio/mp3',
        url: 'https://public-cdn.ampermusic.com/instruments/previews/roomy_kit_v1.mp3',
      },
    ],
  })

export type Preview = z.infer<typeof PreviewSchema>

export const DescriptorsSchema = z
  .object({
    average_render_speed: z
      .number()
      .meta({
        description:
          'The average ratio of the length of the music to the time it takes to render; for example, a render speed of 3.0 generates 30 seconds of music in about 10 seconds',
      })
      .exactOptional(),
    bands: z
      .array(BandsSchema)
      .meta({ description: 'The bands that are available to use this descriptor' })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the descriptor' }).exactOptional(),
    instruments: z
      .array(InstrumentsSchema)
      .meta({ description: 'The instruments that can play with this descriptor' })
      .exactOptional(),
    max_tempo: z
      .number()
      .meta({
        description: 'The maximum beats per minute that the descriptor is intended to be used with',
      })
      .exactOptional(),
    min_tempo: z
      .number()
      .meta({
        description: 'The minimum beats per minute that the descriptor is intended to be used with',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the descriptor' }).exactOptional(),
    previews: z
      .array(PreviewSchema)
      .meta({ description: 'Preview of the descriptor' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'Tags that describe the descriptor' })
      .exactOptional(),
  })
  .meta({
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
  })

export type Descriptors = z.infer<typeof DescriptorsSchema>

export const DescriptorsListResultSchema = z
  .object({
    data: z.array(DescriptorsSchema).meta({ description: 'List of descriptors' }).exactOptional(),
    page: z.int().meta({ description: 'Current page that is returned' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
  })
  .meta({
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
  })

export type DescriptorsListResult = z.infer<typeof DescriptorsListResultSchema>

export const DownloadHistoryFormatDetailsSchema = z
  .object({
    format: z.string().meta({ description: 'The format of the downloaded media' }).exactOptional(),
    size: z.string().meta({ description: 'The size of the downloaded media' }).exactOptional(),
  })
  .meta({
    description: 'Information about the format of a download',
    examples: [{ format: 'jpg', size: 'medium' }],
  })

export type DownloadHistoryFormatDetails = z.infer<typeof DownloadHistoryFormatDetailsSchema>

export const DownloadHistoryMediaDetailsSchema = z
  .object({
    format: DownloadHistoryFormatDetailsSchema.exactOptional(),
    id: z.string().meta({ description: 'ID of the download history media details' }),
  })
  .meta({
    description: 'Information about the downloaded media',
    examples: [{ format: { format: 'jpg', size: 'medium' }, id: '1234567' }],
  })

export type DownloadHistoryMediaDetails = z.infer<typeof DownloadHistoryMediaDetailsSchema>

export const DownloadHistoryRevshareDetailsSchema = z
  .object({
    purchase_amount: z.string().meta({ description: 'The amount charged for the license' }),
    purchase_currency: z.string().meta({ description: 'The currency the amount was charged in' }),
  })
  .meta({
    description: 'Pricing information for revenue-sharing transactions',
    examples: [{ purchase_amount: '8.65', purchase_currency: 'USD' }],
  })

export type DownloadHistoryRevshareDetails = z.infer<typeof DownloadHistoryRevshareDetailsSchema>

export const DownloadHistoryUserDetailsSchema = z
  .object({
    username: z.string().meta({ description: 'The name of the user who downloaded the item' }),
  })
  .meta({ description: 'Information about a user', examples: [{ username: 'jdoe' }] })

export type DownloadHistoryUserDetails = z.infer<typeof DownloadHistoryUserDetailsSchema>

export const DownloadHistorySchema = z
  .object({
    audio: DownloadHistoryMediaDetailsSchema.exactOptional(),
    download_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the media was downloaded the first time' }),
    id: z.string().meta({ description: 'ID of the download' }),
    image: DownloadHistoryMediaDetailsSchema.exactOptional(),
    is_downloadable: z
      .boolean()
      .meta({
        description: 'Specifies if the media is downloadable via its respective downloads endpoint',
      })
      .exactOptional(),
    license: z.string().meta({ description: 'The name of the license of this download' }),
    metadata: z
      .object({})
      .meta({ description: 'The metadata that was passed in the original licensing request' })
      .exactOptional(),
    revshare: DownloadHistoryRevshareDetailsSchema.exactOptional(),
    subscription_id: z
      .string()
      .meta({ description: 'ID of the subscription used to perform this download' })
      .exactOptional(),
    user: DownloadHistoryUserDetailsSchema.exactOptional(),
    video: DownloadHistoryMediaDetailsSchema.exactOptional(),
  })
  .meta({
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
  })

export type DownloadHistory = z.infer<typeof DownloadHistorySchema>

export const DownloadHistoryDataListSchema = z
  .object({
    data: z.array(DownloadHistorySchema).meta({ description: 'Download events' }).exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'Error list; appears only if there was an error' })
      .exactOptional(),
    message: z.string().meta({ description: 'Server-generated message, if any' }).exactOptional(),
    page: z.int().meta({ description: 'The current page of results' }).exactOptional(),
    per_page: z.int().meta({ description: 'The number of results per page' }).exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'The total number of results across all pages' })
      .exactOptional(),
  })
  .meta({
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
  })

export type DownloadHistoryDataList = z.infer<typeof DownloadHistoryDataListSchema>

export const EditorialAssetsSchema = z
  .object({
    medium_jpg: ImageSizeDetailsSchema.exactOptional(),
    original: ImageSizeDetailsSchema.exactOptional(),
    small_jpg: ImageSizeDetailsSchema.exactOptional(),
    thumb_170: ThumbnailSchema.exactOptional(),
    thumb_220: ThumbnailSchema.exactOptional(),
    watermark_1500: ThumbnailSchema.exactOptional(),
    watermark_450: ThumbnailSchema.exactOptional(),
  })
  .meta({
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
  })

export type EditorialAssets = z.infer<typeof EditorialAssetsSchema>

export const EditorialCategorySchema = z
  .object({ name: z.string().exactOptional() })
  .meta({ description: 'Name of an editorial category', examples: [{ name: 'Awards' }] })

export type EditorialCategory = z.infer<typeof EditorialCategorySchema>

export const EditorialCategoryResultsSchema = z
  .object({
    data: z
      .array(EditorialCategorySchema)
      .meta({ description: 'List of editorial categories' })
      .exactOptional(),
  })
  .meta({
    description: 'List of editorial categories',
    examples: [{ data: [{ name: 'Animal' }, { name: 'Awards' }, { name: 'Art' }] }],
  })

export type EditorialCategoryResults = z.infer<typeof EditorialCategoryResultsSchema>

export const EditorialContentSchema = z
  .object({
    aspect: z.number().exactOptional(),
    assets: EditorialAssetsSchema.exactOptional(),
    byline: z.string().exactOptional(),
    caption: z.string().exactOptional(),
    categories: z
      .array(EditorialCategorySchema)
      .meta({ description: 'List of categories' })
      .exactOptional(),
    date_taken: z.iso.date().exactOptional(),
    description: z.string().exactOptional(),
    id: z.string(),
    keywords: z.array(z.string()).exactOptional(),
    special_instructions: z.string().exactOptional(),
    title: z.string().exactOptional(),
  })
  .meta({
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
  })

export type EditorialContent = z.infer<typeof EditorialContentSchema>

export const EditorialContentDataListSchema = z
  .object({
    data: z.array(EditorialContentSchema).meta({ description: 'Editorial items' }).exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'Error list; appears only if there was an error' })
      .exactOptional(),
    message: z.string().meta({ description: 'Optional error message' }).exactOptional(),
    page: z.int().meta({ description: 'Current page of the response' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
    total_count: z.int().meta({ description: 'Total count of all results' }).exactOptional(),
  })
  .meta({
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
  })

export type EditorialContentDataList = z.infer<typeof EditorialContentDataListSchema>

export const EditorialCoverItemSchema = z
  .object({
    height: z.int().exactOptional(),
    id: z.string(),
    url: z.string(),
    width: z.int().exactOptional(),
  })
  .meta({
    description: 'Cover image for editorial livefeed',
    examples: [
      {
        height: 117,
        id: '9763363q',
        url: 'https://editorial01.qa.shuttercorp.net/thumb/9763363q/51e28f39/Shutterstock_9763363q.jpg',
        width: 170,
      },
    ],
  })

export type EditorialCoverItem = z.infer<typeof EditorialCoverItemSchema>

export const EditorialImageCategoryResultsSchema = z
  .object({ data: z.array(EditorialCategorySchema).exactOptional() })
  .meta({
    description: 'List of editorial categories',
    examples: [
      { data: [{ name: 'Animal' }, { name: 'Awards' }, { name: 'Art' }, { name: 'Film Stills' }] },
    ],
  })

export type EditorialImageCategoryResults = z.infer<typeof EditorialImageCategoryResultsSchema>

export const EditorialImageContentDataListSchema = z
  .object({
    data: z.array(EditorialContentSchema).meta({ description: 'Editorial items' }).exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'Error list; appears only if there was an error' })
      .exactOptional(),
    message: z.string().meta({ description: 'Optional error message' }).exactOptional(),
    page: z.int().meta({ description: 'Current page of the response' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
    total_count: z.int().meta({ description: 'Total count of all results' }).exactOptional(),
  })
  .meta({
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
  })

export type EditorialImageContentDataList = z.infer<typeof EditorialImageContentDataListSchema>

export const EditorialImageLivefeedSchema = z
  .object({
    cover_item: EditorialCoverItemSchema.exactOptional(),
    created_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the livefeed was initially created' })
      .exactOptional(),
    id: z.string().meta({ description: 'Livefeed ID' }),
    name: z.string().meta({ description: 'Name of the livefeed' }),
    total_item_count: z.int().meta({ description: 'Total count of items in the livefeed' }),
  })
  .meta({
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
  })

export type EditorialImageLivefeed = z.infer<typeof EditorialImageLivefeedSchema>

export const EditorialLivefeedSchema = z
  .object({
    cover_item: EditorialCoverItemSchema.exactOptional(),
    created_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the livefeed was initially created' })
      .exactOptional(),
    id: z.string().meta({ description: 'Livefeed ID' }),
    name: z.string().meta({ description: 'Name of the livefeed' }),
    total_item_count: z.int().meta({ description: 'Total count of items in the livefeed' }),
  })
  .meta({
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
  })

export type EditorialLivefeed = z.infer<typeof EditorialLivefeedSchema>

export const EditorialImageLivefeedListSchema = z
  .object({
    data: z.array(EditorialLivefeedSchema).meta({ description: 'Editorial livefeeds' }),
    message: z.string().meta({ description: 'Optional error message' }).exactOptional(),
    page: z.int().meta({ description: 'Current page of the response' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
    total_count: z.int().meta({ description: 'Total count of all results' }),
  })
  .meta({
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
  })

export type EditorialImageLivefeedList = z.infer<typeof EditorialImageLivefeedListSchema>

export const EditorialLivefeedListSchema = z
  .object({
    data: z.array(EditorialLivefeedSchema).meta({ description: 'Editorial livefeeds' }),
    message: z.string().meta({ description: 'Optional error message' }).exactOptional(),
    page: z.int().meta({ description: 'Current page of the response' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
    total_count: z.int().meta({ description: 'Total count of all results' }),
  })
  .meta({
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
  })

export type EditorialLivefeedList = z.infer<typeof EditorialLivefeedListSchema>

export const EditorialSearchResultsSchema = z
  .object({
    data: z.array(EditorialContentSchema).meta({ description: 'Editorial items' }),
    message: z.string().meta({ description: 'Optional error message' }).exactOptional(),
    next: z
      .string()
      .meta({ description: 'Cursor value that represents the next page of results' })
      .exactOptional(),
    page: z.int().meta({ description: 'Current page of the response' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
    prev: z
      .string()
      .meta({ description: 'Cursor value that represents the previous page of results' })
      .exactOptional(),
    search_id: z
      .string()
      .meta({ description: 'Unique identifier for the search request' })
      .exactOptional(),
    total_count: z.int().meta({ description: 'Total count of all results' }),
  })
  .meta({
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
  })

export type EditorialSearchResults = z.infer<typeof EditorialSearchResultsSchema>

export const EditorialUpdatedContentSchema = z
  .object({
    aspect: z.number().exactOptional(),
    assets: EditorialAssetsSchema.exactOptional(),
    byline: z.string().exactOptional(),
    caption: z.string().exactOptional(),
    categories: z
      .array(EditorialCategorySchema)
      .meta({ description: 'List of categories' })
      .exactOptional(),
    commercial_status: z
      .object({ reason: z.string().exactOptional(), status: z.string().exactOptional() })
      .exactOptional(),
    created_time: z.iso.datetime({ offset: true }).exactOptional(),
    date_taken: z.iso.date().exactOptional(),
    description: z.string().exactOptional(),
    id: z.string(),
    keywords: z.array(z.string()).exactOptional(),
    rights: z.object({ countries: z.string().exactOptional() }).exactOptional(),
    special_instructions: z.string().exactOptional(),
    supplier_code: z.string().exactOptional(),
    title: z.string().exactOptional(),
    updated_time: z.iso.datetime({ offset: true }).exactOptional(),
    updates: z.array(z.string()).exactOptional(),
  })
  .meta({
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
  })

export type EditorialUpdatedContent = z.infer<typeof EditorialUpdatedContentSchema>

export const EditorialUpdatedResultsSchema = z
  .object({
    data: z.array(EditorialUpdatedContentSchema).meta({ description: 'Editorial updated items' }),
    message: z.string().meta({ description: 'Optional error message' }).exactOptional(),
    next: z
      .string()
      .meta({ description: 'Cursor value that represents the next page of results' })
      .exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
    prev: z
      .string()
      .meta({ description: 'Cursor value that represents the previous page of results' })
      .exactOptional(),
  })
  .meta({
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
  })

export type EditorialUpdatedResults = z.infer<typeof EditorialUpdatedResultsSchema>

export const VideoSizeDetailsSchema = z
  .object({
    display_name: z
      .string()
      .meta({ description: 'Display name of this video size' })
      .exactOptional(),
    file_size: z
      .int()
      .meta({ description: 'File size (in bytes) of this video size' })
      .exactOptional(),
    format: z.string().meta({ description: 'Format of this video size' }).exactOptional(),
    fps: z.number().meta({ description: 'Frames per second of this video size' }).exactOptional(),
    height: z.int().meta({ description: 'Height of this video size' }).exactOptional(),
    is_licensable: z
      .boolean()
      .meta({ description: 'Whether or not videos can be licensed in this video size' })
      .exactOptional(),
    width: z.int().meta({ description: 'Width of this video size' }).exactOptional(),
  })
  .meta({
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
  })

export type VideoSizeDetails = z.infer<typeof VideoSizeDetailsSchema>

export const VideoPreviewUrlSchema = z
  .object({ url: z.string().meta({ description: 'Direct URL to the image' }) })
  .meta({
    description: 'Video preview information',
    examples: [
      {
        url: 'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/stock-footage-camera-follows-hipster-millennial-young-woman-in-orange-jacket-running-up-on-top-of-mountain-summit.mp4',
      },
    ],
  })

export type VideoPreviewUrl = z.infer<typeof VideoPreviewUrlSchema>

export const EditorialVideoAssetsSchema = z
  .object({
    original: VideoSizeDetailsSchema.exactOptional(),
    preview_mp4: VideoPreviewUrlSchema.exactOptional(),
    preview_webm: VideoPreviewUrlSchema.exactOptional(),
    thumb_jpg: VideoPreviewUrlSchema.exactOptional(),
  })
  .meta({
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
  })

export type EditorialVideoAssets = z.infer<typeof EditorialVideoAssetsSchema>

export const EditorialVideoCategoryResultsSchema = z
  .object({ data: z.array(EditorialCategorySchema).exactOptional() })
  .meta({
    description: 'List of editorial video categories',
    examples: [
      { data: [{ name: 'Animal' }, { name: 'Awards' }, { name: 'Art' }, { name: 'Film Stills' }] },
    ],
  })

export type EditorialVideoCategoryResults = z.infer<typeof EditorialVideoCategoryResultsSchema>

export const EditorialVideoContentSchema = z
  .object({
    aspect: z.number().exactOptional(),
    assets: EditorialVideoAssetsSchema.exactOptional(),
    byline: z.string().exactOptional(),
    caption: z.string().exactOptional(),
    categories: z
      .array(EditorialCategorySchema)
      .meta({ description: 'List of categories' })
      .exactOptional(),
    date_taken: z.iso.date().exactOptional(),
    description: z.string().exactOptional(),
    id: z.string(),
    keywords: z.array(z.string()).exactOptional(),
    title: z.string().exactOptional(),
  })
  .meta({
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
  })

export type EditorialVideoContent = z.infer<typeof EditorialVideoContentSchema>

export const EditorialVideoSearchResultsSchema = z
  .object({
    data: z.array(EditorialVideoContentSchema).meta({ description: 'Editorial items' }),
    message: z.string().meta({ description: 'Optional error message' }).exactOptional(),
    next: z
      .string()
      .meta({ description: 'Cursor value that represents the next page of results' })
      .exactOptional(),
    page: z.int().meta({ description: 'Current page of the response' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
    prev: z
      .string()
      .meta({ description: 'Cursor value that represents the previous page of results' })
      .exactOptional(),
    search_id: z
      .string()
      .meta({ description: 'Unique identifier for the search request' })
      .exactOptional(),
    total_count: z.int().meta({ description: 'Total count of all results' }),
  })
  .meta({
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
  })

export type EditorialVideoSearchResults = z.infer<typeof EditorialVideoSearchResultsSchema>

export const FeaturedCollectionCoverItemSchema = z
  .object({ url: z.string().meta({ description: 'URL of the collection cover item' }) })
  .meta({
    description: 'Featured collection cover item metadata',
    examples: [
      {
        url: 'https://ak.picdn.net/assets/cms/b467415246debdab45825d915a548f8f79b57882-Collection_1_Thumnail.jpg',
      },
    ],
  })

export type FeaturedCollectionCoverItem = z.infer<typeof FeaturedCollectionCoverItemSchema>

export const FeaturedCollectionSchema = z
  .object({
    cover_item: FeaturedCollectionCoverItemSchema.exactOptional(),
    created_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date that the collection was created' })
      .exactOptional(),
    hero_item: FeaturedCollectionCoverItemSchema.meta({
      description:
        'Top-level item that is meant as a cover asset, as the first asset seen to represent the collection',
    }).exactOptional(),
    id: z.string().meta({ description: 'Collection ID' }),
    items_updated_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date that an item in the collection was last added or removed' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the collection' }),
    share_url: z
      .string()
      .meta({ description: 'Unique share url for the collection' })
      .exactOptional(),
    total_item_count: z.int().meta({ description: 'Total number of items in the collection' }),
    updated_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date that the collection was last modified' })
      .exactOptional(),
  })
  .meta({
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
  })

export type FeaturedCollection = z.infer<typeof FeaturedCollectionSchema>

export const FeaturedCollectionDataListSchema = z
  .object({
    data: z
      .array(FeaturedCollectionSchema)
      .meta({ description: 'Featured collections' })
      .exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'Error list; appears only if there was an error' })
      .exactOptional(),
    message: z.string().meta({ description: 'Server-generated message, if any' }).exactOptional(),
    page: z.int().meta({ description: 'Current page that is returned' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'Total count of all results across all pages' })
      .exactOptional(),
  })
  .meta({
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
  })

export type FeaturedCollectionDataList = z.infer<typeof FeaturedCollectionDataListSchema>

export const GenreListSchema = z
  .strictObject({ data: z.array(z.string()).meta({ description: 'List of genres' }) })
  .meta({
    description: 'List of audio genres',
    examples: [
      { data: ['Rock', 'Pop > Singer-Songwriter', 'Pop > Synth Pop', 'Production / Film Scores'] },
    ],
  })

export type GenreList = z.infer<typeof GenreListSchema>

export const ISOCountryCodeSchema = z
  .xor([
    z.enum([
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
    z.enum([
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
  ])
  .meta({
    description: 'A valid ISO 3166-1 Alpha-2 or ISO 3166-1 Alpha-3 code.',
    examples: ['USA'],
  })

export type ISOCountryCode = z.infer<typeof ISOCountryCodeSchema>

export const ImageCreateRequestSchema = z
  .object({
    base64_image: z
      .string()
      .meta({
        description:
          'A Base 64 encoded jpeg or png; images can be no larger than 10mb and can be no larger than 10,000 pixels in width or height',
      }),
  })
  .meta({
    description: 'Request to upload an image',
    examples: [
      {
        base64_image:
          'R0lGODlhgACAAPcAAEwiBLyaLOzNUNmWFNjOrNSuN7x6PPzqeOTMgfKSDMyuTPzwsdi2dHwuBPzbVu',
      },
    ],
  })

export type ImageCreateRequest = z.infer<typeof ImageCreateRequestSchema>

export const ImageCreateResponseSchema = z
  .object({ id: z.string() })
  .meta({
    description: 'Image upload information',
    examples: [{ id: 'Udb14e1c3540bdbf82b4b3fe12d3a44f2' }],
  })

export type ImageCreateResponse = z.infer<typeof ImageCreateResponseSchema>

export const ImageDataListSchema = z
  .object({
    data: z.array(ImageSchema).meta({ description: 'Images' }).exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'Error list; appears only if there was an error' })
      .exactOptional(),
    message: z.string().meta({ description: 'Server-generated message, if any' }).exactOptional(),
    page: z.int().meta({ description: 'Current page that is returned' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'Total count of all results across all pages' })
      .exactOptional(),
  })
  .meta({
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
  })

export type ImageDataList = z.infer<typeof ImageDataListSchema>

export const InstrumentSchema = z
  .object({
    id: z.string().meta({ description: 'The id of the instrument' }).exactOptional(),
    name: z.string().meta({ description: 'Name of the instrument' }).exactOptional(),
    previews: z
      .array(PreviewSchema)
      .meta({ description: 'Preview of the instrument' })
      .exactOptional(),
    tags: z.array(z.string()).meta({ description: 'List of tags' }).exactOptional(),
  })
  .meta({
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
  })

export type Instrument = z.infer<typeof InstrumentSchema>

export const InstrumentListSchema = z
  .strictObject({ data: z.array(z.string()).meta({ description: 'List of instruments' }) })
  .meta({
    description: 'List of instruments',
    examples: [{ data: ['Orchestra', 'Organ', 'Oud', 'Pads', 'Electric Guitar'] }],
  })

export type InstrumentList = z.infer<typeof InstrumentListSchema>

export const InstrumentsListResultSchema = z
  .object({
    data: z.array(InstrumentSchema).meta({ description: 'List of instrumnets' }).exactOptional(),
    page: z.int().meta({ description: 'Current page that is returned' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
  })
  .meta({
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
  })

export type InstrumentsListResult = z.infer<typeof InstrumentsListResultSchema>

export const KeywordDataListSchema = z
  .object({
    data: z.array(z.string()).meta({ description: 'Keywords' }).exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'Error list; appears only if there was an error' })
      .exactOptional(),
    message: z.string().meta({ description: 'Server-generated message, if any' }).exactOptional(),
  })
  .meta({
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
  })

export type KeywordDataList = z.infer<typeof KeywordDataListSchema>

export const LicenseAudioSchema = z
  .object({
    audio_id: z.string().meta({ description: 'ID of the track being licensed' }),
    license: z
      .enum([
        'audio_platform',
        'premier_music_basic',
        'premier_music_extended',
        'premier_music_pro',
        'premier_music_comp',
        'asset_all_music',
      ])
      .meta({ description: 'Type of license' })
      .exactOptional(),
    search_id: z
      .string()
      .meta({ description: 'ID of the search that led to this licensing event' })
      .exactOptional(),
  })
  .meta({
    description: 'An audio track in a licensing request',
    examples: [{ audio_id: '123456789', license: 'audio_platform', search_id: '987654321' }],
  })

export type LicenseAudio = z.infer<typeof LicenseAudioSchema>

export const LicenseAudioRequestSchema = z
  .object({
    audio: z
      .array(LicenseAudioSchema)
      .max(50)
      .meta({ description: 'List of audio tracks to license' }),
  })
  .meta({
    description: 'Audio license request data',
    examples: [
      {
        audio: [
          { audio_id: '591623', license: 'audio_platform', metadata: { customer_id: '12345' } },
        ],
      },
    ],
  })

export type LicenseAudioRequest = z.infer<typeof LicenseAudioRequestSchema>

export const LicenseAudioResultSchema = z
  .object({
    allotment_charge: z
      .number()
      .meta({ description: 'Number of credits that this licensing event used' })
      .exactOptional(),
    audio_id: z.string().meta({ description: 'ID of the track that was licensed' }),
    download: AudioUrlSchema.exactOptional(),
    error: z.string().meta({ description: 'Error information if applicable' }).exactOptional(),
    license_id: z.string().meta({ description: 'ID of the license event' }).exactOptional(),
  })
  .meta({
    description: 'The response to a licensing request for an audio track',
    examples: [
      {
        allotment_charge: 1,
        audio_id: '123456789',
        download: { url: 'http://download2.dev.shutterstock.com/gatekeeper/abc/original.wav' },
        license_id: 'abcdef123456789ghijklmn',
      },
    ],
  })

export type LicenseAudioResult = z.infer<typeof LicenseAudioResultSchema>

export const LicenseAudioResultDataListSchema = z
  .object({
    data: z
      .array(LicenseAudioResultSchema)
      .meta({ description: 'License results' })
      .exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'Error list; appears only if there was an error' })
      .exactOptional(),
    message: z.string().meta({ description: 'Server-generated message, if any' }).exactOptional(),
    page: z.int().meta({ description: 'Current page that is returned' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'Total count of all results across all pages' })
      .exactOptional(),
  })
  .meta({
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
  })

export type LicenseAudioResultDataList = z.infer<typeof LicenseAudioResultDataListSchema>

export const LicenseRequestMetadataSchema = z
  .looseObject({})
  .refine((val) => Object.keys(val).length <= 4)
  .meta({
    description:
      'Additional information for license requests for enterprise accounts and API subscriptions, 4 fields maximum; which fields are required is set by the account holder',
    examples: [
      { customer_id: '12345', geo_location: 'US', number_viewed: '15', search_term: 'dog' },
    ],
  })

export type LicenseRequestMetadata = z.infer<typeof LicenseRequestMetadataSchema>

export const LicenseEditorialContentSchema = z
  .object({
    editorial_id: z.string().meta({ description: 'Editorial ID' }),
    license: z.string().meta({ description: 'License agreement to use for licensing' }),
    metadata: LicenseRequestMetadataSchema.exactOptional(),
    size: z
      .enum(['small', 'medium', 'original'])
      .default('original')
      .meta({ description: 'Asset size to download' })
      .exactOptional(),
  })
  .meta({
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
  })

export type LicenseEditorialContent = z.infer<typeof LicenseEditorialContentSchema>

export const LicenseEditorialContentRequestSchema = z
  .object({
    country: ISOCountryCodeSchema.meta({
      description:
        'Mandatory country code for where the editorial content will be distributed; this value is used for rights checks',
      examples: ['USA'],
    }),
    editorial: z
      .array(LicenseEditorialContentSchema)
      .meta({ description: 'Editorial content to license' }),
  })
  .meta({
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
  })

export type LicenseEditorialContentRequest = z.infer<typeof LicenseEditorialContentRequestSchema>

export const UrlSchema = z
  .object({
    url: z
      .string()
      .meta({ description: 'URL that can be used to download the unwatermarked, licensed asset' }),
  })
  .meta({
    description: 'URL object',
    examples: [
      {
        url: 'https://download.shutterstock.com/gatekeeper/[random-characters]/shutterstock_59656357.jpg',
      },
    ],
  })

export type Url = z.infer<typeof UrlSchema>

export const LicenseEditorialContentResultSchema = z
  .object({
    allotment_charge: z
      .int()
      .meta({ description: 'For pre-paid plans, how many credits were used for the item license' })
      .exactOptional(),
    download: UrlSchema.meta({
      description: 'Information that is needed to download the image',
    }).exactOptional(),
    editorial_id: z.string().meta({ description: 'Editorial ID' }),
    error: z.string().exactOptional(),
  })
  .meta({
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
  })

export type LicenseEditorialContentResult = z.infer<typeof LicenseEditorialContentResultSchema>

export const LicenseEditorialContentResultsSchema = z
  .object({
    data: z
      .array(LicenseEditorialContentResultSchema)
      .meta({ description: 'License results' })
      .exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'Error list; appears only if there was an error' })
      .exactOptional(),
    message: z.string().meta({ description: 'Optional error message' }).exactOptional(),
    page: z.int().meta({ description: 'Current page of the response' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
    total_count: z.int().meta({ description: 'Total count of all results' }).exactOptional(),
  })
  .meta({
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
  })

export type LicenseEditorialContentResults = z.infer<typeof LicenseEditorialContentResultsSchema>

export const LicenseEditorialVideoContentSchema = z
  .object({
    editorial_id: z.string().meta({ description: 'Editorial ID' }),
    license: z
      .enum([
        'premier_editorial_video_digital_only',
        'premier_editorial_video_all_media',
        'premier_editorial_video_all_media_single_territory',
        'premier_editorial_video_comp',
      ])
      .meta({ description: 'License agreement to use for licensing' }),
    metadata: LicenseRequestMetadataSchema.exactOptional(),
    size: z
      .literal('original')
      .default('original')
      .meta({ description: 'Asset size to download' })
      .exactOptional(),
  })
  .meta({
    description: 'Individual editorial video content to license',
    examples: [
      {
        editorial_id: '10679854a',
        license: 'premier_editorial_video_digital_only',
        metadata: { purchase_order: '12345' },
        size: 'original',
      },
    ],
  })

export type LicenseEditorialVideoContent = z.infer<typeof LicenseEditorialVideoContentSchema>

export const LicenseEditorialVideoContentRequestSchema = z
  .object({
    country: ISOCountryCodeSchema.meta({
      description:
        'Mandatory country code for where the editorial content will be distributed; this value is used for rights checks',
      examples: ['USA'],
    }),
    editorial: z
      .array(LicenseEditorialVideoContentSchema)
      .meta({ description: 'Editorial content to license' }),
  })
  .meta({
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
  })

export type LicenseEditorialVideoContentRequest = z.infer<
  typeof LicenseEditorialVideoContentRequestSchema
>

export const LicenseFormatSchema = z
  .object({
    description: z.string().meta({ description: 'Description of the license' }).exactOptional(),
    format: z
      .string()
      .meta({
        description: 'Format or extension of the media, such as mpeg for videos or jpeg for images',
      })
      .exactOptional(),
    media_type: z
      .enum(['image', 'video', 'audio', 'editorial'])
      .meta({ description: 'Media type of the license' })
      .exactOptional(),
    min_resolution: z
      .int()
      .meta({ description: 'Width of the media, in pixels, allowed by this license' })
      .exactOptional(),
    size: z
      .string()
      .meta({
        description:
          'Keyword that details the size of the media, such as hd or sd for video, huge or vector for images',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type LicenseFormat = z.infer<typeof LicenseFormatSchema>

export const LicenseImageSchema = z
  .object({
    auth_cookie: CookieSchema.meta({ description: 'Cookie object' }).exactOptional(),
    custom_dimensions: CustomSizeDimensionsSchema.exactOptional(),
    editorial_acknowledgement: z
      .boolean()
      .meta({ description: 'Set to true to acknowledge the editorial agreement' })
      .exactOptional(),
    format: z
      .literal('jpg')
      .default('jpg')
      .meta({ description: '(Deprecated) Image format to download' })
      .exactOptional(),
    image_id: z.string().meta({ description: 'Image ID' }),
    metadata: LicenseRequestMetadataSchema.exactOptional(),
    price: z
      .number()
      .meta({
        description:
          'For revenue-sharing transactions, the final cost to the end customer as a floating-point number in the transaction currency, such as 12.34',
      })
      .exactOptional(),
    search_id: z
      .string()
      .meta({ description: 'ID of the search that led to this licensing transaction' })
      .exactOptional(),
    show_modal: z.boolean().meta({ description: '(Deprecated)', deprecated: true }).exactOptional(),
    size: z
      .enum(['small', 'medium', 'huge', 'custom'])
      .meta({ description: 'Image size to download' })
      .exactOptional(),
    subscription_id: z
      .string()
      .meta({ description: 'ID of the subscription to use for the download.' })
      .exactOptional(),
    verification_code: z
      .string()
      .meta({ description: '(Deprecated)', deprecated: true })
      .exactOptional(),
  })
  .meta({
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
  })

export type LicenseImage = z.infer<typeof LicenseImageSchema>

export const LicenseImageVectorSchema = z
  .object({
    auth_cookie: CookieSchema.meta({ description: 'Cookie object' }).exactOptional(),
    editorial_acknowledgement: z
      .boolean()
      .meta({ description: 'Set to true to acknowledge the editorial agreement' })
      .exactOptional(),
    format: z
      .literal('eps')
      .default('eps')
      .meta({ description: '(Deprecated) Image format to download' })
      .exactOptional(),
    image_id: z.string().meta({ description: 'Image ID' }),
    metadata: LicenseRequestMetadataSchema.exactOptional(),
    price: z
      .number()
      .meta({
        description:
          'For revenue-sharing transactions, the final cost to the end customer as a floating-point number in the transaction currency, such as 12.34',
      })
      .exactOptional(),
    search_id: z
      .string()
      .meta({ description: 'ID of the search that led to this licensing transaction' })
      .exactOptional(),
    show_modal: z.boolean().meta({ description: '(Deprecated)', deprecated: true }).exactOptional(),
    size: z.literal('vector').meta({ description: 'Image size to download' }).exactOptional(),
    subscription_id: z
      .string()
      .meta({ description: 'ID of the subscription to use for the download.' })
      .exactOptional(),
    verification_code: z
      .string()
      .meta({ description: '(Deprecated)', deprecated: true })
      .exactOptional(),
  })
  .meta({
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
  })

export type LicenseImageVector = z.infer<typeof LicenseImageVectorSchema>

export const LicenseImageRequestSchema = z
  .object({
    images: z
      .array(z.union([LicenseImageSchema, LicenseImageVectorSchema]))
      .max(50)
      .meta({ description: 'Images to create licenses for' }),
  })
  .meta({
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
  })

export type LicenseImageRequest = z.infer<typeof LicenseImageRequestSchema>

export const PriceSchema = z
  .object({
    local_amount: z
      .number()
      .meta({
        description:
          'Floating-point amount of the calculated rev-share price in the currency local_currency',
      })
      .exactOptional(),
    local_currency: z
      .string()
      .meta({ description: 'Currency of the rev-share price that was calculated' })
      .exactOptional(),
  })
  .meta({ description: 'Price', examples: [{ local_amount: 12.34, local_currency: 'EUR' }] })

export type Price = z.infer<typeof PriceSchema>

export const LicenseImageResultSchema = z
  .object({
    allotment_charge: z
      .int()
      .meta({ description: 'Number of credits that this licensing event used' })
      .exactOptional(),
    download: UrlSchema.meta({
      description: 'Information that is needed to download the image',
    }).exactOptional(),
    error: z
      .string()
      .meta({ description: 'Error message, appears only if there was an error' })
      .exactOptional(),
    image_id: z.string().meta({ description: 'Image ID that was licensed' }),
    license_id: z.string().meta({ description: 'ID of the license event' }).exactOptional(),
    price: PriceSchema.meta({
      description: 'Wholesale price information; only for rev-share partners',
    }).exactOptional(),
  })
  .meta({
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
  })

export type LicenseImageResult = z.infer<typeof LicenseImageResultSchema>

export const LicenseImageResultDataListSchema = z
  .object({
    data: z
      .array(LicenseImageResultSchema)
      .meta({ description: 'License results' })
      .exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'Error list; appears only if there was an error' })
      .exactOptional(),
    message: z.string().meta({ description: 'Server-generated message, if any' }).exactOptional(),
    page: z.int().meta({ description: 'Current page that is returned' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'Total count of all results across all pages' })
      .exactOptional(),
  })
  .meta({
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
  })

export type LicenseImageResultDataList = z.infer<typeof LicenseImageResultDataListSchema>

export const LicenseSFXSchema = z
  .object({
    audio_layout: z.enum(['ambisonic', '5.1', 'stereo']).exactOptional(),
    format: z.enum(['wav', 'mp3']).exactOptional(),
    search_id: z
      .string()
      .meta({ description: 'ID of the search that led to this licensing event' })
      .exactOptional(),
    sfx_id: z.string().meta({ description: 'ID of the sounds effect being licensed' }),
    subscription_id: z
      .string()
      .meta({ description: 'ID of the subscription to use for the download.' }),
  })
  .meta({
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
  })

export type LicenseSFX = z.infer<typeof LicenseSFXSchema>

export const LicenseSFXRequestSchema = z
  .object({
    sound_effects: z.array(LicenseSFXSchema).meta({ description: 'Sound effects to license for' }),
  })
  .meta({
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
  })

export type LicenseSFXRequest = z.infer<typeof LicenseSFXRequestSchema>

export const LicenseSFXResultSchema = z
  .object({
    allotment_charge: z
      .int()
      .meta({ description: 'Number of credits that this licensing event used' })
      .exactOptional(),
    download: UrlSchema.meta({
      description: 'Information that is needed to download the sound effects',
    }).exactOptional(),
    error: z
      .string()
      .meta({ description: 'Error message, appears only if there was an error' })
      .exactOptional(),
    license_id: z.string().meta({ description: 'ID of the license event' }).exactOptional(),
    sfx_id: z.string().meta({ description: 'Sound effects ID that was licensed' }),
  })
  .meta({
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
  })

export type LicenseSFXResult = z.infer<typeof LicenseSFXResultSchema>

export const LicenseSFXResultDataListSchema = z
  .object({
    data: z
      .array(LicenseSFXResultSchema)
      .meta({ description: 'Sound effects license results' })
      .exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'Error list; appears only if there was an error' })
      .exactOptional(),
    message: z.string().meta({ description: 'Server-generated message, if any' }).exactOptional(),
  })
  .meta({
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
  })

export type LicenseSFXResultDataList = z.infer<typeof LicenseSFXResultDataListSchema>

export const LicenseVideoSchema = z
  .object({
    auth_cookie: CookieSchema.exactOptional(),
    editorial_acknowledgement: z
      .boolean()
      .meta({ description: 'Whether or not this item is editorial content' })
      .exactOptional(),
    metadata: LicenseRequestMetadataSchema.exactOptional(),
    price: z
      .number()
      .meta({
        description:
          'Retail price amount as a floating-point number in the transaction currency, such as 12.34; only for rev-share partners',
      })
      .exactOptional(),
    search_id: z
      .string()
      .meta({ description: 'ID of the search that led to this licensing event' })
      .exactOptional(),
    show_modal: z.boolean().meta({ description: '(Deprecated)', deprecated: true }).exactOptional(),
    size: z
      .enum(['web', 'sd', 'hd', '4k'])
      .meta({ description: 'Size of the video being licensed' })
      .exactOptional(),
    subscription_id: z
      .string()
      .meta({ description: 'ID of the subscription used for this license' })
      .exactOptional(),
    video_id: z.string().meta({ description: 'ID of the video being licensed' }),
  })
  .meta({
    description: 'Data required to license a video',
    examples: [{ size: 'hd', subscription_id: 's12345678', video_id: '2140697' }],
  })

export type LicenseVideo = z.infer<typeof LicenseVideoSchema>

export const LicenseVideoRequestSchema = z
  .object({
    videos: z.array(LicenseVideoSchema).max(50).meta({ description: 'Videos to license' }),
  })
  .meta({
    description: 'List of videos to license',
    examples: [{ videos: [{ size: 'hd', subscription_id: 's12345678', video_id: '2140697' }] }],
  })

export type LicenseVideoRequest = z.infer<typeof LicenseVideoRequestSchema>

export const LicenseVideoResultSchema = z
  .object({
    allotment_charge: z
      .int()
      .meta({ description: 'Number of credits that this licensing event used' })
      .exactOptional(),
    download: UrlSchema.exactOptional(),
    error: z
      .string()
      .meta({ description: 'Potential error that occurred during licensing' })
      .exactOptional(),
    license_id: z.string().meta({ description: 'ID of the license event' }).exactOptional(),
    price: PriceSchema.meta({
      description: 'Wholesale price information; only for rev-share partners only',
    }).exactOptional(),
    video_id: z.string().meta({ description: 'ID of the video that was licensed' }),
  })
  .meta({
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
  })

export type LicenseVideoResult = z.infer<typeof LicenseVideoResultSchema>

export const LicenseVideoResultDataListSchema = z
  .object({
    data: z
      .array(LicenseVideoResultSchema)
      .meta({ description: 'License results' })
      .exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'Error list; appears only if there was an error' })
      .exactOptional(),
    message: z.string().meta({ description: 'Server-generated message, if any' }).exactOptional(),
    page: z.int().meta({ description: 'Current page that is returned' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'Total count of all results across all pages' })
      .exactOptional(),
  })
  .meta({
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
  })

export type LicenseVideoResultDataList = z.infer<typeof LicenseVideoResultDataListSchema>

export const MoodListSchema = z
  .strictObject({ data: z.array(z.string()).meta({ description: 'List of audio moods' }) })
  .meta({
    description: 'List of audio moods',
    examples: [
      { data: ['Action / Sports', 'Adventure / Discovery', 'Aerobics / Workout', 'Aggressive'] },
    ],
  })

export type MoodList = z.infer<typeof MoodListSchema>

export const OauthAccessTokenResponseSchema = z
  .object({
    access_token: z
      .string()
      .meta({ description: 'Access token that can be used for future requests' }),
    expires_in: z
      .int()
      .meta({
        description: 'Number of seconds before token expires, only present for expiring tokens',
      })
      .exactOptional(),
    refresh_token: z
      .string()
      .meta({
        description:
          'A refresh token that can be used to renew the access_token when it expires, only present for expiring tokens',
      })
      .exactOptional(),
    token_type: z.string().default('Bearer').meta({ description: 'Type of token' }),
    user_token: z
      .string()
      .meta({ description: 'Metadata about the access_token, only present for expiring tokens' })
      .exactOptional(),
  })
  .meta({
    description: 'Access token response to client apps',
    examples: [
      {
        access_token:
          'v2/NmQwOTc0NTBiMjA5YzZkY2Q4NTkvMTA4OTg1MDk5L2N1c3RvbWVyLzIvZjB2a0RseGo4Rkt6ZjRmVWJNMm10V2VzcHh1NTBlZWJ6andUQU1NeTVYYnNFTDVWOFRJakItS2RnZTlmbEY1Y3haNWdXLUtYc2JhaXo5djk0V0p2QzZUUWZ4c2FNWm41NkdLYUgyVWlCaVUtQTNVMV9YQWpzd3lpblI3SlZEem8wSG1qQ2NzSkJlX3VQTnNXenBIdkd4SXViVi1rRGJTVENCV0g1U3U0RXRJSV9rSm5lQkl5QXlvbm5JN241UUhv',
        token_type: 'Bearer',
      },
    ],
  })

export type OauthAccessTokenResponse = z.infer<typeof OauthAccessTokenResponseSchema>

export const RecommendationSchema = z
  .object({ id: z.string().meta({ description: 'Media ID' }) })
  .meta({ description: 'Media Recommendation', examples: [{ id: '123456789' }] })

export type Recommendation = z.infer<typeof RecommendationSchema>

export const RecommendationDataListSchema = z
  .object({
    data: z.array(RecommendationSchema).meta({ description: 'Recommended images' }).exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'Error list; appears only if there was an error' })
      .exactOptional(),
    message: z.string().meta({ description: 'Server-generated message, if any' }).exactOptional(),
    page: z.int().meta({ description: 'Current page that is returned' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'Total count of all results across all pages' })
      .exactOptional(),
  })
  .meta({
    description: 'List of recommended images',
    examples: [
      {
        data: [{ id: '123456789' }, { id: '99379946' }, { id: '133918412' }],
        page: 1,
        per_page: 5,
        total_count: 12,
      },
    ],
  })

export type RecommendationDataList = z.infer<typeof RecommendationDataListSchema>

export const RedownloadImageSchema = z
  .object({
    auth_cookie: CookieSchema.meta({
      description: '(Deprecated)',
      deprecated: true,
    }).exactOptional(),
    show_modal: z.boolean().meta({ description: '(Deprecated)', deprecated: true }).exactOptional(),
    size: z
      .enum(['small', 'medium', 'huge', 'supersize', 'vector'])
      .meta({ description: 'Size of the image' })
      .exactOptional(),
    verification_code: z
      .string()
      .meta({ description: '(Deprecated)', deprecated: true })
      .exactOptional(),
  })
  .meta({ description: 'Data required to redownload an image', examples: [{ size: 'small' }] })

export type RedownloadImage = z.infer<typeof RedownloadImageSchema>

export const RedownloadVideoSchema = z
  .object({
    auth_cookie: CookieSchema.meta({
      description: '(Deprecated)',
      deprecated: true,
    }).exactOptional(),
    show_modal: z.boolean().meta({ description: '(Deprecated)', deprecated: true }).exactOptional(),
    size: z
      .enum(['web', 'sd', 'hd', '4k'])
      .meta({ description: 'Size of the video' })
      .exactOptional(),
    verification_code: z
      .string()
      .meta({ description: '(Deprecated)', deprecated: true })
      .exactOptional(),
  })
  .meta({ description: 'Data required to redownload a video', examples: [{ size: 'web' }] })

export type RedownloadVideo = z.infer<typeof RedownloadVideoSchema>

export const RemoveCatalogCollectionItemSchema = z
  .object({ id: z.string() })
  .meta({ examples: [{ id: '123' }] })

export type RemoveCatalogCollectionItem = z.infer<typeof RemoveCatalogCollectionItemSchema>

export const RemoveCatalogCollectionItemsSchema = z
  .object({ items: z.array(RemoveCatalogCollectionItemSchema).min(1).max(50) })
  .meta({ examples: [{ items: [{ id: '123' }] }] })

export type RemoveCatalogCollectionItems = z.infer<typeof RemoveCatalogCollectionItemsSchema>

export const SFXAssetDetailsSchema = z
  .object({
    file_size: z.int().meta({ description: 'File size of the sound effect' }).exactOptional(),
    url: z.string().meta({ description: 'URL the sound effect is available at' }).exactOptional(),
  })
  .meta({
    description: 'Information about a file that is part of an sound effect asset',
    examples: [
      {
        file_size: 123,
        url: 'https://cdn.shutterstock.com/shutterstock/sfx/11222/preview_ecom_ster/hand-throw-catch-cellphone.mp3',
      },
    ],
  })

export type SFXAssetDetails = z.infer<typeof SFXAssetDetailsSchema>

export const SFXAssetsSchema = z
  .object({
    preview_mp3: SFXAssetDetailsSchema.exactOptional(),
    waveform: SFXAssetDetailsSchema.exactOptional(),
  })
  .meta({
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
  })

export type SFXAssets = z.infer<typeof SFXAssetsSchema>

export const SFXSchema = z
  .object({
    added_date: z.iso
      .date()
      .meta({ description: 'Date this sound effect was added to the Shutterstock library' })
      .exactOptional(),
    affiliate_url: z
      .string()
      .meta({
        description: 'Affiliate referral link; appears only for registered affiliate partners',
      })
      .exactOptional(),
    artist: z.string().meta({ description: 'Artist of the sound effect' }).exactOptional(),
    assets: SFXAssetsSchema.exactOptional(),
    contributor: ContributorSchema,
    description: z
      .string()
      .meta({ description: 'Description of this sound effect' })
      .exactOptional(),
    duration: z
      .number()
      .meta({ description: 'Duration of this sound effect in seconds' })
      .exactOptional(),
    id: z.string().meta({ description: 'Shutterstock ID of this sound effect' }),
    keywords: z
      .array(z.string().meta({ description: 'Keyword for this track' }))
      .meta({ description: 'List of all keywords for this sound effect' })
      .exactOptional(),
    media_type: z
      .string()
      .meta({ description: 'Media type of this track; should always be "sfx"' }),
    releases: z
      .array(z.string().meta({ description: 'Release of this sound effect' }))
      .meta({ description: 'List of all releases of this sound effect' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title of this sound effect' }).exactOptional(),
    updated_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time this sound effect was last updated' })
      .exactOptional(),
    url: z.string().meta({ description: '' }).exactOptional(),
  })
  .meta({
    description: 'SFX metadata',
    examples: [{ contributor: { id: '1234' }, id: '123', media_type: 'sfx' }],
  })

export type SFX = z.infer<typeof SFXSchema>

export const SFXDataListSchema = z
  .object({ data: z.array(SFXSchema).meta({ description: 'Sound Effects' }).exactOptional() })
  .meta({
    description: 'List of sound effects',
    examples: [{ data: [{ contributor: { id: '1234' }, id: '123', media_type: 'sfx' }] }],
  })

export type SFXDataList = z.infer<typeof SFXDataListSchema>

export const SFXSearchResultsSchema = z
  .object({
    data: z.array(SFXSchema).meta({ description: 'List of tracks' }),
    message: z.string().meta({ description: 'Server-generated message, if any' }).exactOptional(),
    page: z.int().meta({ description: 'Current page that is returned' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
    search_id: z.string().meta({ description: 'ID of the search' }),
    total_count: z.int().meta({ description: 'Total count of all results across all pages' }),
  })
  .meta({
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
  })

export type SFXSearchResults = z.infer<typeof SFXSearchResultsSchema>

export const SearchEntitiesRequestSchema = z
  .object({
    text: z
      .string()
      .min(1)
      .max(100000)
      .meta({ description: 'Plain text to extract keywords from' }),
  })
  .meta({
    description: 'Search entity request data',
    examples: [{ text: 'Planting flowers is a great way to make springtime more beautiful.' }],
  })

export type SearchEntitiesRequest = z.infer<typeof SearchEntitiesRequestSchema>

export const SearchEntitiesResponseSchema = z
  .object({
    keywords: z
      .array(z.string())
      .meta({ description: 'The top keywords from the submitted text' })
      .exactOptional(),
  })
  .meta({
    description: 'The response to a request for keyword analysis',
    examples: [{ keywords: ['planting', 'flowers', 'springtime', 'beautiful'] }],
  })

export type SearchEntitiesResponse = z.infer<typeof SearchEntitiesResponseSchema>

export const SfxUrlSchema = z
  .object({
    url: z
      .string()
      .meta({ description: 'URL that can be used to download the unwatermarked, licensed asset' }),
  })
  .meta({
    description: 'Sound effect license URL object',
    examples: [{ $ref: '#/components/schemas/Url/example' }],
  })

export type SfxUrl = z.infer<typeof SfxUrlSchema>

export const SubscriptionMetadataSchema = z
  .object({})
  .meta({
    description: 'Subscription metadata; different for each customer',
    examples: [
      {
        client: { is_required: false, name: 'purchase_order' },
        job: { is_required: true, name: 'client_name' },
        other: { is_required: false, name: 'custom_value' },
      },
    ],
  })

export type SubscriptionMetadata = z.infer<typeof SubscriptionMetadataSchema>

export const SubscriptionSchema = z
  .object({
    allotment: AllotmentSchema.exactOptional(),
    asset_type: z
      .string()
      .meta({
        description:
          'Identifier for the type of assets associated with this subscription (images, videos, audio, editorial)',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description of the subscription' })
      .exactOptional(),
    expiration_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date the subscription ends' })
      .exactOptional(),
    formats: z
      .array(LicenseFormatSchema)
      .meta({ description: 'List of formats that are licensable for the subscription' })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique internal identifier for the subscription' }),
    license: z
      .string()
      .meta({ description: 'Internal identifier for the type of subscription' })
      .exactOptional(),
    metadata: SubscriptionMetadataSchema.exactOptional(),
    price_per_download: PriceSchema.exactOptional(),
  })
  .meta({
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
  })

export type Subscription = z.infer<typeof SubscriptionSchema>

export const SubscriptionDataListSchema = z
  .object({
    data: z
      .array(SubscriptionSchema)
      .meta({ description: 'Subscriptions retrieved from this user' })
      .exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'Error list; appears only if there was an error' })
      .exactOptional(),
    message: z.string().meta({ description: 'Optional error message' }).exactOptional(),
    page: z.int().meta({ description: 'Current page that is being queried' }).exactOptional(),
    per_page: z
      .int()
      .meta({ description: 'Amount of subscriptions to show per page' })
      .exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'Total number of subscriptions for this user' })
      .exactOptional(),
  })
  .meta({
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
  })

export type SubscriptionDataList = z.infer<typeof SubscriptionDataListSchema>

export const SuggestionsSchema = z
  .object({ data: z.array(z.string()).meta({ description: 'Search suggestions' }).exactOptional() })
  .meta({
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
  })

export type Suggestions = z.infer<typeof SuggestionsSchema>

export const TestEchoSchema = z
  .object({ text: z.string().exactOptional() })
  .meta({ description: 'Text to echo in the response', examples: [{ text: 'Test string' }] })

export type TestEcho = z.infer<typeof TestEchoSchema>

export const TestValidateHeaderSchema = z
  .object({
    'user-agent': z
      .string()
      .meta({ description: 'User agent to expect in the response' })
      .exactOptional(),
  })
  .meta({
    description: 'Validation results',
    examples: [
      {
        'user-agent':
          'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/51.0.2704.103 Safari/537.36',
      },
    ],
  })

export type TestValidateHeader = z.infer<typeof TestValidateHeaderSchema>

export const TestValidateQuerySchema = z
  .object({
    id: z.int().meta({ description: 'Integer ID that was passed in the request' }),
    tag: z
      .array(z.string())
      .meta({ description: 'List of tags that were passed in the request' })
      .exactOptional(),
  })
  .meta({ description: 'Validation results', examples: [{ id: 123456, tag: ['string'] }] })

export type TestValidateQuery = z.infer<typeof TestValidateQuerySchema>

export const TestValidateSchema = z
  .object({
    header: TestValidateHeaderSchema.meta({
      description: 'Headers as included in the request',
    }).exactOptional(),
    query: TestValidateQuerySchema.meta({
      description: 'Query as included in the request',
    }).exactOptional(),
  })
  .meta({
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
  })

export type TestValidate = z.infer<typeof TestValidateSchema>

export const UpdateCatalogCollectionSchema = z
  .object({
    cover_asset: z.object({ id: z.string() }).exactOptional(),
    name: z.string().min(1).max(100000).exactOptional(),
    visibility: z.enum(['private', 'public']).exactOptional(),
  })
  .meta({ examples: [{ cover_asset: { id: '123' }, name: 'My Collection', visibility: 'public' }] })

export type UpdateCatalogCollection = z.infer<typeof UpdateCatalogCollectionSchema>

export const UpdatedMediaSchema = z
  .object({
    id: z.string().meta({ description: 'ID of the media' }),
    updated_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date that the media was updated' }),
    updates: z
      .array(z.string())
      .meta({ description: 'Types of updates that were made to the piece of media' }),
  })
  .meta({
    description: 'Information about a piece of updated media',
    examples: [
      { id: '123456789', updated_time: '2020-05-29T12:10:22-05:00', updates: ['addition', 'edit'] },
    ],
  })

export type UpdatedMedia = z.infer<typeof UpdatedMediaSchema>

export const UpdatedMediaDataListSchema = z
  .object({
    data: z.array(UpdatedMediaSchema).meta({ description: 'Updated media items' }).exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'Error list; appears only if there was an error' })
      .exactOptional(),
    message: z.string().meta({ description: 'Server-generated message, if any' }).exactOptional(),
    page: z.int().meta({ description: 'Current page that is returned' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'Total count of all results across all pages' })
      .exactOptional(),
  })
  .meta({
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
  })

export type UpdatedMediaDataList = z.infer<typeof UpdatedMediaDataListSchema>

export const UrlsSchema = z
  .object({ urls: z.array(z.string()).meta({ description: 'URLs' }) })
  .meta({ description: 'List of URLs', examples: [{ urls: ['string'] }] })

export type Urls = z.infer<typeof UrlsSchema>

export const UserDetailsSchema = z
  .object({
    contributor_id: z
      .string()
      .meta({ description: 'Unique internal identifier of the user, as a contributor' })
      .exactOptional(),
    customer_id: z
      .string()
      .meta({ description: 'Unique internal identifier of the user, as a purchaser' })
      .exactOptional(),
    email: z.string().meta({ description: 'Email address of the user' }).exactOptional(),
    first_name: z.string().meta({ description: 'First name of the user' }).exactOptional(),
    full_name: z
      .string()
      .meta({ description: 'Full name including first, middle, and last name of the user' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Unique internal identifier for the user, not tied to contributor or purchasing customer',
      })
      .exactOptional(),
    is_premier: z
      .boolean()
      .meta({
        description: 'True if the user has access to the Premier collection, false otherwise',
      })
      .exactOptional(),
    is_premier_parent: z
      .boolean()
      .meta({
        description:
          'True if the user has access to the Premier collection and also has child users',
      })
      .exactOptional(),
    language: z.string().meta({ description: 'Main language of the user account' }).exactOptional(),
    last_name: z.string().meta({ description: 'Last name of the user' }).exactOptional(),
    only_enhanced_license: z
      .boolean()
      .meta({ description: 'True if the user has an enterprise license, false otherwise' })
      .exactOptional(),
    only_sensitive_use: z
      .boolean()
      .meta({ description: 'True if the user has access to sensitive use only, false otherwise' })
      .exactOptional(),
    organization_id: z
      .string()
      .meta({
        description:
          "Unique internal identifier for the user's organization, specific to Premier users",
      })
      .exactOptional(),
    premier_permissions: z
      .array(z.string())
      .meta({ description: 'List of permissions allowed through the Premier client' })
      .exactOptional(),
    username: z.string().meta({ description: 'User name associated to the user' }).exactOptional(),
  })
  .meta({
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
  })

export type UserDetails = z.infer<typeof UserDetailsSchema>

export const VideoAssetsSchema = z
  .object({
    '4k': VideoSizeDetailsSchema.exactOptional(),
    hd: VideoSizeDetailsSchema.exactOptional(),
    preview_jpg: UrlSchema.exactOptional(),
    preview_mp4: UrlSchema.exactOptional(),
    preview_webm: UrlSchema.exactOptional(),
    sd: VideoSizeDetailsSchema.exactOptional(),
    thumb_jpg: UrlSchema.exactOptional(),
    thumb_jpgs: UrlsSchema.exactOptional(),
    thumb_mp4: UrlSchema.exactOptional(),
    thumb_webm: UrlSchema.exactOptional(),
    web: VideoSizeDetailsSchema.exactOptional(),
  })
  .meta({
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
  })

export type VideoAssets = z.infer<typeof VideoAssetsSchema>

export const VideoSchema = z
  .object({
    added_date: z.iso
      .date()
      .meta({ description: 'Date this video was added to the Shutterstock library' })
      .exactOptional(),
    affiliate_url: z
      .url()
      .meta({
        description: 'Affiliate referral link; appears only for registered affiliate partners',
      })
      .exactOptional(),
    aspect: z
      .number()
      .meta({ description: 'Aspect ratio of this video in decimal format, such as 0.6667' })
      .exactOptional(),
    aspect_ratio: z
      .string()
      .meta({ description: 'Aspect ratio of the video as a ratio, such as 16:9' })
      .exactOptional(),
    assets: VideoAssetsSchema.exactOptional(),
    categories: z.array(CategorySchema).meta({ description: 'List of categories' }).exactOptional(),
    contributor: ContributorSchema,
    description: z.string().meta({ description: 'Description of this video' }).exactOptional(),
    duration: z
      .number()
      .meta({ description: 'Duration of this video, in seconds' })
      .exactOptional(),
    has_model_release: z
      .boolean()
      .meta({
        description:
          'Whether or not this video has been released for use by the model appearing in it',
      })
      .exactOptional(),
    has_property_release: z
      .boolean()
      .meta({
        description:
          'Whether or not this video has received a release to show the landmark or property appearing in it',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'ID of the video' }),
    is_adult: z
      .boolean()
      .meta({ description: 'Whether or not this video contains adult content' })
      .exactOptional(),
    is_editorial: z
      .boolean()
      .meta({ description: 'Whether or not this video is editorial content' })
      .exactOptional(),
    keywords: z
      .array(z.string())
      .meta({ description: 'Keywords associated with the content of this video' })
      .exactOptional(),
    media_type: z
      .string()
      .meta({ description: 'Media type of this video, should always be "video"' }),
    models: z
      .array(ModelSchema)
      .meta({ description: 'List of models in this video' })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'Link to video information page; included only for certain accounts' })
      .exactOptional(),
  })
  .meta({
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
  })

export type Video = z.infer<typeof VideoSchema>

export const VideoCollectionItemDataListSchema = z
  .object({
    data: z
      .array(CollectionItemSchema)
      .meta({ description: 'Assets in the collection' })
      .exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'Error list; appears only if there was an error' })
      .exactOptional(),
    message: z.string().meta({ description: 'Server-generated message, if any' }).exactOptional(),
    page: z.int().meta({ description: 'The current page of results' }).exactOptional(),
    per_page: z.int().meta({ description: 'The number of results per page' }).exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'The total number of results across all pages' })
      .exactOptional(),
  })
  .meta({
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
  })

export type VideoCollectionItemDataList = z.infer<typeof VideoCollectionItemDataListSchema>

export const VideoDataListSchema = z
  .object({
    data: z.array(VideoSchema).meta({ description: 'Videos' }).exactOptional(),
    errors: z
      .array(ErrorSchema)
      .meta({ description: 'Error list; appears only if there was an error' })
      .exactOptional(),
    message: z.string().meta({ description: 'Server-generated message, if any' }).exactOptional(),
    page: z.int().meta({ description: 'Current page that is returned' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
    total_count: z
      .int()
      .meta({ description: 'Total count of all results across all pages' })
      .exactOptional(),
  })
  .meta({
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
  })

export type VideoDataList = z.infer<typeof VideoDataListSchema>

export const VideoSearchResultsSchema = z
  .object({
    data: z.array(VideoSchema).meta({ description: 'List of videos' }),
    message: z.string().meta({ description: 'Server-generated message, if any' }).exactOptional(),
    page: z.int().meta({ description: 'Current page that is returned' }).exactOptional(),
    per_page: z.int().meta({ description: 'Number of results per page' }).exactOptional(),
    search_id: z.string().meta({ description: 'Unique identifier for the search request' }),
    total_count: z.int().meta({ description: 'Total count of all results across all pages' }),
  })
  .meta({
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
  })

export type VideoSearchResults = z.infer<typeof VideoSearchResultsSchema>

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
  query: z.object({
    render_speed_over: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    band_id: z.string().exactOptional(),
    band_name: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).max(20),
      )
      .exactOptional(),
    instrument_name: z.string().exactOptional(),
    instrument_id: z.string().exactOptional(),
    tempo: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    tempo_to: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    tempo_from: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    name: z.string().exactOptional(),
    tag: z.string().exactOptional(),
  }),
  response: DescriptorsListResultSchema,
})

export const getV2AiAudioInstrumentsHandler = defineHandler({
  query: z.object({
    id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    name: z.string().exactOptional(),
    tag: z.string().exactOptional(),
  }),
  response: InstrumentsListResultSchema,
})

export const getV2AiAudioRendersHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: AudioRendersListResultsSchema,
})

export const postV2AiAudioRendersHandler = defineHandler({
  json: CreateAudioRendersRequestSchema,
  response: AudioRendersListResultsSchema,
})

export const getV2AudioHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.string().regex(/^[1-9]\d*$/))
        .min(1)
        .max(500),
    ),
    view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
    search_id: z.string().exactOptional(),
  }),
  response: AudioDataListSchema,
})

export const getV2AudioCollectionsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(150),
      )
      .default(100)
      .exactOptional(),
    embed: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['share_code', 'share_url'])),
      )
      .exactOptional(),
  }),
  response: CollectionDataListSchema,
})

export const postV2AudioCollectionsHandler = defineHandler({
  json: CollectionCreateRequestSchema,
  response: CollectionCreateResponseSchema,
})

export const getV2AudioCollectionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    embed: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['share_code', 'share_url'])),
      )
      .exactOptional(),
    share_code: z.string().exactOptional(),
  }),
  response: CollectionSchema,
})

export const postV2AudioCollectionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: CollectionUpdateRequestSchema,
})

export const deleteV2AudioCollectionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getV2AudioCollectionsIdItemsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(150),
      )
      .default(100)
      .exactOptional(),
    share_code: z.string().exactOptional(),
    sort: z.enum(['newest', 'oldest']).default('oldest').exactOptional(),
  }),
  response: CollectionItemDataListSchema,
})

export const postV2AudioCollectionsIdItemsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: CollectionItemRequestSchema,
})

export const deleteV2AudioCollectionsIdItemsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    item_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getV2AudioGenresHandler = defineHandler({
  query: z.object({ language: z.string().exactOptional() }),
  response: GenreListSchema,
})

export const getV2AudioInstrumentsHandler = defineHandler({
  query: z.object({ language: z.string().exactOptional() }),
  response: InstrumentListSchema,
})

export const getV2AudioLicensesHandler = defineHandler({
  query: z.object({
    audio_id: z.string().exactOptional(),
    license: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(200),
      )
      .default(20)
      .exactOptional(),
    sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
    username: z.string().exactOptional(),
    start_date: z.iso.datetime({ offset: true }).exactOptional(),
    end_date: z.iso.datetime({ offset: true }).exactOptional(),
    download_availability: z
      .enum(['all', 'downloadable', 'non_downloadable'])
      .default('all')
      .exactOptional(),
    team_history: z.stringbool().default(false).exactOptional(),
  }),
  response: DownloadHistoryDataListSchema,
})

export const postV2AudioLicensesHandler = defineHandler({
  query: z.object({
    license: z
      .enum([
        'audio_platform',
        'premier_music_basic',
        'premier_music_extended',
        'premier_music_pro',
        'premier_music_comp',
        'asset_all_music',
      ])
      .exactOptional(),
    search_id: z.string().exactOptional(),
  }),
  json: LicenseAudioRequestSchema,
  response: LicenseAudioResultDataListSchema,
})

export const postV2AudioLicensesIdDownloadsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AudioUrlSchema,
})

export const getV2AudioMoodsHandler = defineHandler({
  query: z.object({ language: z.string().exactOptional() }),
  response: MoodListSchema,
})

export const getV2AudioSearchHandler = defineHandler({
  query: z.object({
    artists: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    bpm: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    bpm_from: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    bpm_to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    duration: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    duration_from: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    duration_to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    genre: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    is_instrumental: z.stringbool().exactOptional(),
    instruments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    moods: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(500),
      )
      .default(20)
      .exactOptional(),
    query: z.string().exactOptional(),
    sort: z
      .enum(['score', 'ranking_all', 'artist', 'title', 'bpm', 'freshness', 'duration'])
      .exactOptional(),
    sort_order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    vocal_description: z.string().exactOptional(),
    view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
    fields: z.string().exactOptional(),
    library: z.enum(['shutterstock', 'premier']).default('premier').exactOptional(),
    language: z.string().exactOptional(),
  }),
  response: AudioSearchResultsSchema,
})

export const getV2AudioIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    view: z.enum(['minimal', 'full']).default('full').exactOptional(),
    search_id: z.string().exactOptional(),
  }),
  response: AudioSchema,
})

export const postV2BulkSearchImagesHandler = defineHandler({
  query: z.object({
    added_date: z.iso.date().exactOptional(),
    added_date_start: z.iso.date().exactOptional(),
    aspect_ratio_min: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().positive(),
      )
      .exactOptional(),
    aspect_ratio_max: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().positive(),
      )
      .exactOptional(),
    aspect_ratio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().positive(),
      )
      .exactOptional(),
    added_date_end: z.iso.date().exactOptional(),
    category: z.string().exactOptional(),
    color: z.string().exactOptional(),
    contributor: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    contributor_country: z
      .union([
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ])
      .exactOptional(),
    fields: z.string().exactOptional(),
    height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    height_from: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    height_to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    image_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['photo', 'illustration', 'vector'])),
      )
      .exactOptional(),
    keyword_safe_search: z.stringbool().default(true).exactOptional(),
    language: LanguageSchema.exactOptional(),
    license: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['commercial', 'editorial', 'enhanced']).default('commercial')),
      )
      .exactOptional(),
    model: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    orientation: z.enum(['horizontal', 'vertical']).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(20),
      )
      .default(20)
      .exactOptional(),
    people_model_released: z.stringbool().exactOptional(),
    people_age: z
      .enum(['infants', 'children', 'teenagers', '20s', '30s', '40s', '50s', '60s', 'older'])
      .exactOptional(),
    people_ethnicity: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    people_gender: z.enum(['male', 'female', 'both']).exactOptional(),
    people_number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(4),
      )
      .exactOptional(),
    region: z.union([z.string(), z.ipv4()]).exactOptional(),
    safe: z.stringbool().default(true).exactOptional(),
    sort: z.enum(['newest', 'popular', 'relevance', 'random']).default('popular').exactOptional(),
    spellcheck_query: z.stringbool().default(true).exactOptional(),
    view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
    width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    width_from: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    width_to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  json: BulkImageSearchRequestSchema,
  response: BulkImageSearchResultsSchema,
})

export const getV2CatalogCollectionsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2).max(50),
      )
      .default(20)
      .exactOptional(),
    sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
    shared: z.stringbool().default(false).exactOptional(),
  }),
  response: CatalogCollectionDataListSchema,
})

export const postV2CatalogCollectionsHandler = defineHandler({
  json: CreateCatalogCollectionSchema,
  response: CatalogCollectionSchema,
})

export const deleteV2CatalogCollectionsCollectionIdHandler = defineHandler({
  param: z.object({ collection_id: z.string() }),
})

export const patchV2CatalogCollectionsCollectionIdHandler = defineHandler({
  param: z.object({ collection_id: z.string() }),
  json: UpdateCatalogCollectionSchema,
  response: CatalogCollectionSchema,
})

export const postV2CatalogCollectionsCollectionIdItemsHandler = defineHandler({
  param: z.object({ collection_id: z.string() }),
  json: CreateCatalogCollectionItemsSchema,
  response: CatalogCollectionSchema,
})

export const deleteV2CatalogCollectionsCollectionIdItemsHandler = defineHandler({
  param: z.object({ collection_id: z.string() }),
  json: RemoveCatalogCollectionItemsSchema,
  response: CatalogCollectionSchema,
})

export const getV2CatalogSearchHandler = defineHandler({
  query: z.object({
    sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(500),
      )
      .default(20)
      .exactOptional(),
    query: z.string().exactOptional(),
    collection_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).max(50),
      )
      .meta({ examples: [['123456', '456789', '13579']] })
      .exactOptional(),
    asset_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum(['image', 'video', 'audio', 'elements', 'editorial-image', 'editorial-video']),
        ),
      )
      .meta({ examples: [['image', 'editorial-image']] })
      .exactOptional(),
  }),
  response: CatalogCollectionItemDataListSchema,
})

export const getV2ContributorsHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: ContributorProfileDataListSchema,
})

export const getV2ContributorsContributorIdHandler = defineHandler({
  param: z.object({ contributor_id: z.string() }),
  response: ContributorProfileSchema,
})

export const getV2ContributorsContributorIdCollectionsHandler = defineHandler({
  param: z.object({ contributor_id: z.string() }),
  query: z.object({ sort: z.enum(['newest', 'last_updated', 'item_count']).exactOptional() }),
  response: CollectionDataListSchema,
})

export const getV2ContributorsContributorIdCollectionsIdHandler = defineHandler({
  param: z.object({ contributor_id: z.string(), id: z.string() }),
  response: CollectionSchema,
})

export const getV2ContributorsContributorIdCollectionsIdItemsHandler = defineHandler({
  param: z.object({ contributor_id: z.string(), id: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .default(20)
      .exactOptional(),
    sort: z.enum(['newest', 'oldest']).exactOptional(),
  }),
  response: CollectionItemDataListSchema,
})

export const postV2CvImagesHandler = defineHandler({
  json: ImageCreateRequestSchema,
  response: ComputerVisionImageCreateResponseSchema,
})

export const getV2CvKeywordsHandler = defineHandler({
  query: z.object({ asset_id: z.union([z.string(), z.string()]) }),
  response: KeywordDataListSchema,
})

export const getV2CvSimilarImagesHandler = defineHandler({
  query: z.object({
    asset_id: z.string(),
    license: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['commercial', 'editorial'])),
      )
      .default(['commercial'])
      .exactOptional(),
    safe: z.stringbool().default(true).exactOptional(),
    language: LanguageSchema.exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(20)
      .exactOptional(),
    view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
  }),
  response: ImageSearchResultsSchema,
})

export const getV2CvSimilarVideosHandler = defineHandler({
  query: z.object({
    asset_id: z.string(),
    license: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['commercial', 'editorial'])),
      )
      .default(['commercial'])
      .exactOptional(),
    safe: z.stringbool().default(true).exactOptional(),
    language: LanguageSchema.exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(20)
      .exactOptional(),
    view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
  }),
  response: VideoSearchResultsSchema,
})

export const getV2EditorialCategoriesHandler = defineHandler({
  response: EditorialCategoryResultsSchema,
})

export const getV2EditorialImagesCategoriesHandler = defineHandler({
  response: EditorialImageCategoryResultsSchema,
})

export const getV2EditorialImagesLicensesHandler = defineHandler({
  query: z.object({
    image_id: z.string().exactOptional(),
    license: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(200),
      )
      .default(20)
      .exactOptional(),
    sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
    username: z.string().exactOptional(),
    start_date: z.iso.datetime({ offset: true }).exactOptional(),
    end_date: z.iso.datetime({ offset: true }).exactOptional(),
    download_availability: z
      .enum(['all', 'downloadable', 'non_downloadable'])
      .default('all')
      .exactOptional(),
    team_history: z.stringbool().default(false).exactOptional(),
  }),
  response: DownloadHistoryDataListSchema,
})

export const postV2EditorialImagesLicensesHandler = defineHandler({
  json: LicenseEditorialContentRequestSchema,
  response: LicenseEditorialContentResultsSchema,
})

export const getV2EditorialImagesLivefeedsHandler = defineHandler({
  query: z.object({
    country: z.string(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .default(20)
      .exactOptional(),
  }),
  response: EditorialImageLivefeedListSchema,
})

export const getV2EditorialImagesLivefeedsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ country: z.string() }),
  response: EditorialImageLivefeedSchema,
})

export const getV2EditorialImagesLivefeedsIdItemsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ country: z.string() }),
  response: EditorialImageContentDataListSchema,
})

export const getV2EditorialImagesSearchHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    sort: z.enum(['relevant', 'newest', 'oldest']).default('relevant').exactOptional(),
    category: z.string().exactOptional(),
    country: z.string(),
    supplier_code: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    date_start: z.iso.date().exactOptional(),
    date_end: z.iso.date().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .default(20)
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: EditorialSearchResultsSchema,
})

export const getV2EditorialImagesUpdatedHandler = defineHandler({
  query: z.object({
    type: z.enum(['edit', 'addition']),
    date_updated_start: z.iso.datetime({ offset: true }),
    date_updated_end: z.iso.datetime({ offset: true }),
    date_taken_start: z.iso.date().exactOptional(),
    date_taken_end: z.iso.date().exactOptional(),
    cursor: z.string().exactOptional(),
    sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
    supplier_code: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(5)),
      )
      .exactOptional(),
    country: z.string(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(100).max(500),
      )
      .default(500)
      .exactOptional(),
  }),
  response: EditorialUpdatedResultsSchema,
})

export const getV2EditorialImagesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ country: z.string() }),
  response: EditorialContentSchema,
})

export const postV2EditorialLicensesHandler = defineHandler({
  json: LicenseEditorialContentRequestSchema,
  response: LicenseEditorialContentResultsSchema,
})

export const getV2EditorialLivefeedsHandler = defineHandler({
  query: z.object({
    country: z.string(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .default(20)
      .exactOptional(),
  }),
  response: EditorialLivefeedListSchema,
})

export const getV2EditorialLivefeedsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ country: z.string() }),
  response: EditorialLivefeedSchema,
})

export const getV2EditorialLivefeedsIdItemsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ country: z.string() }),
  response: EditorialContentDataListSchema,
})

export const getV2EditorialSearchHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    sort: z.enum(['relevant', 'newest', 'oldest']).default('relevant').exactOptional(),
    category: z.string().exactOptional(),
    country: z.string(),
    supplier_code: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    date_start: z.iso.date().exactOptional(),
    date_end: z.iso.date().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .default(20)
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: EditorialSearchResultsSchema,
})

export const getV2EditorialUpdatedHandler = defineHandler({
  query: z.object({
    type: z.enum(['edit', 'addition']),
    date_updated_start: z.iso.datetime({ offset: true }),
    date_updated_end: z.iso.datetime({ offset: true }),
    date_taken_start: z.iso.date().exactOptional(),
    date_taken_end: z.iso.date().exactOptional(),
    cursor: z.string().exactOptional(),
    sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
    supplier_code: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(5)),
      )
      .exactOptional(),
    country: z.string(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(100).max(500),
      )
      .default(500)
      .exactOptional(),
  }),
  response: EditorialUpdatedResultsSchema,
})

export const getV2EditorialVideosCategoriesHandler = defineHandler({
  response: EditorialVideoCategoryResultsSchema,
})

export const getV2EditorialVideosLicensesHandler = defineHandler({
  query: z.object({
    video_id: z.string().exactOptional(),
    license: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(200),
      )
      .default(20)
      .exactOptional(),
    sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
    username: z.string().exactOptional(),
    start_date: z.iso.datetime({ offset: true }).exactOptional(),
    end_date: z.iso.datetime({ offset: true }).exactOptional(),
    download_availability: z
      .enum(['all', 'downloadable', 'non_downloadable'])
      .default('all')
      .exactOptional(),
    team_history: z.stringbool().default(false).exactOptional(),
  }),
  response: DownloadHistoryDataListSchema,
})

export const postV2EditorialVideosLicensesHandler = defineHandler({
  json: LicenseEditorialVideoContentRequestSchema,
  response: LicenseEditorialContentResultsSchema,
})

export const getV2EditorialVideosSearchHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    sort: z.enum(['relevant', 'newest', 'oldest']).default('relevant').exactOptional(),
    category: z.string().exactOptional(),
    country: z.string(),
    supplier_code: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    date_start: z.iso.date().exactOptional(),
    date_end: z.iso.date().exactOptional(),
    resolution: z.enum(['4k', 'high_definition', 'standard_definition']).exactOptional(),
    fps: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .default(20)
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: EditorialVideoSearchResultsSchema,
})

export const getV2EditorialVideosIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ country: z.string(), search_id: z.string().exactOptional() }),
  response: EditorialVideoContentSchema,
})

export const getV2EditorialIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ country: z.string(), search_id: z.string().exactOptional() }),
  response: EditorialContentSchema,
})

export const getV2ImagesHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()).max(500),
    ),
    view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
    search_id: z.string().exactOptional(),
  }),
  response: ImageDataListSchema,
})

export const postV2ImagesHandler = defineHandler({
  json: ImageCreateRequestSchema,
  response: ImageCreateResponseSchema,
})

export const getV2ImagesCategoriesHandler = defineHandler({
  query: z.object({ language: LanguageSchema.exactOptional() }),
  response: CategoryDataListSchema,
})

export const getV2ImagesCollectionsHandler = defineHandler({
  query: z.object({
    embed: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['share_code', 'share_url'])),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(150),
      )
      .default(100)
      .exactOptional(),
  }),
  response: CollectionDataListSchema,
})

export const postV2ImagesCollectionsHandler = defineHandler({
  json: CollectionCreateRequestSchema,
  response: CollectionCreateResponseSchema,
})

export const getV2ImagesCollectionsFeaturedHandler = defineHandler({
  query: z.object({
    embed: z.literal('share_url').exactOptional(),
    type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['photo', 'editorial', 'vector'])),
      )
      .exactOptional(),
    asset_hint: z.enum(['1x', '2x']).default('1x').exactOptional(),
  }),
  response: FeaturedCollectionDataListSchema,
})

export const getV2ImagesCollectionsFeaturedIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    embed: z.literal('share_url').exactOptional(),
    asset_hint: z.enum(['1x', '2x']).default('1x').exactOptional(),
  }),
  response: FeaturedCollectionSchema,
})

export const getV2ImagesCollectionsFeaturedIdItemsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(150),
      )
      .default(100)
      .exactOptional(),
  }),
  response: CollectionItemDataListSchema,
})

export const getV2ImagesCollectionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    embed: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['share_code', 'share_url'])),
      )
      .exactOptional(),
    share_code: z.string().exactOptional(),
  }),
  response: CollectionSchema,
})

export const postV2ImagesCollectionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: CollectionUpdateRequestSchema,
})

export const deleteV2ImagesCollectionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getV2ImagesCollectionsIdItemsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(150),
      )
      .default(100)
      .exactOptional(),
    share_code: z.string().exactOptional(),
    sort: z.enum(['newest', 'oldest']).default('oldest').exactOptional(),
  }),
  response: CollectionItemDataListSchema,
})

export const postV2ImagesCollectionsIdItemsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: CollectionItemRequestSchema,
})

export const deleteV2ImagesCollectionsIdItemsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    item_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getV2ImagesLicensesHandler = defineHandler({
  query: z.object({
    image_id: z
      .string()
      .regex(/^[1-9]\d*$/)
      .exactOptional(),
    license: z.string().regex(/^.+$/).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
    username: z.string().exactOptional(),
    start_date: z.iso.datetime({ offset: true }).exactOptional(),
    end_date: z.iso.datetime({ offset: true }).exactOptional(),
    download_availability: z
      .enum(['all', 'downloadable', 'non_downloadable'])
      .default('all')
      .exactOptional(),
    team_history: z.stringbool().default(false).exactOptional(),
  }),
  response: DownloadHistoryDataListSchema,
})

export const postV2ImagesLicensesHandler = defineHandler({
  query: z.object({
    subscription_id: z.string().exactOptional(),
    format: z.enum(['eps', 'jpg']).exactOptional(),
    size: z.enum(['small', 'medium', 'huge', 'vector', 'custom']).default('huge').exactOptional(),
    search_id: z.string().exactOptional(),
  }),
  json: LicenseImageRequestSchema,
  response: LicenseImageResultDataListSchema,
})

export const postV2ImagesLicensesIdDownloadsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: RedownloadImageSchema,
  response: UrlSchema,
})

export const getV2ImagesRecommendationsHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    max_items: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(20)
      .exactOptional(),
    safe: z.stringbool().default(true).exactOptional(),
  }),
  response: RecommendationDataListSchema,
})

export const getV2ImagesSearchHandler = defineHandler({
  query: z.object({
    added_date: z.iso.date().exactOptional(),
    added_date_start: z.iso.date().exactOptional(),
    aspect_ratio_min: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().positive(),
      )
      .exactOptional(),
    aspect_ratio_max: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().positive(),
      )
      .exactOptional(),
    aspect_ratio: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().positive(),
      )
      .exactOptional(),
    ai_search: z.stringbool().exactOptional(),
    ai_labels_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(500),
      )
      .default(20)
      .exactOptional(),
    ai_industry: z
      .enum(['automotive', 'cpg', 'finance', 'healthcare', 'retail', 'technology'])
      .exactOptional(),
    ai_objective: z.enum(['awareness', 'traffic', 'conversions']).exactOptional(),
    added_date_end: z.iso.date().exactOptional(),
    category: z.string().exactOptional(),
    color: z.string().exactOptional(),
    contributor: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    contributor_country: z
      .union([
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ])
      .exactOptional(),
    fields: z.string().exactOptional(),
    height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    height_from: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    height_to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    image_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['photo', 'illustration', 'vector'])),
      )
      .exactOptional(),
    keyword_safe_search: z.stringbool().default(true).exactOptional(),
    language: LanguageSchema.exactOptional(),
    license: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['commercial', 'editorial', 'enhanced']).default('commercial')),
      )
      .exactOptional(),
    model: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    orientation: z.enum(['horizontal', 'vertical']).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(500),
      )
      .default(20)
      .exactOptional(),
    people_model_released: z.stringbool().exactOptional(),
    people_age: z
      .enum(['infants', 'children', 'teenagers', '20s', '30s', '40s', '50s', '60s', 'older'])
      .exactOptional(),
    people_ethnicity: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    people_gender: z.enum(['male', 'female', 'both']).exactOptional(),
    people_number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(4),
      )
      .exactOptional(),
    query: z.string().exactOptional(),
    region: z.union([z.string(), z.ipv4()]).exactOptional(),
    safe: z.stringbool().default(true).exactOptional(),
    sort: z.enum(['newest', 'popular', 'relevance', 'random']).default('popular').exactOptional(),
    spellcheck_query: z.stringbool().default(true).exactOptional(),
    view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
    width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    width_from: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    width_to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ImageSearchResultsSchema,
})

export const getV2ImagesSearchSuggestionsHandler = defineHandler({
  query: z.object({
    query: z.string(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(25),
      )
      .default(10)
      .exactOptional(),
  }),
  response: SuggestionsSchema,
})

export const postV2ImagesSearchSuggestionsHandler = defineHandler({
  json: SearchEntitiesRequestSchema,
  response: SearchEntitiesResponseSchema,
})

export const getV2ImagesUpdatedHandler = defineHandler({
  query: z.object({
    type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['addition', 'deletion', 'edit'])),
      )
      .exactOptional(),
    start_date: z.iso.date().exactOptional(),
    end_date: z.iso.date().exactOptional(),
    interval: z.string().default('1 HOUR').exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2000),
      )
      .default(100)
      .exactOptional(),
    sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
  }),
  response: UpdatedMediaDataListSchema,
})

export const getV2ImagesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    language: LanguageSchema.exactOptional(),
    view: z.enum(['minimal', 'full']).default('full').exactOptional(),
    search_id: z.string().exactOptional(),
  }),
  response: ImageSchema,
})

export const getV2ImagesIdSimilarHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^([1-9]\d*)|(U[a-zA-Z0-9]+)$/) }),
  query: z.object({
    language: LanguageSchema.exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(20)
      .exactOptional(),
    view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
  }),
  response: ImageSearchResultsSchema,
})

export const postV2OauthAccessTokenHandler = defineHandler({
  form: z.object({
    client_id: z.string().meta({ description: 'Client ID (Consumer Key) of your application' }),
    client_secret: z
      .string()
      .meta({ description: 'Client Secret (Consumer Secret) of your application' })
      .exactOptional(),
    code: z
      .string()
      .meta({
        description:
          'Response code from the /oauth/authorize flow; required if grant_type=authorization_code',
      })
      .exactOptional(),
    expires: z
      .enum(['true', 'false'])
      .default('false')
      .meta({
        description:
          'Whether or not the token expires, expiring tokens come with a refresh_token to renew the access_token',
      })
      .exactOptional(),
    grant_type: z
      .enum(['authorization_code', 'client_credentials', 'refresh_token'])
      .meta({
        description:
          'Grant type: authorization_code generates user tokens, client_credentials generates short-lived client grants',
      }),
    realm: z
      .enum(['customer', 'contributor'])
      .default('customer')
      .meta({ description: "User type to be authorized (usually 'customer')" })
      .exactOptional(),
    refresh_token: z
      .string()
      .meta({
        description: 'Pass this along with grant_type=refresh_token to get a fresh access token',
      })
      .exactOptional(),
  }),
  json: z.object({
    client_id: z.string().meta({ description: 'Client ID (Consumer Key) of your application' }),
    client_secret: z
      .string()
      .meta({ description: 'Client Secret (Consumer Secret) of your application' })
      .exactOptional(),
    code: z
      .string()
      .meta({
        description:
          'Response code from the /oauth/authorize flow; required if grant_type=authorization_code',
      })
      .exactOptional(),
    expires: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether or not the token expires, expiring tokens come with a refresh_token to renew the access_token',
      })
      .exactOptional(),
    grant_type: z
      .enum(['authorization_code', 'client_credentials', 'refresh_token'])
      .meta({
        description:
          'Grant type: authorization_code generates user tokens, client_credentials generates short-lived client grants',
      }),
    realm: z
      .enum(['customer', 'contributor'])
      .default('customer')
      .meta({ description: "User type to be authorized (usually 'customer')" })
      .exactOptional(),
    refresh_token: z
      .string()
      .meta({
        description: 'Pass this along with grant_type=refresh_token to get a fresh access token',
      })
      .exactOptional(),
  }),
  response: OauthAccessTokenResponseSchema,
})

export const getV2OauthAuthorizeHandler = defineHandler({
  query: z.object({
    client_id: z.string(),
    realm: z.enum(['customer', 'contributor']).default('customer').exactOptional(),
    redirect_uri: z.string(),
    response_type: z.literal('code'),
    scope: z.string().default('user.view').exactOptional(),
    state: z.string(),
  }),
})

export const getV2SfxHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()).max(500),
    ),
    view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
    language: LanguageSchema.exactOptional(),
    library: z.enum(['shutterstock', 'premier', 'premiumbeat']).exactOptional(),
    search_id: z.string().exactOptional(),
  }),
  response: SFXDataListSchema,
})

export const getV2SfxLicensesHandler = defineHandler({
  query: z.object({
    sfx_id: z
      .string()
      .regex(/^[1-9]\d*$/)
      .exactOptional(),
    license: z.string().regex(/^.+$/).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
    username: z.string().regex(/^.+$/).exactOptional(),
    start_date: z.iso.datetime({ offset: true }).exactOptional(),
    end_date: z.iso.datetime({ offset: true }).exactOptional(),
    license_id: z.string().regex(/^.+$/).exactOptional(),
    download_availability: z
      .enum(['all', 'downloadable', 'non_downloadable'])
      .default('all')
      .exactOptional(),
    team_history: z.stringbool().default(false).exactOptional(),
  }),
  response: DownloadHistoryDataListSchema,
})

export const postV2SfxLicensesHandler = defineHandler({
  json: LicenseSFXRequestSchema,
  response: LicenseSFXResultDataListSchema,
})

export const postV2SfxLicensesIdDownloadsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SfxUrlSchema,
})

export const getV2SfxSearchHandler = defineHandler({
  query: z.object({
    added_date: z.iso.date().exactOptional(),
    added_date_start: z.iso.date().exactOptional(),
    added_date_end: z.iso.date().exactOptional(),
    duration: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    duration_from: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    duration_to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(20)
      .exactOptional(),
    query: z.string().exactOptional(),
    safe: z.stringbool().default(true).exactOptional(),
    sort: z
      .enum(['popular', 'newest', 'relevance', 'random', 'oldest'])
      .default('popular')
      .exactOptional(),
    view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
    language: LanguageSchema.exactOptional(),
  }),
  response: SFXSearchResultsSchema,
})

export const getV2SfxIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    language: LanguageSchema.exactOptional(),
    view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
    library: z.enum(['shutterstock', 'premier', 'premiumbeat']).exactOptional(),
    search_id: z.string().exactOptional(),
  }),
  response: SFXSchema,
})

export const getV2TestHandler = defineHandler({
  query: z.object({ text: z.string().default('ok').exactOptional() }),
  response: TestEchoSchema,
})

export const getV2TestValidateHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    tag: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({ 'user-agent': z.string().exactOptional() }),
  response: TestValidateSchema,
})

export const getV2UserHandler = defineHandler({ response: UserDetailsSchema })

export const getV2UserAccessTokenHandler = defineHandler({ response: AccessTokenDetailsSchema })

export const getV2UserSubscriptionsHandler = defineHandler({ response: SubscriptionDataListSchema })

export const getV2VideosHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()).min(1).max(500),
    ),
    view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
    search_id: z.string().exactOptional(),
  }),
  response: VideoDataListSchema,
})

export const getV2VideosCategoriesHandler = defineHandler({
  query: z.object({ language: LanguageSchema.exactOptional() }),
  response: CategoryDataListSchema,
})

export const getV2VideosCollectionsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(150),
      )
      .default(100)
      .exactOptional(),
    embed: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['share_code', 'share_url'])),
      )
      .exactOptional(),
  }),
  response: CollectionDataListSchema,
})

export const postV2VideosCollectionsHandler = defineHandler({
  json: CollectionCreateRequestSchema,
  response: CollectionCreateResponseSchema,
})

export const getV2VideosCollectionsFeaturedHandler = defineHandler({
  query: z.object({ embed: z.literal('share_url').exactOptional() }),
  response: FeaturedCollectionDataListSchema,
})

export const getV2VideosCollectionsFeaturedIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ embed: z.literal('share_url').exactOptional() }),
  response: FeaturedCollectionSchema,
})

export const getV2VideosCollectionsFeaturedIdItemsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(150),
      )
      .default(100)
      .exactOptional(),
  }),
  response: VideoCollectionItemDataListSchema,
})

export const getV2VideosCollectionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    embed: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['share_code', 'share_url'])),
      )
      .exactOptional(),
    share_code: z.string().exactOptional(),
  }),
  response: CollectionSchema,
})

export const postV2VideosCollectionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: CollectionUpdateRequestSchema,
})

export const deleteV2VideosCollectionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getV2VideosCollectionsIdItemsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(150),
      )
      .default(100)
      .exactOptional(),
    share_code: z.string().exactOptional(),
    sort: z.enum(['newest', 'oldest']).default('oldest').exactOptional(),
  }),
  response: CollectionItemDataListSchema,
})

export const postV2VideosCollectionsIdItemsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: CollectionItemRequestSchema,
})

export const deleteV2VideosCollectionsIdItemsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    item_id: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getV2VideosLicensesHandler = defineHandler({
  query: z.object({
    video_id: z
      .string()
      .regex(/^[1-9]\d*$/)
      .exactOptional(),
    license: z.string().regex(/^.+$/).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
    username: z.string().exactOptional(),
    start_date: z.iso.datetime({ offset: true }).exactOptional(),
    end_date: z.iso.datetime({ offset: true }).exactOptional(),
    download_availability: z
      .enum(['all', 'downloadable', 'non_downloadable'])
      .default('all')
      .exactOptional(),
    team_history: z.stringbool().default(false).exactOptional(),
  }),
  response: DownloadHistoryDataListSchema,
})

export const postV2VideosLicensesHandler = defineHandler({
  query: z.object({
    subscription_id: z.string().exactOptional(),
    size: z.enum(['web', 'sd', 'hd', '4k']).default('web').exactOptional(),
    search_id: z.string().exactOptional(),
  }),
  json: LicenseVideoRequestSchema,
  response: LicenseVideoResultDataListSchema,
})

export const postV2VideosLicensesIdDownloadsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: RedownloadVideoSchema,
  response: UrlSchema,
})

export const getV2VideosSearchHandler = defineHandler({
  query: z.object({
    added_date: z.iso.date().exactOptional(),
    added_date_start: z.iso.date().exactOptional(),
    added_date_end: z.iso.date().exactOptional(),
    aspect_ratio: z.enum(['4_3', '16_9', 'nonstandard']).exactOptional(),
    category: z.string().exactOptional(),
    contributor: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    contributor_country: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    duration: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    duration_from: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    duration_to: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    fps: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    fps_from: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    fps_to: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    keyword_safe_search: z.stringbool().default(true).exactOptional(),
    language: LanguageSchema.exactOptional(),
    license: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['commercial', 'editorial']).default('commercial')),
      )
      .exactOptional(),
    model: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(500),
      )
      .default(20)
      .exactOptional(),
    people_age: z
      .enum(['infants', 'children', 'teenagers', '20s', '30s', '40s', '50s', '60s', 'older'])
      .exactOptional(),
    people_ethnicity: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    people_gender: z.enum(['male', 'female', 'both']).exactOptional(),
    people_number: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(4),
      )
      .exactOptional(),
    people_model_released: z.stringbool().exactOptional(),
    query: z.string().exactOptional(),
    resolution: z.enum(['4k', 'standard_definition', 'high_definition']).exactOptional(),
    safe: z.stringbool().default(true).exactOptional(),
    sort: z.enum(['newest', 'popular', 'relevance', 'random']).default('popular').exactOptional(),
    view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
  }),
  response: VideoSearchResultsSchema,
})

export const getV2VideosSearchSuggestionsHandler = defineHandler({
  query: z.object({
    query: z.string(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(25),
      )
      .default(10)
      .exactOptional(),
  }),
  response: SuggestionsSchema,
})

export const getV2VideosUpdatedHandler = defineHandler({
  query: z.object({
    start_date: z.iso.date().exactOptional(),
    end_date: z.iso.date().exactOptional(),
    interval: z.string().default('1 HOUR').exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2000),
      )
      .default(100)
      .exactOptional(),
    sort: z.enum(['newest', 'oldest']).default('newest').exactOptional(),
  }),
  response: UpdatedMediaDataListSchema,
})

export const getV2VideosIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    language: LanguageSchema.exactOptional(),
    view: z.enum(['minimal', 'full']).default('full').exactOptional(),
    search_id: z.string().exactOptional(),
  }),
  response: VideoSchema,
})

export const getV2VideosIdSimilarHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    language: LanguageSchema.exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(20)
      .exactOptional(),
    view: z.enum(['minimal', 'full']).default('minimal').exactOptional(),
  }),
  response: VideoSearchResultsSchema,
})
