import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ExternalUrlObjectSchema = type({
  'spotify?': type('string').describe(
    'The [Spotify URL](/documentation/web-api/#spotify-uris-and-ids) for the object.\n',
  ),
})

export type ExternalUrlObject = typeof ExternalUrlObjectSchema.infer

export const ImageObjectSchema = type({
  height: type('number.integer | null').describe('The image height in pixels.\n'),
  url: type('string').describe('The source URL of the image.\n'),
  width: type('number.integer | null').describe('The image width in pixels.\n'),
})

export type ImageObject = typeof ImageObjectSchema.infer

export const AlbumRestrictionObjectSchema = type({
  'reason?': type("'market' | 'product' | 'explicit'").describe(
    "The reason for the restriction. Albums may be restricted if the content is not available in a given market, to the user's subscription type, or when the user's account is set to not play explicit content.\nAdditional reasons may be added in the future.\n",
  ),
})

export type AlbumRestrictionObject = typeof AlbumRestrictionObjectSchema.infer

export const AlbumBaseSchema = type({
  album_type: type("'album' | 'single' | 'compilation'").describe('The type of the album.\n'),
  available_markets: type('string[]').describe(
    'The markets in which the album is available: [ISO 3166-1 alpha-2 country codes](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2). _**NOTE**: an album is considered available in a market when at least 1 of its tracks is available in that market._\n',
  ),
  external_urls: ExternalUrlObjectSchema.describe('Known external URLs for this album.\n'),
  href: type('string').describe(
    'A link to the Web API endpoint providing full details of the album.\n',
  ),
  id: type('string').describe(
    'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the album.\n',
  ),
  images: type(ImageObjectSchema)
    .array()
    .describe('The cover art for the album in various sizes, widest first.\n'),
  name: type('string').describe(
    'The name of the album. In case of an album takedown, the value may be an empty string.\n',
  ),
  release_date: type('string').describe('The date the album was first released.\n'),
  release_date_precision: type("'year' | 'month' | 'day'").describe(
    'The precision with which `release_date` value is known.\n',
  ),
  'restrictions?': AlbumRestrictionObjectSchema.describe(
    'Included in the response when a content restriction is applied.\n',
  ),
  total_tracks: type('number.integer').describe('The number of tracks in the album.'),
  type: type("'album'").describe('The object type.\n'),
  uri: type('string').describe(
    'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the album.\n',
  ),
})

export type AlbumBase = typeof AlbumBaseSchema.infer

export const SimplifiedArtistObjectSchema = type({
  'external_urls?': ExternalUrlObjectSchema.describe('Known external URLs for this artist.\n'),
  'href?': type('string').describe(
    'A link to the Web API endpoint providing full details of the artist.\n',
  ),
  'id?': type('string').describe(
    'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the artist.\n',
  ),
  'name?': type('string').describe('The name of the artist.\n'),
  'type?': type("'artist'").describe('The object type.\n'),
  'uri?': type('string').describe(
    'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the artist.\n',
  ),
})

export type SimplifiedArtistObject = typeof SimplifiedArtistObjectSchema.infer

export const CopyrightObjectSchema = type({
  'text?': type('string').describe('The copyright text for this content.\n'),
  'type?': type('string').describe(
    'The type of copyright: `C` = the copyright, `P` = the sound recording (performance) copyright.\n',
  ),
})

export type CopyrightObject = typeof CopyrightObjectSchema.infer

export const ExternalIdObjectSchema = type({
  'ean?': type('string').describe(
    '[International Article Number](http://en.wikipedia.org/wiki/International_Article_Number_%28EAN%29)\n',
  ),
  'isrc?': type('string').describe(
    '[International Standard Recording Code](http://en.wikipedia.org/wiki/International_Standard_Recording_Code)\n',
  ),
  'upc?': type('string').describe(
    '[Universal Product Code](http://en.wikipedia.org/wiki/Universal_Product_Code)\n',
  ),
})

export type ExternalIdObject = typeof ExternalIdObjectSchema.infer

export const PagingObjectSchema = type({
  href: type('string').describe(
    'A link to the Web API endpoint returning the full result of the request\n',
  ),
  limit: type('number.integer').describe(
    'The maximum number of items in the response (as set in the query or by default).\n',
  ),
  next: type('string | null').describe('URL to the next page of items. ( `null` if none)\n'),
  offset: type('number.integer').describe(
    'The offset of the items returned (as set in the query or by default)\n',
  ),
  previous: type('string | null').describe(
    'URL to the previous page of items. ( `null` if none)\n',
  ),
  total: type('number.integer').describe('The total number of items available to return.\n'),
  items: 'unknown',
})

export type PagingObject = typeof PagingObjectSchema.infer

export const LinkedTrackObjectSchema = type({
  'external_urls?': ExternalUrlObjectSchema.describe('Known external URLs for this track.\n'),
  'href?': type('string').describe(
    'A link to the Web API endpoint providing full details of the track.\n',
  ),
  'id?': type('string').describe(
    'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the track.\n',
  ),
  'type?': type('string').describe('The object type: "track".\n'),
  'uri?': type('string').describe(
    'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the track.\n',
  ),
})

export type LinkedTrackObject = typeof LinkedTrackObjectSchema.infer

export const TrackRestrictionObjectSchema = type({
  'reason?': type('string').describe(
    "The reason for the restriction. Supported values:\n- `market` - The content item is not available in the given market.\n- `product` - The content item is not available for the user's subscription type.\n- `explicit` - The content item is explicit and the user's account is set to not play explicit content.\n\nAdditional reasons may be added in the future.\n**Note**: If you use this field, make sure that your application safely handles unknown values.\n",
  ),
})

export type TrackRestrictionObject = typeof TrackRestrictionObjectSchema.infer

export const SimplifiedTrackObjectSchema = type({
  'artists?': type(SimplifiedArtistObjectSchema)
    .array()
    .describe(
      'The artists who performed the track. Each artist object includes a link in `href` to more detailed information about the artist.',
    ),
  'available_markets?': type('string[]').describe(
    'A list of the countries in which the track can be played, identified by their [ISO 3166-1 alpha-2](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.\n',
  ),
  'disc_number?': type('number.integer').describe(
    'The disc number (usually `1` unless the album consists of more than one disc).',
  ),
  'duration_ms?': type('number.integer').describe('The track length in milliseconds.'),
  'explicit?': type('boolean').describe(
    'Whether or not the track has explicit lyrics ( `true` = yes it does; `false` = no it does not OR unknown).',
  ),
  'external_urls?': ExternalUrlObjectSchema.describe('External URLs for this track.\n'),
  'href?': type('string').describe(
    'A link to the Web API endpoint providing full details of the track.',
  ),
  'id?': type('string').describe(
    'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the track.\n',
  ),
  'is_local?': type('boolean').describe('Whether or not the track is from a local file.\n'),
  'is_playable?': type('boolean').describe(
    'Part of the response when [Track Relinking](/documentation/general/guides/track-relinking-guide/) is applied. If `true`, the track is playable in the given market. Otherwise `false`.\n',
  ),
  'linked_from?': LinkedTrackObjectSchema.describe(
    'Part of the response when [Track Relinking](/documentation/general/guides/track-relinking-guide/) is applied and is only part of the response if the track linking, in fact, exists. The requested track has been replaced with a different track. The track in the `linked_from` object contains information about the originally requested track.',
  ),
  'name?': type('string').describe('The name of the track.'),
  'preview_url?': type('string').describe(
    'A URL to a 30 second preview (MP3 format) of the track.\n',
  ),
  'restrictions?': TrackRestrictionObjectSchema.describe(
    'Included in the response when a content restriction is applied.\n',
  ),
  'track_number?': type('number.integer').describe(
    'The number of the track. If an album has several discs, the track number is the number on the specified disc.\n',
  ),
  'type?': type('string').describe('The object type: "track".\n'),
  'uri?': type('string').describe(
    'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the track.\n',
  ),
})

export type SimplifiedTrackObject = typeof SimplifiedTrackObjectSchema.infer

export const PagingSimplifiedTrackObjectSchema = type(PagingObjectSchema).and(
  type({ 'items?': type(SimplifiedTrackObjectSchema).array() }),
)

export type PagingSimplifiedTrackObject = typeof PagingSimplifiedTrackObjectSchema.infer

export const AlbumObjectSchema = type(AlbumBaseSchema).and(
  type({
    'artists?': type(SimplifiedArtistObjectSchema)
      .array()
      .describe(
        'The artists of the album. Each artist object includes a link in `href` to more detailed information about the artist.\n',
      ),
    'copyrights?': type(CopyrightObjectSchema)
      .array()
      .describe('The copyright statements of the album.'),
    'external_ids?': ExternalIdObjectSchema.describe('Known external IDs for the album.\n'),
    'genres?': type('string[]').describe(
      'A list of the genres used to classify the album. (If not yet classified, the array is empty.)',
    ),
    'label?': type('string').describe('The label for the album.'),
    'popularity?': type('number.integer').describe(
      "The popularity of the album, with 100 being the most popular. The popularity is calculated from the popularity of the album's individual tracks.",
    ),
    'tracks?': PagingSimplifiedTrackObjectSchema.describe('The tracks of the album.\n'),
  }),
)

export type AlbumObject = typeof AlbumObjectSchema.infer

export const FollowersObjectSchema = type({
  'href?': type('string | null').describe(
    'This will always be set to null, as the Web API does not support it at the moment.\n',
  ),
  'total?': type('number.integer').describe('The total number of followers.\n'),
})

export type FollowersObject = typeof FollowersObjectSchema.infer

export const ArtistObjectSchema = type({
  'external_urls?': ExternalUrlObjectSchema.describe('Known external URLs for this artist.\n'),
  'followers?': FollowersObjectSchema.describe('Information about the followers of the artist.\n'),
  'genres?': type('string[]').describe(
    'A list of the genres the artist is associated with. If not yet classified, the array is empty.\n',
  ),
  'href?': type('string').describe(
    'A link to the Web API endpoint providing full details of the artist.\n',
  ),
  'id?': type('string').describe(
    'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the artist.\n',
  ),
  'images?': type(ImageObjectSchema)
    .array()
    .describe('Images of the artist in various sizes, widest first.\n'),
  'name?': type('string').describe('The name of the artist.\n'),
  'popularity?': type('number.integer').describe(
    "The popularity of the artist. The value will be between 0 and 100, with 100 being the most popular. The artist's popularity is calculated from the popularity of all the artist's tracks.\n",
  ),
  'type?': type("'artist'").describe('The object type.\n'),
  'uri?': type('string').describe(
    'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the artist.\n',
  ),
})

export type ArtistObject = typeof ArtistObjectSchema.infer

export const TimeIntervalObjectSchema = type({
  'confidence?': type('number >= 0 & number <= 1').describe(
    'The confidence, from 0.0 to 1.0, of the reliability of the interval.',
  ),
  'duration?': type('number').describe('The duration (in seconds) of the time interval.'),
  'start?': type('number').describe('The starting point (in seconds) of the time interval.'),
})

export type TimeIntervalObject = typeof TimeIntervalObjectSchema.infer

export const TimeSignatureSchema = type('number.integer >= 3 & number.integer <= 7').describe(
  'An estimated time signature. The time signature (meter) is a notational convention to specify how many beats are in each bar (or measure). The time signature ranges from 3 to 7 indicating time signatures of "3/4", to "7/4".',
)

export type TimeSignature = typeof TimeSignatureSchema.infer

export const SectionObjectSchema = type({
  'confidence?': type('number >= 0 & number <= 1').describe(
    'The confidence, from 0.0 to 1.0, of the reliability of the section\'s "designation".',
  ),
  'duration?': type('number').describe('The duration (in seconds) of the section.'),
  'key?': type('number.integer').describe(
    'The estimated overall key of the section. The values in this field ranging from 0 to 11 mapping to pitches using standard Pitch Class notation (E.g. 0 = C, 1 = C♯/D♭, 2 = D, and so on). If no key was detected, the value is -1.',
  ),
  'key_confidence?': type('number >= 0 & number <= 1').describe(
    'The confidence, from 0.0 to 1.0, of the reliability of the key. Songs with many key changes may correspond to low values in this field.',
  ),
  'loudness?': type('number').describe(
    'The overall loudness of the section in decibels (dB). Loudness values are useful for comparing relative loudness of sections within tracks.',
  ),
  'mode?': type('-1 | 0 | 1').describe(
    'Indicates the modality (major or minor) of a section, the type of scale from which its melodic content is derived. This field will contain a 0 for "minor", a 1 for "major", or a -1 for no result. Note that the major key (e.g. C major) could more likely be confused with the minor key at 3 semitones lower (e.g. A minor) as both keys carry the same pitches.',
  ),
  'mode_confidence?': type('number >= 0 & number <= 1').describe(
    'The confidence, from 0.0 to 1.0, of the reliability of the `mode`.',
  ),
  'start?': type('number').describe('The starting point (in seconds) of the section.'),
  'tempo?': type('number').describe(
    'The overall estimated tempo of the section in beats per minute (BPM). In musical terminology, tempo is the speed or pace of a given piece and derives directly from the average beat duration.',
  ),
  'tempo_confidence?': type('number >= 0 & number <= 1').describe(
    "The confidence, from 0.0 to 1.0, of the reliability of the tempo. Some tracks contain tempo changes or sounds which don't contain tempo (like pure speech) which would correspond to a low value in this field.",
  ),
  'time_signature?': TimeSignatureSchema,
  'time_signature_confidence?': type('number >= 0 & number <= 1').describe(
    'The confidence, from 0.0 to 1.0, of the reliability of the `time_signature`. Sections with time signature changes may correspond to low values in this field.',
  ),
})

export type SectionObject = typeof SectionObjectSchema.infer

export const SegmentObjectSchema = type({
  'confidence?': type('number >= 0 & number <= 1').describe(
    'The confidence, from 0.0 to 1.0, of the reliability of the segmentation. Segments of the song which are difficult to logically segment (e.g: noise) may correspond to low values in this field.\n',
  ),
  'duration?': type('number').describe('The duration (in seconds) of the segment.'),
  'loudness_end?': type('number').describe(
    'The offset loudness of the segment in decibels (dB). This value should be equivalent to the loudness_start of the following segment.',
  ),
  'loudness_max?': type('number').describe(
    'The peak loudness of the segment in decibels (dB). Combined with `loudness_start` and `loudness_max_time`, these components can be used to describe the "attack" of the segment.',
  ),
  'loudness_max_time?': type('number').describe(
    'The segment-relative offset of the segment peak loudness in seconds. Combined with `loudness_start` and `loudness_max`, these components can be used to desctibe the "attack" of the segment.',
  ),
  'loudness_start?': type('number').describe(
    'The onset loudness of the segment in decibels (dB). Combined with `loudness_max` and `loudness_max_time`, these components can be used to describe the "attack" of the segment.',
  ),
  'pitches?': type('number >= 0 & number <= 1')
    .array()
    .describe(
      'Pitch content is given by a “chroma” vector, corresponding to the 12 pitch classes C, C#, D to B, with values ranging from 0 to 1 that describe the relative dominance of every pitch in the chromatic scale. For example a C Major chord would likely be represented by large values of C, E and G (i.e. classes 0, 4, and 7).\n\nVectors are normalized to 1 by their strongest dimension, therefore noisy sounds are likely represented by values that are all close to 1, while pure tones are described by one value at 1 (the pitch) and others near 0.\nAs can be seen below, the 12 vector indices are a combination of low-power spectrum values at their respective pitch frequencies.\n![pitch vector](https://developer.spotify.com/assets/audio/Pitch_vector.png)\n',
    ),
  'start?': type('number').describe('The starting point (in seconds) of the segment.'),
  'timbre?': type('number[]').describe(
    'Timbre is the quality of a musical note or sound that distinguishes different types of musical instruments, or voices. It is a complex notion also referred to as sound color, texture, or tone quality, and is derived from the shape of a segment’s spectro-temporal surface, independently of pitch and loudness. The timbre feature is a vector that includes 12 unbounded values roughly centered around 0. Those values are high level abstractions of the spectral surface, ordered by degree of importance.\n\nFor completeness however, the first dimension represents the average loudness of the segment; second emphasizes brightness; third is more closely correlated to the flatness of a sound; fourth to sounds with a stronger attack; etc. See an image below representing the 12 basis functions (i.e. template segments).\n![timbre basis functions](https://developer.spotify.com/assets/audio/Timbre_basis_functions.png)\n\nThe actual timbre of the segment is best described as a linear combination of these 12 basis functions weighted by the coefficient values: timbre = c1 x b1 + c2 x b2 + ... + c12 x b12, where c1 to c12 represent the 12 coefficients and b1 to b12 the 12 basis functions as displayed below. Timbre vectors are best used in comparison with each other.\n',
  ),
})

export type SegmentObject = typeof SegmentObjectSchema.infer

export const KeySchema = type('number.integer >= -1 & number.integer <= 11').describe(
  'The key the track is in. Integers map to pitches using standard [Pitch Class notation](https://en.wikipedia.org/wiki/Pitch_class). E.g. 0 = C, 1 = C♯/D♭, 2 = D, and so on. If no key was detected, the value is -1.\n',
)

export type Key = typeof KeySchema.infer

export const LoudnessSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .describe(
    'The overall loudness of a track in decibels (dB). Loudness values are averaged across the entire track and are useful for comparing relative loudness of tracks. Loudness is the quality of a sound that is the primary psychological correlate of physical strength (amplitude). Values typically range between -60 and 0 db.\n',
  )

export type Loudness = typeof LoudnessSchema.infer

export const ModeSchema = type('number.integer').describe(
  'Mode indicates the modality (major or minor) of a track, the type of scale from which its melodic content is derived. Major is represented by 1 and minor is 0.\n',
)

export type Mode = typeof ModeSchema.infer

export const TempoSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)
  .describe(
    'The overall estimated tempo of a track in beats per minute (BPM). In musical terminology, tempo is the speed or pace of a given piece and derives directly from the average beat duration.\n',
  )

export type Tempo = typeof TempoSchema.infer

export const AudioAnalysisObjectSchema = type({
  'bars?': type(TimeIntervalObjectSchema)
    .array()
    .describe(
      'The time intervals of the bars throughout the track. A bar (or measure) is a segment of time defined as a given number of beats.',
    ),
  'beats?': type(TimeIntervalObjectSchema)
    .array()
    .describe(
      'The time intervals of beats throughout the track. A beat is the basic time unit of a piece of music; for example, each tick of a metronome. Beats are typically multiples of tatums.',
    ),
  'meta?': type({
    'analysis_time?': type('number').describe('The amount of time taken to analyze this track.'),
    'analyzer_version?': type('string').describe(
      'The version of the Analyzer used to analyze this track.',
    ),
    'detailed_status?': type('string').describe(
      'A detailed status code for this track. If analysis data is missing, this code may explain why.',
    ),
    'input_process?': type('string').describe("The method used to read the track's audio data."),
    'platform?': type('string').describe("The platform used to read the track's audio data."),
    'status_code?': type('number.integer').describe(
      'The return code of the analyzer process. 0 if successful, 1 if any errors occurred.',
    ),
    'timestamp?': type('number.integer').describe(
      'The Unix timestamp (in seconds) at which this track was analyzed.',
    ),
  }),
  'sections?': type(SectionObjectSchema)
    .array()
    .describe(
      'Sections are defined by large variations in rhythm or timbre, e.g. chorus, verse, bridge, guitar solo, etc. Each section contains its own descriptions of tempo, key, mode, time_signature, and loudness.',
    ),
  'segments?': type(SegmentObjectSchema)
    .array()
    .describe('Each segment contains a roughly conisistent sound throughout its duration.'),
  'tatums?': type(TimeIntervalObjectSchema)
    .array()
    .describe(
      'A tatum represents the lowest regular pulse train that a listener intuitively infers from the timing of perceived musical events (segments).',
    ),
  'track?': type({
    'analysis_channels?': type('number.integer').describe(
      'The number of channels used for analysis. If 1, all channels are summed together to mono before analysis.',
    ),
    'analysis_sample_rate?': type('number.integer').describe(
      'The sample rate used to decode and analyze this track. May differ from the actual sample rate of this track available on Spotify.',
    ),
    'code_version?': type('number').describe(
      'A version number for the Echo Nest Musical Fingerprint format used in the codestring field.',
    ),
    'codestring?': type('string').describe(
      'An [Echo Nest Musical Fingerprint (ENMFP)](https://academiccommons.columbia.edu/doi/10.7916/D8Q248M4) codestring for this track.',
    ),
    'duration?': type('number').describe('Length of the track in seconds.'),
    'echoprint_version?': type('number').describe(
      'A version number for the EchoPrint format used in the echoprintstring field.',
    ),
    'echoprintstring?': type('string').describe(
      'An [EchoPrint](https://github.com/spotify/echoprint-codegen) codestring for this track.',
    ),
    'end_of_fade_in?': type('number').describe(
      "The time, in seconds, at which the track's fade-in period ends. If the track has no fade-in, this will be 0.0.",
    ),
    'key?': KeySchema,
    'key_confidence?': type('number >= 0 & number <= 1').describe(
      'The confidence, from 0.0 to 1.0, of the reliability of the `key`.',
    ),
    'loudness?': LoudnessSchema,
    'mode?': ModeSchema,
    'mode_confidence?': type('number >= 0 & number <= 1').describe(
      'The confidence, from 0.0 to 1.0, of the reliability of the `mode`.',
    ),
    'num_samples?': type('number.integer').describe(
      'The exact number of audio samples analyzed from this track. See also `analysis_sample_rate`.',
    ),
    'offset_seconds?': type('number.integer').describe(
      'An offset to the start of the region of the track that was analyzed. (As the entire track is analyzed, this should always be 0.)',
    ),
    'rhythm_version?': type('number').describe(
      'A version number for the Rhythmstring used in the rhythmstring field.',
    ),
    'rhythmstring?': type('string').describe(
      'A Rhythmstring for this track. The format of this string is similar to the Synchstring.',
    ),
    'sample_md5?': type('string').describe('This field will always contain the empty string.'),
    'start_of_fade_out?': type('number').describe(
      "The time, in seconds, at which the track's fade-out period starts. If the track has no fade-out, this should match the track's length.",
    ),
    'synch_version?': type('number').describe(
      'A version number for the Synchstring used in the synchstring field.',
    ),
    'synchstring?': type('string').describe(
      'A [Synchstring](https://github.com/echonest/synchdata) for this track.',
    ),
    'tempo?': TempoSchema,
    'tempo_confidence?': type('number >= 0 & number <= 1').describe(
      'The confidence, from 0.0 to 1.0, of the reliability of the `tempo`.',
    ),
    'time_signature?': TimeSignatureSchema,
    'time_signature_confidence?': type('number >= 0 & number <= 1').describe(
      'The confidence, from 0.0 to 1.0, of the reliability of the `time_signature`.',
    ),
    'window_seconds?': type('number.integer').describe(
      'The length of the region of the track was analyzed, if a subset of the track was analyzed. (As the entire track is analyzed, this should always be 0.)',
    ),
  }),
})

export type AudioAnalysisObject = typeof AudioAnalysisObjectSchema.infer

export const AudioFeaturesObjectSchema = type({
  'acousticness?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(1)
    .describe(
      'A confidence measure from 0.0 to 1.0 of whether the track is acoustic. 1.0 represents high confidence the track is acoustic.\n',
    ),
  'analysis_url?': type('string').describe(
    'A URL to access the full audio analysis of this track. An access token is required to access this data.\n',
  ),
  'danceability?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Danceability describes how suitable a track is for dancing based on a combination of musical elements including tempo, rhythm stability, beat strength, and overall regularity. A value of 0.0 is least danceable and 1.0 is most danceable.\n',
    ),
  'duration_ms?': type('number.integer').describe('The duration of the track in milliseconds.\n'),
  'energy?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Energy is a measure from 0.0 to 1.0 and represents a perceptual measure of intensity and activity. Typically, energetic tracks feel fast, loud, and noisy. For example, death metal has high energy, while a Bach prelude scores low on the scale. Perceptual features contributing to this attribute include dynamic range, perceived loudness, timbre, onset rate, and general entropy.\n',
    ),
  'id?': type('string').describe('The Spotify ID for the track.\n'),
  'instrumentalness?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Predicts whether a track contains no vocals. "Ooh" and "aah" sounds are treated as instrumental in this context. Rap or spoken word tracks are clearly "vocal". The closer the instrumentalness value is to 1.0, the greater likelihood the track contains no vocal content. Values above 0.5 are intended to represent instrumental tracks, but confidence is higher as the value approaches 1.0.\n',
    ),
  'key?': KeySchema,
  'liveness?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Detects the presence of an audience in the recording. Higher liveness values represent an increased probability that the track was performed live. A value above 0.8 provides strong likelihood that the track is live.\n',
    ),
  'loudness?': LoudnessSchema,
  'mode?': ModeSchema,
  'speechiness?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Speechiness detects the presence of spoken words in a track. The more exclusively speech-like the recording (e.g. talk show, audio book, poetry), the closer to 1.0 the attribute value. Values above 0.66 describe tracks that are probably made entirely of spoken words. Values between 0.33 and 0.66 describe tracks that may contain both music and speech, either in sections or layered, including such cases as rap music. Values below 0.33 most likely represent music and other non-speech-like tracks.\n',
    ),
  'tempo?': TempoSchema,
  'time_signature?': TimeSignatureSchema,
  'track_href?': type('string').describe(
    'A link to the Web API endpoint providing full details of the track.\n',
  ),
  'type?': type("'audio_features'").describe('The object type.\n'),
  'uri?': type('string').describe('The Spotify URI for the track.\n'),
  'valence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .atLeast(0)
    .atMost(1)
    .describe(
      'A measure from 0.0 to 1.0 describing the musical positiveness conveyed by a track. Tracks with high valence sound more positive (e.g. happy, cheerful, euphoric), while tracks with low valence sound more negative (e.g. sad, depressed, angry).\n',
    ),
})

export type AudioFeaturesObject = typeof AudioFeaturesObjectSchema.infer

export const AuthorObjectSchema = type({
  'name?': type('string').describe('The name of the author.\n'),
})

export type AuthorObject = typeof AuthorObjectSchema.infer

export const NarratorObjectSchema = type({
  'name?': type('string').describe('The name of the Narrator.\n'),
})

export type NarratorObject = typeof NarratorObjectSchema.infer

export const AudiobookBaseSchema = type({
  authors: type(AuthorObjectSchema).array().describe('The author(s) for the audiobook.\n'),
  available_markets: type('string[]').describe(
    'A list of the countries in which the audiobook can be played, identified by their [ISO 3166-1 alpha-2](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.\n',
  ),
  copyrights: type(CopyrightObjectSchema)
    .array()
    .describe('The copyright statements of the audiobook.\n'),
  description: type('string').describe(
    'A description of the audiobook. HTML tags are stripped away from this field, use `html_description` field in case HTML tags are needed.\n',
  ),
  'edition?': type('string').describe('The edition of the audiobook.\n'),
  explicit: type('boolean').describe(
    'Whether or not the audiobook has explicit content (true = yes it does; false = no it does not OR unknown).\n',
  ),
  external_urls: ExternalUrlObjectSchema.describe('External URLs for this audiobook.\n'),
  href: type('string').describe(
    'A link to the Web API endpoint providing full details of the audiobook.\n',
  ),
  html_description: type('string').describe(
    'A description of the audiobook. This field may contain HTML tags.\n',
  ),
  id: type('string').describe(
    'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the audiobook.\n',
  ),
  images: type(ImageObjectSchema)
    .array()
    .describe('The cover art for the audiobook in various sizes, widest first.\n'),
  languages: type('string[]').describe(
    'A list of the languages used in the audiobook, identified by their [ISO 639](https://en.wikipedia.org/wiki/ISO_639) code.\n',
  ),
  media_type: type('string').describe('The media type of the audiobook.\n'),
  name: type('string').describe('The name of the audiobook.\n'),
  narrators: type(NarratorObjectSchema).array().describe('The narrator(s) for the audiobook.\n'),
  publisher: type('string').describe('The publisher of the audiobook.\n'),
  total_chapters: type('number.integer').describe('The number of chapters in this audiobook.\n'),
  type: type("'audiobook'").describe('The object type.\n'),
  uri: type('string').describe(
    'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the audiobook.\n',
  ),
})

export type AudiobookBase = typeof AudiobookBaseSchema.infer

export const ChapterRestrictionObjectSchema = type({
  'reason?': type('string').describe(
    "The reason for the restriction. Supported values:\n- `market` - The content item is not available in the given market.\n- `product` - The content item is not available for the user's subscription type.\n- `explicit` - The content item is explicit and the user's account is set to not play explicit content.\n- `payment_required` - Payment is required to play the content item.\n\nAdditional reasons may be added in the future.\n**Note**: If you use this field, make sure that your application safely handles unknown values.\n",
  ),
})

export type ChapterRestrictionObject = typeof ChapterRestrictionObjectSchema.infer

export const ResumePointObjectSchema = type({
  'fully_played?': type('boolean').describe(
    'Whether or not the episode has been fully played by the user.\n',
  ),
  'resume_position_ms?': type('number.integer').describe(
    "The user's most recent position in the episode in milliseconds.\n",
  ),
})

export type ResumePointObject = typeof ResumePointObjectSchema.infer

export const ChapterBaseSchema = type({
  audio_preview_url: type('string').describe(
    'A URL to a 30 second preview (MP3 format) of the episode. `null` if not available.\n',
  ),
  'available_markets?': type('string[]').describe(
    'A list of the countries in which the chapter can be played, identified by their [ISO 3166-1 alpha-2](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.\n',
  ),
  chapter_number: type('number.integer').describe('The number of the chapter\n'),
  description: type('string').describe(
    'A description of the episode. HTML tags are stripped away from this field, use `html_description` field in case HTML tags are needed.\n',
  ),
  duration_ms: type('number.integer').describe('The episode length in milliseconds.\n'),
  explicit: type('boolean').describe(
    'Whether or not the episode has explicit content (true = yes it does; false = no it does not OR unknown).\n',
  ),
  external_urls: ExternalUrlObjectSchema.describe('External URLs for this episode.\n'),
  href: type('string').describe(
    'A link to the Web API endpoint providing full details of the episode.\n',
  ),
  html_description: type('string').describe(
    'A description of the episode. This field may contain HTML tags.\n',
  ),
  id: type('string').describe(
    'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the episode.\n',
  ),
  images: type(ImageObjectSchema)
    .array()
    .describe('The cover art for the episode in various sizes, widest first.\n'),
  is_playable: type('boolean').describe(
    'True if the episode is playable in the given market. Otherwise false.\n',
  ),
  languages: type('string[]').describe(
    'A list of the languages used in the episode, identified by their [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639) code.\n',
  ),
  name: type('string').describe('The name of the episode.\n'),
  release_date: type('string').describe(
    'The date the episode was first released, for example `"1981-12-15"`. Depending on the precision, it might be shown as `"1981"` or `"1981-12"`.\n',
  ),
  release_date_precision: type("'year' | 'month' | 'day'").describe(
    'The precision with which `release_date` value is known.\n',
  ),
  'restrictions?': ChapterRestrictionObjectSchema.describe(
    'Included in the response when a content restriction is applied.\n',
  ),
  resume_point: ResumePointObjectSchema.describe(
    "The user's most recent position in the episode. Set if the supplied access token is a user token and has the scope 'user-read-playback-position'.\n",
  ),
  type: type("'episode'").describe('The object type.\n'),
  uri: type('string').describe(
    'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the episode.\n',
  ),
})

export type ChapterBase = typeof ChapterBaseSchema.infer

export const SimplifiedChapterObjectSchema = ChapterBaseSchema

export type SimplifiedChapterObject = typeof SimplifiedChapterObjectSchema.infer

export const PagingSimplifiedChapterObjectSchema = type(PagingObjectSchema).and(
  type({ 'items?': type(SimplifiedChapterObjectSchema).array() }),
)

export type PagingSimplifiedChapterObject = typeof PagingSimplifiedChapterObjectSchema.infer

export const AudiobookObjectSchema = type(AudiobookBaseSchema).and(
  type({
    chapters: PagingSimplifiedChapterObjectSchema.describe('The chapters of the audiobook.\n'),
  }),
)

export type AudiobookObject = typeof AudiobookObjectSchema.infer

export const CategoryObjectSchema = type({
  href: type('string').describe(
    'A link to the Web API endpoint returning full details of the category.\n',
  ),
  icons: type(ImageObjectSchema).array().describe('The category icon, in various sizes.\n'),
  id: type('string').describe(
    'The [Spotify category ID](/documentation/web-api/#spotify-uris-and-ids) of the category.\n',
  ),
  name: type('string').describe('The name of the category.\n'),
})

export type CategoryObject = typeof CategoryObjectSchema.infer

export const SimplifiedAudiobookObjectSchema = AudiobookBaseSchema

export type SimplifiedAudiobookObject = typeof SimplifiedAudiobookObjectSchema.infer

export const ChapterObjectSchema = type(ChapterBaseSchema).and(
  type({
    audiobook: SimplifiedAudiobookObjectSchema.describe(
      'The audiobook for which the chapter belongs.\n',
    ),
  }),
)

export type ChapterObject = typeof ChapterObjectSchema.infer

export const ContextObjectSchema = type({
  'external_urls?': ExternalUrlObjectSchema.describe('External URLs for this context.'),
  'href?': type('string').describe(
    'A link to the Web API endpoint providing full details of the track.',
  ),
  'type?': type('string').describe(
    'The object type, e.g. "artist", "playlist", "album", "show".\n',
  ),
  'uri?': type('string').describe(
    'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the context.\n',
  ),
})

export type ContextObject = typeof ContextObjectSchema.infer

export const DisallowsObjectSchema = type({
  'interrupting_playback?': type('boolean').describe('Interrupting playback. Optional field.'),
  'pausing?': type('boolean').describe('Pausing. Optional field.'),
  'resuming?': type('boolean').describe('Resuming. Optional field.'),
  'seeking?': type('boolean').describe('Seeking playback location. Optional field.'),
  'skipping_next?': type('boolean').describe('Skipping to the next context. Optional field.'),
  'skipping_prev?': type('boolean').describe('Skipping to the previous context. Optional field.'),
  'toggling_repeat_context?': type('boolean').describe(
    'Toggling repeat context flag. Optional field.',
  ),
  'toggling_repeat_track?': type('boolean').describe('Toggling repeat track flag. Optional field.'),
  'toggling_shuffle?': type('boolean').describe('Toggling shuffle flag. Optional field.'),
  'transferring_playback?': type('boolean').describe(
    'Transfering playback between devices. Optional field.',
  ),
})

export type DisallowsObject = typeof DisallowsObjectSchema.infer

export const DeviceObjectSchema = type({
  'id?': type('string | null').describe('The device ID.'),
  'is_active?': type('boolean').describe('If this device is the currently active device.'),
  'is_private_session?': type('boolean').describe(
    'If this device is currently in a private session.',
  ),
  'is_restricted?': type('boolean').describe(
    'Whether controlling this device is restricted. At present if this is "true" then no Web API commands will be accepted by this device.',
  ),
  'name?': type('string').describe(
    'A human-readable name for the device. Some devices have a name that the user can configure (e.g. \\"Loudest speaker\\") and some devices have a generic name associated with the manufacturer or device model.',
  ),
  'type?': type('string').describe('Device type, such as "computer", "smartphone" or "speaker".'),
  'volume_percent?': type('number.integer >= 0 & number.integer <= 100 | null').describe(
    'The current volume in percent.',
  ),
})

export type DeviceObject = typeof DeviceObjectSchema.infer

export const SimplifiedAlbumObjectSchema = type(AlbumBaseSchema).and(
  type({
    'album_group?': type("'album' | 'single' | 'compilation' | 'appears_on'").describe(
      "The field is present when getting an artist's albums. Compare to album_type this field represents relationship between the artist and the album.\n",
    ),
    artists: type(SimplifiedArtistObjectSchema)
      .array()
      .describe(
        'The artists of the album. Each artist object includes a link in `href` to more detailed information about the artist.\n',
      ),
  }),
)

export type SimplifiedAlbumObject = typeof SimplifiedAlbumObjectSchema.infer

export const TrackObjectSchema = type({
  'album?': SimplifiedAlbumObjectSchema.describe(
    'The album on which the track appears. The album object includes a link in `href` to full information about the album.\n',
  ),
  'artists?': type(ArtistObjectSchema)
    .array()
    .describe(
      'The artists who performed the track. Each artist object includes a link in `href` to more detailed information about the artist.\n',
    ),
  'available_markets?': type('string[]').describe(
    'A list of the countries in which the track can be played, identified by their [ISO 3166-1 alpha-2](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.\n',
  ),
  'disc_number?': type('number.integer').describe(
    'The disc number (usually `1` unless the album consists of more than one disc).\n',
  ),
  'duration_ms?': type('number.integer').describe('The track length in milliseconds.\n'),
  'explicit?': type('boolean').describe(
    'Whether or not the track has explicit lyrics ( `true` = yes it does; `false` = no it does not OR unknown).\n',
  ),
  'external_ids?': ExternalIdObjectSchema.describe('Known external IDs for the track.\n'),
  'external_urls?': ExternalUrlObjectSchema.describe('Known external URLs for this track.\n'),
  'href?': type('string').describe(
    'A link to the Web API endpoint providing full details of the track.\n',
  ),
  'id?': type('string').describe(
    'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the track.\n',
  ),
  'is_local?': type('boolean').describe('Whether or not the track is from a local file.\n'),
  'is_playable?': type('boolean').describe(
    'Part of the response when [Track Relinking](/documentation/general/guides/track-relinking-guide/) is applied. If `true`, the track is playable in the given market. Otherwise `false`.\n',
  ),
  'linked_from?': LinkedTrackObjectSchema.describe(
    'Part of the response when [Track Relinking](/documentation/general/guides/track-relinking-guide/) is applied and is only part of the response if the track linking, in fact, exists. The requested track has been replaced with a different track. The track in the `linked_from` object contains information about the originally requested track.',
  ),
  'name?': type('string').describe('The name of the track.\n'),
  'popularity?': type('number.integer').describe(
    'The popularity of the track. The value will be between 0 and 100, with 100 being the most popular.<br/>The popularity of a track is a value between 0 and 100, with 100 being the most popular. The popularity is calculated by algorithm and is based, in the most part, on the total number of plays the track has had and how recent those plays are.<br/>Generally speaking, songs that are being played a lot now will have a higher popularity than songs that were played a lot in the past. Duplicate tracks (e.g. the same track from a single and an album) are rated independently. Artist and album popularity is derived mathematically from track popularity. _**Note**: the popularity value may lag actual popularity by a few days: the value is not updated in real time._\n',
  ),
  'preview_url?': type('string').describe(
    'A link to a 30 second preview (MP3 format) of the track. Can be `null`\n',
  ),
  'restrictions?': TrackRestrictionObjectSchema.describe(
    'Included in the response when a content restriction is applied.\n',
  ),
  'track_number?': type('number.integer').describe(
    'The number of the track. If an album has several discs, the track number is the number on the specified disc.\n',
  ),
  'type?': type("'track'").describe('The object type: "track".\n'),
  'uri?': type('string').describe(
    'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the track.\n',
  ),
})

export type TrackObject = typeof TrackObjectSchema.infer

export const EpisodeRestrictionObjectSchema = type({
  'reason?': type('string').describe(
    "The reason for the restriction. Supported values:\n- `market` - The content item is not available in the given market.\n- `product` - The content item is not available for the user's subscription type.\n- `explicit` - The content item is explicit and the user's account is set to not play explicit content.\n\nAdditional reasons may be added in the future.\n**Note**: If you use this field, make sure that your application safely handles unknown values.\n",
  ),
})

export type EpisodeRestrictionObject = typeof EpisodeRestrictionObjectSchema.infer

export const EpisodeBaseSchema = type({
  audio_preview_url: type('string').describe(
    'A URL to a 30 second preview (MP3 format) of the episode. `null` if not available.\n',
  ),
  description: type('string').describe(
    'A description of the episode. HTML tags are stripped away from this field, use `html_description` field in case HTML tags are needed.\n',
  ),
  duration_ms: type('number.integer').describe('The episode length in milliseconds.\n'),
  explicit: type('boolean').describe(
    'Whether or not the episode has explicit content (true = yes it does; false = no it does not OR unknown).\n',
  ),
  external_urls: ExternalUrlObjectSchema.describe('External URLs for this episode.\n'),
  href: type('string').describe(
    'A link to the Web API endpoint providing full details of the episode.\n',
  ),
  html_description: type('string').describe(
    'A description of the episode. This field may contain HTML tags.\n',
  ),
  id: type('string').describe(
    'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the episode.\n',
  ),
  images: type(ImageObjectSchema)
    .array()
    .describe('The cover art for the episode in various sizes, widest first.\n'),
  is_externally_hosted: type('boolean').describe(
    "True if the episode is hosted outside of Spotify's CDN.\n",
  ),
  is_playable: type('boolean').describe(
    'True if the episode is playable in the given market. Otherwise false.\n',
  ),
  'language?': type('string').describe(
    'The language used in the episode, identified by a [ISO 639](https://en.wikipedia.org/wiki/ISO_639) code. This field is deprecated and might be removed in the future. Please use the `languages` field instead.\n',
  ),
  languages: type('string[]').describe(
    'A list of the languages used in the episode, identified by their [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639) code.\n',
  ),
  name: type('string').describe('The name of the episode.\n'),
  release_date: type('string').describe(
    'The date the episode was first released, for example `"1981-12-15"`. Depending on the precision, it might be shown as `"1981"` or `"1981-12"`.\n',
  ),
  release_date_precision: type("'year' | 'month' | 'day'").describe(
    'The precision with which `release_date` value is known.\n',
  ),
  'restrictions?': EpisodeRestrictionObjectSchema.describe(
    'Included in the response when a content restriction is applied.\n',
  ),
  resume_point: ResumePointObjectSchema.describe(
    "The user's most recent position in the episode. Set if the supplied access token is a user token and has the scope 'user-read-playback-position'.\n",
  ),
  type: type("'episode'").describe('The object type.\n'),
  uri: type('string').describe(
    'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the episode.\n',
  ),
})

export type EpisodeBase = typeof EpisodeBaseSchema.infer

export const ShowBaseSchema = type({
  available_markets: type('string[]').describe(
    'A list of the countries in which the show can be played, identified by their [ISO 3166-1 alpha-2](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code.\n',
  ),
  copyrights: type(CopyrightObjectSchema)
    .array()
    .describe('The copyright statements of the show.\n'),
  description: type('string').describe(
    'A description of the show. HTML tags are stripped away from this field, use `html_description` field in case HTML tags are needed.\n',
  ),
  explicit: type('boolean').describe(
    'Whether or not the show has explicit content (true = yes it does; false = no it does not OR unknown).\n',
  ),
  external_urls: ExternalUrlObjectSchema.describe('External URLs for this show.\n'),
  href: type('string').describe(
    'A link to the Web API endpoint providing full details of the show.\n',
  ),
  html_description: type('string').describe(
    'A description of the show. This field may contain HTML tags.\n',
  ),
  id: type('string').describe(
    'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the show.\n',
  ),
  images: type(ImageObjectSchema)
    .array()
    .describe('The cover art for the show in various sizes, widest first.\n'),
  is_externally_hosted: type('boolean').describe(
    "True if all of the shows episodes are hosted outside of Spotify's CDN. This field might be `null` in some cases.\n",
  ),
  languages: type('string[]').describe(
    'A list of the languages used in the show, identified by their [ISO 639](https://en.wikipedia.org/wiki/ISO_639) code.\n',
  ),
  media_type: type('string').describe('The media type of the show.\n'),
  name: type('string').describe('The name of the episode.\n'),
  publisher: type('string').describe('The publisher of the show.\n'),
  total_episodes: type('number.integer').describe('The total number of episodes in the show.\n'),
  type: type("'show'").describe('The object type.\n'),
  uri: type('string').describe(
    'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the show.\n',
  ),
})

export type ShowBase = typeof ShowBaseSchema.infer

export const SimplifiedShowObjectSchema = ShowBaseSchema

export type SimplifiedShowObject = typeof SimplifiedShowObjectSchema.infer

export const EpisodeObjectSchema = type(EpisodeBaseSchema).and(
  type({ show: SimplifiedShowObjectSchema.describe('The show on which the episode belongs.\n') }),
)

export type EpisodeObject = typeof EpisodeObjectSchema.infer

export const CurrentlyPlayingContextObjectSchema = type({
  'actions?': DisallowsObjectSchema.describe(
    'Allows to update the user interface based on which playback actions are available within the current context.\n',
  ),
  'context?': ContextObjectSchema.describe('A Context Object. Can be `null`.'),
  'currently_playing_type?': type('string').describe(
    'The object type of the currently playing item. Can be one of `track`, `episode`, `ad` or `unknown`.\n',
  ),
  'device?': DeviceObjectSchema.describe('The device that is currently active.\n'),
  'is_playing?': type('boolean').describe('If something is currently playing, return `true`.'),
  'item?': type(type(TrackObjectSchema).and({ type: "'TrackObject'" }))
    .or(type(EpisodeObjectSchema).and({ type: "'EpisodeObject'" }))
    .describe('The currently playing track or episode. Can be `null`.'),
  'progress_ms?': type('number.integer').describe(
    'Progress into the currently playing track or episode. Can be `null`.',
  ),
  'repeat_state?': type('string').describe('off, track, context'),
  'shuffle_state?': type('boolean').describe('If shuffle is on or off.'),
  'timestamp?': type('number.integer').describe(
    'Unix Millisecond Timestamp when data was fetched.',
  ),
})

export type CurrentlyPlayingContextObject = typeof CurrentlyPlayingContextObjectSchema.infer

export const CurrentlyPlayingObjectSchema = type({
  'context?': ContextObjectSchema.describe('A Context Object. Can be `null`.'),
  'currently_playing_type?': type('string').describe(
    'The object type of the currently playing item. Can be one of `track`, `episode`, `ad` or `unknown`.\n',
  ),
  'is_playing?': type('boolean').describe('If something is currently playing, return `true`.'),
  'item?': type(type(TrackObjectSchema).and({ type: "'TrackObject'" }))
    .or(type(EpisodeObjectSchema).and({ type: "'EpisodeObject'" }))
    .describe('The currently playing track or episode. Can be `null`.'),
  'progress_ms?': type('number.integer').describe(
    'Progress into the currently playing track or episode. Can be `null`.',
  ),
  'timestamp?': type('number.integer').describe('Unix Millisecond Timestamp when data was fetched'),
})

export type CurrentlyPlayingObject = typeof CurrentlyPlayingObjectSchema.infer

export const CursorObjectSchema = type({
  'after?': type('string').describe('The cursor to use as key to find the next page of items.'),
  'before?': type('string').describe(
    'The cursor to use as key to find the previous page of items.',
  ),
})

export type CursorObject = typeof CursorObjectSchema.infer

export const CursorPagingObjectSchema = type({
  'cursors?': CursorObjectSchema.describe('The cursors used to find the next set of items.'),
  'href?': type('string').describe(
    'A link to the Web API endpoint returning the full result of the request.',
  ),
  'limit?': type('number.integer').describe(
    'The maximum number of items in the response (as set in the query or by default).',
  ),
  'next?': type('string').describe('URL to the next page of items. ( `null` if none)'),
  'total?': type('number.integer').describe('The total number of items available to return.'),
})

export type CursorPagingObject = typeof CursorPagingObjectSchema.infer

export const PlayHistoryObjectSchema = type({
  'context?': ContextObjectSchema.describe('The context the track was played from.'),
  'played_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the track was played.'),
  'track?': TrackObjectSchema.describe('The track the user listened to.'),
})

export type PlayHistoryObject = typeof PlayHistoryObjectSchema.infer

export const CursorPagingPlayHistoryObjectSchema = type(CursorPagingObjectSchema).and(
  type({ 'items?': type(PlayHistoryObjectSchema).array() }),
)

export type CursorPagingPlayHistoryObject = typeof CursorPagingPlayHistoryObjectSchema.infer

export const CursorPagingSimplifiedArtistObjectSchema = type(CursorPagingObjectSchema).and(
  type({ 'items?': type(ArtistObjectSchema).array() }),
)

export type CursorPagingSimplifiedArtistObject =
  typeof CursorPagingSimplifiedArtistObjectSchema.infer

export const DevicesObjectSchema = type({
  'devices?': type(DeviceObjectSchema).array().describe('A list of 0..n Device objects'),
})

export type DevicesObject = typeof DevicesObjectSchema.infer

export const ErrorObjectSchema = type({
  message: type('string').describe('A short description of the cause of the error.\n'),
  status: type('number.integer >= 400 & number.integer <= 599').describe(
    'The HTTP status code (also returned in the response header; see [Response Status Codes](/documentation/web-api/#response-status-codes) for more information).\n',
  ),
})

export type ErrorObject = typeof ErrorObjectSchema.infer

export const ExplicitContentSettingsObjectSchema = type({
  'filter_enabled?': type('boolean').describe(
    'When `true`, indicates that explicit content should not be played.\n',
  ),
  'filter_locked?': type('boolean').describe(
    "When `true`, indicates that the explicit content setting is locked and can't be changed by the user.\n",
  ),
})

export type ExplicitContentSettingsObject = typeof ExplicitContentSettingsObjectSchema.infer

export const PagingArtistObjectSchema = type(PagingObjectSchema).and(
  type({ 'items?': type(ArtistObjectSchema).array() }),
)

export type PagingArtistObject = typeof PagingArtistObjectSchema.infer

export const PlaylistUserObjectSchema = type({
  'external_urls?': ExternalUrlObjectSchema.describe('Known public external URLs for this user.\n'),
  'followers?': FollowersObjectSchema.describe('Information about the followers of this user.\n'),
  'href?': type('string').describe('A link to the Web API endpoint for this user.\n'),
  'id?': type('string').describe(
    'The [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids) for this user.\n',
  ),
  'type?': type("'user'").describe('The object type.\n'),
  'uri?': type('string').describe(
    'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for this user.\n',
  ),
})

export type PlaylistUserObject = typeof PlaylistUserObjectSchema.infer

export const PlaylistOwnerObjectSchema = type(PlaylistUserObjectSchema).and(
  type({
    'display_name?': type('string | null').describe(
      "The name displayed on the user's profile. `null` if not available.\n",
    ),
  }),
)

export type PlaylistOwnerObject = typeof PlaylistOwnerObjectSchema.infer

export const PlaylistTracksRefObjectSchema = type({
  'href?': type('string').describe(
    "A link to the Web API endpoint where full details of the playlist's tracks can be retrieved.\n",
  ),
  'total?': type('number.integer').describe('Number of tracks in the playlist.\n'),
})

export type PlaylistTracksRefObject = typeof PlaylistTracksRefObjectSchema.infer

export const SimplifiedPlaylistObjectSchema = type({
  'collaborative?': type('boolean').describe(
    '`true` if the owner allows other users to modify the playlist.\n',
  ),
  'description?': type('string').describe(
    'The playlist description. _Only returned for modified, verified playlists, otherwise_ `null`.\n',
  ),
  'external_urls?': ExternalUrlObjectSchema.describe('Known external URLs for this playlist.\n'),
  'href?': type('string').describe(
    'A link to the Web API endpoint providing full details of the playlist.\n',
  ),
  'id?': type('string').describe(
    'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the playlist.\n',
  ),
  'images?': type(ImageObjectSchema)
    .array()
    .describe(
      'Images for the playlist. The array may be empty or contain up to three images. The images are returned by size in descending order. See [Working with Playlists](/documentation/general/guides/working-with-playlists/). _**Note**: If returned, the source URL for the image (`url`) is temporary and will expire in less than a day._\n',
    ),
  'name?': type('string').describe('The name of the playlist.\n'),
  'owner?': PlaylistOwnerObjectSchema.describe('The user who owns the playlist\n'),
  'public?': type('boolean').describe(
    "The playlist's public/private status: `true` the playlist is public, `false` the playlist is private, `null` the playlist status is not relevant. For more about public/private status, see [Working with Playlists](/documentation/general/guides/working-with-playlists/)\n",
  ),
  'snapshot_id?': type('string').describe(
    'The version identifier for the current playlist. Can be supplied in other requests to target a specific playlist version\n',
  ),
  'tracks?': PlaylistTracksRefObjectSchema.describe(
    "A collection containing a link ( `href` ) to the Web API endpoint where full details of the playlist's tracks can be retrieved, along with the `total` number of tracks in the playlist. Note, a track object may be `null`. This can happen if a track is no longer available.\n",
  ),
  'type?': type('string').describe('The object type: "playlist"\n'),
  'uri?': type('string').describe(
    'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the playlist.\n',
  ),
})

export type SimplifiedPlaylistObject = typeof SimplifiedPlaylistObjectSchema.infer

export const PagingPlaylistObjectSchema = type(PagingObjectSchema).and(
  type({ 'items?': type(SimplifiedPlaylistObjectSchema).array() }),
)

export type PagingPlaylistObject = typeof PagingPlaylistObjectSchema.infer

export const PagingFeaturedPlaylistObjectSchema = type({
  'message?': 'string',
  'playlists?': PagingPlaylistObjectSchema,
})

export type PagingFeaturedPlaylistObject = typeof PagingFeaturedPlaylistObjectSchema.infer

export const PlaylistTrackObjectSchema = type({
  'added_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the track or episode was added. _**Note**: some very old playlists may return `null` in this field._\n',
  ),
  'added_by?': PlaylistUserObjectSchema.describe(
    'The Spotify user who added the track or episode. _**Note**: some very old playlists may return `null` in this field._\n',
  ),
  'is_local?': type('boolean').describe(
    'Whether this track or episode is a [local file](https://developer.spotify.com/web-api/local-files-spotify-playlists/) or not.\n',
  ),
  'track?': type(type(TrackObjectSchema).and({ type: "'TrackObject'" }))
    .or(type(EpisodeObjectSchema).and({ type: "'EpisodeObject'" }))
    .describe('Information about the track or episode.'),
})

export type PlaylistTrackObject = typeof PlaylistTrackObjectSchema.infer

export const PagingPlaylistTrackObjectSchema = type(PagingObjectSchema).and(
  type({ 'items?': type(PlaylistTrackObjectSchema).array() }),
)

export type PagingPlaylistTrackObject = typeof PagingPlaylistTrackObjectSchema.infer

export const SavedAlbumObjectSchema = type({
  'added_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the album was saved\nTimestamps are returned in ISO 8601 format as Coordinated Universal Time (UTC) with a zero offset: YYYY-MM-DDTHH:MM:SSZ.\nIf the time is imprecise (for example, the date/time of an album release), an additional field indicates the precision; see for example, release_date in an album object.\n',
  ),
  'album?': AlbumObjectSchema.describe('Information about the album.'),
})

export type SavedAlbumObject = typeof SavedAlbumObjectSchema.infer

export const PagingSavedAlbumObjectSchema = type(PagingObjectSchema).and(
  type({ 'items?': type(SavedAlbumObjectSchema).array() }),
)

export type PagingSavedAlbumObject = typeof PagingSavedAlbumObjectSchema.infer

export const SavedAudiobookObjectSchema = type({
  'added_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the audiobook was saved\nTimestamps are returned in ISO 8601 format as Coordinated Universal Time (UTC) with a zero offset: YYYY-MM-DDTHH:MM:SSZ.\nIf the time is imprecise (for example, the date/time of an album release), an additional field indicates the precision; see for example, release_date in an album object.\n',
  ),
  'audiobook?': AudiobookObjectSchema.describe('Information about the audiobook.'),
})

export type SavedAudiobookObject = typeof SavedAudiobookObjectSchema.infer

export const PagingSavedAudiobookObjectSchema = type(PagingObjectSchema).and(
  type({ 'items?': type(SavedAudiobookObjectSchema).array() }),
)

export type PagingSavedAudiobookObject = typeof PagingSavedAudiobookObjectSchema.infer

export const SavedEpisodeObjectSchema = type({
  'added_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the episode was saved.\nTimestamps are returned in ISO 8601 format as Coordinated Universal Time (UTC) with a zero offset: YYYY-MM-DDTHH:MM:SSZ.\n',
  ),
  'episode?': EpisodeObjectSchema.describe('Information about the episode.'),
})

export type SavedEpisodeObject = typeof SavedEpisodeObjectSchema.infer

export const PagingSavedEpisodeObjectSchema = type(PagingObjectSchema).and(
  type({ 'items?': type(SavedEpisodeObjectSchema).array() }),
)

export type PagingSavedEpisodeObject = typeof PagingSavedEpisodeObjectSchema.infer

export const SavedShowObjectSchema = type({
  'added_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the show was saved.\nTimestamps are returned in ISO 8601 format as Coordinated Universal Time (UTC) with a zero offset: YYYY-MM-DDTHH:MM:SSZ.\nIf the time is imprecise (for example, the date/time of an album release), an additional field indicates the precision; see for example, release_date in an album object.\n',
  ),
  'show?': SimplifiedShowObjectSchema.describe('Information about the show.'),
})

export type SavedShowObject = typeof SavedShowObjectSchema.infer

export const PagingSavedShowObjectSchema = type(PagingObjectSchema).and(
  type({ 'items?': type(SavedShowObjectSchema).array() }),
)

export type PagingSavedShowObject = typeof PagingSavedShowObjectSchema.infer

export const SavedTrackObjectSchema = type({
  'added_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the track was saved.\nTimestamps are returned in ISO 8601 format as Coordinated Universal Time (UTC) with a zero offset: YYYY-MM-DDTHH:MM:SSZ.\nIf the time is imprecise (for example, the date/time of an album release), an additional field indicates the precision; see for example, release_date in an album object.\n',
  ),
  'track?': TrackObjectSchema.describe('Information about the track.'),
})

export type SavedTrackObject = typeof SavedTrackObjectSchema.infer

export const PagingSavedTrackObjectSchema = type(PagingObjectSchema).and(
  type({ 'items?': type(SavedTrackObjectSchema).array() }),
)

export type PagingSavedTrackObject = typeof PagingSavedTrackObjectSchema.infer

export const PagingSimplifiedAlbumObjectSchema = type(PagingObjectSchema).and(
  type({ 'items?': type(SimplifiedAlbumObjectSchema).array() }),
)

export type PagingSimplifiedAlbumObject = typeof PagingSimplifiedAlbumObjectSchema.infer

export const PagingSimplifiedArtistObjectSchema = type(PagingObjectSchema).and(
  type({ 'items?': type(SimplifiedArtistObjectSchema).array() }),
)

export type PagingSimplifiedArtistObject = typeof PagingSimplifiedArtistObjectSchema.infer

export const PagingSimplifiedAudiobookObjectSchema = type(PagingObjectSchema).and(
  type({ 'items?': type(SimplifiedAudiobookObjectSchema).array() }),
)

export type PagingSimplifiedAudiobookObject = typeof PagingSimplifiedAudiobookObjectSchema.infer

export const SimplifiedEpisodeObjectSchema = EpisodeBaseSchema

export type SimplifiedEpisodeObject = typeof SimplifiedEpisodeObjectSchema.infer

export const PagingSimplifiedEpisodeObjectSchema = type(PagingObjectSchema).and(
  type({ 'items?': type(SimplifiedEpisodeObjectSchema).array() }),
)

export type PagingSimplifiedEpisodeObject = typeof PagingSimplifiedEpisodeObjectSchema.infer

export const PagingSimplifiedShowObjectSchema = type(PagingObjectSchema).and(
  type({ 'items?': type(SimplifiedShowObjectSchema).array() }),
)

export type PagingSimplifiedShowObject = typeof PagingSimplifiedShowObjectSchema.infer

export const PagingTrackObjectSchema = type(PagingObjectSchema).and(
  type({ 'items?': type(TrackObjectSchema).array() }),
)

export type PagingTrackObject = typeof PagingTrackObjectSchema.infer

export const PlayerErrorReasonsSchema = type
  .enumerated(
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
  )
  .describe(
    "* `NO_PREV_TRACK` - The command requires a previous track, but there is none in the context.\n* `NO_NEXT_TRACK` - The command requires a next track, but there is none in the context.\n* `NO_SPECIFIC_TRACK` - The requested track does not exist.\n* `ALREADY_PAUSED` - The command requires playback to not be paused.\n* `NOT_PAUSED` - The command requires playback to be paused.\n* `NOT_PLAYING_LOCALLY` - The command requires playback on the local device.\n* `NOT_PLAYING_TRACK` - The command requires that a track is currently playing.\n* `NOT_PLAYING_CONTEXT` - The command requires that a context is currently playing.\n* `ENDLESS_CONTEXT` - The shuffle command cannot be applied on an endless context.\n* `CONTEXT_DISALLOW` - The command could not be performed on the context.\n* `ALREADY_PLAYING` - The track should not be restarted if the same track and context is already playing, and there is a resume point.\n* `RATE_LIMITED` - The user is rate limited due to too frequent track play, also known as cat-on-the-keyboard spamming.\n* `REMOTE_CONTROL_DISALLOW` - The context cannot be remote-controlled.\n* `DEVICE_NOT_CONTROLLABLE` - Not possible to remote control the device.\n* `VOLUME_CONTROL_DISALLOW` - Not possible to remote control the device's volume.\n* `NO_ACTIVE_DEVICE` - Requires an active device and the user has none.\n* `PREMIUM_REQUIRED` - The request is prohibited for non-premium users.\n* `UNKNOWN` - Certain actions are restricted because of unknown reasons.\n",
  )

export type PlayerErrorReasons = typeof PlayerErrorReasonsSchema.infer

export const PlayerErrorObjectSchema = type({
  'message?': type('string').describe('A short description of the cause of the error.\n'),
  'reason?': PlayerErrorReasonsSchema,
  'status?': type('number.integer').describe(
    'The HTTP status code. Either `404 NOT FOUND` or `403 FORBIDDEN`.  Also returned in the response header.\n',
  ),
})

export type PlayerErrorObject = typeof PlayerErrorObjectSchema.infer

export const PlaylistObjectSchema = type({
  'collaborative?': type('boolean').describe(
    '`true` if the owner allows other users to modify the playlist.\n',
  ),
  'description?': type('string | null').describe(
    'The playlist description. _Only returned for modified, verified playlists, otherwise_ `null`.\n',
  ),
  'external_urls?': ExternalUrlObjectSchema.describe('Known external URLs for this playlist.\n'),
  'followers?': FollowersObjectSchema.describe('Information about the followers of the playlist.'),
  'href?': type('string').describe(
    'A link to the Web API endpoint providing full details of the playlist.\n',
  ),
  'id?': type('string').describe(
    'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the playlist.\n',
  ),
  'images?': type(ImageObjectSchema)
    .array()
    .describe(
      'Images for the playlist. The array may be empty or contain up to three images. The images are returned by size in descending order. See [Working with Playlists](/documentation/general/guides/working-with-playlists/). _**Note**: If returned, the source URL for the image (`url`) is temporary and will expire in less than a day._\n',
    ),
  'name?': type('string').describe('The name of the playlist.\n'),
  'owner?': PlaylistOwnerObjectSchema.describe('The user who owns the playlist\n'),
  'public?': type('boolean').describe(
    "The playlist's public/private status: `true` the playlist is public, `false` the playlist is private, `null` the playlist status is not relevant. For more about public/private status, see [Working with Playlists](/documentation/general/guides/working-with-playlists/)\n",
  ),
  'snapshot_id?': type('string').describe(
    'The version identifier for the current playlist. Can be supplied in other requests to target a specific playlist version\n',
  ),
  'tracks?': PagingPlaylistTrackObjectSchema.describe('The tracks of the playlist.\n'),
  'type?': type('string').describe('The object type: "playlist"\n'),
  'uri?': type('string').describe(
    'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the playlist.\n',
  ),
})

export type PlaylistObject = typeof PlaylistObjectSchema.infer

export const PrivateUserObjectSchema = type({
  'country?': type('string').describe(
    "The country of the user, as set in the user's account profile. An [ISO 3166-1 alpha-2 country code](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2). _This field is only available when the current user has granted access to the [user-read-private](/documentation/general/guides/authorization-guide/#list-of-scopes) scope._\n",
  ),
  'display_name?': type('string').describe(
    "The name displayed on the user's profile. `null` if not available.\n",
  ),
  'email?': type('string').describe(
    "The user's email address, as entered by the user when creating their account. _**Important!** This email address is unverified; there is no proof that it actually belongs to the user._ _This field is only available when the current user has granted access to the [user-read-email](/documentation/general/guides/authorization-guide/#list-of-scopes) scope._\n",
  ),
  'explicit_content?': ExplicitContentSettingsObjectSchema.describe(
    "The user's explicit content settings. _This field is only available when the current user has granted access to the [user-read-private](/documentation/general/guides/authorization-guide/#list-of-scopes) scope._\n",
  ),
  'external_urls?': ExternalUrlObjectSchema.describe('Known external URLs for this user.'),
  'followers?': FollowersObjectSchema.describe('Information about the followers of the user.'),
  'href?': type('string').describe('A link to the Web API endpoint for this user.\n'),
  'id?': type('string').describe(
    'The [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids) for the user.\n',
  ),
  'images?': type(ImageObjectSchema).array().describe("The user's profile image."),
  'product?': type('string').describe(
    'The user\'s Spotify subscription level: "premium", "free", etc. (The subscription level "open" can be considered the same as "free".) _This field is only available when the current user has granted access to the [user-read-private](/documentation/general/guides/authorization-guide/#list-of-scopes) scope._\n',
  ),
  'type?': type('string').describe('The object type: "user"\n'),
  'uri?': type('string').describe(
    'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for the user.\n',
  ),
})

export type PrivateUserObject = typeof PrivateUserObjectSchema.infer

export const PublicUserObjectSchema = type({
  'display_name?': type('string | null').describe(
    "The name displayed on the user's profile. `null` if not available.\n",
  ),
  'external_urls?': ExternalUrlObjectSchema.describe('Known public external URLs for this user.\n'),
  'followers?': FollowersObjectSchema.describe('Information about the followers of this user.\n'),
  'href?': type('string').describe('A link to the Web API endpoint for this user.\n'),
  'id?': type('string').describe(
    'The [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids) for this user.\n',
  ),
  'images?': type(ImageObjectSchema).array().describe("The user's profile image.\n"),
  'type?': type("'user'").describe('The object type.\n'),
  'uri?': type('string').describe(
    'The [Spotify URI](/documentation/web-api/#spotify-uris-and-ids) for this user.\n',
  ),
})

export type PublicUserObject = typeof PublicUserObjectSchema.infer

export const QueueObjectSchema = type({
  'currently_playing?': type(type(TrackObjectSchema).and({ type: "'TrackObject'" }))
    .or(type(EpisodeObjectSchema).and({ type: "'EpisodeObject'" }))
    .describe('The currently playing track or episode. Can be `null`.'),
  'queue?': type(
    type(type(TrackObjectSchema).and({ type: "'TrackObject'" })).or(
      type(EpisodeObjectSchema).and({ type: "'EpisodeObject'" }),
    ),
  )
    .array()
    .describe('The tracks or episodes in the queue. Can be empty.'),
})

export type QueueObject = typeof QueueObjectSchema.infer

export const RecommendationSeedObjectSchema = type({
  'afterFilteringSize?': type('number.integer').describe(
    'The number of tracks available after min\\_\\* and max\\_\\* filters have been applied.\n',
  ),
  'afterRelinkingSize?': type('number.integer').describe(
    'The number of tracks available after relinking for regional availability.\n',
  ),
  'href?': type('string').describe(
    'A link to the full track or artist data for this seed. For tracks this will be a link to a Track Object. For artists a link to an Artist Object. For genre seeds, this value will be `null`.\n',
  ),
  'id?': type('string').describe(
    'The id used to select this seed. This will be the same as the string used in the `seed_artists`, `seed_tracks` or `seed_genres` parameter.\n',
  ),
  'initialPoolSize?': type('number.integer').describe(
    'The number of recommended tracks available for this seed.\n',
  ),
  'type?': type('string').describe(
    'The entity type of this seed. One of `artist`, `track` or `genre`.\n',
  ),
})

export type RecommendationSeedObject = typeof RecommendationSeedObjectSchema.infer

export const RecommendationsObjectSchema = type({
  seeds: type(RecommendationSeedObjectSchema)
    .array()
    .describe('An array of recommendation seed objects.\n'),
  tracks: type(TrackObjectSchema)
    .array()
    .describe('An array of track objects ordered according to the parameters supplied.\n'),
})

export type RecommendationsObject = typeof RecommendationsObjectSchema.infer

export const ShowObjectSchema = type(ShowBaseSchema).and(
  type({ episodes: PagingSimplifiedEpisodeObjectSchema.describe('The episodes of the show.\n') }),
)

export type ShowObject = typeof ShowObjectSchema.infer

export const TuneableTrackObjectSchema = type({
  'acousticness?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'A confidence measure from 0.0 to 1.0 of whether the track is acoustic. 1.0 represents high confidence the track is acoustic.\n',
    ),
  'danceability?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Danceability describes how suitable a track is for dancing based on a combination of musical elements including tempo, rhythm stability, beat strength, and overall regularity. A value of 0.0 is least danceable and 1.0 is most danceable.\n',
    ),
  'duration_ms?': type('number.integer').describe('The duration of the track in milliseconds.\n'),
  'energy?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Energy is a measure from 0.0 to 1.0 and represents a perceptual measure of intensity and activity. Typically, energetic tracks feel fast, loud, and noisy. For example, death metal has high energy, while a Bach prelude scores low on the scale. Perceptual features contributing to this attribute include dynamic range, perceived loudness, timbre, onset rate, and general entropy.\n',
    ),
  'instrumentalness?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Predicts whether a track contains no vocals. "Ooh" and "aah" sounds are treated as instrumental in this context. Rap or spoken word tracks are clearly "vocal". The closer the instrumentalness value is to 1.0, the greater likelihood the track contains no vocal content. Values above 0.5 are intended to represent instrumental tracks, but confidence is higher as the value approaches 1.0.\n',
    ),
  'key?': KeySchema,
  'liveness?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Detects the presence of an audience in the recording. Higher liveness values represent an increased probability that the track was performed live. A value above 0.8 provides strong likelihood that the track is live.\n',
    ),
  'loudness?': LoudnessSchema,
  'mode?': ModeSchema,
  'popularity?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'The popularity of the track. The value will be between 0 and 100, with 100 being the most popular. The popularity is calculated by algorithm and is based, in the most part, on the total number of plays the track has had and how recent those plays are. _**Note**: When applying track relinking via the `market` parameter, it is expected to find relinked tracks with popularities that do not match `min_*`, `max_*`and `target_*` popularities. These relinked tracks are accurate replacements for unplayable tracks with the expected popularity scores. Original, non-relinked tracks are available via the `linked_from` attribute of the [relinked track response](/documentation/general/guides/track-relinking-guide)._\n',
    ),
  'speechiness?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Speechiness detects the presence of spoken words in a track. The more exclusively speech-like the recording (e.g. talk show, audio book, poetry), the closer to 1.0 the attribute value. Values above 0.66 describe tracks that are probably made entirely of spoken words. Values between 0.33 and 0.66 describe tracks that may contain both music and speech, either in sections or layered, including such cases as rap music. Values below 0.33 most likely represent music and other non-speech-like tracks.\n',
    ),
  'tempo?': TempoSchema,
  'time_signature?': TimeSignatureSchema,
  'valence?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'A measure from 0.0 to 1.0 describing the musical positiveness conveyed by a track. Tracks with high valence sound more positive (e.g. happy, cheerful, euphoric), while tracks with low valence sound more negative (e.g. sad, depressed, angry).\n',
    ),
})

export type TuneableTrackObject = typeof TuneableTrackObjectSchema.infer

export const PathAlbumIdParamsSchema = type('string').describe(
  'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the album.\n',
)
export const PathArtistIdParamsSchema = type('string').describe(
  'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the artist.\n',
)
export const PathAudiobookIdParamsSchema = type('string').describe(
  'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids)\nfor the audiobook.\n',
)
export const PathChapterIdParamsSchema = type('string').describe(
  'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids)\nfor the chapter.\n',
)
export const PathPlaylistIdParamsSchema = type('string').describe(
  'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
)
export const PathShowIdParamsSchema = type('string').describe(
  'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids)\nfor the show.\n',
)
export const PathUserIdParamsSchema = type('string').describe(
  "The user's [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids).\n",
)
export const QueryAdditionalTypesParamsSchema = type('string').describe(
  'A comma-separated list of item types that your client supports besides the default `track` type. Valid types are: `track` and `episode`.<br/>\n_**Note**: This parameter was introduced to allow existing clients to maintain their current behaviour and might be deprecated in the future._<br/>\nIn addition to providing this parameter, make sure that your client properly handles cases of new types in the future by checking against the `type` field of each object.\n',
)
export const QueryAlbumIdsParamsSchema = type('string').describe(
  'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids) for the albums. Maximum: 20 IDs.\n',
)
export const QueryAudiobookIdsParamsSchema = type('string').describe(
  'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `ids=18yVqkdbdRvS24c0Ilj2ci,1HGw3J3NxZO1TP1BTtVhpZ`. Maximum: 50 IDs.\n',
)
export const QueryChapterIdsParamsSchema = type('string').describe(
  'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `ids=0IsXVP0JmcB2adSE338GkK,3ZXb8FKZGU0EHALYX6uCzU`. Maximum: 50 IDs.\n',
)
export const QueryIncludeGroupsParamsSchema = type('string').describe(
  'A comma-separated list of keywords that will be used to filter the response. If not supplied, all album types will be returned. <br/>\nValid values are:<br/>- `album`<br/>- `single`<br/>- `appears_on`<br/>- `compilation`<br/>For example: `include_groups=album,single`.\n',
)
export const QueryLimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 50')
  .describe('The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n')
export const QueryMarketParamsSchema = type('string').describe(
  'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
)
export const QueryOffsetParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .describe(
    'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
  )
export const QueryShowIdsParamsSchema = type('string').describe(
  'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids) for the shows. Maximum: 50 IDs.\n',
)
export const QueryTrackIdsParamsSchema = type('string').describe(
  'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `ids=4iV5W9uYEdYUVa79Axb7Rh,1301WleyT98MSxVHPZCA6M`. Maximum: 50 IDs.\n',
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
  content: { 'application/json': { schema: type('boolean[]') } },
  description: 'Array of booleans',
}
export const ArrayOfImagesResponse = {
  content: { 'application/json': { schema: type(ImageObjectSchema).array() } },
  description: 'A set of images',
}
export const CursorPagedArtistsResponse = {
  content: {
    'application/json': { schema: type({ artists: CursorPagingSimplifiedArtistObjectSchema }) },
  },
  description: 'A paged set of artists',
}
export const CursorPagedPlayHistoryResponse = {
  content: { 'application/json': { schema: CursorPagingPlayHistoryObjectSchema } },
  description: 'A paged set of tracks',
}
export const ForbiddenResponse = {
  content: { 'application/json': { schema: type({ error: ErrorObjectSchema }) } },
  description:
    "Bad OAuth request (wrong consumer key, bad nonce, expired\ntimestamp...). Unfortunately, re-authenticating the user won't help here.\n",
}
export const ManyAlbumsResponse = {
  content: { 'application/json': { schema: type({ albums: type(AlbumObjectSchema).array() }) } },
  description: 'A set of albums',
}
export const ManyArtistsResponse = {
  content: { 'application/json': { schema: type({ artists: type(ArtistObjectSchema).array() }) } },
  description: 'A set of artists',
}
export const ManyAudioFeaturesResponse = {
  content: {
    'application/json': {
      schema: type({ audio_features: type(AudioFeaturesObjectSchema).array() }),
    },
  },
  description: 'A set of audio features',
}
export const ManyAudiobooksResponse = {
  content: {
    'application/json': { schema: type({ audiobooks: type(AudiobookObjectSchema).array() }) },
  },
  description: 'A set of audiobooks',
}
export const ManyChaptersResponse = {
  content: {
    'application/json': { schema: type({ chapters: type(ChapterObjectSchema).array() }) },
  },
  description: 'A set of chapters',
}
export const ManyDevicesResponse = {
  content: { 'application/json': { schema: DevicesObjectSchema } },
  description: 'A set of devices',
}
export const ManyEpisodesResponse = {
  content: {
    'application/json': { schema: type({ episodes: type(EpisodeObjectSchema).array() }) },
  },
  description: 'A set of episodes',
}
export const ManyGenresResponse = {
  content: { 'application/json': { schema: type({ genres: 'string[]' }) } },
  description: 'A set of genres',
}
export const ManySimplifiedShowsResponse = {
  content: {
    'application/json': { schema: type({ shows: type(SimplifiedShowObjectSchema).array() }) },
  },
  description: 'A set of shows',
}
export const ManyTracksResponse = {
  content: { 'application/json': { schema: type({ tracks: type(TrackObjectSchema).array() }) } },
  description: 'A set of tracks',
}
export const MarketsResponse = {
  content: { 'application/json': { schema: type({ 'markets?': 'string[]' }) } },
  description: 'A markets object with an array of country codes',
}
export const OneAlbumResponse = {
  content: { 'application/json': { schema: AlbumObjectSchema } },
  description: 'An album',
}
export const OneArtistResponse = {
  content: { 'application/json': { schema: ArtistObjectSchema } },
  description: 'An artist',
}
export const OneAudioAnalysisResponse = {
  content: { 'application/json': { schema: AudioAnalysisObjectSchema } },
  description: 'Audio analysis for one track',
}
export const OneAudioFeaturesResponse = {
  content: { 'application/json': { schema: AudioFeaturesObjectSchema } },
  description: 'Audio features for one track',
}
export const OneAudiobookResponse = {
  content: { 'application/json': { schema: AudiobookObjectSchema } },
  description: 'An Audiobook',
}
export const OneCategoryResponse = {
  content: { 'application/json': { schema: CategoryObjectSchema } },
  description: 'A category',
}
export const OneChapterResponse = {
  content: { 'application/json': { schema: ChapterObjectSchema } },
  description: 'A Chapter',
}
export const OneCurrentlyPlayingResponse = {
  content: { 'application/json': { schema: CurrentlyPlayingContextObjectSchema } },
  description: 'Information about playback',
}
export const OneCurrentlyPlayingTrackResponse = {
  content: { 'application/json': { schema: CurrentlyPlayingObjectSchema } },
  description: 'Information about the currently playing track',
}
export const OneEpisodeResponse = {
  content: { 'application/json': { schema: EpisodeObjectSchema } },
  description: 'An episode',
}
export const OnePlaylistResponse = {
  content: { 'application/json': { schema: PlaylistObjectSchema } },
  description: 'A playlist',
}
export const OnePrivateUserResponse = {
  content: { 'application/json': { schema: PrivateUserObjectSchema } },
  description: 'A user',
}
export const OnePublicUserResponse = {
  content: { 'application/json': { schema: PublicUserObjectSchema } },
  description: 'A user',
}
export const OneRecommendationsResponse = {
  content: { 'application/json': { schema: RecommendationsObjectSchema } },
  description: 'A set of recommendations',
}
export const OneShowResponse = {
  content: { 'application/json': { schema: ShowObjectSchema } },
  description: 'A show',
}
export const OneTrackResponse = {
  content: { 'application/json': { schema: TrackObjectSchema } },
  description: 'A track',
}
export const PagedAlbumsResponse = {
  content: { 'application/json': { schema: type({ albums: PagingSimplifiedAlbumObjectSchema }) } },
  description: 'A paged set of albums',
}
export const PagedCategoriesResponse = {
  content: {
    'application/json': {
      schema: type({
        categories: type(PagingObjectSchema).and(
          type({ 'items?': type(CategoryObjectSchema).array() }),
        ),
      }),
    },
  },
  description: 'A paged set of categories',
}
export const PagedFeaturedPlaylistsResponse = {
  content: { 'application/json': { schema: PagingFeaturedPlaylistObjectSchema } },
  description: 'A paged set of playlists',
}
export const PagedPlaylistsResponse = {
  content: { 'application/json': { schema: PagingPlaylistObjectSchema } },
  description: 'A paged set of playlists',
}
export const PagingArtistObjectResponse = {
  content: { 'application/json': { schema: PagingArtistObjectSchema } },
  description: 'Pages of artists',
}
export const PagingPlaylistTrackObjectResponse = {
  content: { 'application/json': { schema: PagingPlaylistTrackObjectSchema } },
  description: 'Pages of tracks',
}
export const PagingSavedAlbumObjectResponse = {
  content: { 'application/json': { schema: PagingSavedAlbumObjectSchema } },
  description: 'Pages of albums',
}
export const PagingSavedAudiobookObjectResponse = {
  content: { 'application/json': { schema: PagingSavedAudiobookObjectSchema } },
  description: 'Pages of saved audiobooks',
}
export const PagingSavedEpisodeObjectResponse = {
  content: { 'application/json': { schema: PagingSavedEpisodeObjectSchema } },
  description: 'Pages of episodes',
}
export const PagingSavedShowObjectResponse = {
  content: { 'application/json': { schema: PagingSavedShowObjectSchema } },
  description: 'Pages of shows',
}
export const PagingSavedTrackObjectResponse = {
  content: { 'application/json': { schema: PagingSavedTrackObjectSchema } },
  description: 'Pages of tracks',
}
export const PagingSimplifiedAlbumObjectResponse = {
  content: { 'application/json': { schema: PagingSimplifiedAlbumObjectSchema } },
  description: 'Pages of albums',
}
export const PagingSimplifiedArtistObjectResponse = {
  content: { 'application/json': { schema: PagingSimplifiedArtistObjectSchema } },
  description: 'Pages of artists',
}
export const PagingSimplifiedAudiobookObjectResponse = {
  content: { 'application/json': { schema: PagingSimplifiedAudiobookObjectSchema } },
  description: 'Pages of audiobooks',
}
export const PagingSimplifiedChapterObjectResponse = {
  content: { 'application/json': { schema: PagingSimplifiedChapterObjectSchema } },
  description: 'Pages of chapters',
}
export const PagingSimplifiedEpisodeObjectResponse = {
  content: { 'application/json': { schema: PagingSimplifiedEpisodeObjectSchema } },
  description: 'Pages of episodes',
}
export const PagingSimplifiedShowObjectResponse = {
  content: { 'application/json': { schema: PagingSimplifiedShowObjectSchema } },
  description: 'Pages of shows',
}
export const PagingSimplifiedTrackObjectResponse = {
  content: { 'application/json': { schema: PagingSimplifiedTrackObjectSchema } },
  description: 'Pages of tracks',
}
export const PagingTrackObjectResponse = {
  content: { 'application/json': { schema: PagingTrackObjectSchema } },
  description: 'Pages of tracks',
}
export const PlaylistSnapshotIdResponse = {
  content: { 'application/json': { schema: type({ 'snapshot_id?': 'string' }) } },
  description: 'A snapshot ID for the playlist',
}
export const QueueResponse = {
  content: { 'application/json': { schema: QueueObjectSchema } },
  description: 'Information about the queue',
}
export const SearchItemsResponse = {
  content: {
    'application/json': {
      schema: type({
        'albums?': PagingSimplifiedAlbumObjectSchema,
        'artists?': PagingArtistObjectSchema,
        'audiobooks?': PagingSimplifiedAudiobookObjectSchema,
        'episodes?': PagingSimplifiedEpisodeObjectSchema,
        'playlists?': PagingPlaylistObjectSchema,
        'shows?': PagingSimplifiedShowObjectSchema,
        'tracks?': PagingTrackObjectSchema,
      }),
    },
  },
  description: 'Search response',
}
export const TooManyRequestsResponse = {
  content: { 'application/json': { schema: type({ error: ErrorObjectSchema }) } },
  description: 'The app has exceeded its rate limits.\n',
}
export const UnauthorizedResponse = {
  content: { 'application/json': { schema: type({ error: ErrorObjectSchema }) } },
  description:
    'Bad or expired token. This can happen if the user revoked a token or\nthe access token has expired. You should re-authenticate the user.\n',
}

export const getAlbumsHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('string').describe(
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids) for the albums. Maximum: 20 IDs.\n',
      ),
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ albums: type(AlbumObjectSchema).array() })['~standard'] },
})

export const getAlbumsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the album.\n',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
    })['~standard'],
  },
  response: { '~standard': AlbumObjectSchema['~standard'] },
})

export const getAlbumsIdTracksHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the album.\n',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50')
        .describe('The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
        ),
    })['~standard'],
  },
  response: { '~standard': PagingSimplifiedTrackObjectSchema['~standard'] },
})

export const getArtistsHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('string').describe(
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids) for the artists. Maximum: 50 IDs.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ artists: type(ArtistObjectSchema).array() })['~standard'] },
})

export const getArtistsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the artist.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': ArtistObjectSchema['~standard'] },
})

export const getArtistsIdAlbumsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the artist.\n',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'include_groups?': type('string').describe(
        'A comma-separated list of keywords that will be used to filter the response. If not supplied, all album types will be returned. <br/>\nValid values are:<br/>- `album`<br/>- `single`<br/>- `appears_on`<br/>- `compilation`<br/>For example: `include_groups=album,single`.\n',
      ),
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50')
        .describe('The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
        ),
    })['~standard'],
  },
  response: { '~standard': PagingSimplifiedAlbumObjectSchema['~standard'] },
})

export const getArtistsIdRelatedArtistsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the artist.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ artists: type(ArtistObjectSchema).array() })['~standard'] },
})

export const getArtistsIdTopTracksHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the artist.\n',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ tracks: type(TrackObjectSchema).array() })['~standard'] },
})

export const getAudioAnalysisIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids)\nfor the track.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': AudioAnalysisObjectSchema['~standard'] },
})

export const getAudioFeaturesHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('string').describe(
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids)\nfor the tracks. Maximum: 100 IDs.\n',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ audio_features: type(AudioFeaturesObjectSchema).array() })['~standard'],
  },
})

export const getAudioFeaturesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the track.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': AudioFeaturesObjectSchema['~standard'] },
})

export const getAudiobooksHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('string').describe(
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `ids=18yVqkdbdRvS24c0Ilj2ci,1HGw3J3NxZO1TP1BTtVhpZ`. Maximum: 50 IDs.\n',
      ),
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ audiobooks: type(AudiobookObjectSchema).array() })['~standard'] },
})

export const getAudiobooksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids)\nfor the audiobook.\n',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
    })['~standard'],
  },
  response: { '~standard': AudiobookObjectSchema['~standard'] },
})

export const getAudiobooksIdChaptersHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids)\nfor the audiobook.\n',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50')
        .describe('The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
        ),
    })['~standard'],
  },
  response: { '~standard': PagingSimplifiedChapterObjectSchema['~standard'] },
})

export const getBrowseCategoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'country?': type('string').describe(
        'A country: an [ISO 3166-1 alpha-2 country code](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2). Provide this parameter if you want to narrow the list of returned categories to those relevant to a particular country. If omitted, the returned items will be globally relevant.\n',
      ),
      'locale?': type('string').describe(
        'The desired language, consisting of an [ISO 639-1](http://en.wikipedia.org/wiki/ISO_639-1) language code and an [ISO 3166-1 alpha-2 country code](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2), joined by an underscore. For example: `es_MX`, meaning "Spanish (Mexico)". Provide this parameter if you want the category metadata returned in a particular language. <br/>\n_**Note**: if `locale` is not supplied, or if the specified language is not available, all strings will be returned in the Spotify default language (American English). The `locale` parameter, combined with the `country` parameter, may give odd results if not carefully matched. For example `country=SE&locale=de_DE` will return a list of categories relevant to Sweden but as German language strings._\n',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50')
        .describe('The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      categories: type(PagingObjectSchema).and(
        type({ 'items?': type(CategoryObjectSchema).array() }),
      ),
    })['~standard'],
  },
})

export const getBrowseCategoriesCategoryIdHandler = defineHandler({
  param: {
    '~standard': type({
      category_id: type('string').describe(
        'The [Spotify category ID](/documentation/web-api/#spotify-uris-and-ids) for the category.\n',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'country?': type('string').describe(
        'A country: an [ISO 3166-1 alpha-2 country code](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2). Provide this parameter to ensure that the category exists for a particular country.\n',
      ),
      'locale?': type('string').describe(
        'The desired language, consisting of an [ISO 639-1](http://en.wikipedia.org/wiki/ISO_639-1) language code and an [ISO 3166-1 alpha-2 country code](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2), joined by an underscore. For example: `es_MX`, meaning &quot;Spanish (Mexico)&quot;. Provide this parameter if you want the category strings returned in a particular language.<br/> _**Note**: if `locale` is not supplied, or if the specified language is not available, the category strings returned will be in the Spotify default language (American English)._\n',
      ),
    })['~standard'],
  },
  response: { '~standard': CategoryObjectSchema['~standard'] },
})

export const getBrowseCategoriesCategoryIdPlaylistsHandler = defineHandler({
  param: {
    '~standard': type({
      category_id: type('string').describe(
        'The [Spotify category ID](/documentation/web-api/#spotify-uris-and-ids) for the category.\n',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'country?': type('string').describe(
        'A country: an [ISO 3166-1 alpha-2 country code](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2). Provide this parameter to ensure that the category exists for a particular country.\n',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50')
        .describe('The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
        ),
    })['~standard'],
  },
  response: { '~standard': PagingFeaturedPlaylistObjectSchema['~standard'] },
})

export const getBrowseFeaturedPlaylistsHandler = defineHandler({
  query: {
    '~standard': type({
      'country?': type('string').describe(
        'A country: an [ISO 3166-1 alpha-2 country code](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2). Provide this parameter if you want the list of returned items to be relevant to a particular country. If omitted, the returned items will be relevant to all countries.\n',
      ),
      'locale?': type('string').describe(
        'The desired language, consisting of a lowercase [ISO 639-1 language code](http://en.wikipedia.org/wiki/ISO_639-1) and an uppercase [ISO 3166-1 alpha-2 country code](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2), joined by an underscore. For example: `es_MX`, meaning "Spanish (Mexico)". Provide this parameter if you want the results returned in a particular language (where available). <br/>\n_**Note**: if `locale` is not supplied, or if the specified language is not available, all strings will be returned in the Spotify default language (American English). The `locale` parameter, combined with the `country` parameter, may give odd results if not carefully matched. For example `country=SE&locale=de_DE` will return a list of categories relevant to Sweden but as German language strings._\n',
      ),
      'timestamp?': type('string').describe(
        'A timestamp in [ISO 8601 format](http://en.wikipedia.org/wiki/ISO_8601): `yyyy-MM-ddTHH:mm:ss`. Use this parameter to specify the user\'s local time to get results tailored for that specific date and time in the day. If not provided, the response defaults to the current UTC time. Example: "2014-10-23T09:00:00" for a user whose local time is 9AM. If there were no featured playlists (or there is no data) at the specified time, the response will revert to the current UTC time.\n',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50')
        .describe('The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
        ),
    })['~standard'],
  },
  response: { '~standard': PagingFeaturedPlaylistObjectSchema['~standard'] },
})

export const getBrowseNewReleasesHandler = defineHandler({
  query: {
    '~standard': type({
      'country?': type('string').describe(
        'A country: an [ISO 3166-1 alpha-2 country code](http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2). Provide this parameter if you want the list of returned items to be relevant to a particular country. If omitted, the returned items will be relevant to all countries.\n',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50')
        .describe('The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
        ),
    })['~standard'],
  },
  response: { '~standard': type({ albums: PagingSimplifiedAlbumObjectSchema })['~standard'] },
})

export const getChaptersHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('string').describe(
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `ids=0IsXVP0JmcB2adSE338GkK,3ZXb8FKZGU0EHALYX6uCzU`. Maximum: 50 IDs.\n',
      ),
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ chapters: type(ChapterObjectSchema).array() })['~standard'] },
})

export const getChaptersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids)\nfor the chapter.\n',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
    })['~standard'],
  },
  response: { '~standard': ChapterObjectSchema['~standard'] },
})

export const getEpisodesHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('string').describe(
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids) for the episodes. Maximum: 50 IDs.\n',
      ),
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ episodes: type(EpisodeObjectSchema).array() })['~standard'] },
})

export const getEpisodesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) for the episode.',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
    })['~standard'],
  },
  response: { '~standard': EpisodeObjectSchema['~standard'] },
})

export const getMarketsHandler = defineHandler({
  response: { '~standard': type({ 'markets?': 'string[]' })['~standard'] },
})

export const getMeHandler = defineHandler({
  response: { '~standard': PrivateUserObjectSchema['~standard'] },
})

export const getMeAlbumsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50')
        .describe('The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
        ),
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
    })['~standard'],
  },
  response: { '~standard': PagingSavedAlbumObjectSchema['~standard'] },
})

export const putMeAlbumsHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('string').describe(
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids) for the albums. Maximum: 20 IDs.\n',
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'ids?': type('string[]').describe(
        'A JSON array of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `["4iV5W9uYEdYUVa79Axb7Rh", "1301WleyT98MSxVHPZCA6M"]`<br/>A maximum of 50 items can be specified in one request. _**Note**: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored._\n',
      ),
      '+': 'delete',
    })['~standard'],
  },
})

export const deleteMeAlbumsHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('string').describe(
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids) for the albums. Maximum: 20 IDs.\n',
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'ids?': type('string[]').describe(
        'A JSON array of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `["4iV5W9uYEdYUVa79Axb7Rh", "1301WleyT98MSxVHPZCA6M"]`<br/>A maximum of 50 items can be specified in one request. _**Note**: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored._\n',
      ),
      '+': 'delete',
    })['~standard'],
  },
})

export const getMeAlbumsContainsHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('string').describe(
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids) for the albums. Maximum: 20 IDs.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': type('boolean[]')['~standard'] },
})

export const getMeAudiobooksHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50')
        .describe('The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
        ),
    })['~standard'],
  },
  response: { '~standard': PagingSavedAudiobookObjectSchema['~standard'] },
})

export const putMeAudiobooksHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('string').describe(
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `ids=18yVqkdbdRvS24c0Ilj2ci,1HGw3J3NxZO1TP1BTtVhpZ`. Maximum: 50 IDs.\n',
      ),
    })['~standard'],
  },
})

export const deleteMeAudiobooksHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('string').describe(
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `ids=18yVqkdbdRvS24c0Ilj2ci,1HGw3J3NxZO1TP1BTtVhpZ`. Maximum: 50 IDs.\n',
      ),
    })['~standard'],
  },
})

export const getMeAudiobooksContainsHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('string').describe(
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `ids=18yVqkdbdRvS24c0Ilj2ci,1HGw3J3NxZO1TP1BTtVhpZ`. Maximum: 50 IDs.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': type('boolean[]')['~standard'] },
})

export const getMeEpisodesHandler = defineHandler({
  query: {
    '~standard': type({
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50')
        .describe('The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
        ),
    })['~standard'],
  },
  response: { '~standard': PagingSavedEpisodeObjectSchema['~standard'] },
})

export const putMeEpisodesHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('string').describe(
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). Maximum: 50 IDs.\n',
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      ids: type('string[]').describe(
        'A JSON array of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). <br/>A maximum of 50 items can be specified in one request. _**Note**: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored._\n',
      ),
      '+': 'delete',
    })['~standard'],
  },
})

export const deleteMeEpisodesHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('string').describe(
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `ids=4iV5W9uYEdYUVa79Axb7Rh,1301WleyT98MSxVHPZCA6M`. Maximum: 50 IDs.\n',
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'ids?': type('string[]').describe(
        'A JSON array of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). <br/>A maximum of 50 items can be specified in one request. _**Note**: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored._\n',
      ),
      '+': 'delete',
    })['~standard'],
  },
})

export const getMeEpisodesContainsHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('string').describe(
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids) for the episodes. Maximum: 50 IDs.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': type('boolean[]')['~standard'] },
})

export const getMeFollowingHandler = defineHandler({
  query: {
    '~standard': type({
      type: type("'artist'").describe('The ID type: currently only `artist` is supported.\n'),
      'after?': type('string').describe(
        'The last artist ID retrieved from the previous request.\n',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50')
        .describe('The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n'),
    })['~standard'],
  },
  response: {
    '~standard': type({ artists: CursorPagingSimplifiedArtistObjectSchema })['~standard'],
  },
})

export const putMeFollowingHandler = defineHandler({
  query: {
    '~standard': type({
      type: type("'artist' | 'user'").describe('The ID type.\n'),
      ids: type('string').describe(
        'A comma-separated list of the artist or the user [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids).\nA maximum of 50 IDs can be sent in one request.\n',
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      ids: type('string[]').describe(
        'A JSON array of the artist or user [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids).\nFor example: `{ids:["74ASZWbe4lXaubB36ztrGX", "08td7MxkoHQkXnWAYD8d6Q"]}`. A maximum of 50 IDs can be sent in one request. _**Note**: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored._\n',
      ),
      '+': 'delete',
    })['~standard'],
  },
})

export const deleteMeFollowingHandler = defineHandler({
  query: {
    '~standard': type({
      type: type("'artist' | 'user'").describe('The ID type: either `artist` or `user`.\n'),
      ids: type('string').describe(
        'A comma-separated list of the artist or the user [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `ids=74ASZWbe4lXaubB36ztrGX,08td7MxkoHQkXnWAYD8d6Q`. A maximum of 50 IDs can be sent in one request.\n',
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'ids?': type('string[]').describe(
        'A JSON array of the artist or user [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `{ids:["74ASZWbe4lXaubB36ztrGX", "08td7MxkoHQkXnWAYD8d6Q"]}`. A maximum of 50 IDs can be sent in one request. _**Note**: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored._\n',
      ),
      '+': 'delete',
    })['~standard'],
  },
})

export const getMeFollowingContainsHandler = defineHandler({
  query: {
    '~standard': type({
      type: type("'artist' | 'user'").describe('The ID type: either `artist` or `user`.\n'),
      ids: type('string').describe(
        'A comma-separated list of the artist or the user [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids) to check. For example: `ids=74ASZWbe4lXaubB36ztrGX,08td7MxkoHQkXnWAYD8d6Q`. A maximum of 50 IDs can be sent in one request.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': type('boolean[]')['~standard'] },
})

export const getMePlayerHandler = defineHandler({
  query: {
    '~standard': type({
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
      'additional_types?': type('string').describe(
        'A comma-separated list of item types that your client supports besides the default `track` type. Valid types are: `track` and `episode`.<br/>\n_**Note**: This parameter was introduced to allow existing clients to maintain their current behaviour and might be deprecated in the future._<br/>\nIn addition to providing this parameter, make sure that your client properly handles cases of new types in the future by checking against the `type` field of each object.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': CurrentlyPlayingContextObjectSchema['~standard'] },
})

export const putMePlayerHandler = defineHandler({
  json: {
    '~standard': type({
      device_ids: type('string[]').describe(
        'A JSON array containing the ID of the device on which playback should be started/transferred.<br/>For example:`{device_ids:["74ASZWbe4lXaubB36ztrGX"]}`<br/>_**Note**: Although an array is accepted, only a single device_id is currently supported. Supplying more than one will return `400 Bad Request`_\n',
      ),
      'play?': type('boolean').describe(
        '**true**: ensure playback happens on new device.<br/>**false** or not provided: keep the current playback state.\n',
      ),
      '+': 'delete',
    })['~standard'],
  },
})

export const getMePlayerCurrentlyPlayingHandler = defineHandler({
  query: {
    '~standard': type({
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
      'additional_types?': type('string').describe(
        'A comma-separated list of item types that your client supports besides the default `track` type. Valid types are: `track` and `episode`.<br/>\n_**Note**: This parameter was introduced to allow existing clients to maintain their current behaviour and might be deprecated in the future._<br/>\nIn addition to providing this parameter, make sure that your client properly handles cases of new types in the future by checking against the `type` field of each object.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': CurrentlyPlayingObjectSchema['~standard'] },
})

export const getMePlayerDevicesHandler = defineHandler({
  response: { '~standard': DevicesObjectSchema['~standard'] },
})

export const postMePlayerNextHandler = defineHandler({
  query: {
    '~standard': type({
      'device_id?': type('string').describe(
        "The id of the device this command is targeting. If not supplied, the user's currently active device is the target.",
      ),
    })['~standard'],
  },
})

export const putMePlayerPauseHandler = defineHandler({
  query: {
    '~standard': type({
      'device_id?': type('string').describe(
        "The id of the device this command is targeting. If not supplied, the user's currently active device is the target.\n",
      ),
    })['~standard'],
  },
})

export const putMePlayerPlayHandler = defineHandler({
  query: {
    '~standard': type({
      'device_id?': type('string').describe(
        "The id of the device this command is targeting. If not supplied, the user's currently active device is the target.",
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'context_uri?': type('string').describe(
        'Optional. Spotify URI of the context to play.\nValid contexts are albums, artists & playlists.\n`{context_uri:"spotify:album:1Je1IMUlBXcx1Fz0WE7oPT"}`\n',
      ),
      'offset?': type('unknown').describe(
        'Optional. Indicates from where in the context playback should start. Only available when context_uri corresponds to an album or playlist object\n"position" is zero based and can’t be negative. Example: `"offset": {"position": 5}`\n"uri" is a string representing the uri of the item to start at. Example: `"offset": {"uri": "spotify:track:1301WleyT98MSxVHPZCA6M"}`\n',
      ),
      'position_ms?': type('number.integer').describe(
        'Indicates from what position to start playback. Must be a positive number. Passing in a position that is greater than the length of the track will cause the player to start playing the next song.\n',
      ),
      'uris?': type('string[]').describe(
        'Optional. A JSON array of the Spotify track URIs to play.\nFor example: `{"uris": ["spotify:track:4iV5W9uYEdYUVa79Axb7Rh", "spotify:track:1301WleyT98MSxVHPZCA6M"]}`\n',
      ),
      '+': 'delete',
    })['~standard'],
  },
})

export const postMePlayerPreviousHandler = defineHandler({
  query: {
    '~standard': type({
      'device_id?': type('string').describe(
        "The id of the device this command is targeting. If\nnot supplied, the user's currently active device is the target.\n",
      ),
    })['~standard'],
  },
})

export const getMePlayerQueueHandler = defineHandler({
  response: { '~standard': QueueObjectSchema['~standard'] },
})

export const postMePlayerQueueHandler = defineHandler({
  query: {
    '~standard': type({
      uri: type('string').describe(
        'The uri of the item to add to the queue. Must be a track or an episode uri.\n',
      ),
      'device_id?': type('string').describe(
        "The id of the device this command is targeting. If\nnot supplied, the user's currently active device is the target.\n",
      ),
    })['~standard'],
  },
})

export const getMePlayerRecentlyPlayedHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50')
        .describe('The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n'),
      'after?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'A Unix timestamp in milliseconds. Returns all items\nafter (but not including) this cursor position. If `after` is specified, `before`\nmust not be specified.\n',
        ),
      'before?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'A Unix timestamp in milliseconds. Returns all items\nbefore (but not including) this cursor position. If `before` is specified,\n`after` must not be specified.\n',
        ),
    })['~standard'],
  },
  response: { '~standard': CursorPagingPlayHistoryObjectSchema['~standard'] },
})

export const putMePlayerRepeatHandler = defineHandler({
  query: {
    '~standard': type({
      state: type('string').describe(
        '**track**, **context** or **off**.<br/>\n**track** will repeat the current track.<br/>\n**context** will repeat the current context.<br/>\n**off** will turn repeat off.\n',
      ),
      'device_id?': type('string').describe(
        "The id of the device this command is targeting. If\nnot supplied, the user's currently active device is the target.\n",
      ),
    })['~standard'],
  },
})

export const putMePlayerSeekHandler = defineHandler({
  query: {
    '~standard': type({
      position_ms: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'The position in milliseconds to seek to. Must be a\npositive number. Passing in a position that is greater than the length of\nthe track will cause the player to start playing the next song.\n',
        ),
      'device_id?': type('string').describe(
        "The id of the device this command is targeting. If\nnot supplied, the user's currently active device is the target.\n",
      ),
    })['~standard'],
  },
})

export const putMePlayerShuffleHandler = defineHandler({
  query: {
    '~standard': type({
      state: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "**true** : Shuffle user's playback.<br/>\n**false** : Do not shuffle user's playback.\n",
        ),
      'device_id?': type('string').describe(
        "The id of the device this command is targeting. If\nnot supplied, the user's currently active device is the target.\n",
      ),
    })['~standard'],
  },
})

export const putMePlayerVolumeHandler = defineHandler({
  query: {
    '~standard': type({
      volume_percent: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The volume to set. Must be a value from 0 to 100 inclusive.\n'),
      'device_id?': type('string').describe(
        "The id of the device this command is targeting. If not supplied, the user's currently active device is the target.\n",
      ),
    })['~standard'],
  },
})

export const getMePlaylistsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50')
        .describe('The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          "'The index of the first playlist to return. Default:\n0 (the first object). Maximum offset: 100.000\\. Use with `limit` to get the\nnext set of playlists.'\n",
        ),
    })['~standard'],
  },
  response: { '~standard': PagingPlaylistObjectSchema['~standard'] },
})

export const getMeShowsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50')
        .describe('The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
        ),
    })['~standard'],
  },
  response: { '~standard': PagingSavedShowObjectSchema['~standard'] },
})

export const putMeShowsHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('string').describe(
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids) for the shows. Maximum: 50 IDs.\n',
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'ids?': type('string[]').describe(
        'A JSON array of the [Spotify IDs](https://developer.spotify.com/documentation/web-api/#spotify-uris-and-ids).  \nA maximum of 50 items can be specified in one request. *Note: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored.*',
      ),
    })['~standard'],
  },
})

export const deleteMeShowsHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('string').describe(
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids) for the shows. Maximum: 50 IDs.\n',
      ),
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'ids?': type('string[]').describe(
        'A JSON array of the [Spotify IDs](https://developer.spotify.com/documentation/web-api/#spotify-uris-and-ids).  \nA maximum of 50 items can be specified in one request. *Note: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored.*',
      ),
    })['~standard'],
  },
})

export const getMeShowsContainsHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('string').describe(
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids) for the shows. Maximum: 50 IDs.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': type('boolean[]')['~standard'] },
})

export const getMeTopArtistsHandler = defineHandler({
  query: {
    '~standard': type({
      'time_range?': type('string').describe(
        'Over what time frame the affinities are computed. Valid values: `long_term` (calculated from several years of data and including all new data as it becomes available), `medium_term` (approximately last 6 months), `short_term` (approximately last 4 weeks). Default: `medium_term`\n',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50')
        .describe('The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
        ),
    })['~standard'],
  },
  response: { '~standard': PagingArtistObjectSchema['~standard'] },
})

export const getMeTopTracksHandler = defineHandler({
  query: {
    '~standard': type({
      'time_range?': type('string').describe(
        'Over what time frame the affinities are computed. Valid values: `long_term` (calculated from several years of data and including all new data as it becomes available), `medium_term` (approximately last 6 months), `short_term` (approximately last 4 weeks). Default: `medium_term`\n',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50')
        .describe('The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
        ),
    })['~standard'],
  },
  response: { '~standard': PagingTrackObjectSchema['~standard'] },
})

export const getMeTracksHandler = defineHandler({
  query: {
    '~standard': type({
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50')
        .describe('The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
        ),
    })['~standard'],
  },
  response: { '~standard': PagingSavedTrackObjectSchema['~standard'] },
})

export const putMeTracksHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('string').describe(
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `ids=4iV5W9uYEdYUVa79Axb7Rh,1301WleyT98MSxVHPZCA6M`. Maximum: 50 IDs.\n',
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      ids: type('string[]').describe(
        'A JSON array of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `["4iV5W9uYEdYUVa79Axb7Rh", "1301WleyT98MSxVHPZCA6M"]`<br/>A maximum of 50 items can be specified in one request. _**Note**: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored._\n',
      ),
      '+': 'delete',
    })['~standard'],
  },
})

export const deleteMeTracksHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('string').describe(
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `ids=4iV5W9uYEdYUVa79Axb7Rh,1301WleyT98MSxVHPZCA6M`. Maximum: 50 IDs.\n',
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'ids?': type('string[]').describe(
        'A JSON array of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `["4iV5W9uYEdYUVa79Axb7Rh", "1301WleyT98MSxVHPZCA6M"]`<br/>A maximum of 50 items can be specified in one request. _**Note**: if the `ids` parameter is present in the query string, any IDs listed here in the body will be ignored._\n',
      ),
      '+': 'delete',
    })['~standard'],
  },
})

export const getMeTracksContainsHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('string').describe(
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `ids=4iV5W9uYEdYUVa79Axb7Rh,1301WleyT98MSxVHPZCA6M`. Maximum: 50 IDs.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': type('boolean[]')['~standard'] },
})

export const getPlaylistsPlaylistIdHandler = defineHandler({
  param: {
    '~standard': type({
      playlist_id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
      'fields?': type('string').describe(
        "Filters for the query: a comma-separated list of the\nfields to return. If omitted, all fields are returned. For example, to get\njust the playlist''s description and URI: `fields=description,uri`. A dot\nseparator can be used to specify non-reoccurring fields, while parentheses\ncan be used to specify reoccurring fields within objects. For example, to\nget just the added date and user ID of the adder: `fields=tracks.items(added_at,added_by.id)`.\nUse multiple parentheses to drill down into nested objects, for example: `fields=tracks.items(track(name,href,album(name,href)))`.\nFields can be excluded by prefixing them with an exclamation mark, for example:\n`fields=tracks.items(track(name,href,album(!name,href)))`\n",
      ),
      'additional_types?': type('string').describe(
        'A comma-separated list of item types that your client supports besides the default `track` type. Valid types are: `track` and `episode`.<br/>\n_**Note**: This parameter was introduced to allow existing clients to maintain their current behaviour and might be deprecated in the future._<br/>\nIn addition to providing this parameter, make sure that your client properly handles cases of new types in the future by checking against the `type` field of each object.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': PlaylistObjectSchema['~standard'] },
})

export const putPlaylistsPlaylistIdHandler = defineHandler({
  param: {
    '~standard': type({
      playlist_id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'collaborative?': type('boolean').describe(
        'If `true`, the playlist will become collaborative and other users will be able to modify the playlist in their Spotify client. <br/>\n_**Note**: You can only set `collaborative` to `true` on non-public playlists._\n',
      ),
      'description?': type('string').describe(
        'Value for playlist description as displayed in Spotify Clients and in the Web API.\n',
      ),
      'name?': type('string').describe(
        'The new name for the playlist, for example `"My New Playlist Title"`\n',
      ),
      'public?': type('boolean').describe(
        'If `true` the playlist will be public, if `false` it will be private.\n',
      ),
      '+': 'delete',
    })['~standard'],
  },
})

export const putPlaylistsPlaylistIdFollowersHandler = defineHandler({
  param: {
    '~standard': type({
      playlist_id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'public?': type('boolean').describe(
        "Defaults to `true`. If `true` the playlist will be included in user's public playlists, if `false` it will remain private.\n",
      ),
      '+': 'delete',
    })['~standard'],
  },
})

export const deletePlaylistsPlaylistIdFollowersHandler = defineHandler({
  param: {
    '~standard': type({
      playlist_id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
      ),
    })['~standard'],
  },
})

export const getPlaylistsPlaylistIdFollowersContainsHandler = defineHandler({
  param: {
    '~standard': type({
      playlist_id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      ids: type('string').describe(
        'A comma-separated list of [Spotify User IDs](/documentation/web-api/#spotify-uris-and-ids) ; the ids of the users that you want to check to see if they follow the playlist. Maximum: 5 ids.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': type('boolean[]')['~standard'] },
})

export const getPlaylistsPlaylistIdImagesHandler = defineHandler({
  param: {
    '~standard': type({
      playlist_id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': type(ImageObjectSchema).array()['~standard'] },
})

export const putPlaylistsPlaylistIdImagesHandler = defineHandler({
  param: {
    '~standard': type({
      playlist_id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
      ),
    })['~standard'],
  },
})

export const getPlaylistsPlaylistIdTracksHandler = defineHandler({
  param: {
    '~standard': type({
      playlist_id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
      'fields?': type('string').describe(
        'Filters for the query: a comma-separated list of the\nfields to return. If omitted, all fields are returned. For example, to get\njust the total number of items and the request limit:<br/>`fields=total,limit`<br/>A\ndot separator can be used to specify non-reoccurring fields, while parentheses\ncan be used to specify reoccurring fields within objects. For example, to\nget just the added date and user ID of the adder:<br/>`fields=items(added_at,added_by.id)`<br/>Use\nmultiple parentheses to drill down into nested objects, for example:<br/>`fields=items(track(name,href,album(name,href)))`<br/>Fields\ncan be excluded by prefixing them with an exclamation mark, for example:<br/>`fields=items.track.album(!external_urls,images)`\n',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe(
          'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 100.\n',
        ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
        ),
      'additional_types?': type('string').describe(
        'A comma-separated list of item types that your client supports besides the default `track` type. Valid types are: `track` and `episode`.<br/>\n_**Note**: This parameter was introduced to allow existing clients to maintain their current behaviour and might be deprecated in the future._<br/>\nIn addition to providing this parameter, make sure that your client properly handles cases of new types in the future by checking against the `type` field of each object.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': PagingPlaylistTrackObjectSchema['~standard'] },
})

export const putPlaylistsPlaylistIdTracksHandler = defineHandler({
  param: {
    '~standard': type({
      playlist_id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'uris?': type('string').describe(
        'A comma-separated list of [Spotify URIs](/documentation/web-api/#spotify-uris-and-ids) to set, can be track or episode URIs. For example: `uris=spotify:track:4iV5W9uYEdYUVa79Axb7Rh,spotify:track:1301WleyT98MSxVHPZCA6M,spotify:episode:512ojhOuo1ktJprKbVcKyQ`<br/>A maximum of 100 items can be set in one request.\n',
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'insert_before?': type('number.integer').describe(
        'The position where the items should be inserted.<br/>To reorder the items to the end of the playlist, simply set _insert_before_ to the position after the last item.<br/>Examples:<br/>To reorder the first item to the last position in a playlist with 10 items, set _range_start_ to 0, and _insert_before_ to 10.<br/>To reorder the last item in a playlist with 10 items to the start of the playlist, set _range_start_ to 9, and _insert_before_ to 0.\n',
      ),
      'range_length?': type('number.integer').describe(
        'The amount of items to be reordered. Defaults to 1 if not set.<br/>The range of items to be reordered begins from the _range_start_ position, and includes the _range_length_ subsequent items.<br/>Example:<br/>To move the items at index 9-10 to the start of the playlist, _range_start_ is set to 9, and _range_length_ is set to 2.\n',
      ),
      'range_start?': type('number.integer').describe(
        'The position of the first item to be reordered.\n',
      ),
      'snapshot_id?': type('string').describe(
        "The playlist's snapshot ID against which you want to make the changes.\n",
      ),
      'uris?': 'string[]',
      '+': 'delete',
    })['~standard'],
  },
  response: { '~standard': type({ 'snapshot_id?': 'string' })['~standard'] },
})

export const postPlaylistsPlaylistIdTracksHandler = defineHandler({
  param: {
    '~standard': type({
      playlist_id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'position?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'The position to insert the items, a zero-based index. For example, to insert the items in the first position: `position=0`; to insert the items in the third position: `position=2`. If omitted, the items will be appended to the playlist. Items are added in the order they are listed in the query string or request body.\n',
        ),
      'uris?': type('string').describe(
        'A comma-separated list of [Spotify URIs](/documentation/web-api/#spotify-uris-and-ids) to add, can be track or episode URIs. For example:<br/>`uris=spotify:track:4iV5W9uYEdYUVa79Axb7Rh, spotify:track:1301WleyT98MSxVHPZCA6M, spotify:episode:512ojhOuo1ktJprKbVcKyQ`<br/>A maximum of 100 items can be added in one request. <br/>\n_**Note**: it is likely that passing a large number of item URIs as a query parameter will exceed the maximum length of the request URI. When adding a large number of items, it is recommended to pass them in the request body, see below._\n',
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'position?': type('number.integer').describe(
        'The position to insert the items, a zero-based index. For example, to insert the items in the first position: `position=0` ; to insert the items in the third position: `position=2`. If omitted, the items will be appended to the playlist. Items are added in the order they appear in the uris array. For example: `{"uris": ["spotify:track:4iV5W9uYEdYUVa79Axb7Rh","spotify:track:1301WleyT98MSxVHPZCA6M"], "position": 3}`\n',
      ),
      'uris?': type('string[]').describe(
        'A JSON array of the [Spotify URIs](/documentation/web-api/#spotify-uris-and-ids) to add. For example: `{"uris": ["spotify:track:4iV5W9uYEdYUVa79Axb7Rh","spotify:track:1301WleyT98MSxVHPZCA6M", "spotify:episode:512ojhOuo1ktJprKbVcKyQ"]}`<br/>A maximum of 100 items can be added in one request. _**Note**: if the `uris` parameter is present in the query string, any URIs listed here in the body will be ignored._\n',
      ),
      '+': 'delete',
    })['~standard'],
  },
  response: { '~standard': type({ 'snapshot_id?': 'string' })['~standard'] },
})

export const deletePlaylistsPlaylistIdTracksHandler = defineHandler({
  param: {
    '~standard': type({
      playlist_id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'snapshot_id?': type('string').describe(
        "The playlist's snapshot ID against which you want to make the changes.\nThe API will validate that the specified items exist and in the specified positions and make the changes,\neven if more recent changes have been made to the playlist.\n",
      ),
      tracks: type(type({ 'uri?': type('string').describe('Spotify URI') }))
        .array()
        .describe(
          'An array of objects containing [Spotify URIs](https://developer.spotify.com/documentation/web-api/#spotify-uris-and-ids) of the tracks or episodes to remove.\nFor example: `{ "tracks": [{ "uri": "spotify:track:4iV5W9uYEdYUVa79Axb7Rh" },{ "uri": "spotify:track:1301WleyT98MSxVHPZCA6M" }] }`. A maximum of 100 objects can be sent at once.\n',
        ),
    })['~standard'],
  },
  response: { '~standard': type({ 'snapshot_id?': 'string' })['~standard'] },
})

export const getRecommendationsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe(
          'The target size of the list of recommended tracks. For seeds with unusually small pools or when highly restrictive filtering is applied, it may be impossible to generate the requested number of recommended tracks. Debugging information for such cases is available in the response. Default: 20\\. Minimum: 1\\. Maximum: 100.\n',
        ),
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
      'seed_artists?': type('string').describe(
        'A comma separated list of [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids) for seed artists.  Up to 5 seed values may be provided in any combination of `seed_artists`, `seed_tracks` and `seed_genres`.\n',
      ),
      'seed_genres?': type('string').describe(
        'A comma separated list of any genres in the set of [available genre seeds](#available-genre-seeds).  Up to 5 seed values may be provided in any combination of `seed_artists`, `seed_tracks` and `seed_genres`.\n',
      ),
      'seed_tracks?': type('string').describe(
        'A comma separated list of [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids) for a seed track.  Up to 5 seed values may be provided in any combination of `seed_artists`, `seed_tracks` and `seed_genres`.\n',
      ),
      'min_acousticness?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1')
        .describe(
          'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
        ),
      'max_acousticness?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1')
        .describe(
          'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
        ),
      'target_acousticness?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1')
        .describe(
          'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
        ),
      'min_danceability?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1')
        .describe(
          'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
        ),
      'max_danceability?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1')
        .describe(
          'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
        ),
      'target_danceability?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1')
        .describe(
          'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
        ),
      'min_duration_ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
        ),
      'max_duration_ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
        ),
      'target_duration_ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Target duration of the track (ms)'),
      'min_energy?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1')
        .describe(
          'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
        ),
      'max_energy?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1')
        .describe(
          'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
        ),
      'target_energy?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1')
        .describe(
          'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
        ),
      'min_instrumentalness?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1')
        .describe(
          'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
        ),
      'max_instrumentalness?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1')
        .describe(
          'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
        ),
      'target_instrumentalness?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1')
        .describe(
          'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
        ),
      'min_key?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 11')
        .describe(
          'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
        ),
      'max_key?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 11')
        .describe(
          'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
        ),
      'target_key?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 11')
        .describe(
          'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
        ),
      'min_liveness?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1')
        .describe(
          'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
        ),
      'max_liveness?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1')
        .describe(
          'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
        ),
      'target_liveness?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1')
        .describe(
          'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
        ),
      'min_loudness?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
        ),
      'max_loudness?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
        ),
      'target_loudness?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
        ),
      'min_mode?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1')
        .describe(
          'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
        ),
      'max_mode?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1')
        .describe(
          'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
        ),
      'target_mode?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1')
        .describe(
          'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
        ),
      'min_popularity?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100')
        .describe(
          'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
        ),
      'max_popularity?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100')
        .describe(
          'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
        ),
      'target_popularity?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100')
        .describe(
          'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
        ),
      'min_speechiness?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1')
        .describe(
          'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
        ),
      'max_speechiness?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1')
        .describe(
          'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
        ),
      'target_speechiness?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1')
        .describe(
          'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
        ),
      'min_tempo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
        ),
      'max_tempo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
        ),
      'target_tempo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Target tempo (BPM)'),
      'min_time_signature?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 11')
        .describe(
          'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
        ),
      'max_time_signature?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
        ),
      'target_time_signature?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
        ),
      'min_valence?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1')
        .describe(
          'For each tunable track attribute, a hard floor on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `min_tempo=140` would restrict results to only those tracks with a tempo of greater than 140 beats per minute.\n',
        ),
      'max_valence?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1')
        .describe(
          'For each tunable track attribute, a hard ceiling on the selected track attribute’s value can be provided. See tunable track attributes below for the list of available options. For example, `max_instrumentalness=0.35` would filter out most tracks that are likely to be instrumental.\n',
        ),
      'target_valence?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1')
        .describe(
          'For each of the tunable track attributes (below) a target value may be provided. Tracks with the attribute values nearest to the target values will be preferred. For example, you might request `target_energy=0.6` and `target_danceability=0.8`. All target values will be weighed equally in ranking results.\n',
        ),
    })['~standard'],
  },
  response: { '~standard': RecommendationsObjectSchema['~standard'] },
})

export const getRecommendationsAvailableGenreSeedsHandler = defineHandler({
  response: { '~standard': type({ genres: 'string[]' })['~standard'] },
})

export const getSearchHandler = defineHandler({
  query: {
    '~standard': type({
      q: type('string').describe(
        'Your search query.\n\nYou can narrow down your search using field filters. The available filters are `album`, `artist`, `track`, `year`, `upc`, `tag:hipster`, `tag:new`, `isrc`, and `genre`. Each field filter only applies to certain result types.\n\nThe `artist` and `year` filters can be used while searching albums, artists and tracks. You can filter on a single `year` or a range (e.g. 1955-1960).<br />\nThe `album` filter can be used while searching albums and tracks.<br />\nThe `genre` filter can be used while searching artists and tracks.<br />\nThe `isrc` and `track` filters can be used while searching tracks.<br />\nThe `upc`, `tag:new` and `tag:hipster` filters can only be used while searching albums. The `tag:new` filter will return albums released in the past two weeks and `tag:hipster` can be used to return only albums with the lowest 10% popularity.<br />\n',
      ),
      type: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'album' | 'artist' | 'playlist' | 'track' | 'show' | 'episode' | 'audiobook'",
          ).array(),
        )
        .describe(
          'A comma-separated list of item types to search across. Search results include hits\nfrom all the specified item types. For example: `q=abacab&type=album,track` returns\nboth albums and tracks matching "abacab".\n',
        ),
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50')
        .describe('The maximum number of results to return in each item type.\n'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000')
        .describe(
          'The index of the first result to return. Use\nwith limit to get the next page of search results.\n',
        ),
      'include_external?': type("'audio'").describe(
        'If `include_external=audio` is specified it signals that the client can play externally hosted audio content, and marks\nthe content as playable in the response. By default externally hosted audio content is marked as unplayable in the response.\n',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'albums?': PagingSimplifiedAlbumObjectSchema,
      'artists?': PagingArtistObjectSchema,
      'audiobooks?': PagingSimplifiedAudiobookObjectSchema,
      'episodes?': PagingSimplifiedEpisodeObjectSchema,
      'playlists?': PagingPlaylistObjectSchema,
      'shows?': PagingSimplifiedShowObjectSchema,
      'tracks?': PagingTrackObjectSchema,
    })['~standard'],
  },
})

export const getShowsHandler = defineHandler({
  query: {
    '~standard': type({
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
      ids: type('string').describe(
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids) for the shows. Maximum: 50 IDs.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ shows: type(SimplifiedShowObjectSchema).array() })['~standard'] },
})

export const getShowsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids)\nfor the show.\n',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
    })['~standard'],
  },
  response: { '~standard': ShowObjectSchema['~standard'] },
})

export const getShowsIdEpisodesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids)\nfor the show.\n',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50')
        .describe('The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'The index of the first item to return. Default: 0 (the first item). Use with limit to get the next set of items.\n',
        ),
    })['~standard'],
  },
  response: { '~standard': PagingSimplifiedEpisodeObjectSchema['~standard'] },
})

export const getTracksHandler = defineHandler({
  query: {
    '~standard': type({
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
      ids: type('string').describe(
        'A comma-separated list of the [Spotify IDs](/documentation/web-api/#spotify-uris-and-ids). For example: `ids=4iV5W9uYEdYUVa79Axb7Rh,1301WleyT98MSxVHPZCA6M`. Maximum: 50 IDs.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ tracks: type(TrackObjectSchema).array() })['~standard'] },
})

export const getTracksIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').describe(
        'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids)\nfor the track.\n',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'market?': type('string').describe(
        'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
      ),
    })['~standard'],
  },
  response: { '~standard': TrackObjectSchema['~standard'] },
})

export const getUsersUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string').describe(
        "The user's [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids).\n",
      ),
    })['~standard'],
  },
  response: { '~standard': PublicUserObjectSchema['~standard'] },
})

export const getUsersUserIdPlaylistsHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string').describe(
        "The user's [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids).\n",
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50')
        .describe('The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'The index of the first playlist to return. Default:\n0 (the first object). Maximum offset: 100.000\\. Use with `limit` to get the\nnext set of playlists.\n',
        ),
    })['~standard'],
  },
  response: { '~standard': PagingPlaylistObjectSchema['~standard'] },
})

export const postUsersUserIdPlaylistsHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string').describe(
        "The user's [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids).\n",
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'collaborative?': type('boolean').describe(
        'Defaults to `false`. If `true` the playlist will be collaborative. _**Note**: to create a collaborative playlist you must also set `public` to `false`. To create collaborative playlists you must have granted `playlist-modify-private` and `playlist-modify-public` [scopes](/documentation/general/guides/authorization-guide/#list-of-scopes)._\n',
      ),
      'description?': type('string').describe(
        'value for playlist description as displayed in Spotify Clients and in the Web API.\n',
      ),
      name: type('string').describe(
        'The name for the new playlist, for example `"Your Coolest Playlist"`. This name does not need to be unique; a user may have several playlists with the same name.\n',
      ),
      'public?': type('boolean').describe(
        'Defaults to `true`. If `true` the playlist will be public, if `false` it will be private. To be able to create private playlists, the user must have granted the `playlist-modify-private` [scope](/documentation/general/guides/authorization-guide/#list-of-scopes)\n',
      ),
      '+': 'delete',
    })['~standard'],
  },
  response: { '~standard': PlaylistObjectSchema['~standard'] },
})
