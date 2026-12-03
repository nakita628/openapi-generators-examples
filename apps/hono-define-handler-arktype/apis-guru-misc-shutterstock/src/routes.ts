import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccessTokenDetailsSchema = type({
  'client_id?': type('string').describe('Client ID that is associated with the user'),
  'contributor_id?': type('string').describe('Contributor ID that is associated with the user'),
  'customer_id?': type('string').describe('Customer ID that is associated with the user'),
  'expires_in?': type('number.integer').describe(
    'Number of seconds until the access token expires; no expiration if this value is null',
  ),
  'organization_id?': type('string').describe('Organization ID that is associated with the user'),
  'realm?': type("'customer' | 'contributor'").describe('Type of access token'),
  'scopes?': type('string[]').describe(
    'Scopes that this access token provides when used as authentication',
  ),
  'user_id?': type('string').describe('User ID that is associated with the user'),
  'username?': type('string').describe('User name that is associated with the user'),
}).describe('Access token details that are currently associated with this user')

export type AccessTokenDetails = typeof AccessTokenDetailsSchema.infer

export const AlbumSchema = type({
  id: type('string').describe('The album ID'),
  title: type('string').describe('The album title'),
  '+': 'reject',
}).describe('Album metadata')

export type Album = typeof AlbumSchema.infer

export const AllotmentSchema = type({
  'downloads_left?': type('number.integer').describe(
    'Number of credits remaining in the subscription',
  ),
  'downloads_limit?': type('number.integer').describe(
    'Total number of credits available to this subscription',
  ),
  'end_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the subscription ends'),
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the subscription started'),
}).describe('An allotment of credits as part of a subscription')

export type Allotment = typeof AllotmentSchema.infer

export const ArtistSchema = type({ name: type('string').describe("The artist's name") }).describe(
  'Metadata about the artist that created the media',
)

export type Artist = typeof ArtistSchema.infer

export const AudioAssetDetailsSchema = type({
  'file_size?': type('number.integer').describe('File size of the track'),
  'url?': type('string').describe('URL the track is available at'),
}).describe('Information about a file that is part of an audio asset')

export type AudioAssetDetails = typeof AudioAssetDetailsSchema.infer

export const ShortsLoopsStemsSchema = type({
  'loops?': type({ '[string]': type({ 'url?': 'string' }) }),
  'shorts?': type({ '[string]': type({ 'url?': 'string' }) }),
  'stems?': type({ '[string]': type({ 'url?': 'string' }) }),
}).describe('Links for Shorts, Loops and Stems previews')

export type ShortsLoopsStems = typeof ShortsLoopsStemsSchema.infer

export const AudioAssetsSchema = type({
  'album_art?': AudioAssetDetailsSchema,
  'clean_audio?': AudioAssetDetailsSchema,
  'original_audio?': AudioAssetDetailsSchema,
  'preview_mp3?': AudioAssetDetailsSchema,
  'preview_ogg?': AudioAssetDetailsSchema,
  'shorts_loops_stems?': ShortsLoopsStemsSchema,
  'waveform?': AudioAssetDetailsSchema,
}).describe('Files that are available as part of an audio asset')

export type AudioAssets = typeof AudioAssetsSchema.infer

export const ContributorSchema = type({
  id: type('string').describe('ID of the contributor'),
}).describe('Information about a contributor')

export type Contributor = typeof ContributorSchema.infer

export const ModelReleaseSchema = type({
  'id?': type('string').describe('ID of the model or property release'),
}).describe('Model and property release metadata')

export type ModelRelease = typeof ModelReleaseSchema.infer

export const AudioSchema = type({
  'added_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date this track was added to the Shutterstock library'),
  'affiliate_url?': type('string').describe(
    'Affiliate referral link; appears only for registered affiliate partners',
  ),
  'album?': AlbumSchema,
  'artists?': type(ArtistSchema).array().describe('List of artists'),
  'assets?': AudioAssetsSchema,
  'bpm?': type('number.integer').describe('BPM (beats per minute) of this track'),
  contributor: ContributorSchema,
  'deleted_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': type('string').describe('Description of this track'),
  'duration?': type('number').describe('Duration of this track in seconds'),
  'genres?': type(type('string').describe('Genre that is associated with this track'))
    .array()
    .describe('List of all genres for this track'),
  id: type('string').describe('Shutterstock ID of this track'),
  'instruments?': type(type('string').describe('Instrument that appears in this track'))
    .array()
    .describe('List of all instruments that appear in this track'),
  'is_adult?': type('boolean').describe('Whether or not this track contains adult content'),
  'is_instrumental?': type('boolean').describe(
    'Whether or not this track is purely instrumental (lacking lyrics)',
  ),
  'isrc?': type('string').describe(''),
  'keywords?': type(type('string').describe('Keyword for this track'))
    .array()
    .describe('List of all keywords for this track'),
  'language?': type('string').describe("Language of this track's lyrics"),
  'lyrics?': type('string').describe('Lyrics of this track'),
  media_type: type('string').describe('Media type of this track; should always be "audio"'),
  'model_releases?': type(ModelReleaseSchema)
    .array()
    .describe('List of all model releases for this track'),
  'moods?': type(type('string').describe('Mood of this track'))
    .array()
    .describe('List of all moods of this track'),
  'published_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time this track was published'),
  'recording_version?': type('string').describe('Recording version of this track'),
  'releases?': type(type('string').describe('Release of this track'))
    .array()
    .describe('List of all releases of this track'),
  'similar_artists?': type(ArtistSchema)
    .array()
    .describe('List of all similar artists of this track'),
  'submitted_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time this track was submitted'),
  'title?': type('string').describe('Title of this track'),
  'updated_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time this track was last updated'),
  'url?': type('string').describe(''),
  'vocal_description?': type('string').describe('Vocal description of this track'),
}).describe('Audio metadata')

export type Audio = typeof AudioSchema.infer

export const ErrorSchema = type({
  'code?': type('string').describe('The error code of this error'),
  'data?': type('string').describe('Debugging information about the error'),
  'items?': type(type({})).array().describe('A list of items that produced the error'),
  message: type('string').describe('Specific details about this error'),
  'path?': type('string').describe('Internal code reference to the source of the error'),
}).describe('Error object')

export type Error = typeof ErrorSchema.infer

export const AudioDataListSchema = type({
  'data?': type(AudioSchema).array().describe('Tracks'),
  'errors?': type(ErrorSchema).array().describe('Error list; appears only if there was an error'),
  'message?': type('string').describe('Server-generated message, if any'),
  'page?': type('number.integer').describe('Current page that is returned'),
  'per_page?': type('number.integer').describe('Number of results per page'),
  'total_count?': type('number.integer').describe('Total count of all results across all pages'),
}).describe('List of tracks')

export type AudioDataList = typeof AudioDataListSchema.infer

export const AudioRendersFilesListSchema = type({
  bits_sample: type('number').describe('The bit depth of the audio files in bits/sample'),
  content_type: type('string').describe('The content-type of the file'),
  download_url: type('string').describe(
    'The internet-accessible URL from which the file can be downloaded. Any redirects encountered when using this URL must be followed',
  ),
  filename: type('string').describe(
    'The user-specified file name suggestion from the render request; this file name becomes the filename property of the Content-Disposition header when the user downloads the rendered audio file',
  ),
  frequency_hz: type('number').describe('The Sample rate of the audio files in Hertz (Hz)'),
  kbits_second: type('number').describe('The data rate of the audio files in kilobits/second'),
  size_bytes: type('number').describe('Size of the file in bytes'),
  tracks: type('string[]').describe('An array of track names included in the file'),
}).describe('Files associated with the render')

export type AudioRendersFilesList = typeof AudioRendersFilesListSchema.infer

export const AudioRenderTimelineSpanInstrumentGroupStatusSchema = type({
  beat: type('number').describe('The beat, relative to the span, at which the status begins'),
  status: type("'active' | 'inactive'").describe('Whether the instrument is playing or not'),
}).describe('The status of an instrument at a specific beat')

export type AudioRenderTimelineSpanInstrumentGroupStatus =
  typeof AudioRenderTimelineSpanInstrumentGroupStatusSchema.infer

export const AudioRenderTimelineSpanInstrumentGroupSchema = type({
  instrument_group: type('string').describe('The instrument ID'),
  'statuses?': type(AudioRenderTimelineSpanInstrumentGroupStatusSchema)
    .array()
    .describe('An array of status objects'),
}).describe('An instrument and the status objects that specify when that instrument plays')

export type AudioRenderTimelineSpanInstrumentGroup =
  typeof AudioRenderTimelineSpanInstrumentGroupSchema.infer

export const AudioRenderTimelineSpanRegionSchema = type({
  beat: type('number.integer').describe(
    "The beat, relative to the span, at which the region object's music begins",
  ),
  descriptor: type('string').describe('The descriptor ID needed to compose the music'),
  'end_type?': type({
    beat: type('number').describe(
      'The beat, relative to the start of the active region, at which the end_type begins; in other words, the ending starts on this beat of the region',
    ),
    event: type("'ending' | 'transition'").describe('The type of event'),
    type: type("'ringout' | 'cut'").describe(
      'The specific action to perform; if the event type is "ending" then this must be "ringout" and if event type is "transition" this must be "cut"',
    ),
  }).describe('A high-level description of how a region ends'),
  id: type('number').describe('An identifier which must be unique within the parent span'),
  'key?': type({
    'tonic_accidental?': type(
      "'double flat' | 'flat' | 'natural' | 'sharp' | 'double sharp'",
    ).describe(
      'A text representation of the accidental; if this field is specified, the tonic_note field should also be specified',
    ),
    'tonic_note?': type("'c' | 'd' | 'e' | 'f' | 'g' | 'a' | 'b'").describe(
      'A text representation of the musical note; if this field is specified, the tonic_accidental field should also be specified',
    ),
    'tonic_quality?': type(
      "'major' | 'natural_minor' | 'harmonic_minor' | 'melodic_minor' | 'ionian' | 'dorian' | 'phrygian' | 'lydian' | 'mixolydian' | 'aeolian' | 'locrian'",
    ).describe(
      'The scale quality; if this field is not specified, the API selects the quality automatically',
    ),
  }).describe('The key signature active at the beginning of the region'),
  region: type("'music' | 'silence'").describe('The type of region'),
}).describe('A period of music or silence, measured in beats')

export type AudioRenderTimelineSpanRegion = typeof AudioRenderTimelineSpanRegionSchema.infer

export const AudioRenderTimelineSpanTempoChangesSchema = type({
  tempo: type('number').describe('The tempo, in beats per minute, active at this time'),
  time: type('number').describe('The time, in seconds, at which the tempo exists'),
}).describe(
  'An inflection point in a tempo curve; the API creates the overall tempo by using a linear interpolation of the time between each tempo change',
)

export type AudioRenderTimelineSpanTempoChanges =
  typeof AudioRenderTimelineSpanTempoChangesSchema.infer

export const AudioRenderTimelineSpanSchema = type({
  'id?': type('number').describe('An identifier which must be unique within the parent span'),
  'instrument_groups?': type(AudioRenderTimelineSpanInstrumentGroupSchema)
    .array()
    .describe('An array of instrument_group objects that are used in this span'),
  'regions?': type(AudioRenderTimelineSpanRegionSchema)
    .array()
    .describe('An array of region objects within the span'),
  span_type: type("'metered' | 'unmetered'").describe(
    'Type of span; metered spans represent a pariod of time with music, and unmetered spans denote the end of the prior metered span',
  ),
  'tempo?': type('number.integer').describe(
    'The tempo, in beats per minute, at the start of the span; if not provided, the API selects a random tempo',
  ),
  'tempo_changes?': type(AudioRenderTimelineSpanTempoChangesSchema)
    .array()
    .describe(
      'Two or more inflection points in a tempo curve; the API creates a smoothly changing tempo by using a linear interpolation of the time between each tempo change',
    ),
  time: type('number.integer').describe('The absolute time, in seconds, at which the span starts'),
}).describe('The beginning of a non-overlapping period of absolute time')

export type AudioRenderTimelineSpan = typeof AudioRenderTimelineSpanSchema.infer

export const AudioRenderTimelineSchema = type({
  'spans?': type(AudioRenderTimelineSpanSchema)
    .array()
    .describe('A span object that represents the beginning of a period of absolute time'),
}).describe(
  'A timeline object that represents either a request for music to be created or an entire music composition',
)

export type AudioRenderTimeline = typeof AudioRenderTimelineSchema.infer

export const AudioRenderResultSchema = type({
  'created_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the render was submitted to the API'),
  'files?': type(AudioRendersFilesListSchema)
    .array()
    .describe('The files associated with the render'),
  id: type('string').describe('The alphanumeric ID of the simple render'),
  'preset?': type("'MASTER_MP3' | 'MASTER_WAV' | 'STEMS_WAV'").describe('The file format preset'),
  'progress_percent?': type('number.integer').describe(
    'The current progress of the render as a percentage',
  ),
  status: type(
    "'WAITING_COMPOSE' | 'RUNNING_COMPOSE' | 'WAITING_RENDER' | 'RUNNING_RENDER' | 'CREATED' | 'FAILED_CREATE'",
  ).describe('A coarse progress indicator'),
  timeline: AudioRenderTimelineSchema,
  'updated_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time that the audio output was uploaded'),
}).describe('The output of an audio render in WAV or MP3 format')

export type AudioRenderResult = typeof AudioRenderResultSchema.infer

export const AudioRendersListResultsSchema = type({
  audio_renders: type(AudioRenderResultSchema).array().describe('Audio render results'),
}).describe('Audio render data')

export type AudioRendersListResults = typeof AudioRendersListResultsSchema.infer

export const AudioSearchResultsSchema = type({
  data: type(AudioSchema).array().describe('List of tracks'),
  'message?': type('string').describe('Server-generated message, if any'),
  'page?': type('number.integer').describe('Current page that is returned'),
  'per_page?': type('number.integer').describe('Number of results per page'),
  search_id: type('string').describe('ID of the search'),
  total_count: type('number.integer').describe('Total count of all results across all pages'),
}).describe('Audio search results')

export type AudioSearchResults = typeof AudioSearchResultsSchema.infer

export const AudioUrlSchema = type({
  'shorts_loops_stems?': type('string').describe(
    'URL that can be used to download the .zip file containing shorts, loops, and stems',
  ),
  url: type('string').describe(
    'URL that can be used to download the unwatermarked, licensed asset',
  ),
}).describe('Audio License URL object')

export type AudioUrl = typeof AudioUrlSchema.infer

export const AuthorizeResponseSchema = type('string').describe(
  "HTML redirect URL that contains the application authorization 'code'",
)

export type AuthorizeResponse = typeof AuthorizeResponseSchema.infer

export const BandsSchema = type({
  'id?': type('string').describe('The ID of the band'),
  'name?': type('string').describe('The name of the band'),
}).describe('A band that can be used to generate music')

export type Bands = typeof BandsSchema.infer

export const LanguageSchema = type
  .enumerated(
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
  )
  .describe('Language code')

export type Language = typeof LanguageSchema.infer

export const SearchImageSchema = type({
  'added_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Show images added on the specified date'),
  'added_date_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Show images added before the specified date'),
  'added_date_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Show images added on or after the specified date'),
  'aspect_ratio?': type('number').describe(
    'Show images with the specified aspect ratio, using a positive decimal of the width divided by the height, such as 1.7778 for a 16:9 image',
  ),
  'aspect_ratio_max?': type('number >= 0').describe(
    'Show images with the specified aspect ratio or lower, using a positive decimal of the width divided by the height, such as 1.7778 for a 16:9 image',
  ),
  'aspect_ratio_min?': type('number >= 0').describe(
    'Show images with the specified aspect ratio or higher, using a positive decimal of the width divided by the height, such as 1.7778 for a 16:9 image',
  ),
  'authentic?': type('boolean').describe('Show only authentic images'),
  'category?': type('string').describe(
    'Show images with the specified Shutterstock-defined category; specify a category name or ID',
  ),
  'color?': type('string').describe(
    "Specify either a hexadecimal color in the format '4F21EA' or 'grayscale'; the API returns images that use similar colors",
  ),
  'contributor?': type('string[]').describe(
    'Show images with the specified contributor names or IDs, allows multiple',
  ),
  'contributor_country?': type('string[] | string[]').describe(
    'Show images from contributors in one or more specified countries, or start with NOT to exclude a country from the search',
  ),
  'fields?': type('string').describe(
    'Fields to display in the response; see the documentation for the fields parameter in the overview section',
  ),
  'height?': type('number.integer').describe(
    '(Deprecated; use height_from and height_to instead) Show images with the specified height',
  ),
  'height_from?': type('number.integer').describe(
    'Show images with the specified height or larger, in pixels',
  ),
  'height_to?': type('number.integer').describe(
    'Show images with the specified height or smaller, in pixels',
  ),
  'image_type?': type("'photo' | 'illustration' | 'vector'")
    .array()
    .describe('Show images of the specified type'),
  'keyword_safe_search?': type('boolean').describe('Hide results with potentially unsafe keywords'),
  'language?': LanguageSchema.describe(
    'Set query and result language (uses Accept-Language header if not set)',
  ),
  'license?': type("'commercial' | 'editorial' | 'enhanced'")
    .array()
    .describe('Show only images with the specified license'),
  'model?': type('string[]').describe('Show image results with the specified model IDs'),
  'orientation?': type("'horizontal' | 'vertical'").describe(
    'Show image results with horizontal or vertical orientation',
  ),
  'page?': type('number.integer >= 1').describe('Page number'),
  'people_age?': type(
    "'infants' | 'children' | 'teenagers' | '20s' | '30s' | '40s' | '50s' | '60s' | 'older'",
  ).describe('Show images that feature people of the specified age category'),
  'people_ethnicity?': type(
    type.enumerated(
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
    ),
  )
    .array()
    .describe(
      'Show images with people of the specified ethnicities, or start with NOT to show images without those ethnicities',
    ),
  'people_gender?': type("'male' | 'female' | 'both'").describe(
    'Show images with people of the specified gender',
  ),
  'people_model_released?': type('boolean').describe(
    'Show images of people with a signed model release',
  ),
  'people_number?': type('number.integer >= 0 & number.integer <= 4').describe(
    'Show images with the specified number of people',
  ),
  'per_page?': type('number.integer >= 0 & number.integer <= 20').describe(
    'Number of results per page',
  ),
  'query?': type('string').describe(
    'One or more search terms separated by spaces; you can use NOT to filter out images that match a term',
  ),
  'region?': type('string | string.ip.v4').describe(
    "Raise or lower search result rankings based on the result's relevance to a specified region; you can provide a country code or an IP address from which the API infers a country",
  ),
  'safe?': type('boolean').describe('Enable or disable safe search'),
  'sort?': type("'newest' | 'popular' | 'relevance' | 'random'").describe('Sort by'),
  'spellcheck_query?': type('boolean').describe(
    'Spellcheck the search query and return results on suggested spellings',
  ),
  'view?': type("'minimal' | 'full'").describe('Amount of detail to render in the response'),
  'width?': type('number.integer').describe(
    '(Deprecated; use width_from and width_to instead) Show images with the specified width',
  ),
  'width_from?': type('number.integer').describe(
    'Show images with the specified width or larger, in pixels',
  ),
  'width_to?': type('number.integer').describe(
    'Show images with the specified width or smaller, in pixels',
  ),
}).describe('Data required to search for an image')

export type SearchImage = typeof SearchImageSchema.infer

export const BulkImageSearchRequestSchema = type(type(SearchImageSchema).array())
  .and(type('unknown[] <= 5'))
  .describe('List of searches')

export type BulkImageSearchRequest = typeof BulkImageSearchRequestSchema.infer

export const ImageSizeDetailsSchema = type({
  'display_name?': type('string').describe('Display name of this image size'),
  'dpi?': 'number.integer',
  'file_size?': type('number.integer').describe('File size (in bytes) of this image size'),
  'format?': type('string').describe('Format of this image size'),
  'height?': type('number.integer').describe('Height of this image size'),
  'is_licensable?': type('boolean').describe(
    'Whether or not this image can be licensed in this image size',
  ),
  'width?': type('number.integer').describe('Width of this image size'),
}).describe('Image size information')

export type ImageSizeDetails = typeof ImageSizeDetailsSchema.infer

export const ThumbnailSchema = type({
  height: type('number.integer').describe('Height in pixels of the image thumbnail'),
  url: type('string').describe('Direct URL to the image'),
  width: type('number.integer').describe('Width in pixels of the image thumbnail'),
}).describe('Image thumbnail information')

export type Thumbnail = typeof ThumbnailSchema.infer

export const ImageAssetsSchema = type({
  'huge_jpg?': ImageSizeDetailsSchema,
  'huge_thumb?': ThumbnailSchema,
  'large_thumb?': ThumbnailSchema,
  'medium_jpg?': ImageSizeDetailsSchema,
  'preview?': ThumbnailSchema,
  'preview_1000?': ThumbnailSchema,
  'preview_1500?': ThumbnailSchema,
  'small_jpg?': ImageSizeDetailsSchema,
  'small_thumb?': ThumbnailSchema,
  'supersize_jpg?': ImageSizeDetailsSchema,
  'vector_eps?': ImageSizeDetailsSchema,
}).describe('Information about the assets that are part of an image')

export type ImageAssets = typeof ImageAssetsSchema.infer

export const CategorySchema = type({
  'id?': type('string').describe('Category ID'),
  'name?': type('string').describe('Category name'),
}).describe('Category information')

export type Category = typeof CategorySchema.infer

export const ModelSchema = type({ id: type('string').describe('ID of the model') }).describe(
  'Information about a human model or property that appears in media; used to search for assets that this model is in',
)

export type Model = typeof ModelSchema.infer

export const ImageSchema = type({
  'added_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date that the image was added by the contributor'),
  'affiliate_url?': type('string.url').describe(
    'Affiliate referral link; appears only for registered affiliate partners',
  ),
  'aspect?': type('number').describe('Aspect ratio of the image in decimal format, such as 0.6667'),
  'assets?': ImageAssetsSchema.describe('Image asset information'),
  'categories?': type(CategorySchema).array().describe('Categories that this image is a part of'),
  contributor: ContributorSchema,
  'description?': type('string').describe('Detailed description of the image'),
  'has_model_release?': type('boolean').describe(
    'Indicates whether there are model releases for the image',
  ),
  'has_property_release?': type('boolean').describe(
    'Indicates whether there are property releases for the image',
  ),
  id: type('string').describe('Image ID'),
  'image_type?': type('string').describe('Type of image'),
  'insights?': type({ 'labels?': 'string[]' }).describe(
    'AI-powered insights about how the asset will perform for the objective and audience',
  ),
  'is_adult?': type('boolean').describe('Whether or not this image contains adult content'),
  'is_editorial?': type('boolean').describe('Whether or not this image is editorial content'),
  'is_illustration?': type('boolean').describe('Whether or not this image is an illustration'),
  'keywords?': type('string[]').describe('Keywords associated with the content of this image'),
  media_type: type('string').describe('Media type of this image, should always be "image"'),
  'model_releases?': type(ModelReleaseSchema).array().describe('List of model releases'),
  'models?': type(ModelSchema).array().describe('List of models'),
  'releases?': type('string[]').describe('List of all releases of this image'),
  'url?': type('string').describe(
    'Link to image information page; included only for certain accounts',
  ),
}).describe('Information about an image')

export type Image = typeof ImageSchema.infer

export const InsightsSchema = type({
  label_performance: type(type({ 'name?': 'string', 'percentile_performance?': 'number' }))
    .array()
    .describe(
      'How effective the AI thinks an asset in the category is for the specified audience and objective, expressed as a percentile compared to other images',
    ),
}).describe('AI-powered insights about an asset, based on the specified audience and objective')

export type Insights = typeof InsightsSchema.infer

export const ImageSearchResultsSchema = type({
  data: type(ImageSchema).array().describe('List of images'),
  'insights?': InsightsSchema,
  'message?': type('string').describe('Server-generated message, if any'),
  'page?': type('number.integer').describe('Current page that is returned'),
  'per_page?': type('number.integer').describe('Number of results per page'),
  search_id: type('string').describe('Unique identifier for the search request'),
  'spellcheck_info?': type({}).describe(
    'Returns information if search phrase has potentially been mistyped or another query would lead to better search results',
  ),
  total_count: type('number.integer').describe('Total count of all results across all pages'),
}).describe('Image search results')

export type ImageSearchResults = typeof ImageSearchResultsSchema.infer

export const BulkImageSearchResultsSchema = type({
  'bulk_search_id?': type('string').describe('Unique identifier for the search request'),
  'results?': type(ImageSearchResultsSchema).array().describe('List of image search results'),
}).describe('List of search results for each given query')

export type BulkImageSearchResults = typeof BulkImageSearchResultsSchema.infer

export const CatalogCollectionItemSchema = type({
  asset: type({
    'id?': 'string',
    'name?': 'string',
    type: "'image' | 'video' | 'audio' | 'editorial-image' | 'editorial-video'",
  }),
  'collection_ids?': type('string[]').describe('The collection IDs that this asset belongs to'),
  created_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string',
}).describe('Metadata about an item that is part of a collection')

export type CatalogCollectionItem = typeof CatalogCollectionItemSchema.infer

export const CatalogCollectionRoleSchema = type({
  email: 'string',
  id: 'string',
  type: "'USER'",
}).describe('A user that has access to a catalog collection')

export type CatalogCollectionRole = typeof CatalogCollectionRoleSchema.infer

export const CatalogCollectionRoleAssignmentsSchema = type({
  collection_id: 'string',
  roles: type({
    'editors?': type(CatalogCollectionRoleSchema).array(),
    'owners?': type(CatalogCollectionRoleSchema).array(),
    'viewers?': type(CatalogCollectionRoleSchema).array(),
  }),
}).describe('List of role assignments for a catalog collection')

export type CatalogCollectionRoleAssignments = typeof CatalogCollectionRoleAssignmentsSchema.infer

export const CatalogCollectionSchema = type({
  'cover_asset?': CatalogCollectionItemSchema,
  created_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: 'string',
  name: 'string',
  role_assignments: CatalogCollectionRoleAssignmentsSchema,
  total_item_count: 'number',
  updated_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  visibility: "'private' | 'public'",
}).describe('Catalog collection')

export type CatalogCollection = typeof CatalogCollectionSchema.infer

export const CatalogCollectionDataListSchema = type({
  data: type(CatalogCollectionSchema).array().describe('List of catalog collections'),
  page: 'number',
  per_page: 'number',
  total_count: 'number',
}).describe('List of catalog collections')

export type CatalogCollectionDataList = typeof CatalogCollectionDataListSchema.infer

export const CatalogCollectionItemDataListSchema = type({
  data: type(CatalogCollectionItemSchema).array().describe('List of catalog collection items'),
  page: 'number',
  per_page: 'number',
  total_count: 'number',
}).describe('List of catalog collection items')

export type CatalogCollectionItemDataList = typeof CatalogCollectionItemDataListSchema.infer

export const CategoryDataListSchema = type({
  'data?': type(CategorySchema).array().describe('Categories'),
  'errors?': type(ErrorSchema).array().describe('Error list; appears only if there was an error'),
  'message?': type('string').describe('Server-generated message, if any'),
  'page?': type('number.integer').describe('The current page of results'),
  'per_page?': type('number.integer').describe('The number of results per page'),
  'total_count?': type('number.integer').describe('The total number of results across all pages'),
}).describe('List of categories that images can belong to')

export type CategoryDataList = typeof CategoryDataListSchema.infer

export const CollectionItemSchema = type({
  'added_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the item was added to the collection'),
  id: type('string').describe('ID of the item'),
  'media_type?': type('string').describe(
    'The media type of the item, such as image, video, or audio',
  ),
}).describe('Metadata about an item that is part of a collection')

export type CollectionItem = typeof CollectionItemSchema.infer

export const CollectionSchema = type({
  'cover_item?': CollectionItemSchema,
  'created_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the collection was created'),
  id: type('string').describe('The collection ID'),
  'items_updated_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The last time this collection's items were updated"),
  name: type('string').describe('The name of the collection'),
  'share_code?': type('string').describe(
    'A code that can be used to share the collection (optional)',
  ),
  'share_url?': type('string').describe(
    'The browser URL that can be used to share the collection (optional)',
  ),
  total_item_count: type('number.integer').describe('The number of items in the collection'),
  'updated_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last time the collection was update (other than changes to the items in it)'),
}).describe('Metadata about a collection of assets')

export type Collection = typeof CollectionSchema.infer

export const CollectionCreateRequestSchema = type({
  name: type('string').describe('The name of the collection'),
}).describe('Collection creation request')

export type CollectionCreateRequest = typeof CollectionCreateRequestSchema.infer

export const CollectionCreateResponseSchema = type({
  id: type('string').describe('ID of the new collection'),
}).describe('Collection creation response')

export type CollectionCreateResponse = typeof CollectionCreateResponseSchema.infer

export const CollectionDataListSchema = type({
  'data?': type(CollectionSchema).array().describe('Collections'),
  'errors?': type(ErrorSchema).array().describe('Error list; appears only if there was an error'),
  'message?': type('string').describe('Server-generated message, if any'),
  'page?': type('number.integer').describe('The current page of results'),
  'per_page?': type('number.integer').describe('The number of results per page'),
  'total_count?': type('number.integer').describe('The total number of results across all pages'),
}).describe('List of collections')

export type CollectionDataList = typeof CollectionDataListSchema.infer

export const CollectionItemDataListSchema = type({
  'data?': type(CollectionItemSchema).array().describe('Assets in the collection'),
  'errors?': type(ErrorSchema).array().describe('Error list; appears only if there was an error'),
  'message?': type('string').describe('Server-generated message, if any'),
  'page?': type('number.integer').describe('The current page of results'),
  'per_page?': type('number.integer').describe('The number of results per page'),
  'total_count?': type('number.integer').describe('The total number of results across all pages'),
}).describe('List of items in a collection')

export type CollectionItemDataList = typeof CollectionItemDataListSchema.infer

export const CollectionItemRequestSchema = type({
  items: type(CollectionItemSchema).array().describe('List of items'),
}).describe('Request to get a list of items in a collection')

export type CollectionItemRequest = typeof CollectionItemRequestSchema.infer

export const CollectionUpdateRequestSchema = type({
  name: type('string').describe('The new name of the collection'),
}).describe('Collection update request')

export type CollectionUpdateRequest = typeof CollectionUpdateRequestSchema.infer

export const ComputerVisionImageCreateResponseSchema = type({ upload_id: 'string' }).describe(
  'Asset upload information',
)

export type ComputerVisionImageCreateResponse = typeof ComputerVisionImageCreateResponseSchema.infer

export const ContributorProfileSocialMediaSchema = type({
  'facebook?': type('string').describe('Facebook link for contributor'),
  'google_plus?': type('string').describe('Google+ link for contributor'),
  'linkedin?': type('string').describe('LinkedIn link for contributor'),
  'pinterest?': type('string').describe('Pinterest page for contributor'),
  'tumblr?': type('string').describe('Tumblr link for contributor'),
  'twitter?': type('string').describe('Twitter link for contributor'),
}).describe('Contributor profile social media links')

export type ContributorProfileSocialMedia = typeof ContributorProfileSocialMediaSchema.infer

export const ContributorProfileSchema = type({
  'about?': type('string').describe("Short description of the contributors' library"),
  'contributor_type?': type('string[]').describe(
    'Type of content that the contributor specializes in (photographer, illustrator, etc)',
  ),
  'display_name?': type('string').describe('Preferred name to be displayed for the contributor'),
  'equipment?': type('string[]').describe(
    'List of equipment used by the contributor (Canon EOS 5D Mark II, etc)',
  ),
  id: type('string').describe('Contributor ID'),
  'location?': type('string').describe("Country code representing the contributor's locale"),
  'portfolio_url?': type('string').describe("Web URL for the contributors' profile"),
  'social_media?': ContributorProfileSocialMediaSchema,
  'styles?': type('string[]').describe(
    'List of styles that the contributor specializes in (lifestyle, mixed media, etc)',
  ),
  'subjects?': type('string[]').describe(
    "Generic list of subjects for contributors' work (food_and_drink, holiday, people, etc)",
  ),
  'website?': type('string').describe('Personal website for the contributor'),
}).describe('Contributor profile data')

export type ContributorProfile = typeof ContributorProfileSchema.infer

export const ContributorProfileDataListSchema = type({
  'data?': type(ContributorProfileSchema).array().describe('Conributor profiles'),
  'errors?': type(ErrorSchema).array().describe('Error list; appears only if there was an error'),
  'message?': type('string').describe('Error message'),
  'page?': type('number.integer').describe('Page of response'),
  'per_page?': type('number.integer').describe('Number of contributors per page'),
  'total_count?': type('number.integer').describe('Total count of contributors for this request'),
}).describe('List of contributor profiles')

export type ContributorProfileDataList = typeof ContributorProfileDataListSchema.infer

export const CookieSchema = type({
  name: type('string').describe('The name of the cookie'),
  value: type('string').describe('The value of the cookie'),
}).describe('Cookie object')

export type Cookie = typeof CookieSchema.infer

export const CreateAudioRenderSchema = type({
  filename: type('string').describe(
    'A user-specified file name suggestion; this file name becomes the filename property of the Content-Disposition header when the user downloads the rendered audio file',
  ),
  preset: type("'MASTER_MP3' | 'MASTER_WAV' | 'STEMS_WAV'").describe(
    'File format, such as MP3 file, combined WAV file, or individual track WAV files',
  ),
  timeline: AudioRenderTimelineSchema.describe(
    'The timeline data with which to generate the render',
  ),
}).describe('Data required to create an audio render')

export type CreateAudioRender = typeof CreateAudioRenderSchema.infer

export const CreateAudioRendersRequestSchema = type({
  audio_renders: type(CreateAudioRenderSchema)
    .array()
    .describe('Parameters to create computer audio renders'),
}).describe('Render request data')

export type CreateAudioRendersRequest = typeof CreateAudioRendersRequestSchema.infer

export const CreateCatalogCollectionItemSchema = type({
  asset: type({ 'id?': 'string', type: 'string' }),
})

export type CreateCatalogCollectionItem = typeof CreateCatalogCollectionItemSchema.infer

export const CreateCatalogCollectionSchema = type({
  'items?': type(type(CreateCatalogCollectionItemSchema).array()).and(type('unknown[] <= 50')),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters')),
  'visibility?': "'private' | 'public'",
})

export type CreateCatalogCollection = typeof CreateCatalogCollectionSchema.infer

export const CreateCatalogCollectionItemsSchema = type({
  items: type(type(CreateCatalogCollectionItemSchema).array()).and(type('1 <= unknown[] <= 50')),
})

export type CreateCatalogCollectionItems = typeof CreateCatalogCollectionItemsSchema.infer

export const CustomSizeDimensionsSchema = type({
  'height?': type('number.integer >= 100').describe('Custom height to resize the image to'),
  'width?': type('number.integer >= 100').describe('Custom width to resize the image to'),
}).describe('A custom height or a custom width to resize the image to, but not both (experimental)')

export type CustomSizeDimensions = typeof CustomSizeDimensionsSchema.infer

export const InstrumentsSchema = type({
  'id?': type('string').describe('The string id of the instrument'),
  'name?': type('string').describe('The string name of the instrument'),
}).describe('Instruments')

export type Instruments = typeof InstrumentsSchema.infer

export const PreviewSchema = type({
  'content_type?': type("'audio/mp3'").describe('Content type of the preview, currently audio/mp3'),
  'url?': type('string').describe("Url of the instrument's preview file"),
}).describe('Preview information')

export type Preview = typeof PreviewSchema.infer

export const DescriptorsSchema = type({
  'average_render_speed?': type('number').describe(
    'The average ratio of the length of the music to the time it takes to render; for example, a render speed of 3.0 generates 30 seconds of music in about 10 seconds',
  ),
  'bands?': type(BandsSchema)
    .array()
    .describe('The bands that are available to use this descriptor'),
  'id?': type('string').describe('The ID of the descriptor'),
  'instruments?': type(InstrumentsSchema)
    .array()
    .describe('The instruments that can play with this descriptor'),
  'max_tempo?': type('number').describe(
    'The maximum beats per minute that the descriptor is intended to be used with',
  ),
  'min_tempo?': type('number').describe(
    'The minimum beats per minute that the descriptor is intended to be used with',
  ),
  'name?': type('string').describe('The name of the descriptor'),
  'previews?': type(PreviewSchema).array().describe('Preview of the descriptor'),
  'tags?': type('string[]').describe('Tags that describe the descriptor'),
}).describe('Information about a descriptor')

export type Descriptors = typeof DescriptorsSchema.infer

export const DescriptorsListResultSchema = type({
  'data?': type(DescriptorsSchema).array().describe('List of descriptors'),
  'page?': type('number.integer').describe('Current page that is returned'),
  'per_page?': type('number.integer').describe('Number of results per page'),
}).describe('List Descriptors results')

export type DescriptorsListResult = typeof DescriptorsListResultSchema.infer

export const DownloadHistoryFormatDetailsSchema = type({
  'format?': type('string').describe('The format of the downloaded media'),
  'size?': type('string').describe('The size of the downloaded media'),
}).describe('Information about the format of a download')

export type DownloadHistoryFormatDetails = typeof DownloadHistoryFormatDetailsSchema.infer

export const DownloadHistoryMediaDetailsSchema = type({
  'format?': DownloadHistoryFormatDetailsSchema,
  id: type('string').describe('ID of the download history media details'),
}).describe('Information about the downloaded media')

export type DownloadHistoryMediaDetails = typeof DownloadHistoryMediaDetailsSchema.infer

export const DownloadHistoryRevshareDetailsSchema = type({
  purchase_amount: type('string').describe('The amount charged for the license'),
  purchase_currency: type('string').describe('The currency the amount was charged in'),
}).describe('Pricing information for revenue-sharing transactions')

export type DownloadHistoryRevshareDetails = typeof DownloadHistoryRevshareDetailsSchema.infer

export const DownloadHistoryUserDetailsSchema = type({
  username: type('string').describe('The name of the user who downloaded the item'),
}).describe('Information about a user')

export type DownloadHistoryUserDetails = typeof DownloadHistoryUserDetailsSchema.infer

export const DownloadHistorySchema = type({
  'audio?': DownloadHistoryMediaDetailsSchema,
  download_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the media was downloaded the first time'),
  id: type('string').describe('ID of the download'),
  'image?': DownloadHistoryMediaDetailsSchema,
  'is_downloadable?': type('boolean').describe(
    'Specifies if the media is downloadable via its respective downloads endpoint',
  ),
  license: type('string').describe('The name of the license of this download'),
  'metadata?': type({}).describe('The metadata that was passed in the original licensing request'),
  'revshare?': DownloadHistoryRevshareDetailsSchema,
  'subscription_id?': type('string').describe(
    'ID of the subscription used to perform this download',
  ),
  'user?': DownloadHistoryUserDetailsSchema,
  'video?': DownloadHistoryMediaDetailsSchema,
}).describe(
  "Information about a downloaded media item. Applicable for all media types, only one of 'audio', 'image' or 'video' will be in a single DownloadHistory object",
)

export type DownloadHistory = typeof DownloadHistorySchema.infer

export const DownloadHistoryDataListSchema = type({
  'data?': type(DownloadHistorySchema).array().describe('Download events'),
  'errors?': type(ErrorSchema).array().describe('Error list; appears only if there was an error'),
  'message?': type('string').describe('Server-generated message, if any'),
  'page?': type('number.integer').describe('The current page of results'),
  'per_page?': type('number.integer').describe('The number of results per page'),
  'total_count?': type('number.integer').describe('The total number of results across all pages'),
}).describe('List of download events')

export type DownloadHistoryDataList = typeof DownloadHistoryDataListSchema.infer

export const EditorialAssetsSchema = type({
  'medium_jpg?': ImageSizeDetailsSchema,
  'original?': ImageSizeDetailsSchema,
  'small_jpg?': ImageSizeDetailsSchema,
  'thumb_170?': ThumbnailSchema,
  'thumb_220?': ThumbnailSchema,
  'watermark_1500?': ThumbnailSchema,
  'watermark_450?': ThumbnailSchema,
}).describe('Asset information, including size and thumbnail URLs')

export type EditorialAssets = typeof EditorialAssetsSchema.infer

export const EditorialCategorySchema = type({ 'name?': 'string' }).describe(
  'Name of an editorial category',
)

export type EditorialCategory = typeof EditorialCategorySchema.infer

export const EditorialCategoryResultsSchema = type({
  'data?': type(EditorialCategorySchema).array().describe('List of editorial categories'),
}).describe('List of editorial categories')

export type EditorialCategoryResults = typeof EditorialCategoryResultsSchema.infer

export const EditorialContentSchema = type({
  'aspect?': 'number',
  'assets?': EditorialAssetsSchema,
  'byline?': 'string',
  'caption?': 'string',
  'categories?': type(EditorialCategorySchema).array().describe('List of categories'),
  'date_taken?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'description?': 'string',
  id: 'string',
  'keywords?': 'string[]',
  'special_instructions?': 'string',
  'title?': 'string',
}).describe('Metadata about editorial content')

export type EditorialContent = typeof EditorialContentSchema.infer

export const EditorialContentDataListSchema = type({
  'data?': type(EditorialContentSchema).array().describe('Editorial items'),
  'errors?': type(ErrorSchema).array().describe('Error list; appears only if there was an error'),
  'message?': type('string').describe('Optional error message'),
  'page?': type('number.integer').describe('Current page of the response'),
  'per_page?': type('number.integer').describe('Number of results per page'),
  'total_count?': type('number.integer').describe('Total count of all results'),
}).describe('List of editorial items')

export type EditorialContentDataList = typeof EditorialContentDataListSchema.infer

export const EditorialCoverItemSchema = type({
  'height?': 'number.integer',
  id: 'string',
  url: 'string',
  'width?': 'number.integer',
}).describe('Cover image for editorial livefeed')

export type EditorialCoverItem = typeof EditorialCoverItemSchema.infer

export const EditorialImageCategoryResultsSchema = type({
  'data?': type(EditorialCategorySchema).array(),
}).describe('List of editorial categories')

export type EditorialImageCategoryResults = typeof EditorialImageCategoryResultsSchema.infer

export const EditorialImageContentDataListSchema = type({
  'data?': type(EditorialContentSchema).array().describe('Editorial items'),
  'errors?': type(ErrorSchema).array().describe('Error list; appears only if there was an error'),
  'message?': type('string').describe('Optional error message'),
  'page?': type('number.integer').describe('Current page of the response'),
  'per_page?': type('number.integer').describe('Number of results per page'),
  'total_count?': type('number.integer').describe('Total count of all results'),
}).describe('List of editorial items')

export type EditorialImageContentDataList = typeof EditorialImageContentDataListSchema.infer

export const EditorialImageLivefeedSchema = type({
  'cover_item?': EditorialCoverItemSchema,
  'created_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the livefeed was initially created'),
  id: type('string').describe('Livefeed ID'),
  name: type('string').describe('Name of the livefeed'),
  total_item_count: type('number.integer').describe('Total count of items in the livefeed'),
}).describe('Metadata about editorial livefeed')

export type EditorialImageLivefeed = typeof EditorialImageLivefeedSchema.infer

export const EditorialLivefeedSchema = type({
  'cover_item?': EditorialCoverItemSchema,
  'created_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the livefeed was initially created'),
  id: type('string').describe('Livefeed ID'),
  name: type('string').describe('Name of the livefeed'),
  total_item_count: type('number.integer').describe('Total count of items in the livefeed'),
}).describe('Metadata about editorial livefeed')

export type EditorialLivefeed = typeof EditorialLivefeedSchema.infer

export const EditorialImageLivefeedListSchema = type({
  data: type(EditorialLivefeedSchema).array().describe('Editorial livefeeds'),
  'message?': type('string').describe('Optional error message'),
  'page?': type('number.integer').describe('Current page of the response'),
  'per_page?': type('number.integer').describe('Number of results per page'),
  total_count: type('number.integer').describe('Total count of all results'),
}).describe('List of editorial livefeeds')

export type EditorialImageLivefeedList = typeof EditorialImageLivefeedListSchema.infer

export const EditorialLivefeedListSchema = type({
  data: type(EditorialLivefeedSchema).array().describe('Editorial livefeeds'),
  'message?': type('string').describe('Optional error message'),
  'page?': type('number.integer').describe('Current page of the response'),
  'per_page?': type('number.integer').describe('Number of results per page'),
  total_count: type('number.integer').describe('Total count of all results'),
}).describe('List of editorial livefeeds')

export type EditorialLivefeedList = typeof EditorialLivefeedListSchema.infer

export const EditorialSearchResultsSchema = type({
  data: type(EditorialContentSchema).array().describe('Editorial items'),
  'message?': type('string').describe('Optional error message'),
  'next?': type('string').describe('Cursor value that represents the next page of results'),
  'page?': type('number.integer').describe('Current page of the response'),
  'per_page?': type('number.integer').describe('Number of results per page'),
  'prev?': type('string').describe('Cursor value that represents the previous page of results'),
  'search_id?': type('string').describe('Unique identifier for the search request'),
  total_count: type('number.integer').describe('Total count of all results'),
}).describe('Editorial search results')

export type EditorialSearchResults = typeof EditorialSearchResultsSchema.infer

export const EditorialUpdatedContentSchema = type({
  'aspect?': 'number',
  'assets?': EditorialAssetsSchema,
  'byline?': 'string',
  'caption?': 'string',
  'categories?': type(EditorialCategorySchema).array().describe('List of categories'),
  'commercial_status?': type({ 'reason?': 'string', 'status?': 'string' }),
  'created_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'date_taken?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'description?': 'string',
  id: 'string',
  'keywords?': 'string[]',
  'rights?': type({ 'countries?': 'string' }),
  'special_instructions?': 'string',
  'supplier_code?': 'string',
  'title?': 'string',
  'updated_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updates?': 'string[]',
}).describe('Metadata about updated editorial content')

export type EditorialUpdatedContent = typeof EditorialUpdatedContentSchema.infer

export const EditorialUpdatedResultsSchema = type({
  data: type(EditorialUpdatedContentSchema).array().describe('Editorial updated items'),
  'message?': type('string').describe('Optional error message'),
  'next?': type('string').describe('Cursor value that represents the next page of results'),
  'per_page?': type('number.integer').describe('Number of results per page'),
  'prev?': type('string').describe('Cursor value that represents the previous page of results'),
}).describe('Editorial updated results')

export type EditorialUpdatedResults = typeof EditorialUpdatedResultsSchema.infer

export const VideoSizeDetailsSchema = type({
  'display_name?': type('string').describe('Display name of this video size'),
  'file_size?': type('number.integer').describe('File size (in bytes) of this video size'),
  'format?': type('string').describe('Format of this video size'),
  'fps?': type('number').describe('Frames per second of this video size'),
  'height?': type('number.integer').describe('Height of this video size'),
  'is_licensable?': type('boolean').describe(
    'Whether or not videos can be licensed in this video size',
  ),
  'width?': type('number.integer').describe('Width of this video size'),
}).describe('Video asset information')

export type VideoSizeDetails = typeof VideoSizeDetailsSchema.infer

export const VideoPreviewUrlSchema = type({
  url: type('string').describe('Direct URL to the image'),
}).describe('Video preview information')

export type VideoPreviewUrl = typeof VideoPreviewUrlSchema.infer

export const EditorialVideoAssetsSchema = type({
  'original?': VideoSizeDetailsSchema,
  'preview_mp4?': VideoPreviewUrlSchema,
  'preview_webm?': VideoPreviewUrlSchema,
  'thumb_jpg?': VideoPreviewUrlSchema,
}).describe('Asset information, including size and thumbnail URLs')

export type EditorialVideoAssets = typeof EditorialVideoAssetsSchema.infer

export const EditorialVideoCategoryResultsSchema = type({
  'data?': type(EditorialCategorySchema).array(),
}).describe('List of editorial video categories')

export type EditorialVideoCategoryResults = typeof EditorialVideoCategoryResultsSchema.infer

export const EditorialVideoContentSchema = type({
  'aspect?': 'number',
  'assets?': EditorialVideoAssetsSchema,
  'byline?': 'string',
  'caption?': 'string',
  'categories?': type(EditorialCategorySchema).array().describe('List of categories'),
  'date_taken?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'description?': 'string',
  id: 'string',
  'keywords?': 'string[]',
  'title?': 'string',
}).describe('Metadata about editorial content')

export type EditorialVideoContent = typeof EditorialVideoContentSchema.infer

export const EditorialVideoSearchResultsSchema = type({
  data: type(EditorialVideoContentSchema).array().describe('Editorial items'),
  'message?': type('string').describe('Optional error message'),
  'next?': type('string').describe('Cursor value that represents the next page of results'),
  'page?': type('number.integer').describe('Current page of the response'),
  'per_page?': type('number.integer').describe('Number of results per page'),
  'prev?': type('string').describe('Cursor value that represents the previous page of results'),
  'search_id?': type('string').describe('Unique identifier for the search request'),
  total_count: type('number.integer').describe('Total count of all results'),
}).describe('Editorial search results')

export type EditorialVideoSearchResults = typeof EditorialVideoSearchResultsSchema.infer

export const FeaturedCollectionCoverItemSchema = type({
  url: type('string').describe('URL of the collection cover item'),
}).describe('Featured collection cover item metadata')

export type FeaturedCollectionCoverItem = typeof FeaturedCollectionCoverItemSchema.infer

export const FeaturedCollectionSchema = type({
  'cover_item?': FeaturedCollectionCoverItemSchema,
  'created_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date that the collection was created'),
  'hero_item?': FeaturedCollectionCoverItemSchema.describe(
    'Top-level item that is meant as a cover asset, as the first asset seen to represent the collection',
  ),
  id: type('string').describe('Collection ID'),
  'items_updated_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date that an item in the collection was last added or removed'),
  name: type('string').describe('Name of the collection'),
  'share_url?': type('string').describe('Unique share url for the collection'),
  total_item_count: type('number.integer').describe('Total number of items in the collection'),
  'updated_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date that the collection was last modified'),
}).describe('Metadata about a featured collection')

export type FeaturedCollection = typeof FeaturedCollectionSchema.infer

export const FeaturedCollectionDataListSchema = type({
  'data?': type(FeaturedCollectionSchema).array().describe('Featured collections'),
  'errors?': type(ErrorSchema).array().describe('Error list; appears only if there was an error'),
  'message?': type('string').describe('Server-generated message, if any'),
  'page?': type('number.integer').describe('Current page that is returned'),
  'per_page?': type('number.integer').describe('Number of results per page'),
  'total_count?': type('number.integer').describe('Total count of all results across all pages'),
}).describe('List of featured collections')

export type FeaturedCollectionDataList = typeof FeaturedCollectionDataListSchema.infer

export const GenreListSchema = type({
  data: type('string[]').describe('List of genres'),
  '+': 'reject',
}).describe('List of audio genres')

export type GenreList = typeof GenreListSchema.infer

export const ISOCountryCodeSchema = type(
  type.enumerated(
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
  ),
)
  .or(
    type.enumerated(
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
    ),
  )
  .describe('A valid ISO 3166-1 Alpha-2 or ISO 3166-1 Alpha-3 code.')

export type ISOCountryCode = typeof ISOCountryCodeSchema.infer

export const ImageCreateRequestSchema = type({
  base64_image: type('string').describe(
    'A Base 64 encoded jpeg or png; images can be no larger than 10mb and can be no larger than 10,000 pixels in width or height',
  ),
}).describe('Request to upload an image')

export type ImageCreateRequest = typeof ImageCreateRequestSchema.infer

export const ImageCreateResponseSchema = type({ id: 'string' }).describe('Image upload information')

export type ImageCreateResponse = typeof ImageCreateResponseSchema.infer

export const ImageDataListSchema = type({
  'data?': type(ImageSchema).array().describe('Images'),
  'errors?': type(ErrorSchema).array().describe('Error list; appears only if there was an error'),
  'message?': type('string').describe('Server-generated message, if any'),
  'page?': type('number.integer').describe('Current page that is returned'),
  'per_page?': type('number.integer').describe('Number of results per page'),
  'total_count?': type('number.integer').describe('Total count of all results across all pages'),
}).describe('List of images')

export type ImageDataList = typeof ImageDataListSchema.infer

export const InstrumentSchema = type({
  'id?': type('string').describe('The id of the instrument'),
  'name?': type('string').describe('Name of the instrument'),
  'previews?': type(PreviewSchema).array().describe('Preview of the instrument'),
  'tags?': type('string[]').describe('List of tags'),
}).describe('Information about an musical instrument')

export type Instrument = typeof InstrumentSchema.infer

export const InstrumentListSchema = type({
  data: type('string[]').describe('List of instruments'),
  '+': 'reject',
}).describe('List of instruments')

export type InstrumentList = typeof InstrumentListSchema.infer

export const InstrumentsListResultSchema = type({
  'data?': type(InstrumentSchema).array().describe('List of instrumnets'),
  'page?': type('number.integer').describe('Current page that is returned'),
  'per_page?': type('number.integer').describe('Number of results per page'),
}).describe('Image search results')

export type InstrumentsListResult = typeof InstrumentsListResultSchema.infer

export const KeywordDataListSchema = type({
  'data?': type('string[]').describe('Keywords'),
  'errors?': type(ErrorSchema).array().describe('Error list; appears only if there was an error'),
  'message?': type('string').describe('Server-generated message, if any'),
}).describe('List of keywords')

export type KeywordDataList = typeof KeywordDataListSchema.infer

export const LicenseAudioSchema = type({
  audio_id: type('string').describe('ID of the track being licensed'),
  'license?': type(
    "'audio_platform' | 'premier_music_basic' | 'premier_music_extended' | 'premier_music_pro' | 'premier_music_comp' | 'asset_all_music'",
  ).describe('Type of license'),
  'search_id?': type('string').describe('ID of the search that led to this licensing event'),
}).describe('An audio track in a licensing request')

export type LicenseAudio = typeof LicenseAudioSchema.infer

export const LicenseAudioRequestSchema = type({
  audio: type(type(LicenseAudioSchema).array())
    .and(type('unknown[] <= 50'))
    .describe('List of audio tracks to license'),
}).describe('Audio license request data')

export type LicenseAudioRequest = typeof LicenseAudioRequestSchema.infer

export const LicenseAudioResultSchema = type({
  'allotment_charge?': type('number').describe('Number of credits that this licensing event used'),
  audio_id: type('string').describe('ID of the track that was licensed'),
  'download?': AudioUrlSchema,
  'error?': type('string').describe('Error information if applicable'),
  'license_id?': type('string').describe('ID of the license event'),
}).describe('The response to a licensing request for an audio track')

export type LicenseAudioResult = typeof LicenseAudioResultSchema.infer

export const LicenseAudioResultDataListSchema = type({
  'data?': type(LicenseAudioResultSchema).array().describe('License results'),
  'errors?': type(ErrorSchema).array().describe('Error list; appears only if there was an error'),
  'message?': type('string').describe('Server-generated message, if any'),
  'page?': type('number.integer').describe('Current page that is returned'),
  'per_page?': type('number.integer').describe('Number of results per page'),
  'total_count?': type('number.integer').describe('Total count of all results across all pages'),
}).describe('List of audio license results')

export type LicenseAudioResultDataList = typeof LicenseAudioResultDataListSchema.infer

export const LicenseRequestMetadataSchema = type({})
  .narrow((data) => Object.keys(data).length <= 4)
  .describe(
    'Additional information for license requests for enterprise accounts and API subscriptions, 4 fields maximum; which fields are required is set by the account holder',
  )

export type LicenseRequestMetadata = typeof LicenseRequestMetadataSchema.infer

export const LicenseEditorialContentSchema = type({
  editorial_id: type('string').describe('Editorial ID'),
  license: type('string').describe('License agreement to use for licensing'),
  'metadata?': LicenseRequestMetadataSchema,
  'size?': type("'small' | 'medium' | 'original'").describe('Asset size to download'),
}).describe('Individual editorial content to license')

export type LicenseEditorialContent = typeof LicenseEditorialContentSchema.infer

export const LicenseEditorialContentRequestSchema = type({
  country: ISOCountryCodeSchema.describe(
    'Mandatory country code for where the editorial content will be distributed; this value is used for rights checks',
  ),
  editorial: type(LicenseEditorialContentSchema).array().describe('Editorial content to license'),
}).describe('License editorial content request')

export type LicenseEditorialContentRequest = typeof LicenseEditorialContentRequestSchema.infer

export const UrlSchema = type({
  url: type('string').describe(
    'URL that can be used to download the unwatermarked, licensed asset',
  ),
}).describe('URL object')

export type Url = typeof UrlSchema.infer

export const LicenseEditorialContentResultSchema = type({
  'allotment_charge?': type('number.integer').describe(
    'For pre-paid plans, how many credits were used for the item license',
  ),
  'download?': UrlSchema.describe('Information that is needed to download the image'),
  editorial_id: type('string').describe('Editorial ID'),
  'error?': 'string',
}).describe('The response to a licensing request for editorial content')

export type LicenseEditorialContentResult = typeof LicenseEditorialContentResultSchema.infer

export const LicenseEditorialContentResultsSchema = type({
  'data?': type(LicenseEditorialContentResultSchema).array().describe('License results'),
  'errors?': type(ErrorSchema).array().describe('Error list; appears only if there was an error'),
  'message?': type('string').describe('Optional error message'),
  'page?': type('number.integer').describe('Current page of the response'),
  'per_page?': type('number.integer').describe('Number of results per page'),
  'total_count?': type('number.integer').describe('Total count of all results'),
}).describe('List of editorial license results')

export type LicenseEditorialContentResults = typeof LicenseEditorialContentResultsSchema.infer

export const LicenseEditorialVideoContentSchema = type({
  editorial_id: type('string').describe('Editorial ID'),
  license: type(
    "'premier_editorial_video_digital_only' | 'premier_editorial_video_all_media' | 'premier_editorial_video_all_media_single_territory' | 'premier_editorial_video_comp'",
  ).describe('License agreement to use for licensing'),
  'metadata?': LicenseRequestMetadataSchema,
  'size?': type("'original'").describe('Asset size to download'),
}).describe('Individual editorial video content to license')

export type LicenseEditorialVideoContent = typeof LicenseEditorialVideoContentSchema.infer

export const LicenseEditorialVideoContentRequestSchema = type({
  country: ISOCountryCodeSchema.describe(
    'Mandatory country code for where the editorial content will be distributed; this value is used for rights checks',
  ),
  editorial: type(LicenseEditorialVideoContentSchema)
    .array()
    .describe('Editorial content to license'),
}).describe('License editorial video content request')

export type LicenseEditorialVideoContentRequest =
  typeof LicenseEditorialVideoContentRequestSchema.infer

export const LicenseFormatSchema = type({
  'description?': type('string').describe('Description of the license'),
  'format?': type('string').describe(
    'Format or extension of the media, such as mpeg for videos or jpeg for images',
  ),
  'media_type?': type("'image' | 'video' | 'audio' | 'editorial'").describe(
    'Media type of the license',
  ),
  'min_resolution?': type('number.integer').describe(
    'Width of the media, in pixels, allowed by this license',
  ),
  'size?': type('string').describe(
    'Keyword that details the size of the media, such as hd or sd for video, huge or vector for images',
  ),
}).describe('Description of a license')

export type LicenseFormat = typeof LicenseFormatSchema.infer

export const LicenseImageSchema = type({
  'auth_cookie?': CookieSchema.describe('Cookie object'),
  'custom_dimensions?': CustomSizeDimensionsSchema,
  'editorial_acknowledgement?': type('boolean').describe(
    'Set to true to acknowledge the editorial agreement',
  ),
  'format?': type("'jpg'").describe('(Deprecated) Image format to download'),
  image_id: type('string').describe('Image ID'),
  'metadata?': LicenseRequestMetadataSchema,
  'price?': type('number').describe(
    'For revenue-sharing transactions, the final cost to the end customer as a floating-point number in the transaction currency, such as 12.34',
  ),
  'search_id?': type('string').describe('ID of the search that led to this licensing transaction'),
  'show_modal?': type('boolean').describe('(Deprecated)'),
  'size?': type("'small' | 'medium' | 'huge' | 'custom'").describe('Image size to download'),
  'subscription_id?': type('string').describe('ID of the subscription to use for the download.'),
  'verification_code?': type('string').describe('(Deprecated)'),
}).describe('Data required to license an image')

export type LicenseImage = typeof LicenseImageSchema.infer

export const LicenseImageVectorSchema = type({
  'auth_cookie?': CookieSchema.describe('Cookie object'),
  'editorial_acknowledgement?': type('boolean').describe(
    'Set to true to acknowledge the editorial agreement',
  ),
  'format?': type("'eps'").describe('(Deprecated) Image format to download'),
  image_id: type('string').describe('Image ID'),
  'metadata?': LicenseRequestMetadataSchema,
  'price?': type('number').describe(
    'For revenue-sharing transactions, the final cost to the end customer as a floating-point number in the transaction currency, such as 12.34',
  ),
  'search_id?': type('string').describe('ID of the search that led to this licensing transaction'),
  'show_modal?': type('boolean').describe('(Deprecated)'),
  'size?': type("'vector'").describe('Image size to download'),
  'subscription_id?': type('string').describe('ID of the subscription to use for the download.'),
  'verification_code?': type('string').describe('(Deprecated)'),
}).describe('Data required to license an image')

export type LicenseImageVector = typeof LicenseImageVectorSchema.infer

export const LicenseImageRequestSchema = type({
  images: type(type(type(LicenseImageSchema).or(LicenseImageVectorSchema)).array())
    .and(type('unknown[] <= 50'))
    .describe('Images to create licenses for'),
}).describe('Image license request data')

export type LicenseImageRequest = typeof LicenseImageRequestSchema.infer

export const PriceSchema = type({
  'local_amount?': type('number').describe(
    'Floating-point amount of the calculated rev-share price in the currency local_currency',
  ),
  'local_currency?': type('string').describe('Currency of the rev-share price that was calculated'),
}).describe('Price')

export type Price = typeof PriceSchema.infer

export const LicenseImageResultSchema = type({
  'allotment_charge?': type('number.integer').describe(
    'Number of credits that this licensing event used',
  ),
  'download?': UrlSchema.describe('Information that is needed to download the image'),
  'error?': type('string').describe('Error message, appears only if there was an error'),
  image_id: type('string').describe('Image ID that was licensed'),
  'license_id?': type('string').describe('ID of the license event'),
  'price?': PriceSchema.describe('Wholesale price information; only for rev-share partners'),
}).describe('The response to a licensing request for an image')

export type LicenseImageResult = typeof LicenseImageResultSchema.infer

export const LicenseImageResultDataListSchema = type({
  'data?': type(LicenseImageResultSchema).array().describe('License results'),
  'errors?': type(ErrorSchema).array().describe('Error list; appears only if there was an error'),
  'message?': type('string').describe('Server-generated message, if any'),
  'page?': type('number.integer').describe('Current page that is returned'),
  'per_page?': type('number.integer').describe('Number of results per page'),
  'total_count?': type('number.integer').describe('Total count of all results across all pages'),
}).describe('List of information about licensed images')

export type LicenseImageResultDataList = typeof LicenseImageResultDataListSchema.infer

export const LicenseSFXSchema = type({
  'audio_layout?': "'ambisonic' | '5.1' | 'stereo'",
  'format?': "'wav' | 'mp3'",
  'search_id?': type('string').describe('ID of the search that led to this licensing event'),
  sfx_id: type('string').describe('ID of the sounds effect being licensed'),
  subscription_id: type('string').describe('ID of the subscription to use for the download.'),
}).describe('')

export type LicenseSFX = typeof LicenseSFXSchema.infer

export const LicenseSFXRequestSchema = type({
  sound_effects: type(LicenseSFXSchema).array().describe('Sound effects to license for'),
}).describe('License sounds effect asset request body')

export type LicenseSFXRequest = typeof LicenseSFXRequestSchema.infer

export const LicenseSFXResultSchema = type({
  'allotment_charge?': type('number.integer').describe(
    'Number of credits that this licensing event used',
  ),
  'download?': UrlSchema.describe('Information that is needed to download the sound effects'),
  'error?': type('string').describe('Error message, appears only if there was an error'),
  'license_id?': type('string').describe('ID of the license event'),
  sfx_id: type('string').describe('Sound effects ID that was licensed'),
}).describe('The response to a licensing request for an sound effects')

export type LicenseSFXResult = typeof LicenseSFXResultSchema.infer

export const LicenseSFXResultDataListSchema = type({
  'data?': type(LicenseSFXResultSchema).array().describe('Sound effects license results'),
  'errors?': type(ErrorSchema).array().describe('Error list; appears only if there was an error'),
  'message?': type('string').describe('Server-generated message, if any'),
}).describe('List of information about licensed sound effects')

export type LicenseSFXResultDataList = typeof LicenseSFXResultDataListSchema.infer

export const LicenseVideoSchema = type({
  'auth_cookie?': CookieSchema,
  'editorial_acknowledgement?': type('boolean').describe(
    'Whether or not this item is editorial content',
  ),
  'metadata?': LicenseRequestMetadataSchema,
  'price?': type('number').describe(
    'Retail price amount as a floating-point number in the transaction currency, such as 12.34; only for rev-share partners',
  ),
  'search_id?': type('string').describe('ID of the search that led to this licensing event'),
  'show_modal?': type('boolean').describe('(Deprecated)'),
  'size?': type("'web' | 'sd' | 'hd' | '4k'").describe('Size of the video being licensed'),
  'subscription_id?': type('string').describe('ID of the subscription used for this license'),
  video_id: type('string').describe('ID of the video being licensed'),
}).describe('Data required to license a video')

export type LicenseVideo = typeof LicenseVideoSchema.infer

export const LicenseVideoRequestSchema = type({
  videos: type(type(LicenseVideoSchema).array())
    .and(type('unknown[] <= 50'))
    .describe('Videos to license'),
}).describe('List of videos to license')

export type LicenseVideoRequest = typeof LicenseVideoRequestSchema.infer

export const LicenseVideoResultSchema = type({
  'allotment_charge?': type('number.integer').describe(
    'Number of credits that this licensing event used',
  ),
  'download?': UrlSchema,
  'error?': type('string').describe('Potential error that occurred during licensing'),
  'license_id?': type('string').describe('ID of the license event'),
  'price?': PriceSchema.describe('Wholesale price information; only for rev-share partners only'),
  video_id: type('string').describe('ID of the video that was licensed'),
}).describe('The response to a licensing request for a video')

export type LicenseVideoResult = typeof LicenseVideoResultSchema.infer

export const LicenseVideoResultDataListSchema = type({
  'data?': type(LicenseVideoResultSchema).array().describe('License results'),
  'errors?': type(ErrorSchema).array().describe('Error list; appears only if there was an error'),
  'message?': type('string').describe('Server-generated message, if any'),
  'page?': type('number.integer').describe('Current page that is returned'),
  'per_page?': type('number.integer').describe('Number of results per page'),
  'total_count?': type('number.integer').describe('Total count of all results across all pages'),
}).describe('List of video license results')

export type LicenseVideoResultDataList = typeof LicenseVideoResultDataListSchema.infer

export const MoodListSchema = type({
  data: type('string[]').describe('List of audio moods'),
  '+': 'reject',
}).describe('List of audio moods')

export type MoodList = typeof MoodListSchema.infer

export const OauthAccessTokenResponseSchema = type({
  access_token: type('string').describe('Access token that can be used for future requests'),
  'expires_in?': type('number.integer').describe(
    'Number of seconds before token expires, only present for expiring tokens',
  ),
  'refresh_token?': type('string').describe(
    'A refresh token that can be used to renew the access_token when it expires, only present for expiring tokens',
  ),
  token_type: type('string').describe('Type of token'),
  'user_token?': type('string').describe(
    'Metadata about the access_token, only present for expiring tokens',
  ),
}).describe('Access token response to client apps')

export type OauthAccessTokenResponse = typeof OauthAccessTokenResponseSchema.infer

export const RecommendationSchema = type({ id: type('string').describe('Media ID') }).describe(
  'Media Recommendation',
)

export type Recommendation = typeof RecommendationSchema.infer

export const RecommendationDataListSchema = type({
  'data?': type(RecommendationSchema).array().describe('Recommended images'),
  'errors?': type(ErrorSchema).array().describe('Error list; appears only if there was an error'),
  'message?': type('string').describe('Server-generated message, if any'),
  'page?': type('number.integer').describe('Current page that is returned'),
  'per_page?': type('number.integer').describe('Number of results per page'),
  'total_count?': type('number.integer').describe('Total count of all results across all pages'),
}).describe('List of recommended images')

export type RecommendationDataList = typeof RecommendationDataListSchema.infer

export const RedownloadImageSchema = type({
  'auth_cookie?': CookieSchema.describe('(Deprecated)'),
  'show_modal?': type('boolean').describe('(Deprecated)'),
  'size?': type("'small' | 'medium' | 'huge' | 'supersize' | 'vector'").describe(
    'Size of the image',
  ),
  'verification_code?': type('string').describe('(Deprecated)'),
}).describe('Data required to redownload an image')

export type RedownloadImage = typeof RedownloadImageSchema.infer

export const RedownloadVideoSchema = type({
  'auth_cookie?': CookieSchema.describe('(Deprecated)'),
  'show_modal?': type('boolean').describe('(Deprecated)'),
  'size?': type("'web' | 'sd' | 'hd' | '4k'").describe('Size of the video'),
  'verification_code?': type('string').describe('(Deprecated)'),
}).describe('Data required to redownload a video')

export type RedownloadVideo = typeof RedownloadVideoSchema.infer

export const RemoveCatalogCollectionItemSchema = type({ id: 'string' })

export type RemoveCatalogCollectionItem = typeof RemoveCatalogCollectionItemSchema.infer

export const RemoveCatalogCollectionItemsSchema = type({
  items: type(type(RemoveCatalogCollectionItemSchema).array()).and(type('1 <= unknown[] <= 50')),
})

export type RemoveCatalogCollectionItems = typeof RemoveCatalogCollectionItemsSchema.infer

export const SFXAssetDetailsSchema = type({
  'file_size?': type('number.integer').describe('File size of the sound effect'),
  'url?': type('string').describe('URL the sound effect is available at'),
}).describe('Information about a file that is part of an sound effect asset')

export type SFXAssetDetails = typeof SFXAssetDetailsSchema.infer

export const SFXAssetsSchema = type({
  'preview_mp3?': SFXAssetDetailsSchema,
  'waveform?': SFXAssetDetailsSchema,
}).describe('Files that are available as part of an sound effect asset')

export type SFXAssets = typeof SFXAssetsSchema.infer

export const SFXSchema = type({
  'added_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date this sound effect was added to the Shutterstock library'),
  'affiliate_url?': type('string').describe(
    'Affiliate referral link; appears only for registered affiliate partners',
  ),
  'artist?': type('string').describe('Artist of the sound effect'),
  'assets?': SFXAssetsSchema,
  contributor: ContributorSchema,
  'description?': type('string').describe('Description of this sound effect'),
  'duration?': type('number').describe('Duration of this sound effect in seconds'),
  id: type('string').describe('Shutterstock ID of this sound effect'),
  'keywords?': type(type('string').describe('Keyword for this track'))
    .array()
    .describe('List of all keywords for this sound effect'),
  media_type: type('string').describe('Media type of this track; should always be "sfx"'),
  'releases?': type(type('string').describe('Release of this sound effect'))
    .array()
    .describe('List of all releases of this sound effect'),
  'title?': type('string').describe('Title of this sound effect'),
  'updated_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time this sound effect was last updated'),
  'url?': type('string').describe(''),
}).describe('SFX metadata')

export type SFX = typeof SFXSchema.infer

export const SFXDataListSchema = type({
  'data?': type(SFXSchema).array().describe('Sound Effects'),
}).describe('List of sound effects')

export type SFXDataList = typeof SFXDataListSchema.infer

export const SFXSearchResultsSchema = type({
  data: type(SFXSchema).array().describe('List of tracks'),
  'message?': type('string').describe('Server-generated message, if any'),
  'page?': type('number.integer').describe('Current page that is returned'),
  'per_page?': type('number.integer').describe('Number of results per page'),
  search_id: type('string').describe('ID of the search'),
  total_count: type('number.integer').describe('Total count of all results across all pages'),
}).describe('Sound effects search results')

export type SFXSearchResults = typeof SFXSearchResultsSchema.infer

export const SearchEntitiesRequestSchema = type({
  text: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'))
    .describe('Plain text to extract keywords from'),
}).describe('Search entity request data')

export type SearchEntitiesRequest = typeof SearchEntitiesRequestSchema.infer

export const SearchEntitiesResponseSchema = type({
  'keywords?': type('string[]').describe('The top keywords from the submitted text'),
}).describe('The response to a request for keyword analysis')

export type SearchEntitiesResponse = typeof SearchEntitiesResponseSchema.infer

export const SfxUrlSchema = type({
  url: type('string').describe(
    'URL that can be used to download the unwatermarked, licensed asset',
  ),
}).describe('Sound effect license URL object')

export type SfxUrl = typeof SfxUrlSchema.infer

export const SubscriptionMetadataSchema = type({}).describe(
  'Subscription metadata; different for each customer',
)

export type SubscriptionMetadata = typeof SubscriptionMetadataSchema.infer

export const SubscriptionSchema = type({
  'allotment?': AllotmentSchema,
  'asset_type?': type('string').describe(
    'Identifier for the type of assets associated with this subscription (images, videos, audio, editorial)',
  ),
  'description?': type('string').describe('Description of the subscription'),
  'expiration_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the subscription ends'),
  'formats?': type(LicenseFormatSchema)
    .array()
    .describe('List of formats that are licensable for the subscription'),
  id: type('string').describe('Unique internal identifier for the subscription'),
  'license?': type('string').describe('Internal identifier for the type of subscription'),
  'metadata?': SubscriptionMetadataSchema,
  'price_per_download?': PriceSchema,
}).describe('Subscription information')

export type Subscription = typeof SubscriptionSchema.infer

export const SubscriptionDataListSchema = type({
  'data?': type(SubscriptionSchema).array().describe('Subscriptions retrieved from this user'),
  'errors?': type(ErrorSchema).array().describe('Error list; appears only if there was an error'),
  'message?': type('string').describe('Optional error message'),
  'page?': type('number.integer').describe('Current page that is being queried'),
  'per_page?': type('number.integer').describe('Amount of subscriptions to show per page'),
  'total_count?': type('number.integer').describe('Total number of subscriptions for this user'),
}).describe('List of subscriptions')

export type SubscriptionDataList = typeof SubscriptionDataListSchema.infer

export const SuggestionsSchema = type({
  'data?': type('string[]').describe('Search suggestions'),
}).describe('List of search suggestions')

export type Suggestions = typeof SuggestionsSchema.infer

export const TestEchoSchema = type({ 'text?': 'string' }).describe('Text to echo in the response')

export type TestEcho = typeof TestEchoSchema.infer

export const TestValidateHeaderSchema = type({
  'user-agent?': type('string').describe('User agent to expect in the response'),
}).describe('Validation results')

export type TestValidateHeader = typeof TestValidateHeaderSchema.infer

export const TestValidateQuerySchema = type({
  id: type('number.integer').describe('Integer ID that was passed in the request'),
  'tag?': type('string[]').describe('List of tags that were passed in the request'),
}).describe('Validation results')

export type TestValidateQuery = typeof TestValidateQuerySchema.infer

export const TestValidateSchema = type({
  'header?': TestValidateHeaderSchema.describe('Headers as included in the request'),
  'query?': TestValidateQuerySchema.describe('Query as included in the request'),
}).describe('Validation results')

export type TestValidate = typeof TestValidateSchema.infer

export const UpdateCatalogCollectionSchema = type({
  'cover_asset?': type({ id: 'string' }),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters')),
  'visibility?': "'private' | 'public'",
})

export type UpdateCatalogCollection = typeof UpdateCatalogCollectionSchema.infer

export const UpdatedMediaSchema = type({
  id: type('string').describe('ID of the media'),
  updated_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date that the media was updated'),
  updates: type('string[]').describe('Types of updates that were made to the piece of media'),
}).describe('Information about a piece of updated media')

export type UpdatedMedia = typeof UpdatedMediaSchema.infer

export const UpdatedMediaDataListSchema = type({
  'data?': type(UpdatedMediaSchema).array().describe('Updated media items'),
  'errors?': type(ErrorSchema).array().describe('Error list; appears only if there was an error'),
  'message?': type('string').describe('Server-generated message, if any'),
  'page?': type('number.integer').describe('Current page that is returned'),
  'per_page?': type('number.integer').describe('Number of results per page'),
  'total_count?': type('number.integer').describe('Total count of all results across all pages'),
}).describe('List of updated media')

export type UpdatedMediaDataList = typeof UpdatedMediaDataListSchema.infer

export const UrlsSchema = type({ urls: type('string[]').describe('URLs') }).describe('List of URLs')

export type Urls = typeof UrlsSchema.infer

export const UserDetailsSchema = type({
  'contributor_id?': type('string').describe(
    'Unique internal identifier of the user, as a contributor',
  ),
  'customer_id?': type('string').describe('Unique internal identifier of the user, as a purchaser'),
  'email?': type('string').describe('Email address of the user'),
  'first_name?': type('string').describe('First name of the user'),
  'full_name?': type('string').describe(
    'Full name including first, middle, and last name of the user',
  ),
  'id?': type('string').describe(
    'Unique internal identifier for the user, not tied to contributor or purchasing customer',
  ),
  'is_premier?': type('boolean').describe(
    'True if the user has access to the Premier collection, false otherwise',
  ),
  'is_premier_parent?': type('boolean').describe(
    'True if the user has access to the Premier collection and also has child users',
  ),
  'language?': type('string').describe('Main language of the user account'),
  'last_name?': type('string').describe('Last name of the user'),
  'only_enhanced_license?': type('boolean').describe(
    'True if the user has an enterprise license, false otherwise',
  ),
  'only_sensitive_use?': type('boolean').describe(
    'True if the user has access to sensitive use only, false otherwise',
  ),
  'organization_id?': type('string').describe(
    "Unique internal identifier for the user's organization, specific to Premier users",
  ),
  'premier_permissions?': type('string[]').describe(
    'List of permissions allowed through the Premier client',
  ),
  'username?': type('string').describe('User name associated to the user'),
}).describe('User details')

export type UserDetails = typeof UserDetailsSchema.infer

export const VideoAssetsSchema = type({
  '4k?': VideoSizeDetailsSchema,
  'hd?': VideoSizeDetailsSchema,
  'preview_jpg?': UrlSchema,
  'preview_mp4?': UrlSchema,
  'preview_webm?': UrlSchema,
  'sd?': VideoSizeDetailsSchema,
  'thumb_jpg?': UrlSchema,
  'thumb_jpgs?': UrlsSchema,
  'thumb_mp4?': UrlSchema,
  'thumb_webm?': UrlSchema,
  'web?': VideoSizeDetailsSchema,
}).describe('Video asset information')

export type VideoAssets = typeof VideoAssetsSchema.infer

export const VideoSchema = type({
  'added_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date this video was added to the Shutterstock library'),
  'affiliate_url?': type('string.url').describe(
    'Affiliate referral link; appears only for registered affiliate partners',
  ),
  'aspect?': type('number').describe(
    'Aspect ratio of this video in decimal format, such as 0.6667',
  ),
  'aspect_ratio?': type('string').describe('Aspect ratio of the video as a ratio, such as 16:9'),
  'assets?': VideoAssetsSchema,
  'categories?': type(CategorySchema).array().describe('List of categories'),
  contributor: ContributorSchema,
  'description?': type('string').describe('Description of this video'),
  'duration?': type('number').describe('Duration of this video, in seconds'),
  'has_model_release?': type('boolean').describe(
    'Whether or not this video has been released for use by the model appearing in it',
  ),
  'has_property_release?': type('boolean').describe(
    'Whether or not this video has received a release to show the landmark or property appearing in it',
  ),
  id: type('string').describe('ID of the video'),
  'is_adult?': type('boolean').describe('Whether or not this video contains adult content'),
  'is_editorial?': type('boolean').describe('Whether or not this video is editorial content'),
  'keywords?': type('string[]').describe('Keywords associated with the content of this video'),
  media_type: type('string').describe('Media type of this video, should always be "video"'),
  'models?': type(ModelSchema).array().describe('List of models in this video'),
  'url?': type('string').describe(
    'Link to video information page; included only for certain accounts',
  ),
}).describe('Information about a video')

export type Video = typeof VideoSchema.infer

export const VideoCollectionItemDataListSchema = type({
  'data?': type(CollectionItemSchema).array().describe('Assets in the collection'),
  'errors?': type(ErrorSchema).array().describe('Error list; appears only if there was an error'),
  'message?': type('string').describe('Server-generated message, if any'),
  'page?': type('number.integer').describe('The current page of results'),
  'per_page?': type('number.integer').describe('The number of results per page'),
  'total_count?': type('number.integer').describe('The total number of results across all pages'),
}).describe('List of items in a collection')

export type VideoCollectionItemDataList = typeof VideoCollectionItemDataListSchema.infer

export const VideoDataListSchema = type({
  'data?': type(VideoSchema).array().describe('Videos'),
  'errors?': type(ErrorSchema).array().describe('Error list; appears only if there was an error'),
  'message?': type('string').describe('Server-generated message, if any'),
  'page?': type('number.integer').describe('Current page that is returned'),
  'per_page?': type('number.integer').describe('Number of results per page'),
  'total_count?': type('number.integer').describe('Total count of all results across all pages'),
}).describe('List of videos')

export type VideoDataList = typeof VideoDataListSchema.infer

export const VideoSearchResultsSchema = type({
  data: type(VideoSchema).array().describe('List of videos'),
  'message?': type('string').describe('Server-generated message, if any'),
  'page?': type('number.integer').describe('Current page that is returned'),
  'per_page?': type('number.integer').describe('Number of results per page'),
  search_id: type('string').describe('Unique identifier for the search request'),
  total_count: type('number.integer').describe('Total count of all results across all pages'),
}).describe('Video search results')

export type VideoSearchResults = typeof VideoSearchResultsSchema.infer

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
  query: {
    '~standard': type({
      'render_speed_over?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'band_id?': 'string',
      'band_name?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] <= 20')),
      ),
      'instrument_name?': 'string',
      'instrument_id?': 'string',
      'tempo?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'tempo_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'tempo_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'name?': 'string',
      'tag?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescriptorsListResultSchema['~standard'] },
})

export const getV2AiAudioInstrumentsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'name?': 'string',
      'tag?': 'string',
    })['~standard'],
  },
  response: { '~standard': InstrumentsListResultSchema['~standard'] },
})

export const getV2AiAudioRendersHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': AudioRendersListResultsSchema['~standard'] },
})

export const postV2AiAudioRendersHandler = defineHandler({
  json: { '~standard': CreateAudioRendersRequestSchema['~standard'] },
  response: { '~standard': AudioRendersListResultsSchema['~standard'] },
})

export const getV2AudioHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(type('string').and(/^[1-9]\d*$/)).array()).and(type('1 <= unknown[] <= 500')),
      ),
      'view?': "'minimal' | 'full'",
      'search_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': AudioDataListSchema['~standard'] },
})

export const getV2AudioCollectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
      'embed?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'share_code' | 'share_url'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': CollectionDataListSchema['~standard'] },
})

export const postV2AudioCollectionsHandler = defineHandler({
  json: { '~standard': CollectionCreateRequestSchema['~standard'] },
  response: { '~standard': CollectionCreateResponseSchema['~standard'] },
})

export const getV2AudioCollectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'embed?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'share_code' | 'share_url'").array(),
      ),
      'share_code?': 'string',
    })['~standard'],
  },
  response: { '~standard': CollectionSchema['~standard'] },
})

export const postV2AudioCollectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': CollectionUpdateRequestSchema['~standard'] },
})

export const deleteV2AudioCollectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getV2AudioCollectionsIdItemsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
      'share_code?': 'string',
      'sort?': "'newest' | 'oldest'",
    })['~standard'],
  },
  response: { '~standard': CollectionItemDataListSchema['~standard'] },
})

export const postV2AudioCollectionsIdItemsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': CollectionItemRequestSchema['~standard'] },
})

export const deleteV2AudioCollectionsIdItemsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'item_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getV2AudioGenresHandler = defineHandler({
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: { '~standard': GenreListSchema['~standard'] },
})

export const getV2AudioInstrumentsHandler = defineHandler({
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: { '~standard': InstrumentListSchema['~standard'] },
})

export const getV2AudioLicensesHandler = defineHandler({
  query: {
    '~standard': type({
      'audio_id?': 'string',
      'license?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 200'),
      'sort?': "'newest' | 'oldest'",
      'username?': 'string',
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'download_availability?': "'all' | 'downloadable' | 'non_downloadable'",
      'team_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': DownloadHistoryDataListSchema['~standard'] },
})

export const postV2AudioLicensesHandler = defineHandler({
  query: {
    '~standard': type({
      'license?':
        "'audio_platform' | 'premier_music_basic' | 'premier_music_extended' | 'premier_music_pro' | 'premier_music_comp' | 'asset_all_music'",
      'search_id?': 'string',
    })['~standard'],
  },
  json: { '~standard': LicenseAudioRequestSchema['~standard'] },
  response: { '~standard': LicenseAudioResultDataListSchema['~standard'] },
})

export const postV2AudioLicensesIdDownloadsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AudioUrlSchema['~standard'] },
})

export const getV2AudioMoodsHandler = defineHandler({
  query: { '~standard': type({ 'language?': 'string' })['~standard'] },
  response: { '~standard': MoodListSchema['~standard'] },
})

export const getV2AudioSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'artists?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'bpm?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'bpm_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'bpm_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'duration?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'duration_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'duration_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'genre?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'is_instrumental?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'instruments?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'moods?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      'query?': 'string',
      'sort?': "'score' | 'ranking_all' | 'artist' | 'title' | 'bpm' | 'freshness' | 'duration'",
      'sort_order?': "'asc' | 'desc'",
      'vocal_description?': 'string',
      'view?': "'minimal' | 'full'",
      'fields?': 'string',
      'library?': "'shutterstock' | 'premier'",
      'language?': 'string',
    })['~standard'],
  },
  response: { '~standard': AudioSearchResultsSchema['~standard'] },
})

export const getV2AudioIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'view?': "'minimal' | 'full'", 'search_id?': 'string' })['~standard'],
  },
  response: { '~standard': AudioSchema['~standard'] },
})

export const postV2BulkSearchImagesHandler = defineHandler({
  query: {
    '~standard': type({
      'added_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'added_date_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'aspect_ratio_min?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number > 0'),
      'aspect_ratio_max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number > 0'),
      'aspect_ratio?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number > 0'),
      'added_date_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'category?': 'string',
      'color?': 'string',
      'contributor?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'contributor_country?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'fields?': 'string',
      'height?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'height_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'height_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'image_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'photo' | 'illustration' | 'vector'").array(),
      ),
      'keyword_safe_search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'language?': LanguageSchema,
      'license?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'commercial' | 'editorial' | 'enhanced'").array(),
      ),
      'model?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'orientation?': "'horizontal' | 'vertical'",
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 20'),
      'people_model_released?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'people_age?':
        "'infants' | 'children' | 'teenagers' | '20s' | '30s' | '40s' | '50s' | '60s' | 'older'",
      'people_ethnicity?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'people_gender?': "'male' | 'female' | 'both'",
      'people_number?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 4'),
      'region?': 'string | string.ip.v4',
      'safe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': "'newest' | 'popular' | 'relevance' | 'random'",
      'spellcheck_query?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'view?': "'minimal' | 'full'",
      'width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'width_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'width_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': BulkImageSearchRequestSchema['~standard'] },
  response: { '~standard': BulkImageSearchResultsSchema['~standard'] },
})

export const getV2CatalogCollectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 2 & number.integer <= 50'),
      'sort?': "'newest' | 'oldest'",
      'shared?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': CatalogCollectionDataListSchema['~standard'] },
})

export const postV2CatalogCollectionsHandler = defineHandler({
  json: { '~standard': CreateCatalogCollectionSchema['~standard'] },
  response: { '~standard': CatalogCollectionSchema['~standard'] },
})

export const deleteV2CatalogCollectionsCollectionIdHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string' })['~standard'] },
})

export const patchV2CatalogCollectionsCollectionIdHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string' })['~standard'] },
  json: { '~standard': UpdateCatalogCollectionSchema['~standard'] },
  response: { '~standard': CatalogCollectionSchema['~standard'] },
})

export const postV2CatalogCollectionsCollectionIdItemsHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string' })['~standard'] },
  json: { '~standard': CreateCatalogCollectionItemsSchema['~standard'] },
  response: { '~standard': CatalogCollectionSchema['~standard'] },
})

export const deleteV2CatalogCollectionsCollectionIdItemsHandler = defineHandler({
  param: { '~standard': type({ collection_id: 'string' })['~standard'] },
  json: { '~standard': RemoveCatalogCollectionItemsSchema['~standard'] },
  response: { '~standard': CatalogCollectionSchema['~standard'] },
})

export const getV2CatalogSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'sort?': "'newest' | 'oldest'",
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      'query?': 'string',
      'collection_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] <= 50')),
      ),
      'asset_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'image' | 'video' | 'audio' | 'elements' | 'editorial-image' | 'editorial-video'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': CatalogCollectionItemDataListSchema['~standard'] },
})

export const getV2ContributorsHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': ContributorProfileDataListSchema['~standard'] },
})

export const getV2ContributorsContributorIdHandler = defineHandler({
  param: { '~standard': type({ contributor_id: 'string' })['~standard'] },
  response: { '~standard': ContributorProfileSchema['~standard'] },
})

export const getV2ContributorsContributorIdCollectionsHandler = defineHandler({
  param: { '~standard': type({ contributor_id: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'sort?': "'newest' | 'last_updated' | 'item_count'" })['~standard'],
  },
  response: { '~standard': CollectionDataListSchema['~standard'] },
})

export const getV2ContributorsContributorIdCollectionsIdHandler = defineHandler({
  param: { '~standard': type({ contributor_id: 'string', id: 'string' })['~standard'] },
  response: { '~standard': CollectionSchema['~standard'] },
})

export const getV2ContributorsContributorIdCollectionsIdItemsHandler = defineHandler({
  param: { '~standard': type({ contributor_id: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'sort?': "'newest' | 'oldest'",
    })['~standard'],
  },
  response: { '~standard': CollectionItemDataListSchema['~standard'] },
})

export const postV2CvImagesHandler = defineHandler({
  json: { '~standard': ImageCreateRequestSchema['~standard'] },
  response: { '~standard': ComputerVisionImageCreateResponseSchema['~standard'] },
})

export const getV2CvKeywordsHandler = defineHandler({
  query: { '~standard': type({ asset_id: 'string | string' })['~standard'] },
  response: { '~standard': KeywordDataListSchema['~standard'] },
})

export const getV2CvSimilarImagesHandler = defineHandler({
  query: {
    '~standard': type({
      asset_id: 'string',
      'license?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'commercial' | 'editorial'").array(),
      ),
      'safe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'language?': LanguageSchema,
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'view?': "'minimal' | 'full'",
    })['~standard'],
  },
  response: { '~standard': ImageSearchResultsSchema['~standard'] },
})

export const getV2CvSimilarVideosHandler = defineHandler({
  query: {
    '~standard': type({
      asset_id: 'string',
      'license?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'commercial' | 'editorial'").array(),
      ),
      'safe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'language?': LanguageSchema,
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'view?': "'minimal' | 'full'",
    })['~standard'],
  },
  response: { '~standard': VideoSearchResultsSchema['~standard'] },
})

export const getV2EditorialCategoriesHandler = defineHandler({
  response: { '~standard': EditorialCategoryResultsSchema['~standard'] },
})

export const getV2EditorialImagesCategoriesHandler = defineHandler({
  response: { '~standard': EditorialImageCategoryResultsSchema['~standard'] },
})

export const getV2EditorialImagesLicensesHandler = defineHandler({
  query: {
    '~standard': type({
      'image_id?': 'string',
      'license?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 200'),
      'sort?': "'newest' | 'oldest'",
      'username?': 'string',
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'download_availability?': "'all' | 'downloadable' | 'non_downloadable'",
      'team_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': DownloadHistoryDataListSchema['~standard'] },
})

export const postV2EditorialImagesLicensesHandler = defineHandler({
  json: { '~standard': LicenseEditorialContentRequestSchema['~standard'] },
  response: { '~standard': LicenseEditorialContentResultsSchema['~standard'] },
})

export const getV2EditorialImagesLivefeedsHandler = defineHandler({
  query: {
    '~standard': type({
      country: 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': EditorialImageLivefeedListSchema['~standard'] },
})

export const getV2EditorialImagesLivefeedsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ country: 'string' })['~standard'] },
  response: { '~standard': EditorialImageLivefeedSchema['~standard'] },
})

export const getV2EditorialImagesLivefeedsIdItemsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ country: 'string' })['~standard'] },
  response: { '~standard': EditorialImageContentDataListSchema['~standard'] },
})

export const getV2EditorialImagesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'sort?': "'relevant' | 'newest' | 'oldest'",
      'category?': 'string',
      country: 'string',
      'supplier_code?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'date_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'date_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': EditorialSearchResultsSchema['~standard'] },
})

export const getV2EditorialImagesUpdatedHandler = defineHandler({
  query: {
    '~standard': type({
      type: "'edit' | 'addition'",
      date_updated_start: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      date_updated_end: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'date_taken_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'date_taken_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'cursor?': 'string',
      'sort?': "'newest' | 'oldest'",
      'supplier_code?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'),
          ),
        ).array(),
      ),
      country: 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 100 & number.integer <= 500'),
    })['~standard'],
  },
  response: { '~standard': EditorialUpdatedResultsSchema['~standard'] },
})

export const getV2EditorialImagesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ country: 'string' })['~standard'] },
  response: { '~standard': EditorialContentSchema['~standard'] },
})

export const postV2EditorialLicensesHandler = defineHandler({
  json: { '~standard': LicenseEditorialContentRequestSchema['~standard'] },
  response: { '~standard': LicenseEditorialContentResultsSchema['~standard'] },
})

export const getV2EditorialLivefeedsHandler = defineHandler({
  query: {
    '~standard': type({
      country: 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
    })['~standard'],
  },
  response: { '~standard': EditorialLivefeedListSchema['~standard'] },
})

export const getV2EditorialLivefeedsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ country: 'string' })['~standard'] },
  response: { '~standard': EditorialLivefeedSchema['~standard'] },
})

export const getV2EditorialLivefeedsIdItemsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ country: 'string' })['~standard'] },
  response: { '~standard': EditorialContentDataListSchema['~standard'] },
})

export const getV2EditorialSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'sort?': "'relevant' | 'newest' | 'oldest'",
      'category?': 'string',
      country: 'string',
      'supplier_code?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'date_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'date_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': EditorialSearchResultsSchema['~standard'] },
})

export const getV2EditorialUpdatedHandler = defineHandler({
  query: {
    '~standard': type({
      type: "'edit' | 'addition'",
      date_updated_start: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      date_updated_end: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'date_taken_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'date_taken_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'cursor?': 'string',
      'sort?': "'newest' | 'oldest'",
      'supplier_code?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'),
          ),
        ).array(),
      ),
      country: 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 100 & number.integer <= 500'),
    })['~standard'],
  },
  response: { '~standard': EditorialUpdatedResultsSchema['~standard'] },
})

export const getV2EditorialVideosCategoriesHandler = defineHandler({
  response: { '~standard': EditorialVideoCategoryResultsSchema['~standard'] },
})

export const getV2EditorialVideosLicensesHandler = defineHandler({
  query: {
    '~standard': type({
      'video_id?': 'string',
      'license?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 200'),
      'sort?': "'newest' | 'oldest'",
      'username?': 'string',
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'download_availability?': "'all' | 'downloadable' | 'non_downloadable'",
      'team_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': DownloadHistoryDataListSchema['~standard'] },
})

export const postV2EditorialVideosLicensesHandler = defineHandler({
  json: { '~standard': LicenseEditorialVideoContentRequestSchema['~standard'] },
  response: { '~standard': LicenseEditorialContentResultsSchema['~standard'] },
})

export const getV2EditorialVideosSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'sort?': "'relevant' | 'newest' | 'oldest'",
      'category?': 'string',
      country: 'string',
      'supplier_code?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'date_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'date_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'resolution?': "'4k' | 'high_definition' | 'standard_definition'",
      'fps?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
      'cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': EditorialVideoSearchResultsSchema['~standard'] },
})

export const getV2EditorialVideosIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ country: 'string', 'search_id?': 'string' })['~standard'] },
  response: { '~standard': EditorialVideoContentSchema['~standard'] },
})

export const getV2EditorialIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ country: 'string', 'search_id?': 'string' })['~standard'] },
  response: { '~standard': EditorialContentSchema['~standard'] },
})

export const getV2ImagesHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] <= 500')),
      ),
      'view?': "'minimal' | 'full'",
      'search_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': ImageDataListSchema['~standard'] },
})

export const postV2ImagesHandler = defineHandler({
  json: { '~standard': ImageCreateRequestSchema['~standard'] },
  response: { '~standard': ImageCreateResponseSchema['~standard'] },
})

export const getV2ImagesCategoriesHandler = defineHandler({
  query: { '~standard': type({ 'language?': LanguageSchema })['~standard'] },
  response: { '~standard': CategoryDataListSchema['~standard'] },
})

export const getV2ImagesCollectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'embed?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'share_code' | 'share_url'").array(),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
    })['~standard'],
  },
  response: { '~standard': CollectionDataListSchema['~standard'] },
})

export const postV2ImagesCollectionsHandler = defineHandler({
  json: { '~standard': CollectionCreateRequestSchema['~standard'] },
  response: { '~standard': CollectionCreateResponseSchema['~standard'] },
})

export const getV2ImagesCollectionsFeaturedHandler = defineHandler({
  query: {
    '~standard': type({
      'embed?': "'share_url'",
      'type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'photo' | 'editorial' | 'vector'").array(),
      ),
      'asset_hint?': "'1x' | '2x'",
    })['~standard'],
  },
  response: { '~standard': FeaturedCollectionDataListSchema['~standard'] },
})

export const getV2ImagesCollectionsFeaturedIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'embed?': "'share_url'", 'asset_hint?': "'1x' | '2x'" })['~standard'],
  },
  response: { '~standard': FeaturedCollectionSchema['~standard'] },
})

export const getV2ImagesCollectionsFeaturedIdItemsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
    })['~standard'],
  },
  response: { '~standard': CollectionItemDataListSchema['~standard'] },
})

export const getV2ImagesCollectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'embed?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'share_code' | 'share_url'").array(),
      ),
      'share_code?': 'string',
    })['~standard'],
  },
  response: { '~standard': CollectionSchema['~standard'] },
})

export const postV2ImagesCollectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': CollectionUpdateRequestSchema['~standard'] },
})

export const deleteV2ImagesCollectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getV2ImagesCollectionsIdItemsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
      'share_code?': 'string',
      'sort?': "'newest' | 'oldest'",
    })['~standard'],
  },
  response: { '~standard': CollectionItemDataListSchema['~standard'] },
})

export const postV2ImagesCollectionsIdItemsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': CollectionItemRequestSchema['~standard'] },
})

export const deleteV2ImagesCollectionsIdItemsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'item_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getV2ImagesLicensesHandler = defineHandler({
  query: {
    '~standard': type({
      'image_id?': type('string').and(/^[1-9]\d*$/),
      'license?': type('string').and(/^.+$/),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'sort?': "'newest' | 'oldest'",
      'username?': 'string',
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'download_availability?': "'all' | 'downloadable' | 'non_downloadable'",
      'team_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': DownloadHistoryDataListSchema['~standard'] },
})

export const postV2ImagesLicensesHandler = defineHandler({
  query: {
    '~standard': type({
      'subscription_id?': 'string',
      'format?': "'eps' | 'jpg'",
      'size?': "'small' | 'medium' | 'huge' | 'vector' | 'custom'",
      'search_id?': 'string',
    })['~standard'],
  },
  json: { '~standard': LicenseImageRequestSchema['~standard'] },
  response: { '~standard': LicenseImageResultDataListSchema['~standard'] },
})

export const postV2ImagesLicensesIdDownloadsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': RedownloadImageSchema['~standard'] },
  response: { '~standard': UrlSchema['~standard'] },
})

export const getV2ImagesRecommendationsHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'max_items?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'safe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': RecommendationDataListSchema['~standard'] },
})

export const getV2ImagesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'added_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'added_date_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'aspect_ratio_min?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number > 0'),
      'aspect_ratio_max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number > 0'),
      'aspect_ratio?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number > 0'),
      'ai_search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ai_labels_limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      'ai_industry?': "'automotive' | 'cpg' | 'finance' | 'healthcare' | 'retail' | 'technology'",
      'ai_objective?': "'awareness' | 'traffic' | 'conversions'",
      'added_date_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'category?': 'string',
      'color?': 'string',
      'contributor?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'contributor_country?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'fields?': 'string',
      'height?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'height_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'height_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'image_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'photo' | 'illustration' | 'vector'").array(),
      ),
      'keyword_safe_search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'language?': LanguageSchema,
      'license?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'commercial' | 'editorial' | 'enhanced'").array(),
      ),
      'model?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'orientation?': "'horizontal' | 'vertical'",
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      'people_model_released?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'people_age?':
        "'infants' | 'children' | 'teenagers' | '20s' | '30s' | '40s' | '50s' | '60s' | 'older'",
      'people_ethnicity?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'people_gender?': "'male' | 'female' | 'both'",
      'people_number?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 4'),
      'query?': 'string',
      'region?': 'string | string.ip.v4',
      'safe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': "'newest' | 'popular' | 'relevance' | 'random'",
      'spellcheck_query?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'view?': "'minimal' | 'full'",
      'width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'width_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'width_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ImageSearchResultsSchema['~standard'] },
})

export const getV2ImagesSearchSuggestionsHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
    })['~standard'],
  },
  response: { '~standard': SuggestionsSchema['~standard'] },
})

export const postV2ImagesSearchSuggestionsHandler = defineHandler({
  json: { '~standard': SearchEntitiesRequestSchema['~standard'] },
  response: { '~standard': SearchEntitiesResponseSchema['~standard'] },
})

export const getV2ImagesUpdatedHandler = defineHandler({
  query: {
    '~standard': type({
      'type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'addition' | 'deletion' | 'edit'").array(),
      ),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'interval?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2000'),
      'sort?': "'newest' | 'oldest'",
    })['~standard'],
  },
  response: { '~standard': UpdatedMediaDataListSchema['~standard'] },
})

export const getV2ImagesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'language?': LanguageSchema,
      'view?': "'minimal' | 'full'",
      'search_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': ImageSchema['~standard'] },
})

export const getV2ImagesIdSimilarHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').and(/^([1-9]\d*)|(U[a-zA-Z0-9]+)$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'language?': LanguageSchema,
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'view?': "'minimal' | 'full'",
    })['~standard'],
  },
  response: { '~standard': ImageSearchResultsSchema['~standard'] },
})

export const postV2OauthAccessTokenHandler = defineHandler({
  form: {
    '~standard': type({
      client_id: type('string').describe('Client ID (Consumer Key) of your application'),
      'client_secret?': type('string').describe(
        'Client Secret (Consumer Secret) of your application',
      ),
      'code?': type('string').describe(
        'Response code from the /oauth/authorize flow; required if grant_type=authorization_code',
      ),
      'expires?': type("'true' | 'false'").describe(
        'Whether or not the token expires, expiring tokens come with a refresh_token to renew the access_token',
      ),
      grant_type: type("'authorization_code' | 'client_credentials' | 'refresh_token'").describe(
        'Grant type: authorization_code generates user tokens, client_credentials generates short-lived client grants',
      ),
      'realm?': type("'customer' | 'contributor'").describe(
        "User type to be authorized (usually 'customer')",
      ),
      'refresh_token?': type('string').describe(
        'Pass this along with grant_type=refresh_token to get a fresh access token',
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      client_id: type('string').describe('Client ID (Consumer Key) of your application'),
      'client_secret?': type('string').describe(
        'Client Secret (Consumer Secret) of your application',
      ),
      'code?': type('string').describe(
        'Response code from the /oauth/authorize flow; required if grant_type=authorization_code',
      ),
      'expires?': type('boolean').describe(
        'Whether or not the token expires, expiring tokens come with a refresh_token to renew the access_token',
      ),
      grant_type: type("'authorization_code' | 'client_credentials' | 'refresh_token'").describe(
        'Grant type: authorization_code generates user tokens, client_credentials generates short-lived client grants',
      ),
      'realm?': type("'customer' | 'contributor'").describe(
        "User type to be authorized (usually 'customer')",
      ),
      'refresh_token?': type('string').describe(
        'Pass this along with grant_type=refresh_token to get a fresh access token',
      ),
    })['~standard'],
  },
  response: { '~standard': OauthAccessTokenResponseSchema['~standard'] },
})

export const getV2OauthAuthorizeHandler = defineHandler({
  query: {
    '~standard': type({
      client_id: 'string',
      'realm?': "'customer' | 'contributor'",
      redirect_uri: 'string',
      response_type: "'code'",
      'scope?': 'string',
      state: 'string',
    })['~standard'],
  },
})

export const getV2SfxHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] <= 500')),
      ),
      'view?': "'minimal' | 'full'",
      'language?': LanguageSchema,
      'library?': "'shutterstock' | 'premier' | 'premiumbeat'",
      'search_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': SFXDataListSchema['~standard'] },
})

export const getV2SfxLicensesHandler = defineHandler({
  query: {
    '~standard': type({
      'sfx_id?': type('string').and(/^[1-9]\d*$/),
      'license?': type('string').and(/^.+$/),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'sort?': "'newest' | 'oldest'",
      'username?': type('string').and(/^.+$/),
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'license_id?': type('string').and(/^.+$/),
      'download_availability?': "'all' | 'downloadable' | 'non_downloadable'",
      'team_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': DownloadHistoryDataListSchema['~standard'] },
})

export const postV2SfxLicensesHandler = defineHandler({
  json: { '~standard': LicenseSFXRequestSchema['~standard'] },
  response: { '~standard': LicenseSFXResultDataListSchema['~standard'] },
})

export const postV2SfxLicensesIdDownloadsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SfxUrlSchema['~standard'] },
})

export const getV2SfxSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'added_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'added_date_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'added_date_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'duration?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'duration_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'duration_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'query?': 'string',
      'safe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': "'popular' | 'newest' | 'relevance' | 'random' | 'oldest'",
      'view?': "'minimal' | 'full'",
      'language?': LanguageSchema,
    })['~standard'],
  },
  response: { '~standard': SFXSearchResultsSchema['~standard'] },
})

export const getV2SfxIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'language?': LanguageSchema,
      'view?': "'minimal' | 'full'",
      'library?': "'shutterstock' | 'premier' | 'premiumbeat'",
      'search_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': SFXSchema['~standard'] },
})

export const getV2TestHandler = defineHandler({
  query: { '~standard': type({ 'text?': 'string' })['~standard'] },
  response: { '~standard': TestEchoSchema['~standard'] },
})

export const getV2TestValidateHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tag?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'user-agent?': 'string' })['~standard'] },
  response: { '~standard': TestValidateSchema['~standard'] },
})

export const getV2UserHandler = defineHandler({
  response: { '~standard': UserDetailsSchema['~standard'] },
})

export const getV2UserAccessTokenHandler = defineHandler({
  response: { '~standard': AccessTokenDetailsSchema['~standard'] },
})

export const getV2UserSubscriptionsHandler = defineHandler({
  response: { '~standard': SubscriptionDataListSchema['~standard'] },
})

export const getV2VideosHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('1 <= unknown[] <= 500')),
      ),
      'view?': "'minimal' | 'full'",
      'search_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': VideoDataListSchema['~standard'] },
})

export const getV2VideosCategoriesHandler = defineHandler({
  query: { '~standard': type({ 'language?': LanguageSchema })['~standard'] },
  response: { '~standard': CategoryDataListSchema['~standard'] },
})

export const getV2VideosCollectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
      'embed?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'share_code' | 'share_url'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': CollectionDataListSchema['~standard'] },
})

export const postV2VideosCollectionsHandler = defineHandler({
  json: { '~standard': CollectionCreateRequestSchema['~standard'] },
  response: { '~standard': CollectionCreateResponseSchema['~standard'] },
})

export const getV2VideosCollectionsFeaturedHandler = defineHandler({
  query: { '~standard': type({ 'embed?': "'share_url'" })['~standard'] },
  response: { '~standard': FeaturedCollectionDataListSchema['~standard'] },
})

export const getV2VideosCollectionsFeaturedIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'embed?': "'share_url'" })['~standard'] },
  response: { '~standard': FeaturedCollectionSchema['~standard'] },
})

export const getV2VideosCollectionsFeaturedIdItemsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
    })['~standard'],
  },
  response: { '~standard': VideoCollectionItemDataListSchema['~standard'] },
})

export const getV2VideosCollectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'embed?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'share_code' | 'share_url'").array(),
      ),
      'share_code?': 'string',
    })['~standard'],
  },
  response: { '~standard': CollectionSchema['~standard'] },
})

export const postV2VideosCollectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': CollectionUpdateRequestSchema['~standard'] },
})

export const deleteV2VideosCollectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getV2VideosCollectionsIdItemsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
      'share_code?': 'string',
      'sort?': "'newest' | 'oldest'",
    })['~standard'],
  },
  response: { '~standard': CollectionItemDataListSchema['~standard'] },
})

export const postV2VideosCollectionsIdItemsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': CollectionItemRequestSchema['~standard'] },
})

export const deleteV2VideosCollectionsIdItemsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'item_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getV2VideosLicensesHandler = defineHandler({
  query: {
    '~standard': type({
      'video_id?': type('string').and(/^[1-9]\d*$/),
      'license?': type('string').and(/^.+$/),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'sort?': "'newest' | 'oldest'",
      'username?': 'string',
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'download_availability?': "'all' | 'downloadable' | 'non_downloadable'",
      'team_history?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': DownloadHistoryDataListSchema['~standard'] },
})

export const postV2VideosLicensesHandler = defineHandler({
  query: {
    '~standard': type({
      'subscription_id?': 'string',
      'size?': "'web' | 'sd' | 'hd' | '4k'",
      'search_id?': 'string',
    })['~standard'],
  },
  json: { '~standard': LicenseVideoRequestSchema['~standard'] },
  response: { '~standard': LicenseVideoResultDataListSchema['~standard'] },
})

export const postV2VideosLicensesIdDownloadsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': RedownloadVideoSchema['~standard'] },
  response: { '~standard': UrlSchema['~standard'] },
})

export const getV2VideosSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'added_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'added_date_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'added_date_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'aspect_ratio?': "'4_3' | '16_9' | 'nonstandard'",
      'category?': 'string',
      'contributor?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'contributor_country?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'duration?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'duration_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'duration_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fps?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'fps_from?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'fps_to?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'keyword_safe_search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'language?': LanguageSchema,
      'license?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'commercial' | 'editorial'").array(),
      ),
      'model?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
      'people_age?':
        "'infants' | 'children' | 'teenagers' | '20s' | '30s' | '40s' | '50s' | '60s' | 'older'",
      'people_ethnicity?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'african' | 'african_american' | 'black' | 'brazilian' | 'chinese' | 'caucasian' | 'east_asian' | 'hispanic' | 'japanese' | 'middle_eastern' | 'native_american' | 'pacific_islander' | 'south_asian' | 'southeast_asian' | 'other'",
        ).array(),
      ),
      'people_gender?': "'male' | 'female' | 'both'",
      'people_number?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 4'),
      'people_model_released?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'query?': 'string',
      'resolution?': "'4k' | 'standard_definition' | 'high_definition'",
      'safe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': "'newest' | 'popular' | 'relevance' | 'random'",
      'view?': "'minimal' | 'full'",
    })['~standard'],
  },
  response: { '~standard': VideoSearchResultsSchema['~standard'] },
})

export const getV2VideosSearchSuggestionsHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
    })['~standard'],
  },
  response: { '~standard': SuggestionsSchema['~standard'] },
})

export const getV2VideosUpdatedHandler = defineHandler({
  query: {
    '~standard': type({
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'interval?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2000'),
      'sort?': "'newest' | 'oldest'",
    })['~standard'],
  },
  response: { '~standard': UpdatedMediaDataListSchema['~standard'] },
})

export const getV2VideosIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'language?': LanguageSchema,
      'view?': "'minimal' | 'full'",
      'search_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': VideoSchema['~standard'] },
})

export const getV2VideosIdSimilarHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'language?': LanguageSchema,
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'view?': "'minimal' | 'full'",
    })['~standard'],
  },
  response: { '~standard': VideoSearchResultsSchema['~standard'] },
})
