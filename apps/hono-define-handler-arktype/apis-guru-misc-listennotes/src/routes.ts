import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AudioFieldSchema = type('string').describe(
  'Audio url of this episode, which can be played directly.',
)

export type AudioField = typeof AudioFieldSchema.infer

export const AudioLengthSecFieldSchema = type('number.integer').describe(
  'Audio length of this episode. In seconds.',
)

export type AudioLengthSecField = typeof AudioLengthSecFieldSchema.infer

export const AvgAudioLengthSecFieldSchema = type('number.integer').describe(
  'Average audio length of all episodes of this podcast. In seconds.',
)

export type AvgAudioLengthSecField = typeof AvgAudioLengthSecFieldSchema.infer

export const BestPodcastsLNUrlFieldSchema = type('string').describe(
  'Url of the list of best podcasts on [ListenNotes.com](https://www.ListenNotes.com).',
)

export type BestPodcastsLNUrlField = typeof BestPodcastsLNUrlFieldSchema.infer

export const CountryFieldSchema = type('string').describe(
  'The country where this podcast is produced.',
)

export type CountryField = typeof CountryFieldSchema.infer

export const PodcastDescriptionFieldSchema = type('string').describe(
  "Html of this episode's full description",
)

export type PodcastDescriptionField = typeof PodcastDescriptionFieldSchema.infer

export const EarliestPubDateMsFieldSchema = type('number.integer').describe(
  'The published date of the oldest episode of this podcast. In milliseconds',
)

export type EarliestPubDateMsField = typeof EarliestPubDateMsFieldSchema.infer

export const EmailFieldSchema = type('string').describe(
  "The email of this podcast's producer. This field is available only in the PRO/ENTERPRISE plan.",
)

export type EmailField = typeof EmailFieldSchema.infer

export const ExplicitFieldSchema = type('boolean').describe(
  'Whether this podcast contains explicit language.',
)

export type ExplicitField = typeof ExplicitFieldSchema.infer

export const PodcastExtraFieldSchema = type({
  'amazon_music_url?': type('string').describe('Amazon Music url for this podcast'),
  'facebook_handle?': type('string').describe('Facebook username affiliated with this podcast'),
  'google_url?': type('string').describe('Google Podcasts url for this podcast'),
  'instagram_handle?': type('string').describe('Instagram username affiliated with this podcast'),
  'linkedin_url?': type('string').describe('LinkedIn url affiliated with this podcast'),
  'patreon_handle?': type('string').describe('Patreon username affiliated with this podcast'),
  'spotify_url?': type('string').describe('Spotify url for this podcast'),
  'twitter_handle?': type('string').describe('Twitter username affiliated with this podcast'),
  'url1?': type('string').describe('Url affiliated with this podcast'),
  'url2?': type('string').describe('Url affiliated with this podcast'),
  'url3?': type('string').describe('Url affiliated with this podcast'),
  'wechat_handle?': type('string').describe('WeChat username affiliated with this podcast'),
  'youtube_url?': type('string').describe('YouTube url affiliated with this podcast'),
})

export type PodcastExtraField = typeof PodcastExtraFieldSchema.infer

export const GenreIdsFieldSchema = type(type('number.integer').describe('Genre ids.')).array()

export type GenreIdsField = typeof GenreIdsFieldSchema.infer

export const PodcastIdFieldSchema = type('string').describe(
  'Podcast id, which can be used to further fetch detailed podcast metadata via `GET /podcasts/{id}`.',
)

export type PodcastIdField = typeof PodcastIdFieldSchema.infer

export const ImageFieldSchema = type('string').describe(
  "Image url for this podcast's artwork. If you are using PRO/ENTERPRISE plan, then it's\na high resolution image (1400x1400). If you are using FREE plan, then it's the same as **thumbnail**,\nlow resolution image (300x300).\n",
)

export type ImageField = typeof ImageFieldSchema.infer

export const IsClaimedFieldSchema = type('boolean').describe(
  'Whether this podcast is claimed by its producer on [ListenNotes.com](https://www.ListenNotes.com).',
)

export type IsClaimedField = typeof IsClaimedFieldSchema.infer

export const ITunesIdFieldSchema = type('number.integer').describe('iTunes id for this podcast.')

export type ITunesIdField = typeof ITunesIdFieldSchema.infer

export const LanguageFieldSchema = type('string').describe(
  'The language of this podcast. You can get all supported languages from `GET /languages`.',
)

export type LanguageField = typeof LanguageFieldSchema.infer

export const LatestEpisodeIdFieldSchema = type('string').describe(
  'The id of the most recently published episode of this podcast, which can be used to further fetch detailed episode metadata via `GET /episodes/{id}`.',
)

export type LatestEpisodeIdField = typeof LatestEpisodeIdFieldSchema.infer

export const LatestPubDateMsFieldSchema = type('number.integer').describe(
  'The published date of the latest episode of this podcast. In milliseconds',
)

export type LatestPubDateMsField = typeof LatestPubDateMsFieldSchema.infer

export const ListenScoreFieldSchema = type('number.integer').describe(
  "The estimated popularity score of a podcast compared to all other rss-based public podcasts in the world on a scale from 0 to 100.\nIf the score is not available, it'll be null. Learn more at listennotes.com/listen-score\n",
)

export type ListenScoreField = typeof ListenScoreFieldSchema.infer

export const ListenScoreGlobalRankFieldSchema = type('string').describe(
  "The estimated popularity ranking of a podcast compared to all other rss-based public podcasts in the world.\nFor example, if the value is 0.5%, then this podcast is one of the top 0.5% most popular shows out of all podcasts globally, ranked by Listen Score.\nIf the ranking is not available, it'll be null. Learn more at listennotes.com/listen-score\n",
)

export type ListenScoreGlobalRankField = typeof ListenScoreGlobalRankFieldSchema.infer

export const PodcastLNUrlFieldSchema = type('string').describe(
  'The url of this podcast on [ListenNotes.com](https://www.ListenNotes.com).',
)

export type PodcastLNUrlField = typeof PodcastLNUrlFieldSchema.infer

export const PodcastLookingForFieldSchema = type({
  'cohosts?': type('boolean').describe('Whether this podcast is looking for cohosts.'),
  'cross_promotion?': type('boolean').describe(
    'Whether this podcast is looking for cross promotion opportunities with other podcasts.',
  ),
  'guests?': type('boolean').describe('Whether this podcast is looking for guests.'),
  'sponsors?': type('boolean').describe('Whether this podcast is looking for sponsors.'),
})

export type PodcastLookingForField = typeof PodcastLookingForFieldSchema.infer

export const PublisherFieldSchema = type('string').describe('Podcast publisher name.')

export type PublisherField = typeof PublisherFieldSchema.infer

export const RssFieldSchema = type('string').describe(
  'RSS url of this podcast. This field is available only in the PRO/ENTERPRISE plan.',
)

export type RssField = typeof RssFieldSchema.infer

export const ThumbnailFieldSchema = type('string').describe(
  "Thumbnail image url for this podcast's artwork (300x300).",
)

export type ThumbnailField = typeof ThumbnailFieldSchema.infer

export const PodcastNameFieldSchema = type('string').describe('Podcast name.')

export type PodcastNameField = typeof PodcastNameFieldSchema.infer

export const TotalEpisodesFieldSchema = type('number.integer').describe(
  'Total number of episodes in this podcast.',
)

export type TotalEpisodesField = typeof TotalEpisodesFieldSchema.infer

export const PodcastTypeFieldSchema = type("'episodic' | 'serial'").describe(
  'The type of this podcast - episodic or serial.',
)

export type PodcastTypeField = typeof PodcastTypeFieldSchema.infer

export const UpdateFrequencyHoursFieldSchema = type('number.integer').describe(
  "How frequently does this podcast release a new episode? In hours. For example, if the value is 166, then it's every 166 hours (or weekly).",
)

export type UpdateFrequencyHoursField = typeof UpdateFrequencyHoursFieldSchema.infer

export const WebsiteFieldSchema = type('string').describe('Website url of this podcast.')

export type WebsiteField = typeof WebsiteFieldSchema.infer

export const PodcastSimpleSchema = type({
  'audio_length_sec?': AvgAudioLengthSecFieldSchema,
  'country?': CountryFieldSchema,
  'description?': PodcastDescriptionFieldSchema,
  'earliest_pub_date_ms?': EarliestPubDateMsFieldSchema,
  'email?': EmailFieldSchema,
  'explicit_content?': ExplicitFieldSchema,
  'extra?': PodcastExtraFieldSchema,
  'genre_ids?': GenreIdsFieldSchema,
  'id?': PodcastIdFieldSchema,
  'image?': ImageFieldSchema,
  'is_claimed?': IsClaimedFieldSchema,
  'itunes_id?': ITunesIdFieldSchema,
  'language?': LanguageFieldSchema,
  'latest_episode_id?': LatestEpisodeIdFieldSchema,
  'latest_pub_date_ms?': LatestPubDateMsFieldSchema,
  'listen_score?': ListenScoreFieldSchema,
  'listen_score_global_rank?': ListenScoreGlobalRankFieldSchema,
  'listennotes_url?': PodcastLNUrlFieldSchema,
  'looking_for?': PodcastLookingForFieldSchema,
  'publisher?': PublisherFieldSchema,
  'rss?': RssFieldSchema,
  'thumbnail?': ThumbnailFieldSchema,
  'title?': PodcastNameFieldSchema,
  'total_episodes?': TotalEpisodesFieldSchema,
  'type?': PodcastTypeFieldSchema,
  'update_frequency_hours?': UpdateFrequencyHoursFieldSchema,
  'website?': WebsiteFieldSchema,
})

export type PodcastSimple = typeof PodcastSimpleSchema.infer

export const BestPodcastsResponseSchema = type({
  has_next: 'boolean',
  has_previous: 'boolean',
  id: type('number.integer').describe('The id of this genre'),
  listennotes_url: BestPodcastsLNUrlFieldSchema,
  name: type('string').describe("This genre's name."),
  next_page_number: 'number.integer',
  page_number: 'number.integer',
  parent_id: type('number.integer').describe('The id of parent genre.'),
  podcasts: type(PodcastSimpleSchema).array(),
  previous_page_number: 'number.integer',
  total: 'number.integer',
})

export type BestPodcastsResponse = typeof BestPodcastsResponseSchema.infer

export const CuratedDescriptionFieldSchema = type('string').describe(
  "This curated list's description.",
)

export type CuratedDescriptionField = typeof CuratedDescriptionFieldSchema.infer

export const CuratedIdFieldSchema = type('string').describe(
  'Curated list id, which can be used to further fetch detailed curated list metadata via `GET /curated_podcasts/{id}`.',
)

export type CuratedIdField = typeof CuratedIdFieldSchema.infer

export const CuratedLNUrlFieldSchema = type('string').describe(
  'The url of this curated list on [ListenNotes.com](https://www.ListenNotes.com).',
)

export type CuratedLNUrlField = typeof CuratedLNUrlFieldSchema.infer

export const CuratedPubDateMsFieldSchema = type('number.integer').describe(
  'Published date of this curated list. In milliseconds.',
)

export type CuratedPubDateMsField = typeof CuratedPubDateMsFieldSchema.infer

export const CuratedSourceDomainFieldSchema = type('string').describe(
  'The domain name of the source of this curated list.',
)

export type CuratedSourceDomainField = typeof CuratedSourceDomainFieldSchema.infer

export const CuratedSourceUrlFieldSchema = type('string').describe(
  'Url of the source of this curated list.',
)

export type CuratedSourceUrlField = typeof CuratedSourceUrlFieldSchema.infer

export const CuratedNameFieldSchema = type('string').describe('Curated list name.')

export type CuratedNameField = typeof CuratedNameFieldSchema.infer

export const CuratedTotalPodcastsFieldSchema = type('number.integer').describe(
  'The total number of podcasts in this curated list.',
)

export type CuratedTotalPodcastsField = typeof CuratedTotalPodcastsFieldSchema.infer

export const CuratedListFullSchema = type({
  'description?': CuratedDescriptionFieldSchema,
  'id?': CuratedIdFieldSchema,
  'listennotes_url?': CuratedLNUrlFieldSchema,
  'podcasts?': type(PodcastSimpleSchema)
    .array()
    .describe('Complete meta data of all podcasts in this curated list.'),
  'pub_date_ms?': CuratedPubDateMsFieldSchema,
  'source_domain?': CuratedSourceDomainFieldSchema,
  'source_url?': CuratedSourceUrlFieldSchema,
  'title?': CuratedNameFieldSchema,
  'total?': CuratedTotalPodcastsFieldSchema,
})

export type CuratedListFull = typeof CuratedListFullSchema.infer

export const PodcastMinimumSchema = type({
  'id?': PodcastIdFieldSchema,
  'image?': ImageFieldSchema,
  'listen_score?': ListenScoreFieldSchema,
  'listen_score_global_rank?': ListenScoreGlobalRankFieldSchema,
  'listennotes_url?': PodcastLNUrlFieldSchema,
  'publisher?': PublisherFieldSchema,
  'thumbnail?': ThumbnailFieldSchema,
  'title?': PodcastNameFieldSchema,
})

export type PodcastMinimum = typeof PodcastMinimumSchema.infer

export const CuratedListSearchResultSchema = type({
  'description_highlighted?': type('string').describe(
    "Highlighted segment of this curated list's description",
  ),
  'description_original?': type('string').describe("Plain text of this curated list's description"),
  'id?': CuratedIdFieldSchema,
  'listennotes_url?': CuratedLNUrlFieldSchema,
  'podcasts?': type(PodcastMinimumSchema)
    .array()
    .describe('Up to 5 podcasts in this curated list.'),
  'pub_date_ms?': CuratedPubDateMsFieldSchema,
  'source_domain?': CuratedSourceDomainFieldSchema,
  'source_url?': CuratedSourceUrlFieldSchema,
  'title_highlighted?': type('string').describe("Highlighted segment of this curated list's title"),
  'title_original?': type('string').describe("Plain text of this curated list's title"),
  'total?': CuratedTotalPodcastsFieldSchema,
}).describe('When **type** is *curated*.')

export type CuratedListSearchResult = typeof CuratedListSearchResultSchema.infer

export const CuratedListSimpleSchema = type({
  'description?': CuratedDescriptionFieldSchema,
  'id?': CuratedIdFieldSchema,
  'listennotes_url?': CuratedLNUrlFieldSchema,
  'podcasts?': type(PodcastMinimumSchema)
    .array()
    .describe('Minimum meta data of up to 5 podcasts in this curated list.'),
  'pub_date_ms?': CuratedPubDateMsFieldSchema,
  'source_domain?': CuratedSourceDomainFieldSchema,
  'source_url?': CuratedSourceUrlFieldSchema,
  'title?': CuratedNameFieldSchema,
  'total?': CuratedTotalPodcastsFieldSchema,
})

export type CuratedListSimple = typeof CuratedListSimpleSchema.infer

export const CustomAudioSchema = type({
  'audio?': type('string').describe('Audio url, which can be played directly.'),
  'audio_length_sec?': type('number.integer').describe('Audio length in seconds.'),
  'image?': type('string').describe('High resolution image url of this custom audio.'),
  'pub_date_ms?': type('number.integer').describe(
    "Published date (in milliseconds) of this custom audio.\nFor now, it's the same as **added_at_ms** of this playlist item.\n",
  ),
  'thumbnail?': type('string').describe('Low resolution image url of this custom audio.'),
  'title?': type('string').describe('Custom audio title.'),
}).describe('A custom audio in a playlist, which is a type of playlist item.')

export type CustomAudio = typeof CustomAudioSchema.infer

export const DeletePodcastResponseSchema = type({
  status: type("'deleted' | 'in review'").describe('The status of this podcast deletion request.'),
})

export type DeletePodcastResponse = typeof DeletePodcastResponseSchema.infer

export const DeletedItemSchema = type({
  'error?': type('string').describe('Why this episode or podcast is deleted?'),
  'id?': type('string').describe('Episode id or podcast id.'),
  'status?': type('string').describe(
    'The status of this episode or podcast. For now, the only possible value is **deleted**.',
  ),
  'title?': type('string').describe('Episode title or podcast title.'),
}).describe(
  'A deleted episode or podcast.\nAn episode or a podcast could be deleted from our podcast database.\nPossible reasons: 1) Podcast producers sometimes delete their old episodes. 2) Copyright issues.\n',
)

export type DeletedItem = typeof DeletedItemSchema.infer

export const EpisodeDescriptionFieldSchema = type('string').describe(
  "Html of this episode's full description",
)

export type EpisodeDescriptionField = typeof EpisodeDescriptionFieldSchema.infer

export const EpisodeIdFieldSchema = type('string').describe(
  'Episode id, which can be used to further fetch detailed episode metadata via `GET /episodes/{id}`.',
)

export type EpisodeIdField = typeof EpisodeIdFieldSchema.infer

export const EpisodeImageFieldSchema = type('string').describe(
  "Image url for this episode.\nIf an episode doesn't have its own image, then this field would be the url of the podcast artwork image.\nIf you are using PRO/ENTERPRISE plan, then it's\na high resolution image (1400x1400). If you are using FREE plan, then it's the same as **thumbnail**,\nlow resolution image (300x300).\n",
)

export type EpisodeImageField = typeof EpisodeImageFieldSchema.infer

export const LinkFieldSchema = type('string').describe('Web link of this episode.')

export type LinkField = typeof LinkFieldSchema.infer

export const EpisodeLNEditUrlFieldSchema = type('string').describe(
  'Edit url of this episode where you can update the audio url if you find the audio is broken.',
)

export type EpisodeLNEditUrlField = typeof EpisodeLNEditUrlFieldSchema.infer

export const EpisodeLNUrlFieldSchema = type('string').describe(
  'The url of this episode on [ListenNotes.com](https://www.ListenNotes.com).',
)

export type EpisodeLNUrlField = typeof EpisodeLNUrlFieldSchema.infer

export const MaybeAudioInvalidFieldSchema = type('boolean').describe(
  "Whether or not this episode's audio is invalid. Podcasters may delete the original audio.",
)

export type MaybeAudioInvalidField = typeof MaybeAudioInvalidFieldSchema.infer

export const EpisodePubDateMsFieldSchema = type('number.integer').describe(
  'Published date for this episode. In millisecond.',
)

export type EpisodePubDateMsField = typeof EpisodePubDateMsFieldSchema.infer

export const EpisodeThumbnailFieldSchema = type('string').describe(
  "Thumbnail image (300x300) url for this episode.\nIf an episode doesn't have its own image, then this field would be the url of the podcast artwork thumbnail image.\n",
)

export type EpisodeThumbnailField = typeof EpisodeThumbnailFieldSchema.infer

export const EpisodeNameFieldSchema = type('string').describe('Episode name.')

export type EpisodeNameField = typeof EpisodeNameFieldSchema.infer

export const TranscriptFieldSchema = type('string').describe(
  "The transcript of this episode, in plain text (with the newline character \\n). If there's not transcript, it is null. This field is available only in the PRO/ENTERPRISE plan.",
)

export type TranscriptField = typeof TranscriptFieldSchema.infer

export const EpisodeFullSchema = type({
  'audio?': AudioFieldSchema,
  'audio_length_sec?': AudioLengthSecFieldSchema,
  'description?': EpisodeDescriptionFieldSchema,
  'explicit_content?': ExplicitFieldSchema,
  'id?': EpisodeIdFieldSchema,
  'image?': EpisodeImageFieldSchema,
  'link?': LinkFieldSchema,
  'listennotes_edit_url?': EpisodeLNEditUrlFieldSchema,
  'listennotes_url?': EpisodeLNUrlFieldSchema,
  'maybe_audio_invalid?': MaybeAudioInvalidFieldSchema,
  'podcast?': PodcastSimpleSchema,
  'pub_date_ms?': EpisodePubDateMsFieldSchema,
  'thumbnail?': EpisodeThumbnailFieldSchema,
  'title?': EpisodeNameFieldSchema,
  'transcript?': TranscriptFieldSchema,
})

export type EpisodeFull = typeof EpisodeFullSchema.infer

export const EpisodeMinimumSchema = type({
  'audio?': AudioFieldSchema,
  'audio_length_sec?': AudioLengthSecFieldSchema,
  'description?': EpisodeDescriptionFieldSchema,
  'explicit_content?': ExplicitFieldSchema,
  'id?': EpisodeIdFieldSchema,
  'image?': ImageFieldSchema,
  'link?': LinkFieldSchema,
  'listennotes_edit_url?': EpisodeLNEditUrlFieldSchema,
  'listennotes_url?': EpisodeLNUrlFieldSchema,
  'maybe_audio_invalid?': MaybeAudioInvalidFieldSchema,
  'pub_date_ms?': EpisodePubDateMsFieldSchema,
  'thumbnail?': ThumbnailFieldSchema,
  'title?': EpisodeNameFieldSchema,
})

export type EpisodeMinimum = typeof EpisodeMinimumSchema.infer

export const PublisherHighlightedFieldSchema = type('string').describe(
  "Highlighted segment of this podcast's publisher name.",
)

export type PublisherHighlightedField = typeof PublisherHighlightedFieldSchema.infer

export const PublisherOriginalFieldSchema = type('string').describe(
  "Plain text of this podcast's publisher name.",
)

export type PublisherOriginalField = typeof PublisherOriginalFieldSchema.infer

export const PodcastTitleHighlightedFieldSchema = type('string').describe(
  'Highlighted segment of podcast name.',
)

export type PodcastTitleHighlightedField = typeof PodcastTitleHighlightedFieldSchema.infer

export const PodcastTitleOriginalFieldSchema = type('string').describe(
  'Plain text of podcast name.',
)

export type PodcastTitleOriginalField = typeof PodcastTitleOriginalFieldSchema.infer

export const EpisodeSearchResultSchema = type({
  'audio?': AudioFieldSchema,
  'audio_length_sec?': AudioLengthSecFieldSchema,
  'description_highlighted?': type('string').describe(
    "Highlighted segment of this episode's description",
  ),
  'description_original?': type('string').describe("Plain text of this episode's description"),
  'explicit_content?': ExplicitFieldSchema,
  'id?': EpisodeIdFieldSchema,
  'image?': EpisodeImageFieldSchema,
  'itunes_id?': ITunesIdFieldSchema,
  'link?': LinkFieldSchema,
  'listennotes_url?': EpisodeLNUrlFieldSchema,
  'podcast?': type({
    'genre_ids?': GenreIdsFieldSchema,
    'id?': PodcastIdFieldSchema,
    'image?': ImageFieldSchema,
    'listen_score?': ListenScoreFieldSchema,
    'listen_score_global_rank?': ListenScoreGlobalRankFieldSchema,
    'listennotes_url?': PodcastLNUrlFieldSchema,
    'publisher_highlighted?': PublisherHighlightedFieldSchema,
    'publisher_original?': PublisherOriginalFieldSchema,
    'thumbnail?': ThumbnailFieldSchema,
    'title_highlighted?': PodcastTitleHighlightedFieldSchema,
    'title_original?': PodcastTitleOriginalFieldSchema,
  }).describe('The podcast that this episode belongs to.'),
  'pub_date_ms?': EpisodePubDateMsFieldSchema,
  'rss?': RssFieldSchema,
  'thumbnail?': EpisodeThumbnailFieldSchema,
  'title_highlighted?': type('string').describe("Highlighted segment of this episode's title"),
  'title_original?': type('string').describe("Plain text of this episode' title"),
  'transcripts_highlighted?': type('string[]').describe(
    'Up to 2 highlighted segments of the audio transcript of this episode.',
  ),
}).describe('When **type** is *episode*.')

export type EpisodeSearchResult = typeof EpisodeSearchResultSchema.infer

export const EpisodeSimpleSchema = type({
  'audio?': AudioFieldSchema,
  'audio_length_sec?': AudioLengthSecFieldSchema,
  'description?': EpisodeDescriptionFieldSchema,
  'explicit_content?': ExplicitFieldSchema,
  'id?': EpisodeIdFieldSchema,
  'image?': EpisodeImageFieldSchema,
  'link?': LinkFieldSchema,
  'listennotes_edit_url?': EpisodeLNEditUrlFieldSchema,
  'listennotes_url?': EpisodeLNUrlFieldSchema,
  'maybe_audio_invalid?': MaybeAudioInvalidFieldSchema,
  'podcast?': PodcastMinimumSchema,
  'pub_date_ms?': EpisodePubDateMsFieldSchema,
  'thumbnail?': EpisodeThumbnailFieldSchema,
  'title?': EpisodeNameFieldSchema,
})

export type EpisodeSimple = typeof EpisodeSimpleSchema.infer

export const GenreSchema = type({
  'id?': type('number.integer').describe('Genre id'),
  'name?': type('string').describe('Genre name.'),
  'parent_id?': type('number.integer').describe('Parent genre id.'),
})

export type Genre = typeof GenreSchema.infer

export const GetCuratedPodcastsResponseSchema = type({
  curated_lists: type(CuratedListSimpleSchema).array(),
  has_next: 'boolean',
  has_previous: 'boolean',
  next_page_number: 'number.integer',
  page_number: 'number.integer',
  previous_page_number: 'number.integer',
  total: 'number.integer',
})

export type GetCuratedPodcastsResponse = typeof GetCuratedPodcastsResponseSchema.infer

export const GetEpisodeRecommendationsResponseSchema = type({
  recommendations: type(EpisodeSimpleSchema).array(),
})

export type GetEpisodeRecommendationsResponse = typeof GetEpisodeRecommendationsResponseSchema.infer

export const GetEpisodesInBatchFormSchema = type({
  ids: type('string').describe('Comma-separated list of episode ids.'),
})

export type GetEpisodesInBatchForm = typeof GetEpisodesInBatchFormSchema.infer

export const GetEpisodesInBatchResponseSchema = type({
  episodes: type(EpisodeSimpleSchema).array(),
})

export type GetEpisodesInBatchResponse = typeof GetEpisodesInBatchResponseSchema.infer

export const GetGenresResponseSchema = type({ genres: type(GenreSchema).array() })

export type GetGenresResponse = typeof GetGenresResponseSchema.infer

export const GetLanguagesResponseSchema = type({ languages: 'string[]' })

export type GetLanguagesResponse = typeof GetLanguagesResponseSchema.infer

export const GetPodcastRecommendationsResponseSchema = type({
  recommendations: type(PodcastSimpleSchema).array(),
})

export type GetPodcastRecommendationsResponse = typeof GetPodcastRecommendationsResponseSchema.infer

export const GetPodcastsInBatchFormSchema = type({
  'ids?': type('string').describe('Comma-separated list of podcast ids.'),
  'itunes_ids?': type('string').describe(
    'Comma-separated Apple Podcasts (iTunes) ids, e.g., 659155419',
  ),
  'next_episode_pub_date?': type('number.integer').describe(
    "For latest episodes pagination. It's the value of **next_episode_pub_date** from the response of last request. If not specified, just return latest 15 episodes.\n",
  ),
  'rsses?': type('string').describe('Comma-separated rss urls.'),
  'show_latest_episodes?': type('0 | 1').describe(
    'Whether or not to fetch up to 15 latest episodes from these podcasts, sorted by pub_date. 1 is yes, and 0 is no.\n',
  ),
  'spotify_ids?': type('string').describe(
    'Comma-separated Spotify ids, e.g., 3DDfEsKDIDrTlnPOiG4ZF4',
  ),
})

export type GetPodcastsInBatchForm = typeof GetPodcastsInBatchFormSchema.infer

export const GetPodcastsInBatchResponseSchema = type({
  'latest_episodes?': type(EpisodeSimpleSchema)
    .array()
    .describe(
      'Up to 10 latest episodes from these podcasts, sorted by **pub_date**. This field shows up only when **show_latest_episodes** is 1.\n',
    ),
  podcasts: type(PodcastSimpleSchema).array(),
})

export type GetPodcastsInBatchResponse = typeof GetPodcastsInBatchResponseSchema.infer

export const GetRegionsResponseSchema = type({ regions: type({}) })

export type GetRegionsResponse = typeof GetRegionsResponseSchema.infer

export const NextEpisodePubDateFieldSchema = type('number.integer').describe(
  'Passed to the **next_episode_pub_date** parameter of `GET /podcasts/{id}` to paginate through episodes of that podcast.',
)

export type NextEpisodePubDateField = typeof NextEpisodePubDateFieldSchema.infer

export const PlaylistDescriptionFieldSchema = type('string').describe('Playlist description.')

export type PlaylistDescriptionField = typeof PlaylistDescriptionFieldSchema.infer

export const PlaylistIdFieldSchema = type('string').describe(
  'A 11-character playlist id, which can be used to further fetch detailed playlist metadata via `GET /playlists/{id}`.',
)

export type PlaylistIdField = typeof PlaylistIdFieldSchema.infer

export const PlaylistImageFieldSchema = type('string').describe(
  'High resolution image url of the playlist.',
)

export type PlaylistImageField = typeof PlaylistImageFieldSchema.infer

export const PlaylistItemSchema = type({
  'added_at_ms?': type('number.integer').describe(
    'Timestamp (in milliseconds) when this item is added.',
  ),
  'data?': type(type(type(EpisodeSimpleSchema).or(PodcastSimpleSchema)).or(CustomAudioSchema)).or(
    DeletedItemSchema,
  ),
  'id?': type('number.integer').describe('Playlist item id.'),
  'notes?': type('string').describe('Notes for this item.'),
  'type?': type("'episode' | 'custom_audio' | 'podcast'").describe(
    "The type of this playlist item.\nIf a playlist is **episode_list**, then an item could be either **episode** or **custom_audio**.\nIf it's **podcast_list**, then an item can only be **podcast**.\n",
  ),
}).describe('An item in a playlist')

export type PlaylistItem = typeof PlaylistItemSchema.infer

export const PlaylistLastTimestampMsFieldSchema = type('number.integer').describe(
  'Passed to the **last_timestamp_ms** parameter of `GET /playlists/{id}` to paginate through items of that playlist.\n',
)

export type PlaylistLastTimestampMsField = typeof PlaylistLastTimestampMsFieldSchema.infer

export const PlaylistListennotesUrlFieldSchema = type('string').describe(
  'The url of this playlist on ListenNotes.com.',
)

export type PlaylistListennotesUrlField = typeof PlaylistListennotesUrlFieldSchema.infer

export const PlaylistNameFieldSchema = type('string').describe('Playlist name.')

export type PlaylistNameField = typeof PlaylistNameFieldSchema.infer

export const PlaylistThumbnailFieldSchema = type('string').describe(
  'Low resolution image url of the playlist.',
)

export type PlaylistThumbnailField = typeof PlaylistThumbnailFieldSchema.infer

export const PlaylistVisibilityFieldSchema = type("'public' | 'unlisted' | 'private'").describe(
  'Visibility of this playlist.',
)

export type PlaylistVisibilityField = typeof PlaylistVisibilityFieldSchema.infer

export const PlaylistResponseSchema = type({
  'description?': PlaylistDescriptionFieldSchema,
  'id?': PlaylistIdFieldSchema,
  'image?': PlaylistImageFieldSchema,
  'items?': type(PlaylistItemSchema).array().describe('A list of playlist items.'),
  'last_timestamp_ms?': PlaylistLastTimestampMsFieldSchema,
  'listennotes_url?': PlaylistListennotesUrlFieldSchema,
  'name?': PlaylistNameFieldSchema,
  'thumbnail?': PlaylistThumbnailFieldSchema,
  'total?': type('number.integer').describe('Total number of items in this playlist.'),
  'total_audio_length_sec?': type('number.integer').describe(
    'Total audio length of all episodes in this playlist, in seconds. It will have a valid value only when type is **episode_list**. In other words, it will be 0 if type is **podcast_list**.',
  ),
  'type?': type("'episode_list' | 'podcast_list'").describe(
    'The type of this playlist, which should be either **episode_list** or **podcast_list**.\n',
  ),
  'visibility?': PlaylistVisibilityFieldSchema,
})

export type PlaylistResponse = typeof PlaylistResponseSchema.infer

export const PlaylistsResponseSchema = type({
  'has_next?': 'boolean',
  'has_previous?': 'boolean',
  'next_page_number?': 'number.integer',
  'page_number?': 'number.integer',
  'playlists?': type(
    type({
      'description?': PlaylistDescriptionFieldSchema,
      'episode_count?': type('number.integer').describe(
        'The number of episodes (including custom audio) in this playlist.',
      ),
      'id?': PlaylistIdFieldSchema,
      'image?': PlaylistImageFieldSchema,
      'last_timestamp_ms?': PlaylistLastTimestampMsFieldSchema,
      'listennotes_url?': PlaylistListennotesUrlFieldSchema,
      'name?': PlaylistNameFieldSchema,
      'podcast_count?': type('number.integer').describe('The number of podcasts in this playlist.'),
      'thumbnail?': PlaylistThumbnailFieldSchema,
      'total_audio_length_sec?': type('number.integer').describe(
        'Total audio length of all episodes in this playlist, in seconds.',
      ),
      'visibility?': PlaylistVisibilityFieldSchema,
    }).describe('A playlist'),
  ).array(),
  'previous_page_number?': 'number.integer',
  'total?': 'number.integer',
})

export type PlaylistsResponse = typeof PlaylistsResponseSchema.infer

export const PodcastAudienceResponseSchema = type({
  'by_regions?': type(
    type({
      'ratio?': type('string').describe('percentage of audience from this specific region'),
      'region?': type('string').describe('2-letter country code of a region.'),
    }),
  ).array(),
})

export type PodcastAudienceResponse = typeof PodcastAudienceResponseSchema.infer

export const PodcastFullSchema = type({
  'audio_length_sec?': AvgAudioLengthSecFieldSchema,
  'country?': CountryFieldSchema,
  'description?': PodcastDescriptionFieldSchema,
  'earliest_pub_date_ms?': EarliestPubDateMsFieldSchema,
  'email?': EmailFieldSchema,
  'episodes?': type(EpisodeMinimumSchema).array(),
  'explicit_content?': ExplicitFieldSchema,
  'extra?': PodcastExtraFieldSchema,
  'genre_ids?': GenreIdsFieldSchema,
  'id?': PodcastIdFieldSchema,
  'image?': ImageFieldSchema,
  'is_claimed?': IsClaimedFieldSchema,
  'itunes_id?': ITunesIdFieldSchema,
  'language?': LanguageFieldSchema,
  'latest_episode_id?': LatestEpisodeIdFieldSchema,
  'latest_pub_date_ms?': LatestPubDateMsFieldSchema,
  'listen_score?': ListenScoreFieldSchema,
  'listen_score_global_rank?': ListenScoreGlobalRankFieldSchema,
  'listennotes_url?': PodcastLNUrlFieldSchema,
  'looking_for?': PodcastLookingForFieldSchema,
  'next_episode_pub_date?': NextEpisodePubDateFieldSchema,
  'publisher?': PublisherFieldSchema,
  'rss?': RssFieldSchema,
  'thumbnail?': ThumbnailFieldSchema,
  'title?': PodcastNameFieldSchema,
  'total_episodes?': TotalEpisodesFieldSchema,
  'type?': PodcastTypeFieldSchema,
  'update_frequency_hours?': UpdateFrequencyHoursFieldSchema,
  'website?': WebsiteFieldSchema,
})

export type PodcastFull = typeof PodcastFullSchema.infer

export const PodcastMinimumRssSchema = type({
  'id?': PodcastIdFieldSchema,
  'image?': ImageFieldSchema,
  'listennotes_url?': PodcastLNUrlFieldSchema,
  'publisher?': PublisherFieldSchema,
  'rss?': RssFieldSchema,
  'thumbnail?': ThumbnailFieldSchema,
  'title?': PodcastNameFieldSchema,
})

export type PodcastMinimumRss = typeof PodcastMinimumRssSchema.infer

export const PodcastSearchResultSchema = type({
  'audio_length_sec?': AvgAudioLengthSecFieldSchema,
  'description_highlighted?': type('string').describe('Highlighted segment of podcast description'),
  'description_original?': type('string').describe('Plain text of podcast description'),
  'earliest_pub_date_ms?': EarliestPubDateMsFieldSchema,
  'email?': EmailFieldSchema,
  'explicit_content?': ExplicitFieldSchema,
  'genre_ids?': GenreIdsFieldSchema,
  'id?': PodcastIdFieldSchema,
  'image?': ImageFieldSchema,
  'itunes_id?': ITunesIdFieldSchema,
  'latest_episode_id?': LatestEpisodeIdFieldSchema,
  'latest_pub_date_ms?': LatestPubDateMsFieldSchema,
  'listen_score?': ListenScoreFieldSchema,
  'listen_score_global_rank?': ListenScoreGlobalRankFieldSchema,
  'listennotes_url?': PodcastLNUrlFieldSchema,
  'publisher_highlighted?': PublisherHighlightedFieldSchema,
  'publisher_original?': PublisherOriginalFieldSchema,
  'rss?': RssFieldSchema,
  'thumbnail?': ThumbnailFieldSchema,
  'title_highlighted?': PodcastTitleHighlightedFieldSchema,
  'title_original?': PodcastTitleOriginalFieldSchema,
  'total_episodes?': TotalEpisodesFieldSchema,
  'update_frequency_hours?': UpdateFrequencyHoursFieldSchema,
  'website?': WebsiteFieldSchema,
}).describe('When **type** is *podcast*.')

export type PodcastSearchResult = typeof PodcastSearchResultSchema.infer

export const PodcastTypeaheadResultSchema = type({
  'explicit_content?': ExplicitFieldSchema,
  'id?': PodcastIdFieldSchema,
  'image?': ImageFieldSchema,
  'publisher_highlighted?': PublisherHighlightedFieldSchema,
  'publisher_original?': PublisherOriginalFieldSchema,
  'thumbnail?': ThumbnailFieldSchema,
  'title_highlighted?': PodcastTitleHighlightedFieldSchema,
  'title_original?': PodcastTitleOriginalFieldSchema,
})

export type PodcastTypeaheadResult = typeof PodcastTypeaheadResultSchema.infer

export const RelatedSearchesResponseSchema = type({
  terms: type('string[]').describe('Related search terms'),
})

export type RelatedSearchesResponse = typeof RelatedSearchesResponseSchema.infer

export const SearchResponseSchema = type({
  'count?': type('number.integer').describe('The number of search results in this page.'),
  'next_offset?': type('number.integer').describe(
    'Pass this value to the **offset** parameter to do pagination of search results.',
  ),
  'results?': type(
    type(type(EpisodeSearchResultSchema).or(PodcastSearchResultSchema)).or(
      CuratedListSearchResultSchema,
    ),
  )
    .array()
    .describe('A list of search results.'),
  'took?': type('number').describe('The time it took to fetch these search results. In seconds.'),
  'total?': type('number.integer').describe('The total number of search results.'),
})

export type SearchResponse = typeof SearchResponseSchema.infer

export const SpellCheckResponseSchema = type({
  corrected_text_html: type('string').describe(
    'The corrected text for the entire search term (multiple words/tokens), where misspelled tokens are replaced with the correct texts and html tags <b><i>',
  ),
  tokens: type(
    type({
      'offset?': type('number.integer').describe(
        'The zero-based offset from the beginning of the text query string to the word that is misspelled',
      ),
      'suggestion?': type('string').describe('A word that corrects the spelling error'),
      'token?': type('string').describe('The misspelled word'),
    }),
  )
    .array()
    .describe('The word in the text query string that is not spelled correctly'),
})

export type SpellCheckResponse = typeof SpellCheckResponseSchema.infer

export const SubmitPodcastFormSchema = type({
  'email?': type('string').describe(
    "A valid email address. If **email** is specified, then we'll notify this email address once the podcast is accepted.",
  ),
  rss: type('string').describe('A valid podcast rss url.'),
})

export type SubmitPodcastForm = typeof SubmitPodcastFormSchema.infer

export const SubmitPodcastResponseSchema = type({
  podcast: PodcastMinimumSchema,
  status: type("'found' | 'in review' | 'rejected'").describe('The status of this submission.'),
})

export type SubmitPodcastResponse = typeof SubmitPodcastResponseSchema.infer

export const TrendingSearchesResponseSchema = type({
  terms: type('string[]').describe('Trending search terms'),
})

export type TrendingSearchesResponse = typeof TrendingSearchesResponseSchema.infer

export const TypeaheadResponseSchema = type({
  'genres?': type(GenreSchema)
    .array()
    .describe("Genre suggestions. It'll show up when the **show_genres** parameter is *1*."),
  'podcasts?': type(PodcastTypeaheadResultSchema)
    .array()
    .describe("Podcast suggestions. It'll show up when the **show_podcasts** parameter is 1."),
  terms: type('string[]').describe('Search term suggestions.'),
})

export type TypeaheadResponse = typeof TypeaheadResponseSchema.infer

export const ApiKeyParamParamsSchema = type('string')
export const GenreIdParamParamsSchema = type('string')
export const QueryParamParamsSchema = type('string')
export const SafeModeParamParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('0 | 1')

export const XListenAPIFreeQuotaHeaderSchema = type('number.integer')
export const XListenAPINextBillingDateHeaderSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
export const XListenAPIUsageHeaderSchema = type('number.integer')
export const XListenAPILatencySecondsHeaderSchema = type('number')

export const BadRequestResponse = {
  description:
    'Something wrong on your end (Client side errors), e.g., missing required parameters.',
}
export const NotFoundResponse = {
  description: 'Endpoint not exist, or podcast / episode not exist.',
}
export const ServerErrorResponse = {
  description: 'Something wrong on our end (Unexpected server errors).',
}
export const TooManyRequestsResponse = {
  description:
    'For FREE plan, exceeding the quota limit; or for all plans, sending too many requests too fast and exceeding the rate limit.',
}
export const UnauthorizedResponse = { description: 'Wrong api key, or your account is suspended.' }

export const getBestPodcastsHandler = defineHandler({
  query: {
    '~standard': type({
      'genre_id?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'region?': 'string',
      'publisher_region?': 'string',
      'language?': 'string',
      'sort?':
        "'recent_added_first' | 'oldest_added_first' | 'recent_published_first' | 'oldest_published_first' | 'listen_score'",
      'safe_mode?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-listenapi-key': 'string' })['~standard'] },
  response: { '~standard': BestPodcastsResponseSchema['~standard'] },
})

export const getCuratedPodcastsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-listenapi-key': 'string' })['~standard'] },
  response: { '~standard': GetCuratedPodcastsResponseSchema['~standard'] },
})

export const getCuratedPodcastsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-listenapi-key': 'string' })['~standard'] },
  response: { '~standard': CuratedListFullSchema['~standard'] },
})

export const postEpisodesHandler = defineHandler({
  header: { '~standard': type({ 'x-listenapi-key': 'string' })['~standard'] },
  form: { '~standard': GetEpisodesInBatchFormSchema['~standard'] },
  response: { '~standard': GetEpisodesInBatchResponseSchema['~standard'] },
})

export const getEpisodesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'show_transcript?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-listenapi-key': 'string' })['~standard'] },
  response: { '~standard': EpisodeFullSchema['~standard'] },
})

export const getEpisodesIdRecommendationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'safe_mode?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-listenapi-key': 'string' })['~standard'] },
  response: { '~standard': GetEpisodeRecommendationsResponseSchema['~standard'] },
})

export const getGenresHandler = defineHandler({
  query: {
    '~standard': type({
      'top_level_only?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-listenapi-key': 'string' })['~standard'] },
  response: { '~standard': GetGenresResponseSchema['~standard'] },
})

export const getJustListenHandler = defineHandler({
  header: { '~standard': type({ 'x-listenapi-key': 'string' })['~standard'] },
  response: { '~standard': EpisodeSimpleSchema['~standard'] },
})

export const getLanguagesHandler = defineHandler({
  header: { '~standard': type({ 'x-listenapi-key': 'string' })['~standard'] },
  response: { '~standard': GetLanguagesResponseSchema['~standard'] },
})

export const getPlaylistsHandler = defineHandler({
  query: {
    '~standard': type({
      'sort?': "'recent_added_first' | 'oldest_added_first' | 'name_a_to_z' | 'name_z_to_a'",
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-listenapi-key': 'string' })['~standard'] },
  response: { '~standard': PlaylistsResponseSchema['~standard'] },
})

export const getPlaylistsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'type?': "'episode_list' | 'podcast_list'",
      'last_timestamp_ms?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?':
        "'recent_added_first' | 'oldest_added_first' | 'recent_published_first' | 'oldest_published_first'",
    })['~standard'],
  },
  header: { '~standard': type({ 'x-listenapi-key': 'string' })['~standard'] },
  response: { '~standard': PlaylistResponseSchema['~standard'] },
})

export const postPodcastsHandler = defineHandler({
  header: { '~standard': type({ 'x-listenapi-key': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'ids?': type('string').describe('Comma-separated list of podcast ids.'),
      'itunes_ids?': type('string').describe(
        'Comma-separated Apple Podcasts (iTunes) ids, e.g., 659155419',
      ),
      'next_episode_pub_date?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          "For latest episodes pagination. It's the value of **next_episode_pub_date** from the response of last request. If not specified, just return latest 15 episodes.\n",
        ),
      'rsses?': type('string').describe('Comma-separated rss urls.'),
      'show_latest_episodes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1')
        .describe(
          'Whether or not to fetch up to 15 latest episodes from these podcasts, sorted by pub_date. 1 is yes, and 0 is no.\n',
        ),
      'spotify_ids?': type('string').describe(
        'Comma-separated Spotify ids, e.g., 3DDfEsKDIDrTlnPOiG4ZF4',
      ),
    })['~standard'],
  },
  response: { '~standard': GetPodcastsInBatchResponseSchema['~standard'] },
})

export const postPodcastsSubmitHandler = defineHandler({
  header: { '~standard': type({ 'x-listenapi-key': 'string' })['~standard'] },
  form: { '~standard': SubmitPodcastFormSchema['~standard'] },
  response: { '~standard': SubmitPodcastResponseSchema['~standard'] },
})

export const getPodcastsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'next_episode_pub_date?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': "'recent_first' | 'oldest_first'",
    })['~standard'],
  },
  header: { '~standard': type({ 'x-listenapi-key': 'string' })['~standard'] },
  response: { '~standard': PodcastFullSchema['~standard'] },
})

export const deletePodcastsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'reason?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-listenapi-key': 'string' })['~standard'] },
  response: { '~standard': DeletePodcastResponseSchema['~standard'] },
})

export const getPodcastsIdAudienceHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-listenapi-key': 'string' })['~standard'] },
  response: { '~standard': PodcastAudienceResponseSchema['~standard'] },
})

export const getPodcastsIdRecommendationsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'safe_mode?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-listenapi-key': 'string' })['~standard'] },
  response: { '~standard': GetPodcastRecommendationsResponseSchema['~standard'] },
})

export const getRegionsHandler = defineHandler({
  header: { '~standard': type({ 'x-listenapi-key': 'string' })['~standard'] },
  response: { '~standard': GetRegionsResponseSchema['~standard'] },
})

export const getRelatedSearchesHandler = defineHandler({
  query: { '~standard': type({ q: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-listenapi-key': 'string' })['~standard'] },
  response: { '~standard': RelatedSearchesResponseSchema['~standard'] },
})

export const getSearchHandler = defineHandler({
  query: {
    '~standard': type({
      q: 'string',
      'sort_by_date?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'type?': "'episode' | 'podcast' | 'curated'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'len_min?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'len_max?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'episode_count_min?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'episode_count_max?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'update_freq_min?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'update_freq_max?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'genre_ids?': 'string',
      'published_before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'published_after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'only_in?': 'string',
      'language?': 'string',
      'region?': 'string',
      'ocid?': 'string',
      'ncid?': 'string',
      'safe_mode?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'unique_podcasts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-listenapi-key': 'string' })['~standard'] },
  response: { '~standard': SearchResponseSchema['~standard'] },
})

export const getSpellcheckHandler = defineHandler({
  query: { '~standard': type({ q: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-listenapi-key': 'string' })['~standard'] },
  response: { '~standard': SpellCheckResponseSchema['~standard'] },
})

export const getTrendingSearchesHandler = defineHandler({
  header: { '~standard': type({ 'x-listenapi-key': 'string' })['~standard'] },
  response: { '~standard': TrendingSearchesResponseSchema['~standard'] },
})

export const getTypeaheadHandler = defineHandler({
  query: {
    '~standard': type({
      q: 'string',
      'show_podcasts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'show_genres?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'safe_mode?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-listenapi-key': 'string' })['~standard'] },
  response: { '~standard': TypeaheadResponseSchema['~standard'] },
})
