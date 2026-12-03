import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccessTokenDetailsSchema = v.pipe(
  v.partial(
    v.object({
      client_id: v.pipe(v.string(), v.description('Client ID that is associated with the user')),
      contributor_id: v.pipe(
        v.string(),
        v.description('Contributor ID that is associated with the user'),
      ),
      customer_id: v.pipe(
        v.string(),
        v.description('Customer ID that is associated with the user'),
      ),
      expires_in: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Number of seconds until the access token expires; no expiration if this value is null',
        ),
      ),
      organization_id: v.pipe(
        v.string(),
        v.description('Organization ID that is associated with the user'),
      ),
      realm: v.pipe(v.picklist(['customer', 'contributor']), v.description('Type of access token')),
      scopes: v.pipe(
        v.array(v.string()),
        v.description('Scopes that this access token provides when used as authentication'),
      ),
      user_id: v.pipe(v.string(), v.description('User ID that is associated with the user')),
      username: v.pipe(v.string(), v.description('User name that is associated with the user')),
    }),
  ),
  v.description('Access token details that are currently associated with this user'),
  v.metadata({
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
  }),
)

export type AccessTokenDetails = v.InferOutput<typeof AccessTokenDetailsSchema>

export const AlbumSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The album ID')),
    title: v.pipe(v.string(), v.description('The album title')),
  }),
  v.description('Album metadata'),
  v.metadata({ examples: [{ id: '1234567', title: 'Happy Music' }] }),
)

export type Album = v.InferOutput<typeof AlbumSchema>

export const AllotmentSchema = v.pipe(
  v.partial(
    v.object({
      downloads_left: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of credits remaining in the subscription'),
      ),
      downloads_limit: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of credits available to this subscription'),
      ),
      end_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date the subscription ends'),
      ),
      start_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date the subscription started'),
      ),
    }),
  ),
  v.description('An allotment of credits as part of a subscription'),
  v.metadata({
    examples: [
      {
        downloads_left: 5,
        downloads_limit: 10,
        end_time: '2020-05-29T12:10:22-05:00',
        start_time: '2020-05-29T12:10:22-05:00',
      },
    ],
  }),
)

export type Allotment = v.InferOutput<typeof AllotmentSchema>

export const ArtistSchema = v.pipe(
  v.object({ name: v.pipe(v.string(), v.description("The artist's name")) }),
  v.description('Metadata about the artist that created the media'),
  v.metadata({ examples: [{ name: 'The Happy Tunes Band' }] }),
)

export type Artist = v.InferOutput<typeof ArtistSchema>

export const AudioAssetDetailsSchema = v.pipe(
  v.partial(
    v.object({
      file_size: v.pipe(v.pipe(v.number(), v.integer()), v.description('File size of the track')),
      url: v.pipe(v.string(), v.description('URL the track is available at')),
    }),
  ),
  v.description('Information about a file that is part of an audio asset'),
  v.metadata({
    examples: [
      {
        file_size: 4453197,
        url: 'https://ak.picdn.net/shutterstock/audio/442583/preview/preview.mp3',
      },
    ],
  }),
)

export type AudioAssetDetails = v.InferOutput<typeof AudioAssetDetailsSchema>

export const ShortsLoopsStemsSchema = v.pipe(
  v.partial(
    v.object({
      loops: v.record(v.string(), v.partial(v.object({ url: v.string() }))),
      shorts: v.record(v.string(), v.partial(v.object({ url: v.string() }))),
      stems: v.record(v.string(), v.partial(v.object({ url: v.string() }))),
    }),
  ),
  v.description('Links for Shorts, Loops and Stems previews'),
  v.metadata({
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
  }),
)

export type ShortsLoopsStems = v.InferOutput<typeof ShortsLoopsStemsSchema>

export const AudioAssetsSchema = v.pipe(
  v.partial(
    v.object({
      album_art: AudioAssetDetailsSchema,
      clean_audio: AudioAssetDetailsSchema,
      original_audio: AudioAssetDetailsSchema,
      preview_mp3: AudioAssetDetailsSchema,
      preview_ogg: AudioAssetDetailsSchema,
      shorts_loops_stems: ShortsLoopsStemsSchema,
      waveform: AudioAssetDetailsSchema,
    }),
  ),
  v.description('Files that are available as part of an audio asset'),
  v.metadata({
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
  }),
)

export type AudioAssets = v.InferOutput<typeof AudioAssetsSchema>

export const ContributorSchema = v.pipe(
  v.object({ id: v.pipe(v.string(), v.description('ID of the contributor')) }),
  v.description('Information about a contributor'),
  v.metadata({ examples: [{ id: '12345678' }] }),
)

export type Contributor = v.InferOutput<typeof ContributorSchema>

export const ModelReleaseSchema = v.pipe(
  v.partial(
    v.object({ id: v.pipe(v.string(), v.description('ID of the model or property release')) }),
  ),
  v.description('Model and property release metadata'),
  v.metadata({ examples: [{ id: '123456789' }] }),
)

export type ModelRelease = v.InferOutput<typeof ModelReleaseSchema>

export const AudioSchema = v.pipe(
  v.object({
    added_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Date this track was added to the Shutterstock library'),
      ),
    ),
    affiliate_url: v.optional(
      v.pipe(
        v.string(),
        v.description('Affiliate referral link; appears only for registered affiliate partners'),
      ),
    ),
    album: v.optional(AlbumSchema),
    artists: v.optional(v.pipe(v.array(ArtistSchema), v.description('List of artists'))),
    assets: v.optional(AudioAssetsSchema),
    bpm: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('BPM (beats per minute) of this track'),
      ),
    ),
    contributor: ContributorSchema,
    deleted_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.description('Description of this track'))),
    duration: v.optional(v.pipe(v.number(), v.description('Duration of this track in seconds'))),
    genres: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('Genre that is associated with this track'))),
        v.description('List of all genres for this track'),
      ),
    ),
    id: v.pipe(v.string(), v.description('Shutterstock ID of this track')),
    instruments: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('Instrument that appears in this track'))),
        v.description('List of all instruments that appear in this track'),
      ),
    ),
    is_adult: v.optional(
      v.pipe(v.boolean(), v.description('Whether or not this track contains adult content')),
    ),
    is_instrumental: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether or not this track is purely instrumental (lacking lyrics)'),
      ),
    ),
    isrc: v.optional(v.pipe(v.string(), v.description(''))),
    keywords: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('Keyword for this track'))),
        v.description('List of all keywords for this track'),
      ),
    ),
    language: v.optional(v.pipe(v.string(), v.description("Language of this track's lyrics"))),
    lyrics: v.optional(v.pipe(v.string(), v.description('Lyrics of this track'))),
    media_type: v.pipe(
      v.string(),
      v.description('Media type of this track; should always be "audio"'),
    ),
    model_releases: v.optional(
      v.pipe(
        v.array(ModelReleaseSchema),
        v.description('List of all model releases for this track'),
      ),
    ),
    moods: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('Mood of this track'))),
        v.description('List of all moods of this track'),
      ),
    ),
    published_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time this track was published'),
      ),
    ),
    recording_version: v.optional(
      v.pipe(v.string(), v.description('Recording version of this track')),
    ),
    releases: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('Release of this track'))),
        v.description('List of all releases of this track'),
      ),
    ),
    similar_artists: v.optional(
      v.pipe(v.array(ArtistSchema), v.description('List of all similar artists of this track')),
    ),
    submitted_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time this track was submitted'),
      ),
    ),
    title: v.optional(v.pipe(v.string(), v.description('Title of this track'))),
    updated_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time this track was last updated'),
      ),
    ),
    url: v.optional(v.pipe(v.string(), v.description(''))),
    vocal_description: v.optional(
      v.pipe(v.string(), v.description('Vocal description of this track')),
    ),
  }),
  v.description('Audio metadata'),
  v.metadata({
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
  }),
)

export type Audio = v.InferOutput<typeof AudioSchema>

export const ErrorSchema = v.pipe(
  v.object({
    code: v.optional(v.pipe(v.string(), v.description('The error code of this error'))),
    data: v.optional(v.pipe(v.string(), v.description('Debugging information about the error'))),
    items: v.optional(
      v.pipe(v.array(v.object({})), v.description('A list of items that produced the error')),
    ),
    message: v.pipe(v.string(), v.description('Specific details about this error')),
    path: v.optional(
      v.pipe(v.string(), v.description('Internal code reference to the source of the error')),
    ),
  }),
  v.description('Error object'),
  v.metadata({
    examples: [
      {
        code: 'VALIDATION_INVALID_TYPE',
        data: "'10'",
        message: 'Invalid type: string should be integer',
        path: '$.query.page',
      },
    ],
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const AudioDataListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(AudioSchema), v.description('Tracks')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Error list; appears only if there was an error'),
      ),
      message: v.pipe(v.string(), v.description('Server-generated message, if any')),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page that is returned')),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of results per page'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total count of all results across all pages'),
      ),
    }),
  ),
  v.description('List of tracks'),
  v.metadata({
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
  }),
)

export type AudioDataList = v.InferOutput<typeof AudioDataListSchema>

export const AudioRendersFilesListSchema = v.pipe(
  v.object({
    bits_sample: v.pipe(
      v.number(),
      v.description('The bit depth of the audio files in bits/sample'),
    ),
    content_type: v.pipe(v.string(), v.description('The content-type of the file')),
    download_url: v.pipe(
      v.string(),
      v.description(
        'The internet-accessible URL from which the file can be downloaded. Any redirects encountered when using this URL must be followed',
      ),
    ),
    filename: v.pipe(
      v.string(),
      v.description(
        'The user-specified file name suggestion from the render request; this file name becomes the filename property of the Content-Disposition header when the user downloads the rendered audio file',
      ),
    ),
    frequency_hz: v.pipe(
      v.number(),
      v.description('The Sample rate of the audio files in Hertz (Hz)'),
    ),
    kbits_second: v.pipe(
      v.number(),
      v.description('The data rate of the audio files in kilobits/second'),
    ),
    size_bytes: v.pipe(v.number(), v.description('Size of the file in bytes')),
    tracks: v.pipe(
      v.array(v.string()),
      v.description('An array of track names included in the file'),
    ),
  }),
  v.description('Files associated with the render'),
  v.metadata({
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
  }),
)

export type AudioRendersFilesList = v.InferOutput<typeof AudioRendersFilesListSchema>

export const AudioRenderTimelineSpanInstrumentGroupStatusSchema = v.pipe(
  v.object({
    beat: v.pipe(
      v.number(),
      v.description('The beat, relative to the span, at which the status begins'),
    ),
    status: v.pipe(
      v.picklist(['active', 'inactive']),
      v.description('Whether the instrument is playing or not'),
    ),
  }),
  v.description('The status of an instrument at a specific beat'),
  v.metadata({ examples: [{ beat: 12, status: 'active' }] }),
)

export type AudioRenderTimelineSpanInstrumentGroupStatus = v.InferOutput<
  typeof AudioRenderTimelineSpanInstrumentGroupStatusSchema
>

export const AudioRenderTimelineSpanInstrumentGroupSchema = v.pipe(
  v.object({
    instrument_group: v.pipe(v.string(), v.description('The instrument ID')),
    statuses: v.optional(
      v.pipe(
        v.array(AudioRenderTimelineSpanInstrumentGroupStatusSchema),
        v.description('An array of status objects'),
      ),
    ),
  }),
  v.description('An instrument and the status objects that specify when that instrument plays'),
  v.metadata({
    examples: [
      { instrument_group: 'bright_roomy_kit', statuses: [{ beat: 12, status: 'active' }] },
    ],
  }),
)

export type AudioRenderTimelineSpanInstrumentGroup = v.InferOutput<
  typeof AudioRenderTimelineSpanInstrumentGroupSchema
>

export const AudioRenderTimelineSpanRegionSchema = v.pipe(
  v.object({
    beat: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The beat, relative to the span, at which the region object's music begins"),
    ),
    descriptor: v.pipe(v.string(), v.description('The descriptor ID needed to compose the music')),
    end_type: v.optional(
      v.pipe(
        v.object({
          beat: v.pipe(
            v.number(),
            v.description(
              'The beat, relative to the start of the active region, at which the end_type begins; in other words, the ending starts on this beat of the region',
            ),
          ),
          event: v.pipe(v.picklist(['ending', 'transition']), v.description('The type of event')),
          type: v.pipe(
            v.picklist(['ringout', 'cut']),
            v.description(
              'The specific action to perform; if the event type is "ending" then this must be "ringout" and if event type is "transition" this must be "cut"',
            ),
          ),
        }),
        v.description('A high-level description of how a region ends'),
      ),
    ),
    id: v.pipe(
      v.number(),
      v.description('An identifier which must be unique within the parent span'),
    ),
    key: v.optional(
      v.pipe(
        v.partial(
          v.object({
            tonic_accidental: v.pipe(
              v.picklist(['double flat', 'flat', 'natural', 'sharp', 'double sharp']),
              v.description(
                'A text representation of the accidental; if this field is specified, the tonic_note field should also be specified',
              ),
            ),
            tonic_note: v.pipe(
              v.picklist(['c', 'd', 'e', 'f', 'g', 'a', 'b']),
              v.description(
                'A text representation of the musical note; if this field is specified, the tonic_accidental field should also be specified',
              ),
            ),
            tonic_quality: v.pipe(
              v.picklist([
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
              ]),
              v.description(
                'The scale quality; if this field is not specified, the API selects the quality automatically',
              ),
              v.metadata({ examples: ['major'] }),
            ),
          }),
        ),
        v.description('The key signature active at the beginning of the region'),
      ),
    ),
    region: v.pipe(v.picklist(['music', 'silence']), v.description('The type of region')),
  }),
  v.description('A period of music or silence, measured in beats'),
  v.metadata({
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
  }),
)

export type AudioRenderTimelineSpanRegion = v.InferOutput<
  typeof AudioRenderTimelineSpanRegionSchema
>

export const AudioRenderTimelineSpanTempoChangesSchema = v.pipe(
  v.object({
    tempo: v.pipe(v.number(), v.description('The tempo, in beats per minute, active at this time')),
    time: v.pipe(v.number(), v.description('The time, in seconds, at which the tempo exists')),
  }),
  v.description(
    'An inflection point in a tempo curve; the API creates the overall tempo by using a linear interpolation of the time between each tempo change',
  ),
  v.metadata({ examples: [{ tempo: 86, time: 5 }] }),
)

export type AudioRenderTimelineSpanTempoChanges = v.InferOutput<
  typeof AudioRenderTimelineSpanTempoChangesSchema
>

export const AudioRenderTimelineSpanSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.number(),
        v.description('An identifier which must be unique within the parent span'),
      ),
    ),
    instrument_groups: v.optional(
      v.pipe(
        v.array(AudioRenderTimelineSpanInstrumentGroupSchema),
        v.description('An array of instrument_group objects that are used in this span'),
      ),
    ),
    regions: v.optional(
      v.pipe(
        v.array(AudioRenderTimelineSpanRegionSchema),
        v.description('An array of region objects within the span'),
      ),
    ),
    span_type: v.pipe(
      v.picklist(['metered', 'unmetered']),
      v.description(
        'Type of span; metered spans represent a pariod of time with music, and unmetered spans denote the end of the prior metered span',
      ),
    ),
    tempo: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The tempo, in beats per minute, at the start of the span; if not provided, the API selects a random tempo',
        ),
      ),
    ),
    tempo_changes: v.optional(
      v.pipe(
        v.array(AudioRenderTimelineSpanTempoChangesSchema),
        v.description(
          'Two or more inflection points in a tempo curve; the API creates a smoothly changing tempo by using a linear interpolation of the time between each tempo change',
        ),
      ),
    ),
    time: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The absolute time, in seconds, at which the span starts'),
    ),
  }),
  v.description('The beginning of a non-overlapping period of absolute time'),
  v.metadata({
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
  }),
)

export type AudioRenderTimelineSpan = v.InferOutput<typeof AudioRenderTimelineSpanSchema>

export const AudioRenderTimelineSchema = v.pipe(
  v.partial(
    v.object({
      spans: v.pipe(
        v.array(AudioRenderTimelineSpanSchema),
        v.description('A span object that represents the beginning of a period of absolute time'),
      ),
    }),
  ),
  v.description(
    'A timeline object that represents either a request for music to be created or an entire music composition',
  ),
  v.metadata({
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
  }),
)

export type AudioRenderTimeline = v.InferOutput<typeof AudioRenderTimelineSchema>

export const AudioRenderResultSchema = v.pipe(
  v.object({
    created_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the render was submitted to the API'),
      ),
    ),
    files: v.optional(
      v.pipe(
        v.array(AudioRendersFilesListSchema),
        v.description('The files associated with the render'),
      ),
    ),
    id: v.pipe(v.string(), v.description('The alphanumeric ID of the simple render')),
    preset: v.optional(
      v.pipe(
        v.picklist(['MASTER_MP3', 'MASTER_WAV', 'STEMS_WAV']),
        v.description('The file format preset'),
      ),
    ),
    progress_percent: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The current progress of the render as a percentage'),
      ),
    ),
    status: v.pipe(
      v.picklist([
        'WAITING_COMPOSE',
        'RUNNING_COMPOSE',
        'WAITING_RENDER',
        'RUNNING_RENDER',
        'CREATED',
        'FAILED_CREATE',
      ]),
      v.description('A coarse progress indicator'),
    ),
    timeline: AudioRenderTimelineSchema,
    updated_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time that the audio output was uploaded'),
      ),
    ),
  }),
  v.description('The output of an audio render in WAV or MP3 format'),
  v.metadata({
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
  }),
)

export type AudioRenderResult = v.InferOutput<typeof AudioRenderResultSchema>

export const AudioRendersListResultsSchema = v.pipe(
  v.object({
    audio_renders: v.pipe(v.array(AudioRenderResultSchema), v.description('Audio render results')),
  }),
  v.description('Audio render data'),
  v.metadata({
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
  }),
)

export type AudioRendersListResults = v.InferOutput<typeof AudioRendersListResultsSchema>

export const AudioSearchResultsSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(AudioSchema), v.description('List of tracks')),
    message: v.optional(v.pipe(v.string(), v.description('Server-generated message, if any'))),
    page: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page that is returned')),
    ),
    per_page: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of results per page')),
    ),
    search_id: v.pipe(v.string(), v.description('ID of the search')),
    total_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total count of all results across all pages'),
    ),
  }),
  v.description('Audio search results'),
  v.metadata({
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
  }),
)

export type AudioSearchResults = v.InferOutput<typeof AudioSearchResultsSchema>

export const AudioUrlSchema = v.pipe(
  v.object({
    shorts_loops_stems: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URL that can be used to download the .zip file containing shorts, loops, and stems',
        ),
      ),
    ),
    url: v.pipe(
      v.string(),
      v.description('URL that can be used to download the unwatermarked, licensed asset'),
    ),
  }),
  v.description('Audio License URL object'),
  v.metadata({ examples: [{ $ref: '#/components/schemas/Url/example' }] }),
)

export type AudioUrl = v.InferOutput<typeof AudioUrlSchema>

export const AuthorizeResponseSchema = v.pipe(
  v.string(),
  v.description("HTML redirect URL that contains the application authorization 'code'"),
  v.metadata({
    examples: [
      'Moved temporarily. Redirecting to https://accounts.shutterstock.com/login?next=%2Foauth%2Fauthorize%3Fresponse_type%3Dcode%26state%3D1539619928633%26scope%3Dlicenses.create%20licenses.view%20purchases.view%26client_id%3D6d097450b209c6dcd859%26redirect_uri%3Dhttp%3A%2F%2Flocalhost%3A3000%2Fmyapp%2Fauth%2Fcallback%26realm%3Dcustomer',
    ],
  }),
)

export type AuthorizeResponse = v.InferOutput<typeof AuthorizeResponseSchema>

export const BandsSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The ID of the band')),
      name: v.pipe(v.string(), v.description('The name of the band')),
    }),
  ),
  v.description('A band that can be used to generate music'),
  v.metadata({ examples: [{ id: '1234567', name: 'The Happy Tunes Band' }] }),
)

export type Bands = v.InferOutput<typeof BandsSchema>

export const LanguageSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Language code'),
  v.metadata({ examples: ['cs'] }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const SearchImageSchema = v.pipe(
  v.object({
    added_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Show images added on the specified date'),
      ),
    ),
    added_date_end: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Show images added before the specified date'),
      ),
    ),
    added_date_start: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Show images added on or after the specified date'),
      ),
    ),
    aspect_ratio: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Show images with the specified aspect ratio, using a positive decimal of the width divided by the height, such as 1.7778 for a 16:9 image',
        ),
      ),
    ),
    aspect_ratio_max: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description(
          'Show images with the specified aspect ratio or lower, using a positive decimal of the width divided by the height, such as 1.7778 for a 16:9 image',
        ),
      ),
    ),
    aspect_ratio_min: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description(
          'Show images with the specified aspect ratio or higher, using a positive decimal of the width divided by the height, such as 1.7778 for a 16:9 image',
        ),
      ),
    ),
    authentic: v.optional(v.pipe(v.boolean(), v.description('Show only authentic images'))),
    category: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Show images with the specified Shutterstock-defined category; specify a category name or ID',
        ),
      ),
    ),
    color: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Specify either a hexadecimal color in the format '4F21EA' or 'grayscale'; the API returns images that use similar colors",
        ),
      ),
    ),
    contributor: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Show images with the specified contributor names or IDs, allows multiple'),
      ),
    ),
    contributor_country: v.optional(
      v.pipe(
        v.union([v.array(v.string()), v.array(v.string())]),
        v.description(
          'Show images from contributors in one or more specified countries, or start with NOT to exclude a country from the search',
        ),
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Fields to display in the response; see the documentation for the fields parameter in the overview section',
        ),
      ),
    ),
    height: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          '(Deprecated; use height_from and height_to instead) Show images with the specified height',
        ),
      ),
    ),
    height_from: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Show images with the specified height or larger, in pixels'),
      ),
    ),
    height_to: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Show images with the specified height or smaller, in pixels'),
      ),
    ),
    image_type: v.optional(
      v.pipe(
        v.array(v.picklist(['photo', 'illustration', 'vector'])),
        v.description('Show images of the specified type'),
      ),
    ),
    keyword_safe_search: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Hide results with potentially unsafe keywords'),
    ),
    language: v.optional(
      v.pipe(
        LanguageSchema,
        v.description('Set query and result language (uses Accept-Language header if not set)'),
      ),
    ),
    license: v.pipe(
      v.optional(v.array(v.picklist(['commercial', 'editorial', 'enhanced'])), ['commercial']),
      v.description('Show only images with the specified license'),
    ),
    model: v.optional(
      v.pipe(v.array(v.string()), v.description('Show image results with the specified model IDs')),
    ),
    orientation: v.optional(
      v.pipe(
        v.picklist(['horizontal', 'vertical']),
        v.description('Show image results with horizontal or vertical orientation'),
      ),
    ),
    page: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
      v.description('Page number'),
    ),
    people_age: v.optional(
      v.pipe(
        v.picklist([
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
        v.description('Show images that feature people of the specified age category'),
      ),
    ),
    people_ethnicity: v.optional(
      v.pipe(
        v.array(
          v.picklist([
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
        v.description(
          'Show images with people of the specified ethnicities, or start with NOT to show images without those ethnicities',
        ),
      ),
    ),
    people_gender: v.optional(
      v.pipe(
        v.picklist(['male', 'female', 'both']),
        v.description('Show images with people of the specified gender'),
      ),
    ),
    people_model_released: v.optional(
      v.pipe(v.boolean(), v.description('Show images of people with a signed model release')),
    ),
    people_number: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4)),
        v.description('Show images with the specified number of people'),
      ),
    ),
    per_page: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20)), 20),
      v.description('Number of results per page'),
    ),
    query: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'One or more search terms separated by spaces; you can use NOT to filter out images that match a term',
        ),
      ),
    ),
    region: v.optional(
      v.pipe(
        v.union([v.string(), v.pipe(v.string(), v.ipv4())]),
        v.description(
          "Raise or lower search result rankings based on the result's relevance to a specified region; you can provide a country code or an IP address from which the API infers a country",
        ),
      ),
    ),
    safe: v.pipe(v.optional(v.boolean(), true), v.description('Enable or disable safe search')),
    sort: v.pipe(
      v.optional(v.picklist(['newest', 'popular', 'relevance', 'random']), 'popular'),
      v.description('Sort by'),
    ),
    spellcheck_query: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Spellcheck the search query and return results on suggested spellings'),
    ),
    view: v.pipe(
      v.optional(v.picklist(['minimal', 'full']), 'minimal'),
      v.description('Amount of detail to render in the response'),
    ),
    width: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          '(Deprecated; use width_from and width_to instead) Show images with the specified width',
        ),
      ),
    ),
    width_from: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Show images with the specified width or larger, in pixels'),
      ),
    ),
    width_to: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Show images with the specified width or smaller, in pixels'),
      ),
    ),
  }),
  v.description('Data required to search for an image'),
  v.metadata({ examples: [{ license: ['editorial'], query: 'cat', sort: 'popular' }] }),
)

export type SearchImage = v.InferOutput<typeof SearchImageSchema>

export const BulkImageSearchRequestSchema = v.pipe(
  v.pipe(v.array(SearchImageSchema), v.maxLength(5)),
  v.description('List of searches'),
  v.metadata({
    examples: [
      [
        { license: ['editorial'], query: 'cat', sort: 'popular' },
        { orientation: 'horizontal', query: 'dog' },
      ],
    ],
  }),
)

export type BulkImageSearchRequest = v.InferOutput<typeof BulkImageSearchRequestSchema>

export const ImageSizeDetailsSchema = v.pipe(
  v.partial(
    v.object({
      display_name: v.pipe(v.string(), v.description('Display name of this image size')),
      dpi: v.pipe(v.number(), v.integer()),
      file_size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('File size (in bytes) of this image size'),
      ),
      format: v.pipe(v.string(), v.description('Format of this image size')),
      height: v.pipe(v.pipe(v.number(), v.integer()), v.description('Height of this image size')),
      is_licensable: v.pipe(
        v.boolean(),
        v.description('Whether or not this image can be licensed in this image size'),
      ),
      width: v.pipe(v.pipe(v.number(), v.integer()), v.description('Width of this image size')),
    }),
  ),
  v.description('Image size information'),
  v.metadata({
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
  }),
)

export type ImageSizeDetails = v.InferOutput<typeof ImageSizeDetailsSchema>

export const ThumbnailSchema = v.pipe(
  v.object({
    height: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Height in pixels of the image thumbnail'),
    ),
    url: v.pipe(v.string(), v.description('Direct URL to the image')),
    width: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Width in pixels of the image thumbnail'),
    ),
  }),
  v.description('Image thumbnail information'),
  v.metadata({
    examples: [
      {
        height: 100,
        url: 'https://thumb7.shutterstock.com/thumb_large/250738318/1572478477/stock-photo-cropped-image-of-woman-gardening-1572478477.jpg',
        width: 150,
      },
    ],
  }),
)

export type Thumbnail = v.InferOutput<typeof ThumbnailSchema>

export const ImageAssetsSchema = v.pipe(
  v.partial(
    v.object({
      huge_jpg: ImageSizeDetailsSchema,
      huge_thumb: ThumbnailSchema,
      large_thumb: ThumbnailSchema,
      medium_jpg: ImageSizeDetailsSchema,
      preview: ThumbnailSchema,
      preview_1000: ThumbnailSchema,
      preview_1500: ThumbnailSchema,
      small_jpg: ImageSizeDetailsSchema,
      small_thumb: ThumbnailSchema,
      supersize_jpg: ImageSizeDetailsSchema,
      vector_eps: ImageSizeDetailsSchema,
    }),
  ),
  v.description('Information about the assets that are part of an image'),
  v.metadata({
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
  }),
)

export type ImageAssets = v.InferOutput<typeof ImageAssetsSchema>

export const CategorySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('Category ID')),
      name: v.pipe(v.string(), v.description('Category name')),
    }),
  ),
  v.description('Category information'),
  v.metadata({ examples: [{ id: '1', name: 'Animals/Wildlife' }] }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const ModelSchema = v.pipe(
  v.object({ id: v.pipe(v.string(), v.description('ID of the model')) }),
  v.description(
    'Information about a human model or property that appears in media; used to search for assets that this model is in',
  ),
  v.metadata({ examples: [{ id: '123456789' }] }),
)

export type Model = v.InferOutput<typeof ModelSchema>

export const ImageSchema = v.pipe(
  v.object({
    added_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Date that the image was added by the contributor'),
      ),
    ),
    affiliate_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Affiliate referral link; appears only for registered affiliate partners'),
      ),
    ),
    aspect: v.optional(
      v.pipe(
        v.number(),
        v.description('Aspect ratio of the image in decimal format, such as 0.6667'),
      ),
    ),
    assets: v.optional(v.pipe(ImageAssetsSchema, v.description('Image asset information'))),
    categories: v.optional(
      v.pipe(v.array(CategorySchema), v.description('Categories that this image is a part of')),
    ),
    contributor: ContributorSchema,
    description: v.optional(v.pipe(v.string(), v.description('Detailed description of the image'))),
    has_model_release: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates whether there are model releases for the image'),
      ),
    ),
    has_property_release: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates whether there are property releases for the image'),
      ),
    ),
    id: v.pipe(v.string(), v.description('Image ID')),
    image_type: v.optional(v.pipe(v.string(), v.description('Type of image'))),
    insights: v.optional(
      v.pipe(
        v.partial(v.object({ labels: v.array(v.string()) })),
        v.description(
          'AI-powered insights about how the asset will perform for the objective and audience',
        ),
      ),
    ),
    is_adult: v.optional(
      v.pipe(v.boolean(), v.description('Whether or not this image contains adult content')),
    ),
    is_editorial: v.optional(
      v.pipe(v.boolean(), v.description('Whether or not this image is editorial content')),
    ),
    is_illustration: v.optional(
      v.pipe(v.boolean(), v.description('Whether or not this image is an illustration')),
    ),
    keywords: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Keywords associated with the content of this image'),
      ),
    ),
    media_type: v.pipe(
      v.string(),
      v.description('Media type of this image, should always be "image"'),
    ),
    model_releases: v.optional(
      v.pipe(v.array(ModelReleaseSchema), v.description('List of model releases')),
    ),
    models: v.optional(v.pipe(v.array(ModelSchema), v.description('List of models'))),
    releases: v.optional(
      v.pipe(v.array(v.string()), v.description('List of all releases of this image')),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('Link to image information page; included only for certain accounts'),
      ),
    ),
  }),
  v.description('Information about an image'),
  v.metadata({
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
  }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const InsightsSchema = v.pipe(
  v.object({
    label_performance: v.pipe(
      v.array(v.partial(v.object({ name: v.string(), percentile_performance: v.number() }))),
      v.description(
        'How effective the AI thinks an asset in the category is for the specified audience and objective, expressed as a percentile compared to other images',
      ),
    ),
  }),
  v.description(
    'AI-powered insights about an asset, based on the specified audience and objective',
  ),
  v.metadata({
    examples: [
      {
        label_performance: [
          { name: 'Nature', percentile_performance: 98.82123565673828 },
          { name: 'Outdoors', percentile_performance: 98.63294982910156 },
        ],
      },
    ],
  }),
)

export type Insights = v.InferOutput<typeof InsightsSchema>

export const ImageSearchResultsSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(ImageSchema), v.description('List of images')),
    insights: v.optional(InsightsSchema),
    message: v.optional(v.pipe(v.string(), v.description('Server-generated message, if any'))),
    page: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page that is returned')),
    ),
    per_page: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of results per page')),
    ),
    search_id: v.pipe(v.string(), v.description('Unique identifier for the search request')),
    spellcheck_info: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'Returns information if search phrase has potentially been mistyped or another query would lead to better search results',
        ),
      ),
    ),
    total_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total count of all results across all pages'),
    ),
  }),
  v.description('Image search results'),
  v.metadata({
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
  }),
)

export type ImageSearchResults = v.InferOutput<typeof ImageSearchResultsSchema>

export const BulkImageSearchResultsSchema = v.pipe(
  v.partial(
    v.object({
      bulk_search_id: v.pipe(v.string(), v.description('Unique identifier for the search request')),
      results: v.pipe(
        v.array(ImageSearchResultsSchema),
        v.description('List of image search results'),
      ),
    }),
  ),
  v.description('List of search results for each given query'),
  v.metadata({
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
  }),
)

export type BulkImageSearchResults = v.InferOutput<typeof BulkImageSearchResultsSchema>

export const CatalogCollectionItemSchema = v.pipe(
  v.object({
    asset: v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      type: v.picklist(['image', 'video', 'audio', 'editorial-image', 'editorial-video']),
    }),
    collection_ids: v.optional(
      v.pipe(v.array(v.string()), v.description('The collection IDs that this asset belongs to')),
    ),
    created_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.string(),
  }),
  v.description('Metadata about an item that is part of a collection'),
  v.metadata({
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
  }),
)

export type CatalogCollectionItem = v.InferOutput<typeof CatalogCollectionItemSchema>

export const CatalogCollectionRoleSchema = v.pipe(
  v.object({ email: v.string(), id: v.string(), type: v.literal('USER') }),
  v.description('A user that has access to a catalog collection'),
  v.metadata({ examples: [{ email: 'user123@org.com', id: '123', type: 'USER' }] }),
)

export type CatalogCollectionRole = v.InferOutput<typeof CatalogCollectionRoleSchema>

export const CatalogCollectionRoleAssignmentsSchema = v.pipe(
  v.object({
    collection_id: v.string(),
    roles: v.partial(
      v.object({
        editors: v.array(CatalogCollectionRoleSchema),
        owners: v.array(CatalogCollectionRoleSchema),
        viewers: v.array(CatalogCollectionRoleSchema),
      }),
    ),
  }),
  v.description('List of role assignments for a catalog collection'),
  v.metadata({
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
  }),
)

export type CatalogCollectionRoleAssignments = v.InferOutput<
  typeof CatalogCollectionRoleAssignmentsSchema
>

export const CatalogCollectionSchema = v.pipe(
  v.object({
    cover_asset: v.optional(CatalogCollectionItemSchema),
    created_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    id: v.string(),
    name: v.string(),
    role_assignments: CatalogCollectionRoleAssignmentsSchema,
    total_item_count: v.number(),
    updated_time: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    visibility: v.picklist(['private', 'public']),
  }),
  v.description('Catalog collection'),
  v.metadata({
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
  }),
)

export type CatalogCollection = v.InferOutput<typeof CatalogCollectionSchema>

export const CatalogCollectionDataListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(CatalogCollectionSchema), v.description('List of catalog collections')),
    page: v.number(),
    per_page: v.number(),
    total_count: v.number(),
  }),
  v.description('List of catalog collections'),
  v.metadata({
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
  }),
)

export type CatalogCollectionDataList = v.InferOutput<typeof CatalogCollectionDataListSchema>

export const CatalogCollectionItemDataListSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(CatalogCollectionItemSchema),
      v.description('List of catalog collection items'),
    ),
    page: v.number(),
    per_page: v.number(),
    total_count: v.number(),
  }),
  v.description('List of catalog collection items'),
  v.metadata({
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
  }),
)

export type CatalogCollectionItemDataList = v.InferOutput<
  typeof CatalogCollectionItemDataListSchema
>

export const CategoryDataListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(CategorySchema), v.description('Categories')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Error list; appears only if there was an error'),
      ),
      message: v.pipe(v.string(), v.description('Server-generated message, if any')),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.description('The current page of results')),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of results per page'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of results across all pages'),
      ),
    }),
  ),
  v.description('List of categories that images can belong to'),
  v.metadata({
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
  }),
)

export type CategoryDataList = v.InferOutput<typeof CategoryDataListSchema>

export const CollectionItemSchema = v.pipe(
  v.object({
    added_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the item was added to the collection'),
      ),
    ),
    id: v.pipe(v.string(), v.description('ID of the item')),
    media_type: v.optional(
      v.pipe(
        v.string(),
        v.description('The media type of the item, such as image, video, or audio'),
      ),
    ),
  }),
  v.description('Metadata about an item that is part of a collection'),
  v.metadata({
    examples: [{ added_time: '2020-05-29T12:10:22-05:00', id: '1690105108', media_type: 'image' }],
  }),
)

export type CollectionItem = v.InferOutput<typeof CollectionItemSchema>

export const CollectionSchema = v.pipe(
  v.object({
    cover_item: v.optional(CollectionItemSchema),
    created_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the collection was created'),
      ),
    ),
    id: v.pipe(v.string(), v.description('The collection ID')),
    items_updated_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("The last time this collection's items were updated"),
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of the collection')),
    share_code: v.optional(
      v.pipe(
        v.string(),
        v.description('A code that can be used to share the collection (optional)'),
      ),
    ),
    share_url: v.optional(
      v.pipe(
        v.string(),
        v.description('The browser URL that can be used to share the collection (optional)'),
      ),
    ),
    total_item_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of items in the collection'),
    ),
    updated_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The last time the collection was update (other than changes to the items in it)',
        ),
      ),
    ),
  }),
  v.description('Metadata about a collection of assets'),
  v.metadata({
    examples: [
      {
        cover_item: { id: '297886754' },
        id: '293542904',
        items_updated_time: '2021-05-20T16:15:22-04:00',
        name: 'My collection',
        total_item_count: 85,
      },
    ],
  }),
)

export type Collection = v.InferOutput<typeof CollectionSchema>

export const CollectionCreateRequestSchema = v.pipe(
  v.object({ name: v.pipe(v.string(), v.description('The name of the collection')) }),
  v.description('Collection creation request'),
  v.metadata({ examples: [{ name: 'Test Collection 19cf' }] }),
)

export type CollectionCreateRequest = v.InferOutput<typeof CollectionCreateRequestSchema>

export const CollectionCreateResponseSchema = v.pipe(
  v.object({ id: v.pipe(v.string(), v.description('ID of the new collection')) }),
  v.description('Collection creation response'),
  v.metadata({ examples: [{ id: '48433105' }] }),
)

export type CollectionCreateResponse = v.InferOutput<typeof CollectionCreateResponseSchema>

export const CollectionDataListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(CollectionSchema), v.description('Collections')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Error list; appears only if there was an error'),
      ),
      message: v.pipe(v.string(), v.description('Server-generated message, if any')),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.description('The current page of results')),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of results per page'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of results across all pages'),
      ),
    }),
  ),
  v.description('List of collections'),
  v.metadata({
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
  }),
)

export type CollectionDataList = v.InferOutput<typeof CollectionDataListSchema>

export const CollectionItemDataListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(CollectionItemSchema), v.description('Assets in the collection')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Error list; appears only if there was an error'),
      ),
      message: v.pipe(v.string(), v.description('Server-generated message, if any')),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.description('The current page of results')),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of results per page'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of results across all pages'),
      ),
    }),
  ),
  v.description('List of items in a collection'),
  v.metadata({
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
  }),
)

export type CollectionItemDataList = v.InferOutput<typeof CollectionItemDataListSchema>

export const CollectionItemRequestSchema = v.pipe(
  v.object({ items: v.pipe(v.array(CollectionItemSchema), v.description('List of items')) }),
  v.description('Request to get a list of items in a collection'),
  v.metadata({
    examples: [
      {
        items: [{ added_time: '2020-05-29T12:10:22-05:00', id: '1690105108', media_type: 'image' }],
      },
    ],
  }),
)

export type CollectionItemRequest = v.InferOutput<typeof CollectionItemRequestSchema>

export const CollectionUpdateRequestSchema = v.pipe(
  v.object({ name: v.pipe(v.string(), v.description('The new name of the collection')) }),
  v.description('Collection update request'),
  v.metadata({ examples: [{ name: 'My collection with a new name' }] }),
)

export type CollectionUpdateRequest = v.InferOutput<typeof CollectionUpdateRequestSchema>

export const ComputerVisionImageCreateResponseSchema = v.pipe(
  v.object({ upload_id: v.string() }),
  v.description('Asset upload information'),
  v.metadata({ examples: [{ upload_id: 'Udb14e1c3540bdbf82b4b3fe12d3a44f2' }] }),
)

export type ComputerVisionImageCreateResponse = v.InferOutput<
  typeof ComputerVisionImageCreateResponseSchema
>

export const ContributorProfileSocialMediaSchema = v.pipe(
  v.partial(
    v.object({
      facebook: v.pipe(v.string(), v.description('Facebook link for contributor')),
      google_plus: v.pipe(v.string(), v.description('Google+ link for contributor')),
      linkedin: v.pipe(v.string(), v.description('LinkedIn link for contributor')),
      pinterest: v.pipe(v.string(), v.description('Pinterest page for contributor')),
      tumblr: v.pipe(v.string(), v.description('Tumblr link for contributor')),
      twitter: v.pipe(v.string(), v.description('Twitter link for contributor')),
    }),
  ),
  v.description('Contributor profile social media links'),
  v.metadata({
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
  }),
)

export type ContributorProfileSocialMedia = v.InferOutput<
  typeof ContributorProfileSocialMediaSchema
>

export const ContributorProfileSchema = v.pipe(
  v.object({
    about: v.optional(
      v.pipe(v.string(), v.description("Short description of the contributors' library")),
    ),
    contributor_type: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Type of content that the contributor specializes in (photographer, illustrator, etc)',
        ),
      ),
    ),
    display_name: v.optional(
      v.pipe(v.string(), v.description('Preferred name to be displayed for the contributor')),
    ),
    equipment: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('List of equipment used by the contributor (Canon EOS 5D Mark II, etc)'),
      ),
    ),
    id: v.pipe(v.string(), v.description('Contributor ID')),
    location: v.optional(
      v.pipe(v.string(), v.description("Country code representing the contributor's locale")),
    ),
    portfolio_url: v.optional(
      v.pipe(v.string(), v.description("Web URL for the contributors' profile")),
    ),
    social_media: v.optional(ContributorProfileSocialMediaSchema),
    styles: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'List of styles that the contributor specializes in (lifestyle, mixed media, etc)',
        ),
      ),
    ),
    subjects: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          "Generic list of subjects for contributors' work (food_and_drink, holiday, people, etc)",
        ),
      ),
    ),
    website: v.optional(v.pipe(v.string(), v.description('Personal website for the contributor'))),
  }),
  v.description('Contributor profile data'),
  v.metadata({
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
  }),
)

export type ContributorProfile = v.InferOutput<typeof ContributorProfileSchema>

export const ContributorProfileDataListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(ContributorProfileSchema), v.description('Conributor profiles')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Error list; appears only if there was an error'),
      ),
      message: v.pipe(v.string(), v.description('Error message')),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Page of response')),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of contributors per page'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total count of contributors for this request'),
      ),
    }),
  ),
  v.description('List of contributor profiles'),
  v.metadata({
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
  }),
)

export type ContributorProfileDataList = v.InferOutput<typeof ContributorProfileDataListSchema>

export const CookieSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the cookie')),
    value: v.pipe(v.string(), v.description('The value of the cookie')),
  }),
  v.description('Cookie object'),
  v.metadata({ examples: [{ name: 'The name of the cookie', value: 'The value of the cookie' }] }),
)

export type Cookie = v.InferOutput<typeof CookieSchema>

export const CreateAudioRenderSchema = v.pipe(
  v.object({
    filename: v.pipe(
      v.string(),
      v.description(
        'A user-specified file name suggestion; this file name becomes the filename property of the Content-Disposition header when the user downloads the rendered audio file',
      ),
      v.metadata({ examples: ['My Project.mp3'] }),
    ),
    preset: v.pipe(
      v.picklist(['MASTER_MP3', 'MASTER_WAV', 'STEMS_WAV']),
      v.description(
        'File format, such as MP3 file, combined WAV file, or individual track WAV files',
      ),
      v.metadata({ examples: ['MASTER_MP3'] }),
    ),
    timeline: v.pipe(
      AudioRenderTimelineSchema,
      v.description('The timeline data with which to generate the render'),
    ),
  }),
  v.description('Data required to create an audio render'),
  v.metadata({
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
  }),
)

export type CreateAudioRender = v.InferOutput<typeof CreateAudioRenderSchema>

export const CreateAudioRendersRequestSchema = v.pipe(
  v.object({
    audio_renders: v.pipe(
      v.array(CreateAudioRenderSchema),
      v.description('Parameters to create computer audio renders'),
    ),
  }),
  v.description('Render request data'),
  v.metadata({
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
  }),
)

export type CreateAudioRendersRequest = v.InferOutput<typeof CreateAudioRendersRequestSchema>

export const CreateCatalogCollectionItemSchema = v.pipe(
  v.object({ asset: v.object({ id: v.optional(v.string()), type: v.string() }) }),
  v.metadata({ examples: [{ asset: { id: '1690105108', type: 'image' } }] }),
)

export type CreateCatalogCollectionItem = v.InferOutput<typeof CreateCatalogCollectionItemSchema>

export const CreateCatalogCollectionSchema = v.pipe(
  v.object({
    items: v.optional(v.pipe(v.array(CreateCatalogCollectionItemSchema), v.maxLength(50))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100000)),
    visibility: v.optional(v.picklist(['private', 'public']), 'private'),
  }),
  v.metadata({
    examples: [
      {
        items: [{ asset: { id: '1690105108', type: 'image' } }],
        name: 'New Collection',
        visibility: 'public',
      },
    ],
  }),
)

export type CreateCatalogCollection = v.InferOutput<typeof CreateCatalogCollectionSchema>

export const CreateCatalogCollectionItemsSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(CreateCatalogCollectionItemSchema), v.minLength(1), v.maxLength(50)),
  }),
  v.metadata({ examples: [{ items: [{ asset: { id: '1690105108', type: 'image' } }] }] }),
)

export type CreateCatalogCollectionItems = v.InferOutput<typeof CreateCatalogCollectionItemsSchema>

export const CustomSizeDimensionsSchema = v.pipe(
  v.partial(
    v.object({
      height: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(100)),
        v.description('Custom height to resize the image to'),
      ),
      width: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(100)),
        v.description('Custom width to resize the image to'),
      ),
    }),
  ),
  v.description(
    'A custom height or a custom width to resize the image to, but not both (experimental)',
  ),
  v.metadata({ examples: [{ height: 600, width: 800 }] }),
)

export type CustomSizeDimensions = v.InferOutput<typeof CustomSizeDimensionsSchema>

export const InstrumentsSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The string id of the instrument')),
      name: v.pipe(v.string(), v.description('The string name of the instrument')),
    }),
  ),
  v.description('Instruments'),
  v.metadata({ examples: [{ id: 'bright_roomy_kit', name: 'Bright Roomy Kit' }] }),
)

export type Instruments = v.InferOutput<typeof InstrumentsSchema>

export const PreviewSchema = v.pipe(
  v.partial(
    v.object({
      content_type: v.pipe(
        v.literal('audio/mp3'),
        v.description('Content type of the preview, currently audio/mp3'),
      ),
      url: v.pipe(v.string(), v.description("Url of the instrument's preview file")),
    }),
  ),
  v.description('Preview information'),
  v.metadata({
    examples: [
      {
        content_type: 'audio/mp3',
        url: 'https://public-cdn.ampermusic.com/instruments/previews/roomy_kit_v1.mp3',
      },
    ],
  }),
)

export type Preview = v.InferOutput<typeof PreviewSchema>

export const DescriptorsSchema = v.pipe(
  v.partial(
    v.object({
      average_render_speed: v.pipe(
        v.number(),
        v.description(
          'The average ratio of the length of the music to the time it takes to render; for example, a render speed of 3.0 generates 30 seconds of music in about 10 seconds',
        ),
      ),
      bands: v.pipe(
        v.array(BandsSchema),
        v.description('The bands that are available to use this descriptor'),
      ),
      id: v.pipe(v.string(), v.description('The ID of the descriptor')),
      instruments: v.pipe(
        v.array(InstrumentsSchema),
        v.description('The instruments that can play with this descriptor'),
      ),
      max_tempo: v.pipe(
        v.number(),
        v.description(
          'The maximum beats per minute that the descriptor is intended to be used with',
        ),
      ),
      min_tempo: v.pipe(
        v.number(),
        v.description(
          'The minimum beats per minute that the descriptor is intended to be used with',
        ),
      ),
      name: v.pipe(v.string(), v.description('The name of the descriptor')),
      previews: v.pipe(v.array(PreviewSchema), v.description('Preview of the descriptor')),
      tags: v.pipe(v.array(v.string()), v.description('Tags that describe the descriptor')),
    }),
  ),
  v.description('Information about a descriptor'),
  v.metadata({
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
  }),
)

export type Descriptors = v.InferOutput<typeof DescriptorsSchema>

export const DescriptorsListResultSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(DescriptorsSchema), v.description('List of descriptors')),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page that is returned')),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of results per page'),
      ),
    }),
  ),
  v.description('List Descriptors results'),
  v.metadata({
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
  }),
)

export type DescriptorsListResult = v.InferOutput<typeof DescriptorsListResultSchema>

export const DownloadHistoryFormatDetailsSchema = v.pipe(
  v.partial(
    v.object({
      format: v.pipe(v.string(), v.description('The format of the downloaded media')),
      size: v.pipe(v.string(), v.description('The size of the downloaded media')),
    }),
  ),
  v.description('Information about the format of a download'),
  v.metadata({ examples: [{ format: 'jpg', size: 'medium' }] }),
)

export type DownloadHistoryFormatDetails = v.InferOutput<typeof DownloadHistoryFormatDetailsSchema>

export const DownloadHistoryMediaDetailsSchema = v.pipe(
  v.object({
    format: v.optional(DownloadHistoryFormatDetailsSchema),
    id: v.pipe(v.string(), v.description('ID of the download history media details')),
  }),
  v.description('Information about the downloaded media'),
  v.metadata({ examples: [{ format: { format: 'jpg', size: 'medium' }, id: '1234567' }] }),
)

export type DownloadHistoryMediaDetails = v.InferOutput<typeof DownloadHistoryMediaDetailsSchema>

export const DownloadHistoryRevshareDetailsSchema = v.pipe(
  v.object({
    purchase_amount: v.pipe(v.string(), v.description('The amount charged for the license')),
    purchase_currency: v.pipe(v.string(), v.description('The currency the amount was charged in')),
  }),
  v.description('Pricing information for revenue-sharing transactions'),
  v.metadata({ examples: [{ purchase_amount: '8.65', purchase_currency: 'USD' }] }),
)

export type DownloadHistoryRevshareDetails = v.InferOutput<
  typeof DownloadHistoryRevshareDetailsSchema
>

export const DownloadHistoryUserDetailsSchema = v.pipe(
  v.object({
    username: v.pipe(v.string(), v.description('The name of the user who downloaded the item')),
  }),
  v.description('Information about a user'),
  v.metadata({ examples: [{ username: 'jdoe' }] }),
)

export type DownloadHistoryUserDetails = v.InferOutput<typeof DownloadHistoryUserDetailsSchema>

export const DownloadHistorySchema = v.pipe(
  v.object({
    audio: v.optional(DownloadHistoryMediaDetailsSchema),
    download_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date the media was downloaded the first time'),
    ),
    id: v.pipe(v.string(), v.description('ID of the download')),
    image: v.optional(DownloadHistoryMediaDetailsSchema),
    is_downloadable: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Specifies if the media is downloadable via its respective downloads endpoint',
        ),
      ),
    ),
    license: v.pipe(v.string(), v.description('The name of the license of this download')),
    metadata: v.optional(
      v.pipe(
        v.object({}),
        v.description('The metadata that was passed in the original licensing request'),
      ),
    ),
    revshare: v.optional(DownloadHistoryRevshareDetailsSchema),
    subscription_id: v.optional(
      v.pipe(v.string(), v.description('ID of the subscription used to perform this download')),
    ),
    user: v.optional(DownloadHistoryUserDetailsSchema),
    video: v.optional(DownloadHistoryMediaDetailsSchema),
  }),
  v.description(
    "Information about a downloaded media item. Applicable for all media types, only one of 'audio', 'image' or 'video' will be in a single DownloadHistory object",
  ),
  v.metadata({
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
  }),
)

export type DownloadHistory = v.InferOutput<typeof DownloadHistorySchema>

export const DownloadHistoryDataListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(DownloadHistorySchema), v.description('Download events')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Error list; appears only if there was an error'),
      ),
      message: v.pipe(v.string(), v.description('Server-generated message, if any')),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.description('The current page of results')),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of results per page'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of results across all pages'),
      ),
    }),
  ),
  v.description('List of download events'),
  v.metadata({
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
  }),
)

export type DownloadHistoryDataList = v.InferOutput<typeof DownloadHistoryDataListSchema>

export const EditorialAssetsSchema = v.pipe(
  v.partial(
    v.object({
      medium_jpg: ImageSizeDetailsSchema,
      original: ImageSizeDetailsSchema,
      small_jpg: ImageSizeDetailsSchema,
      thumb_170: ThumbnailSchema,
      thumb_220: ThumbnailSchema,
      watermark_1500: ThumbnailSchema,
      watermark_450: ThumbnailSchema,
    }),
  ),
  v.description('Asset information, including size and thumbnail URLs'),
  v.metadata({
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
  }),
)

export type EditorialAssets = v.InferOutput<typeof EditorialAssetsSchema>

export const EditorialCategorySchema = v.pipe(
  v.partial(v.object({ name: v.string() })),
  v.description('Name of an editorial category'),
  v.metadata({ examples: [{ name: 'Awards' }] }),
)

export type EditorialCategory = v.InferOutput<typeof EditorialCategorySchema>

export const EditorialCategoryResultsSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(EditorialCategorySchema), v.description('List of editorial categories')),
    }),
  ),
  v.description('List of editorial categories'),
  v.metadata({ examples: [{ data: [{ name: 'Animal' }, { name: 'Awards' }, { name: 'Art' }] }] }),
)

export type EditorialCategoryResults = v.InferOutput<typeof EditorialCategoryResultsSchema>

export const EditorialContentSchema = v.pipe(
  v.object({
    aspect: v.optional(v.number()),
    assets: v.optional(EditorialAssetsSchema),
    byline: v.optional(v.string()),
    caption: v.optional(v.string()),
    categories: v.optional(
      v.pipe(v.array(EditorialCategorySchema), v.description('List of categories')),
    ),
    date_taken: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    description: v.optional(v.string()),
    id: v.string(),
    keywords: v.optional(v.array(v.string())),
    special_instructions: v.optional(v.string()),
    title: v.optional(v.string()),
  }),
  v.description('Metadata about editorial content'),
  v.metadata({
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
  }),
)

export type EditorialContent = v.InferOutput<typeof EditorialContentSchema>

export const EditorialContentDataListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(EditorialContentSchema), v.description('Editorial items')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Error list; appears only if there was an error'),
      ),
      message: v.pipe(v.string(), v.description('Optional error message')),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page of the response')),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of results per page'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total count of all results'),
      ),
    }),
  ),
  v.description('List of editorial items'),
  v.metadata({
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
  }),
)

export type EditorialContentDataList = v.InferOutput<typeof EditorialContentDataListSchema>

export const EditorialCoverItemSchema = v.pipe(
  v.object({
    height: v.optional(v.pipe(v.number(), v.integer())),
    id: v.string(),
    url: v.string(),
    width: v.optional(v.pipe(v.number(), v.integer())),
  }),
  v.description('Cover image for editorial livefeed'),
  v.metadata({
    examples: [
      {
        height: 117,
        id: '9763363q',
        url: 'https://editorial01.qa.shuttercorp.net/thumb/9763363q/51e28f39/Shutterstock_9763363q.jpg',
        width: 170,
      },
    ],
  }),
)

export type EditorialCoverItem = v.InferOutput<typeof EditorialCoverItemSchema>

export const EditorialImageCategoryResultsSchema = v.pipe(
  v.partial(v.object({ data: v.array(EditorialCategorySchema) })),
  v.description('List of editorial categories'),
  v.metadata({
    examples: [
      { data: [{ name: 'Animal' }, { name: 'Awards' }, { name: 'Art' }, { name: 'Film Stills' }] },
    ],
  }),
)

export type EditorialImageCategoryResults = v.InferOutput<
  typeof EditorialImageCategoryResultsSchema
>

export const EditorialImageContentDataListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(EditorialContentSchema), v.description('Editorial items')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Error list; appears only if there was an error'),
      ),
      message: v.pipe(v.string(), v.description('Optional error message')),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page of the response')),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of results per page'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total count of all results'),
      ),
    }),
  ),
  v.description('List of editorial items'),
  v.metadata({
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
  }),
)

export type EditorialImageContentDataList = v.InferOutput<
  typeof EditorialImageContentDataListSchema
>

export const EditorialImageLivefeedSchema = v.pipe(
  v.object({
    cover_item: v.optional(EditorialCoverItemSchema),
    created_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the livefeed was initially created'),
      ),
    ),
    id: v.pipe(v.string(), v.description('Livefeed ID')),
    name: v.pipe(v.string(), v.description('Name of the livefeed')),
    total_item_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total count of items in the livefeed'),
    ),
  }),
  v.description('Metadata about editorial livefeed'),
  v.metadata({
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
  }),
)

export type EditorialImageLivefeed = v.InferOutput<typeof EditorialImageLivefeedSchema>

export const EditorialLivefeedSchema = v.pipe(
  v.object({
    cover_item: v.optional(EditorialCoverItemSchema),
    created_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the livefeed was initially created'),
      ),
    ),
    id: v.pipe(v.string(), v.description('Livefeed ID')),
    name: v.pipe(v.string(), v.description('Name of the livefeed')),
    total_item_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total count of items in the livefeed'),
    ),
  }),
  v.description('Metadata about editorial livefeed'),
  v.metadata({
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
  }),
)

export type EditorialLivefeed = v.InferOutput<typeof EditorialLivefeedSchema>

export const EditorialImageLivefeedListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(EditorialLivefeedSchema), v.description('Editorial livefeeds')),
    message: v.optional(v.pipe(v.string(), v.description('Optional error message'))),
    page: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page of the response')),
    ),
    per_page: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of results per page')),
    ),
    total_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total count of all results'),
    ),
  }),
  v.description('List of editorial livefeeds'),
  v.metadata({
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
  }),
)

export type EditorialImageLivefeedList = v.InferOutput<typeof EditorialImageLivefeedListSchema>

export const EditorialLivefeedListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(EditorialLivefeedSchema), v.description('Editorial livefeeds')),
    message: v.optional(v.pipe(v.string(), v.description('Optional error message'))),
    page: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page of the response')),
    ),
    per_page: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of results per page')),
    ),
    total_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total count of all results'),
    ),
  }),
  v.description('List of editorial livefeeds'),
  v.metadata({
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
  }),
)

export type EditorialLivefeedList = v.InferOutput<typeof EditorialLivefeedListSchema>

export const EditorialSearchResultsSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(EditorialContentSchema), v.description('Editorial items')),
    message: v.optional(v.pipe(v.string(), v.description('Optional error message'))),
    next: v.optional(
      v.pipe(v.string(), v.description('Cursor value that represents the next page of results')),
    ),
    page: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page of the response')),
    ),
    per_page: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of results per page')),
    ),
    prev: v.optional(
      v.pipe(
        v.string(),
        v.description('Cursor value that represents the previous page of results'),
      ),
    ),
    search_id: v.optional(
      v.pipe(v.string(), v.description('Unique identifier for the search request')),
    ),
    total_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total count of all results'),
    ),
  }),
  v.description('Editorial search results'),
  v.metadata({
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
  }),
)

export type EditorialSearchResults = v.InferOutput<typeof EditorialSearchResultsSchema>

export const EditorialUpdatedContentSchema = v.pipe(
  v.object({
    aspect: v.optional(v.number()),
    assets: v.optional(EditorialAssetsSchema),
    byline: v.optional(v.string()),
    caption: v.optional(v.string()),
    categories: v.optional(
      v.pipe(v.array(EditorialCategorySchema), v.description('List of categories')),
    ),
    commercial_status: v.optional(v.partial(v.object({ reason: v.string(), status: v.string() }))),
    created_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    date_taken: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    description: v.optional(v.string()),
    id: v.string(),
    keywords: v.optional(v.array(v.string())),
    rights: v.optional(v.partial(v.object({ countries: v.string() }))),
    special_instructions: v.optional(v.string()),
    supplier_code: v.optional(v.string()),
    title: v.optional(v.string()),
    updated_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updates: v.optional(v.array(v.string())),
  }),
  v.description('Metadata about updated editorial content'),
  v.metadata({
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
  }),
)

export type EditorialUpdatedContent = v.InferOutput<typeof EditorialUpdatedContentSchema>

export const EditorialUpdatedResultsSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(EditorialUpdatedContentSchema), v.description('Editorial updated items')),
    message: v.optional(v.pipe(v.string(), v.description('Optional error message'))),
    next: v.optional(
      v.pipe(v.string(), v.description('Cursor value that represents the next page of results')),
    ),
    per_page: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of results per page')),
    ),
    prev: v.optional(
      v.pipe(
        v.string(),
        v.description('Cursor value that represents the previous page of results'),
      ),
    ),
  }),
  v.description('Editorial updated results'),
  v.metadata({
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
  }),
)

export type EditorialUpdatedResults = v.InferOutput<typeof EditorialUpdatedResultsSchema>

export const VideoSizeDetailsSchema = v.pipe(
  v.partial(
    v.object({
      display_name: v.pipe(v.string(), v.description('Display name of this video size')),
      file_size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('File size (in bytes) of this video size'),
      ),
      format: v.pipe(v.string(), v.description('Format of this video size')),
      fps: v.pipe(v.number(), v.description('Frames per second of this video size')),
      height: v.pipe(v.pipe(v.number(), v.integer()), v.description('Height of this video size')),
      is_licensable: v.pipe(
        v.boolean(),
        v.description('Whether or not videos can be licensed in this video size'),
      ),
      width: v.pipe(v.pipe(v.number(), v.integer()), v.description('Width of this video size')),
    }),
  ),
  v.description('Video asset information'),
  v.metadata({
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
  }),
)

export type VideoSizeDetails = v.InferOutput<typeof VideoSizeDetailsSchema>

export const VideoPreviewUrlSchema = v.pipe(
  v.object({ url: v.pipe(v.string(), v.description('Direct URL to the image')) }),
  v.description('Video preview information'),
  v.metadata({
    examples: [
      {
        url: 'https://ak.picdn.net/shutterstock/videos/1033184651/thumb/stock-footage-camera-follows-hipster-millennial-young-woman-in-orange-jacket-running-up-on-top-of-mountain-summit.mp4',
      },
    ],
  }),
)

export type VideoPreviewUrl = v.InferOutput<typeof VideoPreviewUrlSchema>

export const EditorialVideoAssetsSchema = v.pipe(
  v.partial(
    v.object({
      original: VideoSizeDetailsSchema,
      preview_mp4: VideoPreviewUrlSchema,
      preview_webm: VideoPreviewUrlSchema,
      thumb_jpg: VideoPreviewUrlSchema,
    }),
  ),
  v.description('Asset information, including size and thumbnail URLs'),
  v.metadata({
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
  }),
)

export type EditorialVideoAssets = v.InferOutput<typeof EditorialVideoAssetsSchema>

export const EditorialVideoCategoryResultsSchema = v.pipe(
  v.partial(v.object({ data: v.array(EditorialCategorySchema) })),
  v.description('List of editorial video categories'),
  v.metadata({
    examples: [
      { data: [{ name: 'Animal' }, { name: 'Awards' }, { name: 'Art' }, { name: 'Film Stills' }] },
    ],
  }),
)

export type EditorialVideoCategoryResults = v.InferOutput<
  typeof EditorialVideoCategoryResultsSchema
>

export const EditorialVideoContentSchema = v.pipe(
  v.object({
    aspect: v.optional(v.number()),
    assets: v.optional(EditorialVideoAssetsSchema),
    byline: v.optional(v.string()),
    caption: v.optional(v.string()),
    categories: v.optional(
      v.pipe(v.array(EditorialCategorySchema), v.description('List of categories')),
    ),
    date_taken: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    description: v.optional(v.string()),
    id: v.string(),
    keywords: v.optional(v.array(v.string())),
    title: v.optional(v.string()),
  }),
  v.description('Metadata about editorial content'),
  v.metadata({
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
  }),
)

export type EditorialVideoContent = v.InferOutput<typeof EditorialVideoContentSchema>

export const EditorialVideoSearchResultsSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(EditorialVideoContentSchema), v.description('Editorial items')),
    message: v.optional(v.pipe(v.string(), v.description('Optional error message'))),
    next: v.optional(
      v.pipe(v.string(), v.description('Cursor value that represents the next page of results')),
    ),
    page: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page of the response')),
    ),
    per_page: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of results per page')),
    ),
    prev: v.optional(
      v.pipe(
        v.string(),
        v.description('Cursor value that represents the previous page of results'),
      ),
    ),
    search_id: v.optional(
      v.pipe(v.string(), v.description('Unique identifier for the search request')),
    ),
    total_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total count of all results'),
    ),
  }),
  v.description('Editorial search results'),
  v.metadata({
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
  }),
)

export type EditorialVideoSearchResults = v.InferOutput<typeof EditorialVideoSearchResultsSchema>

export const FeaturedCollectionCoverItemSchema = v.pipe(
  v.object({ url: v.pipe(v.string(), v.description('URL of the collection cover item')) }),
  v.description('Featured collection cover item metadata'),
  v.metadata({
    examples: [
      {
        url: 'https://ak.picdn.net/assets/cms/b467415246debdab45825d915a548f8f79b57882-Collection_1_Thumnail.jpg',
      },
    ],
  }),
)

export type FeaturedCollectionCoverItem = v.InferOutput<typeof FeaturedCollectionCoverItemSchema>

export const FeaturedCollectionSchema = v.pipe(
  v.object({
    cover_item: v.optional(FeaturedCollectionCoverItemSchema),
    created_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date that the collection was created'),
      ),
    ),
    hero_item: v.optional(
      v.pipe(
        FeaturedCollectionCoverItemSchema,
        v.description(
          'Top-level item that is meant as a cover asset, as the first asset seen to represent the collection',
        ),
      ),
    ),
    id: v.pipe(v.string(), v.description('Collection ID')),
    items_updated_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date that an item in the collection was last added or removed'),
      ),
    ),
    name: v.pipe(v.string(), v.description('Name of the collection')),
    share_url: v.optional(v.pipe(v.string(), v.description('Unique share url for the collection'))),
    total_item_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of items in the collection'),
    ),
    updated_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date that the collection was last modified'),
      ),
    ),
  }),
  v.description('Metadata about a featured collection'),
  v.metadata({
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
  }),
)

export type FeaturedCollection = v.InferOutput<typeof FeaturedCollectionSchema>

export const FeaturedCollectionDataListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(FeaturedCollectionSchema), v.description('Featured collections')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Error list; appears only if there was an error'),
      ),
      message: v.pipe(v.string(), v.description('Server-generated message, if any')),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page that is returned')),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of results per page'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total count of all results across all pages'),
      ),
    }),
  ),
  v.description('List of featured collections'),
  v.metadata({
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
  }),
)

export type FeaturedCollectionDataList = v.InferOutput<typeof FeaturedCollectionDataListSchema>

export const GenreListSchema = v.pipe(
  v.strictObject({ data: v.pipe(v.array(v.string()), v.description('List of genres')) }),
  v.description('List of audio genres'),
  v.metadata({
    examples: [
      { data: ['Rock', 'Pop > Singer-Songwriter', 'Pop > Synth Pop', 'Production / Film Scores'] },
    ],
  }),
)

export type GenreList = v.InferOutput<typeof GenreListSchema>

export const ISOCountryCodeSchema = v.pipe(
  v.union([
    v.picklist([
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
    v.picklist([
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
  ]),
  v.description('A valid ISO 3166-1 Alpha-2 or ISO 3166-1 Alpha-3 code.'),
  v.metadata({ examples: ['USA'] }),
)

export type ISOCountryCode = v.InferOutput<typeof ISOCountryCodeSchema>

export const ImageCreateRequestSchema = v.pipe(
  v.object({
    base64_image: v.pipe(
      v.string(),
      v.description(
        'A Base 64 encoded jpeg or png; images can be no larger than 10mb and can be no larger than 10,000 pixels in width or height',
      ),
    ),
  }),
  v.description('Request to upload an image'),
  v.metadata({
    examples: [
      {
        base64_image:
          'R0lGODlhgACAAPcAAEwiBLyaLOzNUNmWFNjOrNSuN7x6PPzqeOTMgfKSDMyuTPzwsdi2dHwuBPzbVu',
      },
    ],
  }),
)

export type ImageCreateRequest = v.InferOutput<typeof ImageCreateRequestSchema>

export const ImageCreateResponseSchema = v.pipe(
  v.object({ id: v.string() }),
  v.description('Image upload information'),
  v.metadata({ examples: [{ id: 'Udb14e1c3540bdbf82b4b3fe12d3a44f2' }] }),
)

export type ImageCreateResponse = v.InferOutput<typeof ImageCreateResponseSchema>

export const ImageDataListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(ImageSchema), v.description('Images')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Error list; appears only if there was an error'),
      ),
      message: v.pipe(v.string(), v.description('Server-generated message, if any')),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page that is returned')),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of results per page'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total count of all results across all pages'),
      ),
    }),
  ),
  v.description('List of images'),
  v.metadata({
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
  }),
)

export type ImageDataList = v.InferOutput<typeof ImageDataListSchema>

export const InstrumentSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The id of the instrument')),
      name: v.pipe(v.string(), v.description('Name of the instrument')),
      previews: v.pipe(v.array(PreviewSchema), v.description('Preview of the instrument')),
      tags: v.pipe(v.array(v.string()), v.description('List of tags')),
    }),
  ),
  v.description('Information about an musical instrument'),
  v.metadata({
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
  }),
)

export type Instrument = v.InferOutput<typeof InstrumentSchema>

export const InstrumentListSchema = v.pipe(
  v.strictObject({ data: v.pipe(v.array(v.string()), v.description('List of instruments')) }),
  v.description('List of instruments'),
  v.metadata({ examples: [{ data: ['Orchestra', 'Organ', 'Oud', 'Pads', 'Electric Guitar'] }] }),
)

export type InstrumentList = v.InferOutput<typeof InstrumentListSchema>

export const InstrumentsListResultSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(InstrumentSchema), v.description('List of instrumnets')),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page that is returned')),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of results per page'),
      ),
    }),
  ),
  v.description('Image search results'),
  v.metadata({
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
  }),
)

export type InstrumentsListResult = v.InferOutput<typeof InstrumentsListResultSchema>

export const KeywordDataListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(v.string()), v.description('Keywords')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Error list; appears only if there was an error'),
      ),
      message: v.pipe(v.string(), v.description('Server-generated message, if any')),
    }),
  ),
  v.description('List of keywords'),
  v.metadata({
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
  }),
)

export type KeywordDataList = v.InferOutput<typeof KeywordDataListSchema>

export const LicenseAudioSchema = v.pipe(
  v.object({
    audio_id: v.pipe(v.string(), v.description('ID of the track being licensed')),
    license: v.optional(
      v.pipe(
        v.picklist([
          'audio_platform',
          'premier_music_basic',
          'premier_music_extended',
          'premier_music_pro',
          'premier_music_comp',
          'asset_all_music',
        ]),
        v.description('Type of license'),
      ),
    ),
    search_id: v.optional(
      v.pipe(v.string(), v.description('ID of the search that led to this licensing event')),
    ),
  }),
  v.description('An audio track in a licensing request'),
  v.metadata({
    examples: [{ audio_id: '123456789', license: 'audio_platform', search_id: '987654321' }],
  }),
)

export type LicenseAudio = v.InferOutput<typeof LicenseAudioSchema>

export const LicenseAudioRequestSchema = v.pipe(
  v.object({
    audio: v.pipe(
      v.pipe(v.array(LicenseAudioSchema), v.maxLength(50)),
      v.description('List of audio tracks to license'),
    ),
  }),
  v.description('Audio license request data'),
  v.metadata({
    examples: [
      {
        audio: [
          { audio_id: '591623', license: 'audio_platform', metadata: { customer_id: '12345' } },
        ],
      },
    ],
  }),
)

export type LicenseAudioRequest = v.InferOutput<typeof LicenseAudioRequestSchema>

export const LicenseAudioResultSchema = v.pipe(
  v.object({
    allotment_charge: v.optional(
      v.pipe(v.number(), v.description('Number of credits that this licensing event used')),
    ),
    audio_id: v.pipe(v.string(), v.description('ID of the track that was licensed')),
    download: v.optional(AudioUrlSchema),
    error: v.optional(v.pipe(v.string(), v.description('Error information if applicable'))),
    license_id: v.optional(v.pipe(v.string(), v.description('ID of the license event'))),
  }),
  v.description('The response to a licensing request for an audio track'),
  v.metadata({
    examples: [
      {
        allotment_charge: 1,
        audio_id: '123456789',
        download: { url: 'http://download2.dev.shutterstock.com/gatekeeper/abc/original.wav' },
        license_id: 'abcdef123456789ghijklmn',
      },
    ],
  }),
)

export type LicenseAudioResult = v.InferOutput<typeof LicenseAudioResultSchema>

export const LicenseAudioResultDataListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(LicenseAudioResultSchema), v.description('License results')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Error list; appears only if there was an error'),
      ),
      message: v.pipe(v.string(), v.description('Server-generated message, if any')),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page that is returned')),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of results per page'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total count of all results across all pages'),
      ),
    }),
  ),
  v.description('List of audio license results'),
  v.metadata({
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
  }),
)

export type LicenseAudioResultDataList = v.InferOutput<typeof LicenseAudioResultDataListSchema>

export const LicenseRequestMetadataSchema = v.pipe(
  v.pipe(
    v.partial(v.looseObject({})),
    v.check((input) => Object.keys(input).length <= 4),
  ),
  v.description(
    'Additional information for license requests for enterprise accounts and API subscriptions, 4 fields maximum; which fields are required is set by the account holder',
  ),
  v.metadata({
    examples: [
      { customer_id: '12345', geo_location: 'US', number_viewed: '15', search_term: 'dog' },
    ],
  }),
)

export type LicenseRequestMetadata = v.InferOutput<typeof LicenseRequestMetadataSchema>

export const LicenseEditorialContentSchema = v.pipe(
  v.object({
    editorial_id: v.pipe(v.string(), v.description('Editorial ID')),
    license: v.pipe(v.string(), v.description('License agreement to use for licensing')),
    metadata: v.optional(LicenseRequestMetadataSchema),
    size: v.pipe(
      v.optional(v.picklist(['small', 'medium', 'original']), 'original'),
      v.description('Asset size to download'),
    ),
  }),
  v.description('Individual editorial content to license'),
  v.metadata({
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
  }),
)

export type LicenseEditorialContent = v.InferOutput<typeof LicenseEditorialContentSchema>

export const LicenseEditorialContentRequestSchema = v.pipe(
  v.object({
    country: v.pipe(
      ISOCountryCodeSchema,
      v.description(
        'Mandatory country code for where the editorial content will be distributed; this value is used for rights checks',
      ),
      v.metadata({ examples: ['USA'] }),
    ),
    editorial: v.pipe(
      v.array(LicenseEditorialContentSchema),
      v.description('Editorial content to license'),
    ),
  }),
  v.description('License editorial content request'),
  v.metadata({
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
  }),
)

export type LicenseEditorialContentRequest = v.InferOutput<
  typeof LicenseEditorialContentRequestSchema
>

export const UrlSchema = v.pipe(
  v.object({
    url: v.pipe(
      v.string(),
      v.description('URL that can be used to download the unwatermarked, licensed asset'),
    ),
  }),
  v.description('URL object'),
  v.metadata({
    examples: [
      {
        url: 'https://download.shutterstock.com/gatekeeper/[random-characters]/shutterstock_59656357.jpg',
      },
    ],
  }),
)

export type Url = v.InferOutput<typeof UrlSchema>

export const LicenseEditorialContentResultSchema = v.pipe(
  v.object({
    allotment_charge: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('For pre-paid plans, how many credits were used for the item license'),
      ),
    ),
    download: v.optional(
      v.pipe(UrlSchema, v.description('Information that is needed to download the image')),
    ),
    editorial_id: v.pipe(v.string(), v.description('Editorial ID')),
    error: v.optional(v.string()),
  }),
  v.description('The response to a licensing request for editorial content'),
  v.metadata({
    examples: [
      {
        allotment_charge: 1,
        download: {
          url: 'https://s3-eu-west-1.amazonaws.com/api-downloads.rexfeatures.com/[random-characters].jpg?Expires=1524717323',
        },
        editorial_id: '69656358',
      },
    ],
  }),
)

export type LicenseEditorialContentResult = v.InferOutput<
  typeof LicenseEditorialContentResultSchema
>

export const LicenseEditorialContentResultsSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(LicenseEditorialContentResultSchema), v.description('License results')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Error list; appears only if there was an error'),
      ),
      message: v.pipe(v.string(), v.description('Optional error message')),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page of the response')),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of results per page'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total count of all results'),
      ),
    }),
  ),
  v.description('List of editorial license results'),
  v.metadata({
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
  }),
)

export type LicenseEditorialContentResults = v.InferOutput<
  typeof LicenseEditorialContentResultsSchema
>

export const LicenseEditorialVideoContentSchema = v.pipe(
  v.object({
    editorial_id: v.pipe(v.string(), v.description('Editorial ID')),
    license: v.pipe(
      v.picklist([
        'premier_editorial_video_digital_only',
        'premier_editorial_video_all_media',
        'premier_editorial_video_all_media_single_territory',
        'premier_editorial_video_comp',
      ]),
      v.description('License agreement to use for licensing'),
    ),
    metadata: v.optional(LicenseRequestMetadataSchema),
    size: v.pipe(
      v.optional(v.literal('original'), 'original'),
      v.description('Asset size to download'),
    ),
  }),
  v.description('Individual editorial video content to license'),
  v.metadata({
    examples: [
      {
        editorial_id: '10679854a',
        license: 'premier_editorial_video_digital_only',
        metadata: { purchase_order: '12345' },
        size: 'original',
      },
    ],
  }),
)

export type LicenseEditorialVideoContent = v.InferOutput<typeof LicenseEditorialVideoContentSchema>

export const LicenseEditorialVideoContentRequestSchema = v.pipe(
  v.object({
    country: v.pipe(
      ISOCountryCodeSchema,
      v.description(
        'Mandatory country code for where the editorial content will be distributed; this value is used for rights checks',
      ),
      v.metadata({ examples: ['USA'] }),
    ),
    editorial: v.pipe(
      v.array(LicenseEditorialVideoContentSchema),
      v.description('Editorial content to license'),
    ),
  }),
  v.description('License editorial video content request'),
  v.metadata({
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
  }),
)

export type LicenseEditorialVideoContentRequest = v.InferOutput<
  typeof LicenseEditorialVideoContentRequestSchema
>

export const LicenseFormatSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('Description of the license')),
      format: v.pipe(
        v.string(),
        v.description(
          'Format or extension of the media, such as mpeg for videos or jpeg for images',
        ),
      ),
      media_type: v.pipe(
        v.picklist(['image', 'video', 'audio', 'editorial']),
        v.description('Media type of the license'),
      ),
      min_resolution: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Width of the media, in pixels, allowed by this license'),
      ),
      size: v.pipe(
        v.string(),
        v.description(
          'Keyword that details the size of the media, such as hd or sd for video, huge or vector for images',
        ),
      ),
    }),
  ),
  v.description('Description of a license'),
  v.metadata({
    examples: [
      {
        description: 'Med',
        format: 'jpg',
        media_type: 'image',
        min_resolution: 1000,
        size: 'medium',
      },
    ],
  }),
)

export type LicenseFormat = v.InferOutput<typeof LicenseFormatSchema>

export const LicenseImageSchema = v.pipe(
  v.object({
    auth_cookie: v.optional(v.pipe(CookieSchema, v.description('Cookie object'))),
    custom_dimensions: v.optional(CustomSizeDimensionsSchema),
    editorial_acknowledgement: v.optional(
      v.pipe(v.boolean(), v.description('Set to true to acknowledge the editorial agreement')),
    ),
    format: v.pipe(
      v.optional(v.literal('jpg'), 'jpg'),
      v.description('(Deprecated) Image format to download'),
    ),
    image_id: v.pipe(v.string(), v.description('Image ID')),
    metadata: v.optional(LicenseRequestMetadataSchema),
    price: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'For revenue-sharing transactions, the final cost to the end customer as a floating-point number in the transaction currency, such as 12.34',
        ),
      ),
    ),
    search_id: v.optional(
      v.pipe(v.string(), v.description('ID of the search that led to this licensing transaction')),
    ),
    show_modal: v.optional(
      v.pipe(v.boolean(), v.description('(Deprecated)'), v.metadata({ deprecated: true })),
    ),
    size: v.optional(
      v.pipe(
        v.picklist(['small', 'medium', 'huge', 'custom']),
        v.description('Image size to download'),
      ),
    ),
    subscription_id: v.optional(
      v.pipe(v.string(), v.description('ID of the subscription to use for the download.')),
    ),
    verification_code: v.optional(
      v.pipe(v.string(), v.description('(Deprecated)'), v.metadata({ deprecated: true })),
    ),
  }),
  v.description('Data required to license an image'),
  v.metadata({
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
  }),
)

export type LicenseImage = v.InferOutput<typeof LicenseImageSchema>

export const LicenseImageVectorSchema = v.pipe(
  v.object({
    auth_cookie: v.optional(v.pipe(CookieSchema, v.description('Cookie object'))),
    editorial_acknowledgement: v.optional(
      v.pipe(v.boolean(), v.description('Set to true to acknowledge the editorial agreement')),
    ),
    format: v.pipe(
      v.optional(v.literal('eps'), 'eps'),
      v.description('(Deprecated) Image format to download'),
    ),
    image_id: v.pipe(v.string(), v.description('Image ID')),
    metadata: v.optional(LicenseRequestMetadataSchema),
    price: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'For revenue-sharing transactions, the final cost to the end customer as a floating-point number in the transaction currency, such as 12.34',
        ),
      ),
    ),
    search_id: v.optional(
      v.pipe(v.string(), v.description('ID of the search that led to this licensing transaction')),
    ),
    show_modal: v.optional(
      v.pipe(v.boolean(), v.description('(Deprecated)'), v.metadata({ deprecated: true })),
    ),
    size: v.optional(v.pipe(v.literal('vector'), v.description('Image size to download'))),
    subscription_id: v.optional(
      v.pipe(v.string(), v.description('ID of the subscription to use for the download.')),
    ),
    verification_code: v.optional(
      v.pipe(v.string(), v.description('(Deprecated)'), v.metadata({ deprecated: true })),
    ),
  }),
  v.description('Data required to license an image'),
  v.metadata({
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
  }),
)

export type LicenseImageVector = v.InferOutput<typeof LicenseImageVectorSchema>

export const LicenseImageRequestSchema = v.pipe(
  v.object({
    images: v.pipe(
      v.pipe(v.array(v.union([LicenseImageSchema, LicenseImageVectorSchema])), v.maxLength(50)),
      v.description('Images to create licenses for'),
    ),
  }),
  v.description('Image license request data'),
  v.metadata({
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
  }),
)

export type LicenseImageRequest = v.InferOutput<typeof LicenseImageRequestSchema>

export const PriceSchema = v.pipe(
  v.partial(
    v.object({
      local_amount: v.pipe(
        v.number(),
        v.description(
          'Floating-point amount of the calculated rev-share price in the currency local_currency',
        ),
      ),
      local_currency: v.pipe(
        v.string(),
        v.description('Currency of the rev-share price that was calculated'),
      ),
    }),
  ),
  v.description('Price'),
  v.metadata({ examples: [{ local_amount: 12.34, local_currency: 'EUR' }] }),
)

export type Price = v.InferOutput<typeof PriceSchema>

export const LicenseImageResultSchema = v.pipe(
  v.object({
    allotment_charge: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of credits that this licensing event used'),
      ),
    ),
    download: v.optional(
      v.pipe(UrlSchema, v.description('Information that is needed to download the image')),
    ),
    error: v.optional(
      v.pipe(v.string(), v.description('Error message, appears only if there was an error')),
    ),
    image_id: v.pipe(v.string(), v.description('Image ID that was licensed')),
    license_id: v.optional(v.pipe(v.string(), v.description('ID of the license event'))),
    price: v.optional(
      v.pipe(
        PriceSchema,
        v.description('Wholesale price information; only for rev-share partners'),
      ),
    ),
  }),
  v.description('The response to a licensing request for an image'),
  v.metadata({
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
  }),
)

export type LicenseImageResult = v.InferOutput<typeof LicenseImageResultSchema>

export const LicenseImageResultDataListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(LicenseImageResultSchema), v.description('License results')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Error list; appears only if there was an error'),
      ),
      message: v.pipe(v.string(), v.description('Server-generated message, if any')),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page that is returned')),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of results per page'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total count of all results across all pages'),
      ),
    }),
  ),
  v.description('List of information about licensed images'),
  v.metadata({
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
  }),
)

export type LicenseImageResultDataList = v.InferOutput<typeof LicenseImageResultDataListSchema>

export const LicenseSFXSchema = v.pipe(
  v.object({
    audio_layout: v.optional(v.picklist(['ambisonic', '5.1', 'stereo'])),
    format: v.optional(v.picklist(['wav', 'mp3'])),
    search_id: v.optional(
      v.pipe(v.string(), v.description('ID of the search that led to this licensing event')),
    ),
    sfx_id: v.pipe(v.string(), v.description('ID of the sounds effect being licensed')),
    subscription_id: v.pipe(
      v.string(),
      v.description('ID of the subscription to use for the download.'),
    ),
  }),
  v.description(''),
  v.metadata({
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
  }),
)

export type LicenseSFX = v.InferOutput<typeof LicenseSFXSchema>

export const LicenseSFXRequestSchema = v.pipe(
  v.object({
    sound_effects: v.pipe(v.array(LicenseSFXSchema), v.description('Sound effects to license for')),
  }),
  v.description('License sounds effect asset request body'),
  v.metadata({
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
  }),
)

export type LicenseSFXRequest = v.InferOutput<typeof LicenseSFXRequestSchema>

export const LicenseSFXResultSchema = v.pipe(
  v.object({
    allotment_charge: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of credits that this licensing event used'),
      ),
    ),
    download: v.optional(
      v.pipe(UrlSchema, v.description('Information that is needed to download the sound effects')),
    ),
    error: v.optional(
      v.pipe(v.string(), v.description('Error message, appears only if there was an error')),
    ),
    license_id: v.optional(v.pipe(v.string(), v.description('ID of the license event'))),
    sfx_id: v.pipe(v.string(), v.description('Sound effects ID that was licensed')),
  }),
  v.description('The response to a licensing request for an sound effects'),
  v.metadata({
    examples: [
      {
        allotment_charge: 1,
        download: {
          url: 'https://download.shutterstock.com/gatekeeper/[random-characters]/shutterstock_59656357.wav',
        },
        sfx_id: '59656357',
      },
    ],
  }),
)

export type LicenseSFXResult = v.InferOutput<typeof LicenseSFXResultSchema>

export const LicenseSFXResultDataListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(LicenseSFXResultSchema), v.description('Sound effects license results')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Error list; appears only if there was an error'),
      ),
      message: v.pipe(v.string(), v.description('Server-generated message, if any')),
    }),
  ),
  v.description('List of information about licensed sound effects'),
  v.metadata({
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
  }),
)

export type LicenseSFXResultDataList = v.InferOutput<typeof LicenseSFXResultDataListSchema>

export const LicenseVideoSchema = v.pipe(
  v.object({
    auth_cookie: v.optional(CookieSchema),
    editorial_acknowledgement: v.optional(
      v.pipe(v.boolean(), v.description('Whether or not this item is editorial content')),
    ),
    metadata: v.optional(LicenseRequestMetadataSchema),
    price: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Retail price amount as a floating-point number in the transaction currency, such as 12.34; only for rev-share partners',
        ),
      ),
    ),
    search_id: v.optional(
      v.pipe(v.string(), v.description('ID of the search that led to this licensing event')),
    ),
    show_modal: v.optional(
      v.pipe(v.boolean(), v.description('(Deprecated)'), v.metadata({ deprecated: true })),
    ),
    size: v.optional(
      v.pipe(
        v.picklist(['web', 'sd', 'hd', '4k']),
        v.description('Size of the video being licensed'),
      ),
    ),
    subscription_id: v.optional(
      v.pipe(v.string(), v.description('ID of the subscription used for this license')),
    ),
    video_id: v.pipe(v.string(), v.description('ID of the video being licensed')),
  }),
  v.description('Data required to license a video'),
  v.metadata({ examples: [{ size: 'hd', subscription_id: 's12345678', video_id: '2140697' }] }),
)

export type LicenseVideo = v.InferOutput<typeof LicenseVideoSchema>

export const LicenseVideoRequestSchema = v.pipe(
  v.object({
    videos: v.pipe(
      v.pipe(v.array(LicenseVideoSchema), v.maxLength(50)),
      v.description('Videos to license'),
    ),
  }),
  v.description('List of videos to license'),
  v.metadata({
    examples: [{ videos: [{ size: 'hd', subscription_id: 's12345678', video_id: '2140697' }] }],
  }),
)

export type LicenseVideoRequest = v.InferOutput<typeof LicenseVideoRequestSchema>

export const LicenseVideoResultSchema = v.pipe(
  v.object({
    allotment_charge: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of credits that this licensing event used'),
      ),
    ),
    download: v.optional(UrlSchema),
    error: v.optional(
      v.pipe(v.string(), v.description('Potential error that occurred during licensing')),
    ),
    license_id: v.optional(v.pipe(v.string(), v.description('ID of the license event'))),
    price: v.optional(
      v.pipe(
        PriceSchema,
        v.description('Wholesale price information; only for rev-share partners only'),
      ),
    ),
    video_id: v.pipe(v.string(), v.description('ID of the video that was licensed')),
  }),
  v.description('The response to a licensing request for a video'),
  v.metadata({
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
  }),
)

export type LicenseVideoResult = v.InferOutput<typeof LicenseVideoResultSchema>

export const LicenseVideoResultDataListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(LicenseVideoResultSchema), v.description('License results')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Error list; appears only if there was an error'),
      ),
      message: v.pipe(v.string(), v.description('Server-generated message, if any')),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page that is returned')),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of results per page'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total count of all results across all pages'),
      ),
    }),
  ),
  v.description('List of video license results'),
  v.metadata({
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
  }),
)

export type LicenseVideoResultDataList = v.InferOutput<typeof LicenseVideoResultDataListSchema>

export const MoodListSchema = v.pipe(
  v.strictObject({ data: v.pipe(v.array(v.string()), v.description('List of audio moods')) }),
  v.description('List of audio moods'),
  v.metadata({
    examples: [
      { data: ['Action / Sports', 'Adventure / Discovery', 'Aerobics / Workout', 'Aggressive'] },
    ],
  }),
)

export type MoodList = v.InferOutput<typeof MoodListSchema>

export const OauthAccessTokenResponseSchema = v.pipe(
  v.object({
    access_token: v.pipe(
      v.string(),
      v.description('Access token that can be used for future requests'),
    ),
    expires_in: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of seconds before token expires, only present for expiring tokens'),
      ),
    ),
    refresh_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A refresh token that can be used to renew the access_token when it expires, only present for expiring tokens',
        ),
      ),
    ),
    token_type: v.pipe(v.optional(v.string(), 'Bearer'), v.description('Type of token')),
    user_token: v.optional(
      v.pipe(
        v.string(),
        v.description('Metadata about the access_token, only present for expiring tokens'),
      ),
    ),
  }),
  v.description('Access token response to client apps'),
  v.metadata({
    examples: [
      {
        access_token:
          'v2/NmQwOTc0NTBiMjA5YzZkY2Q4NTkvMTA4OTg1MDk5L2N1c3RvbWVyLzIvZjB2a0RseGo4Rkt6ZjRmVWJNMm10V2VzcHh1NTBlZWJ6andUQU1NeTVYYnNFTDVWOFRJakItS2RnZTlmbEY1Y3haNWdXLUtYc2JhaXo5djk0V0p2QzZUUWZ4c2FNWm41NkdLYUgyVWlCaVUtQTNVMV9YQWpzd3lpblI3SlZEem8wSG1qQ2NzSkJlX3VQTnNXenBIdkd4SXViVi1rRGJTVENCV0g1U3U0RXRJSV9rSm5lQkl5QXlvbm5JN241UUhv',
        token_type: 'Bearer',
      },
    ],
  }),
)

export type OauthAccessTokenResponse = v.InferOutput<typeof OauthAccessTokenResponseSchema>

export const RecommendationSchema = v.pipe(
  v.object({ id: v.pipe(v.string(), v.description('Media ID')) }),
  v.description('Media Recommendation'),
  v.metadata({ examples: [{ id: '123456789' }] }),
)

export type Recommendation = v.InferOutput<typeof RecommendationSchema>

export const RecommendationDataListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(RecommendationSchema), v.description('Recommended images')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Error list; appears only if there was an error'),
      ),
      message: v.pipe(v.string(), v.description('Server-generated message, if any')),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page that is returned')),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of results per page'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total count of all results across all pages'),
      ),
    }),
  ),
  v.description('List of recommended images'),
  v.metadata({
    examples: [
      {
        data: [{ id: '123456789' }, { id: '99379946' }, { id: '133918412' }],
        page: 1,
        per_page: 5,
        total_count: 12,
      },
    ],
  }),
)

export type RecommendationDataList = v.InferOutput<typeof RecommendationDataListSchema>

export const RedownloadImageSchema = v.pipe(
  v.partial(
    v.object({
      auth_cookie: v.pipe(
        CookieSchema,
        v.description('(Deprecated)'),
        v.metadata({ deprecated: true }),
      ),
      show_modal: v.pipe(
        v.boolean(),
        v.description('(Deprecated)'),
        v.metadata({ deprecated: true }),
      ),
      size: v.pipe(
        v.picklist(['small', 'medium', 'huge', 'supersize', 'vector']),
        v.description('Size of the image'),
      ),
      verification_code: v.pipe(
        v.string(),
        v.description('(Deprecated)'),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('Data required to redownload an image'),
  v.metadata({ examples: [{ size: 'small' }] }),
)

export type RedownloadImage = v.InferOutput<typeof RedownloadImageSchema>

export const RedownloadVideoSchema = v.pipe(
  v.partial(
    v.object({
      auth_cookie: v.pipe(
        CookieSchema,
        v.description('(Deprecated)'),
        v.metadata({ deprecated: true }),
      ),
      show_modal: v.pipe(
        v.boolean(),
        v.description('(Deprecated)'),
        v.metadata({ deprecated: true }),
      ),
      size: v.pipe(v.picklist(['web', 'sd', 'hd', '4k']), v.description('Size of the video')),
      verification_code: v.pipe(
        v.string(),
        v.description('(Deprecated)'),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.description('Data required to redownload a video'),
  v.metadata({ examples: [{ size: 'web' }] }),
)

export type RedownloadVideo = v.InferOutput<typeof RedownloadVideoSchema>

export const RemoveCatalogCollectionItemSchema = v.pipe(
  v.object({ id: v.string() }),
  v.metadata({ examples: [{ id: '123' }] }),
)

export type RemoveCatalogCollectionItem = v.InferOutput<typeof RemoveCatalogCollectionItemSchema>

export const RemoveCatalogCollectionItemsSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(RemoveCatalogCollectionItemSchema), v.minLength(1), v.maxLength(50)),
  }),
  v.metadata({ examples: [{ items: [{ id: '123' }] }] }),
)

export type RemoveCatalogCollectionItems = v.InferOutput<typeof RemoveCatalogCollectionItemsSchema>

export const SFXAssetDetailsSchema = v.pipe(
  v.partial(
    v.object({
      file_size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('File size of the sound effect'),
      ),
      url: v.pipe(v.string(), v.description('URL the sound effect is available at')),
    }),
  ),
  v.description('Information about a file that is part of an sound effect asset'),
  v.metadata({
    examples: [
      {
        file_size: 123,
        url: 'https://cdn.shutterstock.com/shutterstock/sfx/11222/preview_ecom_ster/hand-throw-catch-cellphone.mp3',
      },
    ],
  }),
)

export type SFXAssetDetails = v.InferOutput<typeof SFXAssetDetailsSchema>

export const SFXAssetsSchema = v.pipe(
  v.partial(v.object({ preview_mp3: SFXAssetDetailsSchema, waveform: SFXAssetDetailsSchema })),
  v.description('Files that are available as part of an sound effect asset'),
  v.metadata({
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
  }),
)

export type SFXAssets = v.InferOutput<typeof SFXAssetsSchema>

export const SFXSchema = v.pipe(
  v.object({
    added_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Date this sound effect was added to the Shutterstock library'),
      ),
    ),
    affiliate_url: v.optional(
      v.pipe(
        v.string(),
        v.description('Affiliate referral link; appears only for registered affiliate partners'),
      ),
    ),
    artist: v.optional(v.pipe(v.string(), v.description('Artist of the sound effect'))),
    assets: v.optional(SFXAssetsSchema),
    contributor: ContributorSchema,
    description: v.optional(v.pipe(v.string(), v.description('Description of this sound effect'))),
    duration: v.optional(
      v.pipe(v.number(), v.description('Duration of this sound effect in seconds')),
    ),
    id: v.pipe(v.string(), v.description('Shutterstock ID of this sound effect')),
    keywords: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('Keyword for this track'))),
        v.description('List of all keywords for this sound effect'),
      ),
    ),
    media_type: v.pipe(
      v.string(),
      v.description('Media type of this track; should always be "sfx"'),
    ),
    releases: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.description('Release of this sound effect'))),
        v.description('List of all releases of this sound effect'),
      ),
    ),
    title: v.optional(v.pipe(v.string(), v.description('Title of this sound effect'))),
    updated_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time this sound effect was last updated'),
      ),
    ),
    url: v.optional(v.pipe(v.string(), v.description(''))),
  }),
  v.description('SFX metadata'),
  v.metadata({ examples: [{ contributor: { id: '1234' }, id: '123', media_type: 'sfx' }] }),
)

export type SFX = v.InferOutput<typeof SFXSchema>

export const SFXDataListSchema = v.pipe(
  v.partial(v.object({ data: v.pipe(v.array(SFXSchema), v.description('Sound Effects')) })),
  v.description('List of sound effects'),
  v.metadata({
    examples: [{ data: [{ contributor: { id: '1234' }, id: '123', media_type: 'sfx' }] }],
  }),
)

export type SFXDataList = v.InferOutput<typeof SFXDataListSchema>

export const SFXSearchResultsSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(SFXSchema), v.description('List of tracks')),
    message: v.optional(v.pipe(v.string(), v.description('Server-generated message, if any'))),
    page: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page that is returned')),
    ),
    per_page: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of results per page')),
    ),
    search_id: v.pipe(v.string(), v.description('ID of the search')),
    total_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total count of all results across all pages'),
    ),
  }),
  v.description('Sound effects search results'),
  v.metadata({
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
  }),
)

export type SFXSearchResults = v.InferOutput<typeof SFXSearchResultsSchema>

export const SearchEntitiesRequestSchema = v.pipe(
  v.object({
    text: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100000)),
      v.description('Plain text to extract keywords from'),
    ),
  }),
  v.description('Search entity request data'),
  v.metadata({
    examples: [{ text: 'Planting flowers is a great way to make springtime more beautiful.' }],
  }),
)

export type SearchEntitiesRequest = v.InferOutput<typeof SearchEntitiesRequestSchema>

export const SearchEntitiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      keywords: v.pipe(
        v.array(v.string()),
        v.description('The top keywords from the submitted text'),
      ),
    }),
  ),
  v.description('The response to a request for keyword analysis'),
  v.metadata({ examples: [{ keywords: ['planting', 'flowers', 'springtime', 'beautiful'] }] }),
)

export type SearchEntitiesResponse = v.InferOutput<typeof SearchEntitiesResponseSchema>

export const SfxUrlSchema = v.pipe(
  v.object({
    url: v.pipe(
      v.string(),
      v.description('URL that can be used to download the unwatermarked, licensed asset'),
    ),
  }),
  v.description('Sound effect license URL object'),
  v.metadata({ examples: [{ $ref: '#/components/schemas/Url/example' }] }),
)

export type SfxUrl = v.InferOutput<typeof SfxUrlSchema>

export const SubscriptionMetadataSchema = v.pipe(
  v.object({}),
  v.description('Subscription metadata; different for each customer'),
  v.metadata({
    examples: [
      {
        client: { is_required: false, name: 'purchase_order' },
        job: { is_required: true, name: 'client_name' },
        other: { is_required: false, name: 'custom_value' },
      },
    ],
  }),
)

export type SubscriptionMetadata = v.InferOutput<typeof SubscriptionMetadataSchema>

export const SubscriptionSchema = v.pipe(
  v.object({
    allotment: v.optional(AllotmentSchema),
    asset_type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Identifier for the type of assets associated with this subscription (images, videos, audio, editorial)',
        ),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.description('Description of the subscription'))),
    expiration_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date the subscription ends'),
      ),
    ),
    formats: v.optional(
      v.pipe(
        v.array(LicenseFormatSchema),
        v.description('List of formats that are licensable for the subscription'),
      ),
    ),
    id: v.pipe(v.string(), v.description('Unique internal identifier for the subscription')),
    license: v.optional(
      v.pipe(v.string(), v.description('Internal identifier for the type of subscription')),
    ),
    metadata: v.optional(SubscriptionMetadataSchema),
    price_per_download: v.optional(PriceSchema),
  }),
  v.description('Subscription information'),
  v.metadata({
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
  }),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const SubscriptionDataListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(SubscriptionSchema),
        v.description('Subscriptions retrieved from this user'),
      ),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Error list; appears only if there was an error'),
      ),
      message: v.pipe(v.string(), v.description('Optional error message')),
      page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Current page that is being queried'),
      ),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Amount of subscriptions to show per page'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of subscriptions for this user'),
      ),
    }),
  ),
  v.description('List of subscriptions'),
  v.metadata({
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
  }),
)

export type SubscriptionDataList = v.InferOutput<typeof SubscriptionDataListSchema>

export const SuggestionsSchema = v.pipe(
  v.partial(v.object({ data: v.pipe(v.array(v.string()), v.description('Search suggestions')) })),
  v.description('List of search suggestions'),
  v.metadata({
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
  }),
)

export type Suggestions = v.InferOutput<typeof SuggestionsSchema>

export const TestEchoSchema = v.pipe(
  v.partial(v.object({ text: v.string() })),
  v.description('Text to echo in the response'),
  v.metadata({ examples: [{ text: 'Test string' }] }),
)

export type TestEcho = v.InferOutput<typeof TestEchoSchema>

export const TestValidateHeaderSchema = v.pipe(
  v.partial(
    v.object({
      'user-agent': v.pipe(v.string(), v.description('User agent to expect in the response')),
    }),
  ),
  v.description('Validation results'),
  v.metadata({
    examples: [
      {
        'user-agent':
          'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/51.0.2704.103 Safari/537.36',
      },
    ],
  }),
)

export type TestValidateHeader = v.InferOutput<typeof TestValidateHeaderSchema>

export const TestValidateQuerySchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Integer ID that was passed in the request'),
    ),
    tag: v.optional(
      v.pipe(v.array(v.string()), v.description('List of tags that were passed in the request')),
    ),
  }),
  v.description('Validation results'),
  v.metadata({ examples: [{ id: 123456, tag: ['string'] }] }),
)

export type TestValidateQuery = v.InferOutput<typeof TestValidateQuerySchema>

export const TestValidateSchema = v.pipe(
  v.partial(
    v.object({
      header: v.pipe(TestValidateHeaderSchema, v.description('Headers as included in the request')),
      query: v.pipe(TestValidateQuerySchema, v.description('Query as included in the request')),
    }),
  ),
  v.description('Validation results'),
  v.metadata({
    examples: [
      {
        header: {
          'user-agent':
            'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/51.0.2704.103 Safari/537.36',
        },
        query: { id: 123456, tag: ['Test string'] },
      },
    ],
  }),
)

export type TestValidate = v.InferOutput<typeof TestValidateSchema>

export const UpdateCatalogCollectionSchema = v.pipe(
  v.partial(
    v.object({
      cover_asset: v.object({ id: v.string() }),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100000)),
      visibility: v.picklist(['private', 'public']),
    }),
  ),
  v.metadata({
    examples: [{ cover_asset: { id: '123' }, name: 'My Collection', visibility: 'public' }],
  }),
)

export type UpdateCatalogCollection = v.InferOutput<typeof UpdateCatalogCollectionSchema>

export const UpdatedMediaSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('ID of the media')),
    updated_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date that the media was updated'),
    ),
    updates: v.pipe(
      v.array(v.string()),
      v.description('Types of updates that were made to the piece of media'),
    ),
  }),
  v.description('Information about a piece of updated media'),
  v.metadata({
    examples: [
      { id: '123456789', updated_time: '2020-05-29T12:10:22-05:00', updates: ['addition', 'edit'] },
    ],
  }),
)

export type UpdatedMedia = v.InferOutput<typeof UpdatedMediaSchema>

export const UpdatedMediaDataListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(UpdatedMediaSchema), v.description('Updated media items')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Error list; appears only if there was an error'),
      ),
      message: v.pipe(v.string(), v.description('Server-generated message, if any')),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page that is returned')),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of results per page'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total count of all results across all pages'),
      ),
    }),
  ),
  v.description('List of updated media'),
  v.metadata({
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
  }),
)

export type UpdatedMediaDataList = v.InferOutput<typeof UpdatedMediaDataListSchema>

export const UrlsSchema = v.pipe(
  v.object({ urls: v.pipe(v.array(v.string()), v.description('URLs')) }),
  v.description('List of URLs'),
  v.metadata({ examples: [{ urls: ['string'] }] }),
)

export type Urls = v.InferOutput<typeof UrlsSchema>

export const UserDetailsSchema = v.pipe(
  v.partial(
    v.object({
      contributor_id: v.pipe(
        v.string(),
        v.description('Unique internal identifier of the user, as a contributor'),
      ),
      customer_id: v.pipe(
        v.string(),
        v.description('Unique internal identifier of the user, as a purchaser'),
      ),
      email: v.pipe(v.string(), v.description('Email address of the user')),
      first_name: v.pipe(v.string(), v.description('First name of the user')),
      full_name: v.pipe(
        v.string(),
        v.description('Full name including first, middle, and last name of the user'),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Unique internal identifier for the user, not tied to contributor or purchasing customer',
        ),
      ),
      is_premier: v.pipe(
        v.boolean(),
        v.description('True if the user has access to the Premier collection, false otherwise'),
      ),
      is_premier_parent: v.pipe(
        v.boolean(),
        v.description(
          'True if the user has access to the Premier collection and also has child users',
        ),
      ),
      language: v.pipe(v.string(), v.description('Main language of the user account')),
      last_name: v.pipe(v.string(), v.description('Last name of the user')),
      only_enhanced_license: v.pipe(
        v.boolean(),
        v.description('True if the user has an enterprise license, false otherwise'),
      ),
      only_sensitive_use: v.pipe(
        v.boolean(),
        v.description('True if the user has access to sensitive use only, false otherwise'),
      ),
      organization_id: v.pipe(
        v.string(),
        v.description(
          "Unique internal identifier for the user's organization, specific to Premier users",
        ),
      ),
      premier_permissions: v.pipe(
        v.array(v.string()),
        v.description('List of permissions allowed through the Premier client'),
      ),
      username: v.pipe(v.string(), v.description('User name associated to the user')),
    }),
  ),
  v.description('User details'),
  v.metadata({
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
  }),
)

export type UserDetails = v.InferOutput<typeof UserDetailsSchema>

export const VideoAssetsSchema = v.pipe(
  v.partial(
    v.object({
      '4k': VideoSizeDetailsSchema,
      hd: VideoSizeDetailsSchema,
      preview_jpg: UrlSchema,
      preview_mp4: UrlSchema,
      preview_webm: UrlSchema,
      sd: VideoSizeDetailsSchema,
      thumb_jpg: UrlSchema,
      thumb_jpgs: UrlsSchema,
      thumb_mp4: UrlSchema,
      thumb_webm: UrlSchema,
      web: VideoSizeDetailsSchema,
    }),
  ),
  v.description('Video asset information'),
  v.metadata({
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
  }),
)

export type VideoAssets = v.InferOutput<typeof VideoAssetsSchema>

export const VideoSchema = v.pipe(
  v.object({
    added_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('Date this video was added to the Shutterstock library'),
      ),
    ),
    affiliate_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Affiliate referral link; appears only for registered affiliate partners'),
      ),
    ),
    aspect: v.optional(
      v.pipe(
        v.number(),
        v.description('Aspect ratio of this video in decimal format, such as 0.6667'),
      ),
    ),
    aspect_ratio: v.optional(
      v.pipe(v.string(), v.description('Aspect ratio of the video as a ratio, such as 16:9')),
    ),
    assets: v.optional(VideoAssetsSchema),
    categories: v.optional(v.pipe(v.array(CategorySchema), v.description('List of categories'))),
    contributor: ContributorSchema,
    description: v.optional(v.pipe(v.string(), v.description('Description of this video'))),
    duration: v.optional(v.pipe(v.number(), v.description('Duration of this video, in seconds'))),
    has_model_release: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether or not this video has been released for use by the model appearing in it',
        ),
      ),
    ),
    has_property_release: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether or not this video has received a release to show the landmark or property appearing in it',
        ),
      ),
    ),
    id: v.pipe(v.string(), v.description('ID of the video')),
    is_adult: v.optional(
      v.pipe(v.boolean(), v.description('Whether or not this video contains adult content')),
    ),
    is_editorial: v.optional(
      v.pipe(v.boolean(), v.description('Whether or not this video is editorial content')),
    ),
    keywords: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Keywords associated with the content of this video'),
      ),
    ),
    media_type: v.pipe(
      v.string(),
      v.description('Media type of this video, should always be "video"'),
    ),
    models: v.optional(v.pipe(v.array(ModelSchema), v.description('List of models in this video'))),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('Link to video information page; included only for certain accounts'),
      ),
    ),
  }),
  v.description('Information about a video'),
  v.metadata({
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
  }),
)

export type Video = v.InferOutput<typeof VideoSchema>

export const VideoCollectionItemDataListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(CollectionItemSchema), v.description('Assets in the collection')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Error list; appears only if there was an error'),
      ),
      message: v.pipe(v.string(), v.description('Server-generated message, if any')),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.description('The current page of results')),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of results per page'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of results across all pages'),
      ),
    }),
  ),
  v.description('List of items in a collection'),
  v.metadata({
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
  }),
)

export type VideoCollectionItemDataList = v.InferOutput<typeof VideoCollectionItemDataListSchema>

export const VideoDataListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(VideoSchema), v.description('Videos')),
      errors: v.pipe(
        v.array(ErrorSchema),
        v.description('Error list; appears only if there was an error'),
      ),
      message: v.pipe(v.string(), v.description('Server-generated message, if any')),
      page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page that is returned')),
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of results per page'),
      ),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total count of all results across all pages'),
      ),
    }),
  ),
  v.description('List of videos'),
  v.metadata({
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
  }),
)

export type VideoDataList = v.InferOutput<typeof VideoDataListSchema>

export const VideoSearchResultsSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(VideoSchema), v.description('List of videos')),
    message: v.optional(v.pipe(v.string(), v.description('Server-generated message, if any'))),
    page: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page that is returned')),
    ),
    per_page: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of results per page')),
    ),
    search_id: v.pipe(v.string(), v.description('Unique identifier for the search request')),
    total_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total count of all results across all pages'),
    ),
  }),
  v.description('Video search results'),
  v.metadata({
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
  }),
)

export type VideoSearchResults = v.InferOutput<typeof VideoSearchResultsSchema>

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
  query: v.object({
    render_speed_over: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    band_id: v.optional(v.string()),
    band_name: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.maxLength(20),
      ),
    ),
    instrument_name: v.optional(v.string()),
    instrument_id: v.optional(v.string()),
    tempo: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    tempo_to: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    tempo_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    name: v.optional(v.string()),
    tag: v.optional(v.string()),
  }),
  response: DescriptorsListResultSchema,
})

export const getV2AiAudioInstrumentsHandler = defineHandler({
  query: v.object({
    id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    name: v.optional(v.string()),
    tag: v.optional(v.string()),
  }),
  response: InstrumentsListResultSchema,
})

export const getV2AiAudioRendersHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: AudioRendersListResultsSchema,
})

export const postV2AiAudioRendersHandler = defineHandler({
  json: CreateAudioRendersRequestSchema,
  response: AudioRendersListResultsSchema,
})

export const getV2AudioHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.pipe(v.string(), v.regex(/^[1-9]\d*$/))),
      v.minLength(1),
      v.maxLength(500),
    ),
    view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
    search_id: v.optional(v.string()),
  }),
  response: AudioDataListSchema,
})

export const getV2AudioCollectionsHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(150),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    embed: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['share_code', 'share_url'])),
      ),
    ),
  }),
  response: CollectionDataListSchema,
})

export const postV2AudioCollectionsHandler = defineHandler({
  json: CollectionCreateRequestSchema,
  response: CollectionCreateResponseSchema,
})

export const getV2AudioCollectionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      embed: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['share_code', 'share_url'])),
      ),
      share_code: v.string(),
    }),
  ),
  response: CollectionSchema,
})

export const postV2AudioCollectionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: CollectionUpdateRequestSchema,
})

export const deleteV2AudioCollectionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getV2AudioCollectionsIdItemsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(150),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    share_code: v.optional(v.string()),
    sort: v.optional(v.picklist(['newest', 'oldest']), 'oldest'),
  }),
  response: CollectionItemDataListSchema,
})

export const postV2AudioCollectionsIdItemsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: CollectionItemRequestSchema,
})

export const deleteV2AudioCollectionsIdItemsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      item_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
})

export const getV2AudioGenresHandler = defineHandler({
  query: v.partial(v.object({ language: v.string() })),
  response: GenreListSchema,
})

export const getV2AudioInstrumentsHandler = defineHandler({
  query: v.partial(v.object({ language: v.string() })),
  response: InstrumentListSchema,
})

export const getV2AudioLicensesHandler = defineHandler({
  query: v.object({
    audio_id: v.optional(v.string()),
    license: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
    username: v.optional(v.string()),
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    download_availability: v.optional(
      v.picklist(['all', 'downloadable', 'non_downloadable']),
      'all',
    ),
    team_history: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: DownloadHistoryDataListSchema,
})

export const postV2AudioLicensesHandler = defineHandler({
  query: v.partial(
    v.object({
      license: v.picklist([
        'audio_platform',
        'premier_music_basic',
        'premier_music_extended',
        'premier_music_pro',
        'premier_music_comp',
        'asset_all_music',
      ]),
      search_id: v.string(),
    }),
  ),
  json: LicenseAudioRequestSchema,
  response: LicenseAudioResultDataListSchema,
})

export const postV2AudioLicensesIdDownloadsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AudioUrlSchema,
})

export const getV2AudioMoodsHandler = defineHandler({
  query: v.partial(v.object({ language: v.string() })),
  response: MoodListSchema,
})

export const getV2AudioSearchHandler = defineHandler({
  query: v.object({
    artists: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    bpm: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    bpm_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    bpm_to: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    duration: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    duration_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    duration_to: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    genre: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    is_instrumental: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    instruments: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    moods: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(500),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    query: v.optional(v.string()),
    sort: v.optional(
      v.picklist(['score', 'ranking_all', 'artist', 'title', 'bpm', 'freshness', 'duration']),
    ),
    sort_order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    vocal_description: v.optional(v.string()),
    view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
    fields: v.optional(v.string()),
    library: v.optional(v.picklist(['shutterstock', 'premier']), 'premier'),
    language: v.optional(v.string()),
  }),
  response: AudioSearchResultsSchema,
})

export const getV2AudioIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    view: v.optional(v.picklist(['minimal', 'full']), 'full'),
    search_id: v.optional(v.string()),
  }),
  response: AudioSchema,
})

export const postV2BulkSearchImagesHandler = defineHandler({
  query: v.object({
    added_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    added_date_start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    aspect_ratio_min: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', exclusiveMinimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.gtValue(0),
      ),
    ),
    aspect_ratio_max: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', exclusiveMinimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.gtValue(0),
      ),
    ),
    aspect_ratio: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', exclusiveMinimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.gtValue(0),
      ),
    ),
    added_date_end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    category: v.optional(v.string()),
    color: v.optional(v.string()),
    contributor: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    contributor_country: v.optional(
      v.union([
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
    ),
    fields: v.optional(v.string()),
    height: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    height_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    height_to: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    image_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['photo', 'illustration', 'vector'])),
      ),
    ),
    keyword_safe_search: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    language: v.optional(LanguageSchema),
    license: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.optional(v.picklist(['commercial', 'editorial', 'enhanced']), 'commercial')),
      ),
    ),
    model: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    orientation: v.optional(v.picklist(['horizontal', 'vertical'])),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 20 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(20),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    people_model_released: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    people_age: v.optional(
      v.picklist(['infants', 'children', 'teenagers', '20s', '30s', '40s', '50s', '60s', 'older']),
    ),
    people_ethnicity: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
    people_gender: v.optional(v.picklist(['male', 'female', 'both'])),
    people_number: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 4 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(4),
      ),
    ),
    region: v.optional(v.union([v.string(), v.pipe(v.string(), v.ipv4())])),
    safe: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    sort: v.optional(v.picklist(['newest', 'popular', 'relevance', 'random']), 'popular'),
    spellcheck_query: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
    width: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    width_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    width_to: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  json: BulkImageSearchRequestSchema,
  response: BulkImageSearchResultsSchema,
})

export const getV2CatalogCollectionsHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2),
          v.maxValue(50),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
    shared: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: CatalogCollectionDataListSchema,
})

export const postV2CatalogCollectionsHandler = defineHandler({
  json: CreateCatalogCollectionSchema,
  response: CatalogCollectionSchema,
})

export const deleteV2CatalogCollectionsCollectionIdHandler = defineHandler({
  param: v.object({ collection_id: v.string() }),
})

export const patchV2CatalogCollectionsCollectionIdHandler = defineHandler({
  param: v.object({ collection_id: v.string() }),
  json: UpdateCatalogCollectionSchema,
  response: CatalogCollectionSchema,
})

export const postV2CatalogCollectionsCollectionIdItemsHandler = defineHandler({
  param: v.object({ collection_id: v.string() }),
  json: CreateCatalogCollectionItemsSchema,
  response: CatalogCollectionSchema,
})

export const deleteV2CatalogCollectionsCollectionIdItemsHandler = defineHandler({
  param: v.object({ collection_id: v.string() }),
  json: RemoveCatalogCollectionItemsSchema,
  response: CatalogCollectionSchema,
})

export const getV2CatalogSearchHandler = defineHandler({
  query: v.object({
    sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(500),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    query: v.optional(v.string()),
    collection_id: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.maxLength(50),
        ),
        v.metadata({ examples: [['123456', '456789', '13579']] }),
      ),
    ),
    asset_type: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'image',
              'video',
              'audio',
              'elements',
              'editorial-image',
              'editorial-video',
            ]),
          ),
        ),
        v.metadata({ examples: [['image', 'editorial-image']] }),
      ),
    ),
  }),
  response: CatalogCollectionItemDataListSchema,
})

export const getV2ContributorsHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: ContributorProfileDataListSchema,
})

export const getV2ContributorsContributorIdHandler = defineHandler({
  param: v.object({ contributor_id: v.string() }),
  response: ContributorProfileSchema,
})

export const getV2ContributorsContributorIdCollectionsHandler = defineHandler({
  param: v.object({ contributor_id: v.string() }),
  query: v.partial(v.object({ sort: v.picklist(['newest', 'last_updated', 'item_count']) })),
  response: CollectionDataListSchema,
})

export const getV2ContributorsContributorIdCollectionsIdHandler = defineHandler({
  param: v.object({ contributor_id: v.string(), id: v.string() }),
  response: CollectionSchema,
})

export const getV2ContributorsContributorIdCollectionsIdItemsHandler = defineHandler({
  param: v.object({ contributor_id: v.string(), id: v.string() }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.picklist(['newest', 'oldest'])),
  }),
  response: CollectionItemDataListSchema,
})

export const postV2CvImagesHandler = defineHandler({
  json: ImageCreateRequestSchema,
  response: ComputerVisionImageCreateResponseSchema,
})

export const getV2CvKeywordsHandler = defineHandler({
  query: v.object({ asset_id: v.union([v.string(), v.string()]) }),
  response: KeywordDataListSchema,
})

export const getV2CvSimilarImagesHandler = defineHandler({
  query: v.object({
    asset_id: v.string(),
    license: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['commercial', 'editorial'])),
      ),
      ['commercial'],
    ),
    safe: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    language: v.optional(LanguageSchema),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
  }),
  response: ImageSearchResultsSchema,
})

export const getV2CvSimilarVideosHandler = defineHandler({
  query: v.object({
    asset_id: v.string(),
    license: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['commercial', 'editorial'])),
      ),
      ['commercial'],
    ),
    safe: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    language: v.optional(LanguageSchema),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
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
  query: v.object({
    image_id: v.optional(v.string()),
    license: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
    username: v.optional(v.string()),
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    download_availability: v.optional(
      v.picklist(['all', 'downloadable', 'non_downloadable']),
      'all',
    ),
    team_history: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: DownloadHistoryDataListSchema,
})

export const postV2EditorialImagesLicensesHandler = defineHandler({
  json: LicenseEditorialContentRequestSchema,
  response: LicenseEditorialContentResultsSchema,
})

export const getV2EditorialImagesLivefeedsHandler = defineHandler({
  query: v.object({
    country: v.string(),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  response: EditorialImageLivefeedListSchema,
})

export const getV2EditorialImagesLivefeedsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ country: v.string() }),
  response: EditorialImageLivefeedSchema,
})

export const getV2EditorialImagesLivefeedsIdItemsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ country: v.string() }),
  response: EditorialImageContentDataListSchema,
})

export const getV2EditorialImagesSearchHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string()),
    sort: v.optional(v.picklist(['relevant', 'newest', 'oldest']), 'relevant'),
    category: v.optional(v.string()),
    country: v.string(),
    supplier_code: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    date_start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    date_end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    cursor: v.optional(v.string()),
  }),
  response: EditorialSearchResultsSchema,
})

export const getV2EditorialImagesUpdatedHandler = defineHandler({
  query: v.object({
    type: v.picklist(['edit', 'addition']),
    date_updated_start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    date_updated_end: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    date_taken_start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    date_taken_end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    cursor: v.optional(v.string()),
    sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
    supplier_code: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.maxCodePoints(5))),
      ),
    ),
    country: v.string(),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 100, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(100),
          v.maxValue(500),
        ),
        '500',
      ),
      v.metadata({ default: 500 }),
    ),
  }),
  response: EditorialUpdatedResultsSchema,
})

export const getV2EditorialImagesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ country: v.string() }),
  response: EditorialContentSchema,
})

export const postV2EditorialLicensesHandler = defineHandler({
  json: LicenseEditorialContentRequestSchema,
  response: LicenseEditorialContentResultsSchema,
})

export const getV2EditorialLivefeedsHandler = defineHandler({
  query: v.object({
    country: v.string(),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
  response: EditorialLivefeedListSchema,
})

export const getV2EditorialLivefeedsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ country: v.string() }),
  response: EditorialLivefeedSchema,
})

export const getV2EditorialLivefeedsIdItemsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ country: v.string() }),
  response: EditorialContentDataListSchema,
})

export const getV2EditorialSearchHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string()),
    sort: v.optional(v.picklist(['relevant', 'newest', 'oldest']), 'relevant'),
    category: v.optional(v.string()),
    country: v.string(),
    supplier_code: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    date_start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    date_end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    cursor: v.optional(v.string()),
  }),
  response: EditorialSearchResultsSchema,
})

export const getV2EditorialUpdatedHandler = defineHandler({
  query: v.object({
    type: v.picklist(['edit', 'addition']),
    date_updated_start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    date_updated_end: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    date_taken_start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    date_taken_end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    cursor: v.optional(v.string()),
    sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
    supplier_code: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.maxCodePoints(5))),
      ),
    ),
    country: v.string(),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 100, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(100),
          v.maxValue(500),
        ),
        '500',
      ),
      v.metadata({ default: 500 }),
    ),
  }),
  response: EditorialUpdatedResultsSchema,
})

export const getV2EditorialVideosCategoriesHandler = defineHandler({
  response: EditorialVideoCategoryResultsSchema,
})

export const getV2EditorialVideosLicensesHandler = defineHandler({
  query: v.object({
    video_id: v.optional(v.string()),
    license: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
    username: v.optional(v.string()),
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    download_availability: v.optional(
      v.picklist(['all', 'downloadable', 'non_downloadable']),
      'all',
    ),
    team_history: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: DownloadHistoryDataListSchema,
})

export const postV2EditorialVideosLicensesHandler = defineHandler({
  json: LicenseEditorialVideoContentRequestSchema,
  response: LicenseEditorialContentResultsSchema,
})

export const getV2EditorialVideosSearchHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string()),
    sort: v.optional(v.picklist(['relevant', 'newest', 'oldest']), 'relevant'),
    category: v.optional(v.string()),
    country: v.string(),
    supplier_code: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    date_start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    date_end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    resolution: v.optional(v.picklist(['4k', 'high_definition', 'standard_definition'])),
    fps: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    cursor: v.optional(v.string()),
  }),
  response: EditorialVideoSearchResultsSchema,
})

export const getV2EditorialVideosIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ country: v.string(), search_id: v.optional(v.string()) }),
  response: EditorialVideoContentSchema,
})

export const getV2EditorialIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ country: v.string(), search_id: v.optional(v.string()) }),
  response: EditorialContentSchema,
})

export const getV2ImagesHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
      v.maxLength(500),
    ),
    view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
    search_id: v.optional(v.string()),
  }),
  response: ImageDataListSchema,
})

export const postV2ImagesHandler = defineHandler({
  json: ImageCreateRequestSchema,
  response: ImageCreateResponseSchema,
})

export const getV2ImagesCategoriesHandler = defineHandler({
  query: v.partial(v.object({ language: LanguageSchema })),
  response: CategoryDataListSchema,
})

export const getV2ImagesCollectionsHandler = defineHandler({
  query: v.object({
    embed: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['share_code', 'share_url'])),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(150),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: CollectionDataListSchema,
})

export const postV2ImagesCollectionsHandler = defineHandler({
  json: CollectionCreateRequestSchema,
  response: CollectionCreateResponseSchema,
})

export const getV2ImagesCollectionsFeaturedHandler = defineHandler({
  query: v.object({
    embed: v.optional(v.literal('share_url')),
    type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['photo', 'editorial', 'vector'])),
      ),
    ),
    asset_hint: v.optional(v.picklist(['1x', '2x']), '1x'),
  }),
  response: FeaturedCollectionDataListSchema,
})

export const getV2ImagesCollectionsFeaturedIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    embed: v.optional(v.literal('share_url')),
    asset_hint: v.optional(v.picklist(['1x', '2x']), '1x'),
  }),
  response: FeaturedCollectionSchema,
})

export const getV2ImagesCollectionsFeaturedIdItemsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(150),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: CollectionItemDataListSchema,
})

export const getV2ImagesCollectionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      embed: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['share_code', 'share_url'])),
      ),
      share_code: v.string(),
    }),
  ),
  response: CollectionSchema,
})

export const postV2ImagesCollectionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: CollectionUpdateRequestSchema,
})

export const deleteV2ImagesCollectionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getV2ImagesCollectionsIdItemsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(150),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    share_code: v.optional(v.string()),
    sort: v.optional(v.picklist(['newest', 'oldest']), 'oldest'),
  }),
  response: CollectionItemDataListSchema,
})

export const postV2ImagesCollectionsIdItemsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: CollectionItemRequestSchema,
})

export const deleteV2ImagesCollectionsIdItemsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      item_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
})

export const getV2ImagesLicensesHandler = defineHandler({
  query: v.object({
    image_id: v.optional(v.pipe(v.string(), v.regex(/^[1-9]\d*$/))),
    license: v.optional(v.pipe(v.string(), v.regex(/^.+$/))),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
    username: v.optional(v.string()),
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    download_availability: v.optional(
      v.picklist(['all', 'downloadable', 'non_downloadable']),
      'all',
    ),
    team_history: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: DownloadHistoryDataListSchema,
})

export const postV2ImagesLicensesHandler = defineHandler({
  query: v.object({
    subscription_id: v.optional(v.string()),
    format: v.optional(v.picklist(['eps', 'jpg'])),
    size: v.optional(v.picklist(['small', 'medium', 'huge', 'vector', 'custom']), 'huge'),
    search_id: v.optional(v.string()),
  }),
  json: LicenseImageRequestSchema,
  response: LicenseImageResultDataListSchema,
})

export const postV2ImagesLicensesIdDownloadsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: RedownloadImageSchema,
  response: UrlSchema,
})

export const getV2ImagesRecommendationsHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    max_items: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    safe: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: RecommendationDataListSchema,
})

export const getV2ImagesSearchHandler = defineHandler({
  query: v.object({
    added_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    added_date_start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    aspect_ratio_min: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', exclusiveMinimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.gtValue(0),
      ),
    ),
    aspect_ratio_max: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', exclusiveMinimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.gtValue(0),
      ),
    ),
    aspect_ratio: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', exclusiveMinimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.gtValue(0),
      ),
    ),
    ai_search: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    ai_labels_limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(500),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    ai_industry: v.optional(
      v.picklist(['automotive', 'cpg', 'finance', 'healthcare', 'retail', 'technology']),
    ),
    ai_objective: v.optional(v.picklist(['awareness', 'traffic', 'conversions'])),
    added_date_end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    category: v.optional(v.string()),
    color: v.optional(v.string()),
    contributor: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    contributor_country: v.optional(
      v.union([
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
    ),
    fields: v.optional(v.string()),
    height: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    height_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    height_to: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    image_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['photo', 'illustration', 'vector'])),
      ),
    ),
    keyword_safe_search: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    language: v.optional(LanguageSchema),
    license: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.optional(v.picklist(['commercial', 'editorial', 'enhanced']), 'commercial')),
      ),
    ),
    model: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    orientation: v.optional(v.picklist(['horizontal', 'vertical'])),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(500),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    people_model_released: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    people_age: v.optional(
      v.picklist(['infants', 'children', 'teenagers', '20s', '30s', '40s', '50s', '60s', 'older']),
    ),
    people_ethnicity: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
    people_gender: v.optional(v.picklist(['male', 'female', 'both'])),
    people_number: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 4 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(4),
      ),
    ),
    query: v.optional(v.string()),
    region: v.optional(v.union([v.string(), v.pipe(v.string(), v.ipv4())])),
    safe: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    sort: v.optional(v.picklist(['newest', 'popular', 'relevance', 'random']), 'popular'),
    spellcheck_query: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
    width: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    width_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    width_to: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: ImageSearchResultsSchema,
})

export const getV2ImagesSearchSuggestionsHandler = defineHandler({
  query: v.object({
    query: v.string(),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(25),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: SuggestionsSchema,
})

export const postV2ImagesSearchSuggestionsHandler = defineHandler({
  json: SearchEntitiesRequestSchema,
  response: SearchEntitiesResponseSchema,
})

export const getV2ImagesUpdatedHandler = defineHandler({
  query: v.object({
    type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['addition', 'deletion', 'edit'])),
      ),
    ),
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    interval: v.optional(v.string(), '1 HOUR'),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(2000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
  }),
  response: UpdatedMediaDataListSchema,
})

export const getV2ImagesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    language: v.optional(LanguageSchema),
    view: v.optional(v.picklist(['minimal', 'full']), 'full'),
    search_id: v.optional(v.string()),
  }),
  response: ImageSchema,
})

export const getV2ImagesIdSimilarHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^([1-9]\d*)|(U[a-zA-Z0-9]+)$/)) }),
  query: v.object({
    language: v.optional(LanguageSchema),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
  }),
  response: ImageSearchResultsSchema,
})

export const postV2OauthAccessTokenHandler = defineHandler({
  form: v.object({
    client_id: v.pipe(v.string(), v.description('Client ID (Consumer Key) of your application')),
    client_secret: v.optional(
      v.pipe(v.string(), v.description('Client Secret (Consumer Secret) of your application')),
    ),
    code: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Response code from the /oauth/authorize flow; required if grant_type=authorization_code',
        ),
      ),
    ),
    expires: v.pipe(
      v.optional(v.picklist(['true', 'false']), 'false'),
      v.description(
        'Whether or not the token expires, expiring tokens come with a refresh_token to renew the access_token',
      ),
    ),
    grant_type: v.pipe(
      v.picklist(['authorization_code', 'client_credentials', 'refresh_token']),
      v.description(
        'Grant type: authorization_code generates user tokens, client_credentials generates short-lived client grants',
      ),
    ),
    realm: v.pipe(
      v.optional(v.picklist(['customer', 'contributor']), 'customer'),
      v.description("User type to be authorized (usually 'customer')"),
    ),
    refresh_token: v.optional(
      v.pipe(
        v.string(),
        v.description('Pass this along with grant_type=refresh_token to get a fresh access token'),
      ),
    ),
  }),
  json: v.object({
    client_id: v.pipe(v.string(), v.description('Client ID (Consumer Key) of your application')),
    client_secret: v.optional(
      v.pipe(v.string(), v.description('Client Secret (Consumer Secret) of your application')),
    ),
    code: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Response code from the /oauth/authorize flow; required if grant_type=authorization_code',
        ),
      ),
    ),
    expires: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether or not the token expires, expiring tokens come with a refresh_token to renew the access_token',
      ),
    ),
    grant_type: v.pipe(
      v.picklist(['authorization_code', 'client_credentials', 'refresh_token']),
      v.description(
        'Grant type: authorization_code generates user tokens, client_credentials generates short-lived client grants',
      ),
    ),
    realm: v.pipe(
      v.optional(v.picklist(['customer', 'contributor']), 'customer'),
      v.description("User type to be authorized (usually 'customer')"),
    ),
    refresh_token: v.optional(
      v.pipe(
        v.string(),
        v.description('Pass this along with grant_type=refresh_token to get a fresh access token'),
      ),
    ),
  }),
  response: OauthAccessTokenResponseSchema,
})

export const getV2OauthAuthorizeHandler = defineHandler({
  query: v.object({
    client_id: v.string(),
    realm: v.optional(v.picklist(['customer', 'contributor']), 'customer'),
    redirect_uri: v.string(),
    response_type: v.literal('code'),
    scope: v.optional(v.string(), 'user.view'),
    state: v.string(),
  }),
})

export const getV2SfxHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
      v.maxLength(500),
    ),
    view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
    language: v.optional(LanguageSchema),
    library: v.optional(v.picklist(['shutterstock', 'premier', 'premiumbeat'])),
    search_id: v.optional(v.string()),
  }),
  response: SFXDataListSchema,
})

export const getV2SfxLicensesHandler = defineHandler({
  query: v.object({
    sfx_id: v.optional(v.pipe(v.string(), v.regex(/^[1-9]\d*$/))),
    license: v.optional(v.pipe(v.string(), v.regex(/^.+$/))),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
    username: v.optional(v.pipe(v.string(), v.regex(/^.+$/))),
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    license_id: v.optional(v.pipe(v.string(), v.regex(/^.+$/))),
    download_availability: v.optional(
      v.picklist(['all', 'downloadable', 'non_downloadable']),
      'all',
    ),
    team_history: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: DownloadHistoryDataListSchema,
})

export const postV2SfxLicensesHandler = defineHandler({
  json: LicenseSFXRequestSchema,
  response: LicenseSFXResultDataListSchema,
})

export const postV2SfxLicensesIdDownloadsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SfxUrlSchema,
})

export const getV2SfxSearchHandler = defineHandler({
  query: v.object({
    added_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    added_date_start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    added_date_end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    duration: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    duration_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    duration_to: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    query: v.optional(v.string()),
    safe: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    sort: v.optional(v.picklist(['popular', 'newest', 'relevance', 'random', 'oldest']), 'popular'),
    view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
    language: v.optional(LanguageSchema),
  }),
  response: SFXSearchResultsSchema,
})

export const getV2SfxIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    language: v.optional(LanguageSchema),
    view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
    library: v.optional(v.picklist(['shutterstock', 'premier', 'premiumbeat'])),
    search_id: v.optional(v.string()),
  }),
  response: SFXSchema,
})

export const getV2TestHandler = defineHandler({
  query: v.object({ text: v.optional(v.string(), 'ok') }),
  response: TestEchoSchema,
})

export const getV2TestValidateHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    tag: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  header: v.partial(v.object({ 'user-agent': v.string() })),
  response: TestValidateSchema,
})

export const getV2UserHandler = defineHandler({ response: UserDetailsSchema })

export const getV2UserAccessTokenHandler = defineHandler({ response: AccessTokenDetailsSchema })

export const getV2UserSubscriptionsHandler = defineHandler({ response: SubscriptionDataListSchema })

export const getV2VideosHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
      v.minLength(1),
      v.maxLength(500),
    ),
    view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
    search_id: v.optional(v.string()),
  }),
  response: VideoDataListSchema,
})

export const getV2VideosCategoriesHandler = defineHandler({
  query: v.partial(v.object({ language: LanguageSchema })),
  response: CategoryDataListSchema,
})

export const getV2VideosCollectionsHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(150),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    embed: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['share_code', 'share_url'])),
      ),
    ),
  }),
  response: CollectionDataListSchema,
})

export const postV2VideosCollectionsHandler = defineHandler({
  json: CollectionCreateRequestSchema,
  response: CollectionCreateResponseSchema,
})

export const getV2VideosCollectionsFeaturedHandler = defineHandler({
  query: v.partial(v.object({ embed: v.literal('share_url') })),
  response: FeaturedCollectionDataListSchema,
})

export const getV2VideosCollectionsFeaturedIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ embed: v.literal('share_url') })),
  response: FeaturedCollectionSchema,
})

export const getV2VideosCollectionsFeaturedIdItemsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(150),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: VideoCollectionItemDataListSchema,
})

export const getV2VideosCollectionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      embed: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['share_code', 'share_url'])),
      ),
      share_code: v.string(),
    }),
  ),
  response: CollectionSchema,
})

export const postV2VideosCollectionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: CollectionUpdateRequestSchema,
})

export const deleteV2VideosCollectionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getV2VideosCollectionsIdItemsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(150),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    share_code: v.optional(v.string()),
    sort: v.optional(v.picklist(['newest', 'oldest']), 'oldest'),
  }),
  response: CollectionItemDataListSchema,
})

export const postV2VideosCollectionsIdItemsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: CollectionItemRequestSchema,
})

export const deleteV2VideosCollectionsIdItemsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      item_id: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
})

export const getV2VideosLicensesHandler = defineHandler({
  query: v.object({
    video_id: v.optional(v.pipe(v.string(), v.regex(/^[1-9]\d*$/))),
    license: v.optional(v.pipe(v.string(), v.regex(/^.+$/))),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
    username: v.optional(v.string()),
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    download_availability: v.optional(
      v.picklist(['all', 'downloadable', 'non_downloadable']),
      'all',
    ),
    team_history: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: DownloadHistoryDataListSchema,
})

export const postV2VideosLicensesHandler = defineHandler({
  query: v.object({
    subscription_id: v.optional(v.string()),
    size: v.optional(v.picklist(['web', 'sd', 'hd', '4k']), 'web'),
    search_id: v.optional(v.string()),
  }),
  json: LicenseVideoRequestSchema,
  response: LicenseVideoResultDataListSchema,
})

export const postV2VideosLicensesIdDownloadsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: RedownloadVideoSchema,
  response: UrlSchema,
})

export const getV2VideosSearchHandler = defineHandler({
  query: v.object({
    added_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    added_date_start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    added_date_end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    aspect_ratio: v.optional(v.picklist(['4_3', '16_9', 'nonstandard'])),
    category: v.optional(v.string()),
    contributor: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    contributor_country: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    duration: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    duration_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    duration_to: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    fps: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    fps_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    fps_to: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    keyword_safe_search: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    language: v.optional(LanguageSchema),
    license: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.optional(v.picklist(['commercial', 'editorial']), 'commercial')),
      ),
    ),
    model: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(500),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    people_age: v.optional(
      v.picklist(['infants', 'children', 'teenagers', '20s', '30s', '40s', '50s', '60s', 'older']),
    ),
    people_ethnicity: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
    people_gender: v.optional(v.picklist(['male', 'female', 'both'])),
    people_number: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 4 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(4),
      ),
    ),
    people_model_released: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    query: v.optional(v.string()),
    resolution: v.optional(v.picklist(['4k', 'standard_definition', 'high_definition'])),
    safe: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    sort: v.optional(v.picklist(['newest', 'popular', 'relevance', 'random']), 'popular'),
    view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
  }),
  response: VideoSearchResultsSchema,
})

export const getV2VideosSearchSuggestionsHandler = defineHandler({
  query: v.object({
    query: v.string(),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(25),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: SuggestionsSchema,
})

export const getV2VideosUpdatedHandler = defineHandler({
  query: v.object({
    start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    interval: v.optional(v.string(), '1 HOUR'),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(2000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    sort: v.optional(v.picklist(['newest', 'oldest']), 'newest'),
  }),
  response: UpdatedMediaDataListSchema,
})

export const getV2VideosIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    language: v.optional(LanguageSchema),
    view: v.optional(v.picklist(['minimal', 'full']), 'full'),
    search_id: v.optional(v.string()),
  }),
  response: VideoSchema,
})

export const getV2VideosIdSimilarHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    language: v.optional(LanguageSchema),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    view: v.optional(v.picklist(['minimal', 'full']), 'minimal'),
  }),
  response: VideoSearchResultsSchema,
})
