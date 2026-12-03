import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AudioFieldSchema = Schema.String.annotate({
  description: 'Audio url of this episode, which can be played directly.',
  jsonSchemaExamples: ['https://www.listennotes.com/e/p/11b34041e804491b9704d11f283c74de/'],
})

export type AudioField = Schema.Schema.Type<typeof AudioFieldSchema>

export const AudioLengthSecFieldSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Audio length of this episode. In seconds.',
  jsonSchemaExamples: [567],
})

export type AudioLengthSecField = Schema.Schema.Type<typeof AudioLengthSecFieldSchema>

export const AvgAudioLengthSecFieldSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Average audio length of all episodes of this podcast. In seconds.',
  jsonSchemaExamples: [1291],
})

export type AvgAudioLengthSecField = Schema.Schema.Type<typeof AvgAudioLengthSecFieldSchema>

export const BestPodcastsLNUrlFieldSchema = Schema.String.annotate({
  description:
    'Url of the list of best podcasts on [ListenNotes.com](https://www.ListenNotes.com).',
  jsonSchemaExamples: ['https://www.listennotes.com/best-business-news-podcasts-95/'],
})

export type BestPodcastsLNUrlField = Schema.Schema.Type<typeof BestPodcastsLNUrlFieldSchema>

export const CountryFieldSchema = Schema.String.annotate({
  description: 'The country where this podcast is produced.',
  jsonSchemaExamples: ['United States'],
})

export type CountryField = Schema.Schema.Type<typeof CountryFieldSchema>

export const PodcastDescriptionFieldSchema = Schema.String.annotate({
  description: "Html of this episode's full description",
  jsonSchemaExamples: [
    "<p>The Star Wars 7x7 Podcast is Rebel-rousing fun for everyday Jedi, between 7 and 14 minutes a day, 7 days a week. Join host Allen Voivod for Star Wars news, history, interviews, trivia, and deep dives into the Star Wars story as told in movies, books, comics, games, cartoons, and more. Subscribe now for your daily dose of Star Wars joy. It's destiny unleashed!</p>",
  ],
})

export type PodcastDescriptionField = Schema.Schema.Type<typeof PodcastDescriptionFieldSchema>

export const EarliestPubDateMsFieldSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'The published date of the oldest episode of this podcast. In milliseconds',
  jsonSchemaExamples: [1470667902000],
})

export type EarliestPubDateMsField = Schema.Schema.Type<typeof EarliestPubDateMsFieldSchema>

export const EmailFieldSchema = Schema.String.annotate({
  description:
    "The email of this podcast's producer. This field is available only in the PRO/ENTERPRISE plan.",
  jsonSchemaExamples: ['hello@example.com'],
})

export type EmailField = Schema.Schema.Type<typeof EmailFieldSchema>

export const ExplicitFieldSchema = Schema.Boolean.annotate({
  description: 'Whether this podcast contains explicit language.',
  jsonSchemaExamples: [false],
})

export type ExplicitField = Schema.Schema.Type<typeof ExplicitFieldSchema>

export const PodcastExtraFieldSchema = Schema.Struct({
  amazon_music_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Amazon Music url for this podcast',
      jsonSchemaExamples: [
        'https://music.amazon.com/podcasts/6fc6d683-9ef3-4850-9c35-8e8b1a42a147/the-lock-sportscast',
      ],
    }),
  ),
  facebook_handle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Facebook username affiliated with this podcast',
      jsonSchemaExamples: ['sw7x7'],
    }),
  ),
  google_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Google Podcasts url for this podcast',
      jsonSchemaExamples: [
        'https://podcasts.google.com/feed/aHR0cHM6Ly9yc3MuYXJ0MTkuY29tL2pvaG4tc29sb21vbi1yZXBvcnRz',
      ],
    }),
  ),
  instagram_handle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Instagram username affiliated with this podcast',
      jsonSchemaExamples: ['sw7x7'],
    }),
  ),
  linkedin_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'LinkedIn url affiliated with this podcast' }),
  ),
  patreon_handle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Patreon username affiliated with this podcast',
      jsonSchemaExamples: ['sw7x7'],
    }),
  ),
  spotify_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Spotify url for this podcast',
      jsonSchemaExamples: ['https://open.spotify.com/show/2rQJUP9Y3HxemiW3JHt9WV'],
    }),
  ),
  twitter_handle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Twitter username affiliated with this podcast',
      jsonSchemaExamples: ['SW7x7podcast'],
    }),
  ),
  url1: Schema.optionalKey(
    Schema.String.annotate({ description: 'Url affiliated with this podcast' }),
  ),
  url2: Schema.optionalKey(
    Schema.String.annotate({ description: 'Url affiliated with this podcast' }),
  ),
  url3: Schema.optionalKey(
    Schema.String.annotate({ description: 'Url affiliated with this podcast' }),
  ),
  wechat_handle: Schema.optionalKey(
    Schema.String.annotate({ description: 'WeChat username affiliated with this podcast' }),
  ),
  youtube_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'YouTube url affiliated with this podcast',
      jsonSchemaExamples: ['https://www.youtube.com/sw7x7'],
    }),
  ),
})

export type PodcastExtraField = Schema.Schema.Type<typeof PodcastExtraFieldSchema>

export const GenreIdsFieldSchema = Schema.Array(
  Schema.Number.check(Schema.isInt()).annotate({ description: 'Genre ids.' }),
).annotate({ jsonSchemaExamples: [[138, 86, 160, 68, 82, 100, 101]] })

export type GenreIdsField = Schema.Schema.Type<typeof GenreIdsFieldSchema>

export const PodcastIdFieldSchema = Schema.String.annotate({
  description:
    'Podcast id, which can be used to further fetch detailed podcast metadata via `GET /podcasts/{id}`.',
  jsonSchemaExamples: ['4d3fe717742d4963a85562e9f84d8c79'],
})

export type PodcastIdField = Schema.Schema.Type<typeof PodcastIdFieldSchema>

export const ImageFieldSchema = Schema.String.annotate({
  description:
    "Image url for this podcast's artwork. If you are using PRO/ENTERPRISE plan, then it's\na high resolution image (1400x1400). If you are using FREE plan, then it's the same as **thumbnail**,\nlow resolution image (300x300).\n",
  jsonSchemaExamples: [
    'https://cdn-images-1.listennotes.com/podcasts/exponent-ben-thompson-james-allworth-OaJSjb4xQv3.1400x1400.jpg',
  ],
})

export type ImageField = Schema.Schema.Type<typeof ImageFieldSchema>

export const IsClaimedFieldSchema = Schema.Boolean.annotate({
  description:
    'Whether this podcast is claimed by its producer on [ListenNotes.com](https://www.ListenNotes.com).',
  jsonSchemaExamples: [true],
})

export type IsClaimedField = Schema.Schema.Type<typeof IsClaimedFieldSchema>

export const ITunesIdFieldSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'iTunes id for this podcast.',
  jsonSchemaExamples: [896354638],
})

export type ITunesIdField = Schema.Schema.Type<typeof ITunesIdFieldSchema>

export const LanguageFieldSchema = Schema.String.annotate({
  description:
    'The language of this podcast. You can get all supported languages from `GET /languages`.',
  jsonSchemaExamples: ['English'],
})

export type LanguageField = Schema.Schema.Type<typeof LanguageFieldSchema>

export const LatestEpisodeIdFieldSchema = Schema.String.annotate({
  description:
    'The id of the most recently published episode of this podcast, which can be used to further fetch detailed episode metadata via `GET /episodes/{id}`.',
  jsonSchemaExamples: ['d057092e57cc4ced80e0efaa196593d9'],
})

export type LatestEpisodeIdField = Schema.Schema.Type<typeof LatestEpisodeIdFieldSchema>

export const LatestPubDateMsFieldSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'The published date of the latest episode of this podcast. In milliseconds',
  jsonSchemaExamples: [1557499770000],
})

export type LatestPubDateMsField = Schema.Schema.Type<typeof LatestPubDateMsFieldSchema>

export const ListenScoreFieldSchema = Schema.Number.check(Schema.isInt()).annotate({
  description:
    "The estimated popularity score of a podcast compared to all other rss-based public podcasts in the world on a scale from 0 to 100.\nIf the score is not available, it'll be null. Learn more at listennotes.com/listen-score\n",
  jsonSchemaExamples: [81],
})

export type ListenScoreField = Schema.Schema.Type<typeof ListenScoreFieldSchema>

export const ListenScoreGlobalRankFieldSchema = Schema.String.annotate({
  description:
    "The estimated popularity ranking of a podcast compared to all other rss-based public podcasts in the world.\nFor example, if the value is 0.5%, then this podcast is one of the top 0.5% most popular shows out of all podcasts globally, ranked by Listen Score.\nIf the ranking is not available, it'll be null. Learn more at listennotes.com/listen-score\n",
  jsonSchemaExamples: ['0.5%'],
})

export type ListenScoreGlobalRankField = Schema.Schema.Type<typeof ListenScoreGlobalRankFieldSchema>

export const PodcastLNUrlFieldSchema = Schema.String.annotate({
  description: 'The url of this podcast on [ListenNotes.com](https://www.ListenNotes.com).',
  jsonSchemaExamples: ['https://www.listennotes.com/c/4d3fe717742d4963a85562e9f84d8c79/'],
})

export type PodcastLNUrlField = Schema.Schema.Type<typeof PodcastLNUrlFieldSchema>

export const PodcastLookingForFieldSchema = Schema.Struct({
  cohosts: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this podcast is looking for cohosts.',
      jsonSchemaExamples: [true],
    }),
  ),
  cross_promotion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this podcast is looking for cross promotion opportunities with other podcasts.',
      jsonSchemaExamples: [true],
    }),
  ),
  guests: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this podcast is looking for guests.',
      jsonSchemaExamples: [true],
    }),
  ),
  sponsors: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this podcast is looking for sponsors.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type PodcastLookingForField = Schema.Schema.Type<typeof PodcastLookingForFieldSchema>

export const PublisherFieldSchema = Schema.String.annotate({
  description: 'Podcast publisher name.',
  jsonSchemaExamples: ['Planet Broadcasting'],
})

export type PublisherField = Schema.Schema.Type<typeof PublisherFieldSchema>

export const RssFieldSchema = Schema.String.annotate({
  description: 'RSS url of this podcast. This field is available only in the PRO/ENTERPRISE plan.',
  jsonSchemaExamples: ['https://sw7x7.libsyn.com/rss'],
})

export type RssField = Schema.Schema.Type<typeof RssFieldSchema>

export const ThumbnailFieldSchema = Schema.String.annotate({
  description: "Thumbnail image url for this podcast's artwork (300x300).",
  jsonSchemaExamples: [
    'https://cdn-images-1.listennotes.com/podcasts/exponent-ben-thompson-james-allworth-OaJSjb4xQv3.300x300.jpg',
  ],
})

export type ThumbnailField = Schema.Schema.Type<typeof ThumbnailFieldSchema>

export const PodcastNameFieldSchema = Schema.String.annotate({
  description: 'Podcast name.',
  jsonSchemaExamples: ['Star Wars 7x7 | Star Wars News, Interviews, and More!'],
})

export type PodcastNameField = Schema.Schema.Type<typeof PodcastNameFieldSchema>

export const TotalEpisodesFieldSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Total number of episodes in this podcast.',
  jsonSchemaExamples: [324],
})

export type TotalEpisodesField = Schema.Schema.Type<typeof TotalEpisodesFieldSchema>

export const PodcastTypeFieldSchema = Schema.Literals(['episodic', 'serial']).annotate({
  description: 'The type of this podcast - episodic or serial.',
  jsonSchemaExamples: ['episodic'],
})

export type PodcastTypeField = Schema.Schema.Type<typeof PodcastTypeFieldSchema>

export const UpdateFrequencyHoursFieldSchema = Schema.Number.check(Schema.isInt()).annotate({
  description:
    "How frequently does this podcast release a new episode? In hours. For example, if the value is 166, then it's every 166 hours (or weekly).",
  jsonSchemaExamples: [168],
})

export type UpdateFrequencyHoursField = Schema.Schema.Type<typeof UpdateFrequencyHoursFieldSchema>

export const WebsiteFieldSchema = Schema.String.annotate({
  description: 'Website url of this podcast.',
  jsonSchemaExamples: ['http://sw7x7.com/'],
})

export type WebsiteField = Schema.Schema.Type<typeof WebsiteFieldSchema>

export const PodcastSimpleSchema = Schema.Struct({
  audio_length_sec: Schema.optionalKey(AvgAudioLengthSecFieldSchema),
  country: Schema.optionalKey(CountryFieldSchema),
  description: Schema.optionalKey(PodcastDescriptionFieldSchema),
  earliest_pub_date_ms: Schema.optionalKey(EarliestPubDateMsFieldSchema),
  email: Schema.optionalKey(EmailFieldSchema),
  explicit_content: Schema.optionalKey(ExplicitFieldSchema),
  extra: Schema.optionalKey(PodcastExtraFieldSchema),
  genre_ids: Schema.optionalKey(GenreIdsFieldSchema),
  id: Schema.optionalKey(PodcastIdFieldSchema),
  image: Schema.optionalKey(ImageFieldSchema),
  is_claimed: Schema.optionalKey(IsClaimedFieldSchema),
  itunes_id: Schema.optionalKey(ITunesIdFieldSchema),
  language: Schema.optionalKey(LanguageFieldSchema),
  latest_episode_id: Schema.optionalKey(LatestEpisodeIdFieldSchema),
  latest_pub_date_ms: Schema.optionalKey(LatestPubDateMsFieldSchema),
  listen_score: Schema.optionalKey(ListenScoreFieldSchema),
  listen_score_global_rank: Schema.optionalKey(ListenScoreGlobalRankFieldSchema),
  listennotes_url: Schema.optionalKey(PodcastLNUrlFieldSchema),
  looking_for: Schema.optionalKey(PodcastLookingForFieldSchema),
  publisher: Schema.optionalKey(PublisherFieldSchema),
  rss: Schema.optionalKey(RssFieldSchema),
  thumbnail: Schema.optionalKey(ThumbnailFieldSchema),
  title: Schema.optionalKey(PodcastNameFieldSchema),
  total_episodes: Schema.optionalKey(TotalEpisodesFieldSchema),
  type: Schema.optionalKey(PodcastTypeFieldSchema),
  update_frequency_hours: Schema.optionalKey(UpdateFrequencyHoursFieldSchema),
  website: Schema.optionalKey(WebsiteFieldSchema),
})

export type PodcastSimple = Schema.Schema.Type<typeof PodcastSimpleSchema>

export const BestPodcastsResponseSchema = Schema.Struct({
  has_next: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
  has_previous: Schema.Boolean,
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The id of this genre',
    jsonSchemaExamples: [95],
  }),
  listennotes_url: BestPodcastsLNUrlFieldSchema,
  name: Schema.String.annotate({
    description: "This genre's name.",
    jsonSchemaExamples: ['Business News'],
  }),
  next_page_number: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
  page_number: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
  parent_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The id of parent genre.',
    jsonSchemaExamples: [93],
  }),
  podcasts: Schema.Array(PodcastSimpleSchema),
  previous_page_number: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  total: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [325] }),
})

export type BestPodcastsResponse = Schema.Schema.Type<typeof BestPodcastsResponseSchema>

export const CuratedDescriptionFieldSchema = Schema.String.annotate({
  description: "This curated list's description.",
  jsonSchemaExamples: [
    'Commuting to work is always better when you have a great new podcast to listen to, and this year, we have discovered some of our favorite podcasts yet for readers and book-lovers. These podcasts for readers entertain us and provide no shortage of new book recommendations too.',
  ],
})

export type CuratedDescriptionField = Schema.Schema.Type<typeof CuratedDescriptionFieldSchema>

export const CuratedIdFieldSchema = Schema.String.annotate({
  description:
    'Curated list id, which can be used to further fetch detailed curated list metadata via `GET /curated_podcasts/{id}`.',
  jsonSchemaExamples: ['Vb017Sx3l8F'],
})

export type CuratedIdField = Schema.Schema.Type<typeof CuratedIdFieldSchema>

export const CuratedLNUrlFieldSchema = Schema.String.annotate({
  description: 'The url of this curated list on [ListenNotes.com](https://www.ListenNotes.com).',
  jsonSchemaExamples: [
    'https://www.listennotes.com/curated-podcasts/7-bookish-podcasts-for-avid-readers-on-H2r-TCWai8K/',
  ],
})

export type CuratedLNUrlField = Schema.Schema.Type<typeof CuratedLNUrlFieldSchema>

export const CuratedPubDateMsFieldSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Published date of this curated list. In milliseconds.',
  jsonSchemaExamples: [1556843484301],
})

export type CuratedPubDateMsField = Schema.Schema.Type<typeof CuratedPubDateMsFieldSchema>

export const CuratedSourceDomainFieldSchema = Schema.String.annotate({
  description: 'The domain name of the source of this curated list.',
  jsonSchemaExamples: ['parade.com'],
})

export type CuratedSourceDomainField = Schema.Schema.Type<typeof CuratedSourceDomainFieldSchema>

export const CuratedSourceUrlFieldSchema = Schema.String.annotate({
  description: 'Url of the source of this curated list.',
  jsonSchemaExamples: [
    'https://parade.com/718913/ashley_johnson/7-bookish-podcasts-for-avid-readers-on-the-go/',
  ],
})

export type CuratedSourceUrlField = Schema.Schema.Type<typeof CuratedSourceUrlFieldSchema>

export const CuratedNameFieldSchema = Schema.String.annotate({
  description: 'Curated list name.',
  jsonSchemaExamples: ['7 Bookish Podcasts for Avid Readers On the Go'],
})

export type CuratedNameField = Schema.Schema.Type<typeof CuratedNameFieldSchema>

export const CuratedTotalPodcastsFieldSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'The total number of podcasts in this curated list.',
  jsonSchemaExamples: [25],
})

export type CuratedTotalPodcastsField = Schema.Schema.Type<typeof CuratedTotalPodcastsFieldSchema>

export const CuratedListFullSchema = Schema.Struct({
  description: Schema.optionalKey(CuratedDescriptionFieldSchema),
  id: Schema.optionalKey(CuratedIdFieldSchema),
  listennotes_url: Schema.optionalKey(CuratedLNUrlFieldSchema),
  podcasts: Schema.optionalKey(
    Schema.Array(PodcastSimpleSchema).annotate({
      description: 'Complete meta data of all podcasts in this curated list.',
    }),
  ),
  pub_date_ms: Schema.optionalKey(CuratedPubDateMsFieldSchema),
  source_domain: Schema.optionalKey(CuratedSourceDomainFieldSchema),
  source_url: Schema.optionalKey(CuratedSourceUrlFieldSchema),
  title: Schema.optionalKey(CuratedNameFieldSchema),
  total: Schema.optionalKey(CuratedTotalPodcastsFieldSchema),
})

export type CuratedListFull = Schema.Schema.Type<typeof CuratedListFullSchema>

export const PodcastMinimumSchema = Schema.Struct({
  id: Schema.optionalKey(PodcastIdFieldSchema),
  image: Schema.optionalKey(ImageFieldSchema),
  listen_score: Schema.optionalKey(ListenScoreFieldSchema),
  listen_score_global_rank: Schema.optionalKey(ListenScoreGlobalRankFieldSchema),
  listennotes_url: Schema.optionalKey(PodcastLNUrlFieldSchema),
  publisher: Schema.optionalKey(PublisherFieldSchema),
  thumbnail: Schema.optionalKey(ThumbnailFieldSchema),
  title: Schema.optionalKey(PodcastNameFieldSchema),
})

export type PodcastMinimum = Schema.Schema.Type<typeof PodcastMinimumSchema>

export const CuratedListSearchResultSchema = Schema.Struct({
  description_highlighted: Schema.optionalKey(
    Schema.String.annotate({
      description: "Highlighted segment of this curated list's description",
      jsonSchemaExamples: [
        '...<span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> fans in Reddit shared their favorite podcasts.',
      ],
    }),
  ),
  description_original: Schema.optionalKey(
    Schema.String.annotate({
      description: "Plain text of this curated list's description",
      jsonSchemaExamples: ['Star Wars fans in Reddit shared their favorite podcasts.'],
    }),
  ),
  id: Schema.optionalKey(CuratedIdFieldSchema),
  listennotes_url: Schema.optionalKey(CuratedLNUrlFieldSchema),
  podcasts: Schema.optionalKey(
    Schema.Array(PodcastMinimumSchema).annotate({
      description: 'Up to 5 podcasts in this curated list.',
    }),
  ),
  pub_date_ms: Schema.optionalKey(CuratedPubDateMsFieldSchema),
  source_domain: Schema.optionalKey(CuratedSourceDomainFieldSchema),
  source_url: Schema.optionalKey(CuratedSourceUrlFieldSchema),
  title_highlighted: Schema.optionalKey(
    Schema.String.annotate({
      description: "Highlighted segment of this curated list's title",
      jsonSchemaExamples: [
        'What are some good <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> Podcast to listen to?\n',
      ],
    }),
  ),
  title_original: Schema.optionalKey(
    Schema.String.annotate({
      description: "Plain text of this curated list's title",
      jsonSchemaExamples: ['What are some good Star Wars Podcast to listen to?'],
    }),
  ),
  total: Schema.optionalKey(CuratedTotalPodcastsFieldSchema),
}).annotate({ description: 'When **type** is *curated*.' })

export type CuratedListSearchResult = Schema.Schema.Type<typeof CuratedListSearchResultSchema>

export const CuratedListSimpleSchema = Schema.Struct({
  description: Schema.optionalKey(CuratedDescriptionFieldSchema),
  id: Schema.optionalKey(CuratedIdFieldSchema),
  listennotes_url: Schema.optionalKey(CuratedLNUrlFieldSchema),
  podcasts: Schema.optionalKey(
    Schema.Array(PodcastMinimumSchema).annotate({
      description: 'Minimum meta data of up to 5 podcasts in this curated list.',
    }),
  ),
  pub_date_ms: Schema.optionalKey(CuratedPubDateMsFieldSchema),
  source_domain: Schema.optionalKey(CuratedSourceDomainFieldSchema),
  source_url: Schema.optionalKey(CuratedSourceUrlFieldSchema),
  title: Schema.optionalKey(CuratedNameFieldSchema),
  total: Schema.optionalKey(CuratedTotalPodcastsFieldSchema),
})

export type CuratedListSimple = Schema.Schema.Type<typeof CuratedListSimpleSchema>

export const CustomAudioSchema = Schema.Struct({
  audio: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Audio url, which can be played directly.',
      jsonSchemaExamples: ['https://example.com/audio.mp3'],
    }),
  ),
  audio_length_sec: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Audio length in seconds.',
      jsonSchemaExamples: [253],
    }),
  ),
  image: Schema.optionalKey(
    Schema.String.annotate({
      description: 'High resolution image url of this custom audio.',
      jsonSchemaExamples: [
        'https://cdn-images-1.listennotes.com/playlist/image/6907e8ff6b6c45df94cc059753f369cc.JPEG',
      ],
    }),
  ),
  pub_date_ms: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Published date (in milliseconds) of this custom audio.\nFor now, it's the same as **added_at_ms** of this playlist item.\n",
      jsonSchemaExamples: [1595567028133],
    }),
  ),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Low resolution image url of this custom audio.',
      jsonSchemaExamples: [
        'https://d3sv2eduhewoas.cloudfront.net/playlist/image/48477deae02649d7ab9d3f1b3966af38.JPEG',
      ],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom audio title.',
      jsonSchemaExamples: ['An awesome audio to listen.'],
    }),
  ),
}).annotate({ description: 'A custom audio in a playlist, which is a type of playlist item.' })

export type CustomAudio = Schema.Schema.Type<typeof CustomAudioSchema>

export const DeletePodcastResponseSchema = Schema.Struct({
  status: Schema.Literals(['deleted', 'in review']).annotate({
    description: 'The status of this podcast deletion request.',
    jsonSchemaExamples: ['deleted'],
  }),
})

export type DeletePodcastResponse = Schema.Schema.Type<typeof DeletePodcastResponseSchema>

export const DeletedItemSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Why this episode or podcast is deleted?',
      jsonSchemaExamples: ['This episode is deleted from the podcast database, because...'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Episode id or podcast id.',
      jsonSchemaExamples: ['96fc400171364e32897b25d84a8ed8ec'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of this episode or podcast. For now, the only possible value is **deleted**.',
      jsonSchemaExamples: ['deleted'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Episode title or podcast title.',
      jsonSchemaExamples: ['This is a test episode'],
    }),
  ),
}).annotate({
  description:
    'A deleted episode or podcast.\nAn episode or a podcast could be deleted from our podcast database.\nPossible reasons: 1) Podcast producers sometimes delete their old episodes. 2) Copyright issues.\n',
})

export type DeletedItem = Schema.Schema.Type<typeof DeletedItemSchema>

export const EpisodeDescriptionFieldSchema = Schema.String.annotate({
  description: "Html of this episode's full description",
  jsonSchemaExamples: [
    "<p>Disney chief Bob Iger shared news about Star Wars movies in 2020 and beyond, but some media outlets gave conflicting reports about it. Here's the real scoop. Punch it!</p> <p>***We’re listener supported! Go to http://Patreon.com/sw7x7 to donate to the Star Wars 7x7 podcast, and you’ll get some fabulous rewards for your pledge.*** </p> <p>Check out SW7x7.com for full Star Wars 7x7 show notes and links, and to comment on any of the content of this episode! If you like what you've heard, please leave us a rating or review on iTunes or Stitcher, which will also help more people discover this Star Wars podcast.</p> <p>Don't forget to join the Star Wars 7x7 fun on Facebook at Facebook.com/SW7x7, and follow the breaking news Twitter feed at Twitter.com/SW7x7Podcast. We're also on Pinterest and Instagram as \"SW7x7\" too, and we'd love to connect with you there!</p>\n",
  ],
})

export type EpisodeDescriptionField = Schema.Schema.Type<typeof EpisodeDescriptionFieldSchema>

export const EpisodeIdFieldSchema = Schema.String.annotate({
  description:
    'Episode id, which can be used to further fetch detailed episode metadata via `GET /episodes/{id}`.',
  jsonSchemaExamples: ['4d82e50314174754a3b603912448e812'],
})

export type EpisodeIdField = Schema.Schema.Type<typeof EpisodeIdFieldSchema>

export const EpisodeImageFieldSchema = Schema.String.annotate({
  description:
    "Image url for this episode.\nIf an episode doesn't have its own image, then this field would be the url of the podcast artwork image.\nIf you are using PRO/ENTERPRISE plan, then it's\na high resolution image (1400x1400). If you are using FREE plan, then it's the same as **thumbnail**,\nlow resolution image (300x300).\n",
  jsonSchemaExamples: [
    'https://cdn-images-1.listennotes.com/podcasts/exponent-ben-thompson-james-allworth-OaJSjb4xQv3.1400x1400.jpg',
  ],
})

export type EpisodeImageField = Schema.Schema.Type<typeof EpisodeImageFieldSchema>

export const LinkFieldSchema = Schema.String.annotate({
  description: 'Web link of this episode.',
  jsonSchemaExamples: ['https://www.npr.org/2020/01/22/798532179/soleimanis-iran'],
})

export type LinkField = Schema.Schema.Type<typeof LinkFieldSchema>

export const EpisodeLNEditUrlFieldSchema = Schema.String.annotate({
  description:
    'Edit url of this episode where you can update the audio url if you find the audio is broken.',
  jsonSchemaExamples: ['https://www.listennotes.com/e/11b34041e804491b9704d11f283c74de/#edit'],
})

export type EpisodeLNEditUrlField = Schema.Schema.Type<typeof EpisodeLNEditUrlFieldSchema>

export const EpisodeLNUrlFieldSchema = Schema.String.annotate({
  description: 'The url of this episode on [ListenNotes.com](https://www.ListenNotes.com).',
  jsonSchemaExamples: ['https://www.listennotes.com/e/4d82e50314174754a3b603912448e812/'],
})

export type EpisodeLNUrlField = Schema.Schema.Type<typeof EpisodeLNUrlFieldSchema>

export const MaybeAudioInvalidFieldSchema = Schema.Boolean.annotate({
  description:
    "Whether or not this episode's audio is invalid. Podcasters may delete the original audio.",
  jsonSchemaExamples: [false],
})

export type MaybeAudioInvalidField = Schema.Schema.Type<typeof MaybeAudioInvalidFieldSchema>

export const EpisodePubDateMsFieldSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Published date for this episode. In millisecond.',
  jsonSchemaExamples: [1474873200000],
})

export type EpisodePubDateMsField = Schema.Schema.Type<typeof EpisodePubDateMsFieldSchema>

export const EpisodeThumbnailFieldSchema = Schema.String.annotate({
  description:
    "Thumbnail image (300x300) url for this episode.\nIf an episode doesn't have its own image, then this field would be the url of the podcast artwork thumbnail image.\n",
  jsonSchemaExamples: [
    'https://cdn-images-1.listennotes.com/podcasts/exponent-ben-thompson-james-allworth-OaJSjb4xQv3.300x300.jpg',
  ],
})

export type EpisodeThumbnailField = Schema.Schema.Type<typeof EpisodeThumbnailFieldSchema>

export const EpisodeNameFieldSchema = Schema.String.annotate({
  description: 'Episode name.',
  jsonSchemaExamples: [
    'Celebration Recap, Jason Fry and Christian Blauvelt Interviews – SWBW #101',
  ],
})

export type EpisodeNameField = Schema.Schema.Type<typeof EpisodeNameFieldSchema>

export const TranscriptFieldSchema = Schema.String.annotate({
  description:
    "The transcript of this episode, in plain text (with the newline character \\n). If there's not transcript, it is null. This field is available only in the PRO/ENTERPRISE plan.",
  jsonSchemaExamples: ['00:00:07 Welcome to this podcast...\n'],
})

export type TranscriptField = Schema.Schema.Type<typeof TranscriptFieldSchema>

export const EpisodeFullSchema = Schema.Struct({
  audio: Schema.optionalKey(AudioFieldSchema),
  audio_length_sec: Schema.optionalKey(AudioLengthSecFieldSchema),
  description: Schema.optionalKey(EpisodeDescriptionFieldSchema),
  explicit_content: Schema.optionalKey(ExplicitFieldSchema),
  id: Schema.optionalKey(EpisodeIdFieldSchema),
  image: Schema.optionalKey(EpisodeImageFieldSchema),
  link: Schema.optionalKey(LinkFieldSchema),
  listennotes_edit_url: Schema.optionalKey(EpisodeLNEditUrlFieldSchema),
  listennotes_url: Schema.optionalKey(EpisodeLNUrlFieldSchema),
  maybe_audio_invalid: Schema.optionalKey(MaybeAudioInvalidFieldSchema),
  podcast: Schema.optionalKey(PodcastSimpleSchema),
  pub_date_ms: Schema.optionalKey(EpisodePubDateMsFieldSchema),
  thumbnail: Schema.optionalKey(EpisodeThumbnailFieldSchema),
  title: Schema.optionalKey(EpisodeNameFieldSchema),
  transcript: Schema.optionalKey(TranscriptFieldSchema),
})

export type EpisodeFull = Schema.Schema.Type<typeof EpisodeFullSchema>

export const EpisodeMinimumSchema = Schema.Struct({
  audio: Schema.optionalKey(AudioFieldSchema),
  audio_length_sec: Schema.optionalKey(AudioLengthSecFieldSchema),
  description: Schema.optionalKey(EpisodeDescriptionFieldSchema),
  explicit_content: Schema.optionalKey(ExplicitFieldSchema),
  id: Schema.optionalKey(EpisodeIdFieldSchema),
  image: Schema.optionalKey(ImageFieldSchema),
  link: Schema.optionalKey(LinkFieldSchema),
  listennotes_edit_url: Schema.optionalKey(EpisodeLNEditUrlFieldSchema),
  listennotes_url: Schema.optionalKey(EpisodeLNUrlFieldSchema),
  maybe_audio_invalid: Schema.optionalKey(MaybeAudioInvalidFieldSchema),
  pub_date_ms: Schema.optionalKey(EpisodePubDateMsFieldSchema),
  thumbnail: Schema.optionalKey(ThumbnailFieldSchema),
  title: Schema.optionalKey(EpisodeNameFieldSchema),
})

export type EpisodeMinimum = Schema.Schema.Type<typeof EpisodeMinimumSchema>

export const PublisherHighlightedFieldSchema = Schema.String.annotate({
  description: "Highlighted segment of this podcast's publisher name.",
  jsonSchemaExamples: [
    '<span class=\\"ln-search-highlight\\">Star</span> <span class=\\"ln-search-highlight\\">Wars</span> Daily, by Allen Voivod',
  ],
})

export type PublisherHighlightedField = Schema.Schema.Type<typeof PublisherHighlightedFieldSchema>

export const PublisherOriginalFieldSchema = Schema.String.annotate({
  description: "Plain text of this podcast's publisher name.",
  jsonSchemaExamples: ['Star Wars Daily, by Allen Voivod'],
})

export type PublisherOriginalField = Schema.Schema.Type<typeof PublisherOriginalFieldSchema>

export const PodcastTitleHighlightedFieldSchema = Schema.String.annotate({
  description: 'Highlighted segment of podcast name.',
  jsonSchemaExamples: [
    '<span class=\\"ln-search-highlight\\">Star</span> <span class=\\"ln-search-highlight\\">Wars</span> 7x7 | <span class=\\"ln-search-highlight\\">Star</span> <span class=\\"ln-search-highlight\\">Wars</span> News, Interviews, and More!',
  ],
})

export type PodcastTitleHighlightedField = Schema.Schema.Type<
  typeof PodcastTitleHighlightedFieldSchema
>

export const PodcastTitleOriginalFieldSchema = Schema.String.annotate({
  description: 'Plain text of podcast name.',
  jsonSchemaExamples: ['Star Wars 7x7 | Star Wars News, Interviews, and More!'],
})

export type PodcastTitleOriginalField = Schema.Schema.Type<typeof PodcastTitleOriginalFieldSchema>

export const EpisodeSearchResultSchema = Schema.Struct({
  audio: Schema.optionalKey(AudioFieldSchema),
  audio_length_sec: Schema.optionalKey(AudioLengthSecFieldSchema),
  description_highlighted: Schema.optionalKey(
    Schema.String.annotate({
      description: "Highlighted segment of this episode's description",
      jsonSchemaExamples: [
        '...Go to http://Patreon.com/sw7x7 to donate to the <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> 7x7 podcast, and you\'ll get some fabulous rewards for your pledge.***  Check out SW7x7.com for full <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> 7x7 show notes and links, and to\n',
      ],
    }),
  ),
  description_original: Schema.optionalKey(
    Schema.String.annotate({
      description: "Plain text of this episode's description",
      jsonSchemaExamples: [
        "Yeah, Star Wars Celebration Orlando is 32 days away, but what's the scoop on Celebration 2018? Plus, Rebels Day is Saturday, and much more in our update. Punch it! ***We're listener supported! Go to http://Patreon.com/sw7x7 to donate to the Star Wars 7x7 podcast, and youâ€™ll get some fabulous rewards for your pledge.***  Check out SW7x7.com for full Star Wars 7x7 show notes and links, and to comment on any of the content of this episode! If you like what you've heard, please leave us a rating or review on iTunes or Stitcher, which will also help more people discover this Star Wars podcast. Don't forget to join the Star Wars 7x7 fun on Facebook at Facebook.com/SW7x7, and follow the breaking news Twitter feed at Twitter.com/SW7x7Podcast. We're also on Pinterest and Instagram as \"SW7x7\" too, and we'd love to connect with you there!\n",
      ],
    }),
  ),
  explicit_content: Schema.optionalKey(ExplicitFieldSchema),
  id: Schema.optionalKey(EpisodeIdFieldSchema),
  image: Schema.optionalKey(EpisodeImageFieldSchema),
  itunes_id: Schema.optionalKey(ITunesIdFieldSchema),
  link: Schema.optionalKey(LinkFieldSchema),
  listennotes_url: Schema.optionalKey(EpisodeLNUrlFieldSchema),
  podcast: Schema.optionalKey(
    Schema.Struct({
      genre_ids: Schema.optionalKey(GenreIdsFieldSchema),
      id: Schema.optionalKey(PodcastIdFieldSchema),
      image: Schema.optionalKey(ImageFieldSchema),
      listen_score: Schema.optionalKey(ListenScoreFieldSchema),
      listen_score_global_rank: Schema.optionalKey(ListenScoreGlobalRankFieldSchema),
      listennotes_url: Schema.optionalKey(PodcastLNUrlFieldSchema),
      publisher_highlighted: Schema.optionalKey(PublisherHighlightedFieldSchema),
      publisher_original: Schema.optionalKey(PublisherOriginalFieldSchema),
      thumbnail: Schema.optionalKey(ThumbnailFieldSchema),
      title_highlighted: Schema.optionalKey(PodcastTitleHighlightedFieldSchema),
      title_original: Schema.optionalKey(PodcastTitleOriginalFieldSchema),
    }).annotate({ description: 'The podcast that this episode belongs to.' }),
  ),
  pub_date_ms: Schema.optionalKey(EpisodePubDateMsFieldSchema),
  rss: Schema.optionalKey(RssFieldSchema),
  thumbnail: Schema.optionalKey(EpisodeThumbnailFieldSchema),
  title_highlighted: Schema.optionalKey(
    Schema.String.annotate({
      description: "Highlighted segment of this episode's title",
      jsonSchemaExamples: [
        '815: <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> 2020 Movie and Beyond!',
      ],
    }),
  ),
  title_original: Schema.optionalKey(
    Schema.String.annotate({
      description: "Plain text of this episode' title",
      jsonSchemaExamples: ['815: Star Wars 2020 Movie and Beyond!'],
    }),
  ),
  transcripts_highlighted: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        jsonSchemaExamples: [
          '00:21:27  when Disney bought the <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> franchise from George Lucas they had a plan lots of <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> movies new <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> movies every month another one was just released while I was talking\n',
        ],
      }),
    ).annotate({
      description: 'Up to 2 highlighted segments of the audio transcript of this episode.',
    }),
  ),
}).annotate({ description: 'When **type** is *episode*.' })

export type EpisodeSearchResult = Schema.Schema.Type<typeof EpisodeSearchResultSchema>

export const EpisodeSimpleSchema = Schema.Struct({
  audio: Schema.optionalKey(AudioFieldSchema),
  audio_length_sec: Schema.optionalKey(AudioLengthSecFieldSchema),
  description: Schema.optionalKey(EpisodeDescriptionFieldSchema),
  explicit_content: Schema.optionalKey(ExplicitFieldSchema),
  id: Schema.optionalKey(EpisodeIdFieldSchema),
  image: Schema.optionalKey(EpisodeImageFieldSchema),
  link: Schema.optionalKey(LinkFieldSchema),
  listennotes_edit_url: Schema.optionalKey(EpisodeLNEditUrlFieldSchema),
  listennotes_url: Schema.optionalKey(EpisodeLNUrlFieldSchema),
  maybe_audio_invalid: Schema.optionalKey(MaybeAudioInvalidFieldSchema),
  podcast: Schema.optionalKey(PodcastMinimumSchema),
  pub_date_ms: Schema.optionalKey(EpisodePubDateMsFieldSchema),
  thumbnail: Schema.optionalKey(EpisodeThumbnailFieldSchema),
  title: Schema.optionalKey(EpisodeNameFieldSchema),
})

export type EpisodeSimple = Schema.Schema.Type<typeof EpisodeSimpleSchema>

export const GenreSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Genre id',
      jsonSchemaExamples: [93],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Genre name.', jsonSchemaExamples: ['Business'] }),
  ),
  parent_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Parent genre id.',
      jsonSchemaExamples: [95],
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ id: 140, name: 'Web Design', parent_id: 127 }] })

export type Genre = Schema.Schema.Type<typeof GenreSchema>

export const GetCuratedPodcastsResponseSchema = Schema.Struct({
  curated_lists: Schema.Array(CuratedListSimpleSchema),
  has_next: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
  has_previous: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
  next_page_number: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
  page_number: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
  previous_page_number: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  total: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [25] }),
})

export type GetCuratedPodcastsResponse = Schema.Schema.Type<typeof GetCuratedPodcastsResponseSchema>

export const GetEpisodeRecommendationsResponseSchema = Schema.Struct({
  recommendations: Schema.Array(EpisodeSimpleSchema),
})

export type GetEpisodeRecommendationsResponse = Schema.Schema.Type<
  typeof GetEpisodeRecommendationsResponseSchema
>

export const GetEpisodesInBatchFormSchema = Schema.Struct({
  ids: Schema.String.annotate({
    description: 'Comma-separated list of episode ids.',
    jsonSchemaExamples: ['c577d55b2b2b483c969fae3ceb58e362,0f34a9099579490993eec9e8c8cebb82'],
  }),
})

export type GetEpisodesInBatchForm = Schema.Schema.Type<typeof GetEpisodesInBatchFormSchema>

export const GetEpisodesInBatchResponseSchema = Schema.Struct({
  episodes: Schema.Array(EpisodeSimpleSchema),
})

export type GetEpisodesInBatchResponse = Schema.Schema.Type<typeof GetEpisodesInBatchResponseSchema>

export const GetGenresResponseSchema = Schema.Struct({ genres: Schema.Array(GenreSchema) })

export type GetGenresResponse = Schema.Schema.Type<typeof GetGenresResponseSchema>

export const GetLanguagesResponseSchema = Schema.Struct({
  languages: Schema.Array(Schema.String).annotate({
    jsonSchemaExamples: [
      [
        'Any language',
        'Afar',
        'Abkhazian',
        'Afrikaans',
        'Akan',
        'Albanian',
        'Arabic',
        'Azerbaijani',
        'Bambara',
        'Bashkir',
        'Basque',
        'Belarusian',
        'Bulgarian',
        'Catalan',
        'Chamorro',
        'Chinese',
        'Croatian',
        'Czech',
        'Danish',
        'Dutch',
        'English',
        'Estonian',
        'Faeroese',
        'Finnish',
        'French',
        'Gaelic',
        'Galician',
        'German',
        'Greek',
      ],
    ],
  }),
})

export type GetLanguagesResponse = Schema.Schema.Type<typeof GetLanguagesResponseSchema>

export const GetPodcastRecommendationsResponseSchema = Schema.Struct({
  recommendations: Schema.Array(PodcastSimpleSchema),
})

export type GetPodcastRecommendationsResponse = Schema.Schema.Type<
  typeof GetPodcastRecommendationsResponseSchema
>

export const GetPodcastsInBatchFormSchema = Schema.Struct({
  ids: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma-separated list of podcast ids.',
      jsonSchemaExamples: [
        '3302bc71139541baa46ecb27dbf6071a,68faf62be97149c280ebcc25178aa731,37589a3e121e40debe4cef3d9638932a,9cf19c590ff0484d97b18b329fed0c6a',
      ],
    }),
  ),
  itunes_ids: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma-separated Apple Podcasts (iTunes) ids, e.g., 659155419',
      jsonSchemaExamples: ['1457514703,1386234384,659155419'],
    }),
  ),
  next_episode_pub_date: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "For latest episodes pagination. It's the value of **next_episode_pub_date** from the response of last request. If not specified, just return latest 15 episodes.\n",
      jsonSchemaExamples: [1557394247000],
    }),
  ),
  rsses: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma-separated rss urls.',
      jsonSchemaExamples: [
        'https://rss.art19.com/recode-decode,https://rss.art19.com/the-daily,https://www.npr.org/rss/podcast.php?id=510331,https://www.npr.org/rss/podcast.php?id=510331',
      ],
    }),
  ),
  show_latest_episodes: Schema.Literals([0, 1])
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        'Whether or not to fetch up to 15 latest episodes from these podcasts, sorted by pub_date. 1 is yes, and 0 is no.\n',
      jsonSchemaExamples: [1],
    }),
  spotify_ids: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma-separated Spotify ids, e.g., 3DDfEsKDIDrTlnPOiG4ZF4',
      jsonSchemaExamples: ['3DDfEsKDIDrTlnPOiG4ZF4,4qDNe5Gvl1XxdLinUGEXrC,23NZCM4ik6o3UYkM473Itz'],
    }),
  ),
})

export type GetPodcastsInBatchForm = Schema.Schema.Type<typeof GetPodcastsInBatchFormSchema>

export const GetPodcastsInBatchResponseSchema = Schema.Struct({
  latest_episodes: Schema.optionalKey(
    Schema.Array(EpisodeSimpleSchema).annotate({
      description:
        'Up to 10 latest episodes from these podcasts, sorted by **pub_date**. This field shows up only when **show_latest_episodes** is 1.\n',
    }),
  ),
  podcasts: Schema.Array(PodcastSimpleSchema),
})

export type GetPodcastsInBatchResponse = Schema.Schema.Type<typeof GetPodcastsInBatchResponseSchema>

export const GetRegionsResponseSchema = Schema.Struct({
  regions: Schema.Struct({}).annotate({
    jsonSchemaExamples: [{ au: 'Australia', de: 'Germany', ua: 'Ukraine', us: 'United States' }],
  }),
})

export type GetRegionsResponse = Schema.Schema.Type<typeof GetRegionsResponseSchema>

export const NextEpisodePubDateFieldSchema = Schema.Number.check(Schema.isInt()).annotate({
  description:
    'Passed to the **next_episode_pub_date** parameter of `GET /podcasts/{id}` to paginate through episodes of that podcast.',
  jsonSchemaExamples: [1470667902000],
})

export type NextEpisodePubDateField = Schema.Schema.Type<typeof NextEpisodePubDateFieldSchema>

export const PlaylistDescriptionFieldSchema = Schema.String.annotate({
  description: 'Playlist description.',
  jsonSchemaExamples: ['A curated playlist of podcasts about podcasting.'],
})

export type PlaylistDescriptionField = Schema.Schema.Type<typeof PlaylistDescriptionFieldSchema>

export const PlaylistIdFieldSchema = Schema.String.annotate({
  description:
    'A 11-character playlist id, which can be used to further fetch detailed playlist metadata via `GET /playlists/{id}`.',
  jsonSchemaExamples: ['m1pe7z60bsw'],
})

export type PlaylistIdField = Schema.Schema.Type<typeof PlaylistIdFieldSchema>

export const PlaylistImageFieldSchema = Schema.String.annotate({
  description: 'High resolution image url of the playlist.',
  jsonSchemaExamples: [
    'https://cdn-images-1.listennotes.com/playlist/image/6907e8ff6b6c45df94cc059753f369cc.JPEG',
  ],
})

export type PlaylistImageField = Schema.Schema.Type<typeof PlaylistImageFieldSchema>

export const PlaylistItemSchema = Schema.Struct({
  added_at_ms: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp (in milliseconds) when this item is added.',
      jsonSchemaExamples: [1595567004958],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Union([EpisodeSimpleSchema, PodcastSimpleSchema, CustomAudioSchema, DeletedItemSchema]),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Playlist item id.',
      jsonSchemaExamples: [23],
    }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Notes for this item.',
      jsonSchemaExamples: ['This is a good episode.'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['episode', 'custom_audio', 'podcast']).annotate({
      description:
        "The type of this playlist item.\nIf a playlist is **episode_list**, then an item could be either **episode** or **custom_audio**.\nIf it's **podcast_list**, then an item can only be **podcast**.\n",
      jsonSchemaExamples: ['episode'],
    }),
  ),
}).annotate({ description: 'An item in a playlist' })

export type PlaylistItem = Schema.Schema.Type<typeof PlaylistItemSchema>

export const PlaylistLastTimestampMsFieldSchema = Schema.Number.check(Schema.isInt()).annotate({
  description:
    'Passed to the **last_timestamp_ms** parameter of `GET /playlists/{id}` to paginate through items of that playlist.\n',
  jsonSchemaExamples: [1595641092907],
})

export type PlaylistLastTimestampMsField = Schema.Schema.Type<
  typeof PlaylistLastTimestampMsFieldSchema
>

export const PlaylistListennotesUrlFieldSchema = Schema.String.annotate({
  description: 'The url of this playlist on ListenNotes.com.',
  jsonSchemaExamples: [
    'https://www.listennotes.com/listen/podcasts-about-podcasting-m1pe7z60bsw/?display=episode',
  ],
})

export type PlaylistListennotesUrlField = Schema.Schema.Type<
  typeof PlaylistListennotesUrlFieldSchema
>

export const PlaylistNameFieldSchema = Schema.String.annotate({
  description: 'Playlist name.',
  jsonSchemaExamples: ['My podcast playlist'],
})

export type PlaylistNameField = Schema.Schema.Type<typeof PlaylistNameFieldSchema>

export const PlaylistThumbnailFieldSchema = Schema.String.annotate({
  description: 'Low resolution image url of the playlist.',
  jsonSchemaExamples: [
    'https://d3sv2eduhewoas.cloudfront.net/playlist/image/48477deae02649d7ab9d3f1b3966af38.JPEG',
  ],
})

export type PlaylistThumbnailField = Schema.Schema.Type<typeof PlaylistThumbnailFieldSchema>

export const PlaylistVisibilityFieldSchema = Schema.Literals([
  'public',
  'unlisted',
  'private',
]).annotate({ description: 'Visibility of this playlist.', jsonSchemaExamples: ['public'] })

export type PlaylistVisibilityField = Schema.Schema.Type<typeof PlaylistVisibilityFieldSchema>

export const PlaylistResponseSchema = Schema.Struct({
  description: Schema.optionalKey(PlaylistDescriptionFieldSchema),
  id: Schema.optionalKey(PlaylistIdFieldSchema),
  image: Schema.optionalKey(PlaylistImageFieldSchema),
  items: Schema.optionalKey(
    Schema.Array(PlaylistItemSchema).annotate({ description: 'A list of playlist items.' }),
  ),
  last_timestamp_ms: Schema.optionalKey(PlaylistLastTimestampMsFieldSchema),
  listennotes_url: Schema.optionalKey(PlaylistListennotesUrlFieldSchema),
  name: Schema.optionalKey(PlaylistNameFieldSchema),
  thumbnail: Schema.optionalKey(PlaylistThumbnailFieldSchema),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of items in this playlist.',
      jsonSchemaExamples: [325],
    }),
  ),
  total_audio_length_sec: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Total audio length of all episodes in this playlist, in seconds. It will have a valid value only when type is **episode_list**. In other words, it will be 0 if type is **podcast_list**.',
      jsonSchemaExamples: [234567],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['episode_list', 'podcast_list']).annotate({
      description:
        'The type of this playlist, which should be either **episode_list** or **podcast_list**.\n',
      jsonSchemaExamples: ['episode_list'],
    }),
  ),
  visibility: Schema.optionalKey(PlaylistVisibilityFieldSchema),
})

export type PlaylistResponse = Schema.Schema.Type<typeof PlaylistResponseSchema>

export const PlaylistsResponseSchema = Schema.Struct({
  has_next: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  has_previous: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  next_page_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
  ),
  page_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
  ),
  playlists: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        description: Schema.optionalKey(PlaylistDescriptionFieldSchema),
        episode_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of episodes (including custom audio) in this playlist.',
            jsonSchemaExamples: [23],
          }),
        ),
        id: Schema.optionalKey(PlaylistIdFieldSchema),
        image: Schema.optionalKey(PlaylistImageFieldSchema),
        last_timestamp_ms: Schema.optionalKey(PlaylistLastTimestampMsFieldSchema),
        listennotes_url: Schema.optionalKey(PlaylistListennotesUrlFieldSchema),
        name: Schema.optionalKey(PlaylistNameFieldSchema),
        podcast_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of podcasts in this playlist.',
            jsonSchemaExamples: [10],
          }),
        ),
        thumbnail: Schema.optionalKey(PlaylistThumbnailFieldSchema),
        total_audio_length_sec: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total audio length of all episodes in this playlist, in seconds.',
            jsonSchemaExamples: [234567],
          }),
        ),
        visibility: Schema.optionalKey(PlaylistVisibilityFieldSchema),
      }).annotate({ description: 'A playlist' }),
    ),
  ),
  previous_page_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [325] }),
  ),
})

export type PlaylistsResponse = Schema.Schema.Type<typeof PlaylistsResponseSchema>

export const PodcastAudienceResponseSchema = Schema.Struct({
  by_regions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        ratio: Schema.optionalKey(
          Schema.String.annotate({
            description: 'percentage of audience from this specific region',
            jsonSchemaExamples: ['20.22%'],
          }),
        ),
        region: Schema.optionalKey(
          Schema.String.annotate({
            description: '2-letter country code of a region.',
            jsonSchemaExamples: ['us'],
          }),
        ),
      }),
    ),
  ),
})

export type PodcastAudienceResponse = Schema.Schema.Type<typeof PodcastAudienceResponseSchema>

export const PodcastFullSchema = Schema.Struct({
  audio_length_sec: Schema.optionalKey(AvgAudioLengthSecFieldSchema),
  country: Schema.optionalKey(CountryFieldSchema),
  description: Schema.optionalKey(PodcastDescriptionFieldSchema),
  earliest_pub_date_ms: Schema.optionalKey(EarliestPubDateMsFieldSchema),
  email: Schema.optionalKey(EmailFieldSchema),
  episodes: Schema.optionalKey(Schema.Array(EpisodeMinimumSchema)),
  explicit_content: Schema.optionalKey(ExplicitFieldSchema),
  extra: Schema.optionalKey(PodcastExtraFieldSchema),
  genre_ids: Schema.optionalKey(GenreIdsFieldSchema),
  id: Schema.optionalKey(PodcastIdFieldSchema),
  image: Schema.optionalKey(ImageFieldSchema),
  is_claimed: Schema.optionalKey(IsClaimedFieldSchema),
  itunes_id: Schema.optionalKey(ITunesIdFieldSchema),
  language: Schema.optionalKey(LanguageFieldSchema),
  latest_episode_id: Schema.optionalKey(LatestEpisodeIdFieldSchema),
  latest_pub_date_ms: Schema.optionalKey(LatestPubDateMsFieldSchema),
  listen_score: Schema.optionalKey(ListenScoreFieldSchema),
  listen_score_global_rank: Schema.optionalKey(ListenScoreGlobalRankFieldSchema),
  listennotes_url: Schema.optionalKey(PodcastLNUrlFieldSchema),
  looking_for: Schema.optionalKey(PodcastLookingForFieldSchema),
  next_episode_pub_date: Schema.optionalKey(NextEpisodePubDateFieldSchema),
  publisher: Schema.optionalKey(PublisherFieldSchema),
  rss: Schema.optionalKey(RssFieldSchema),
  thumbnail: Schema.optionalKey(ThumbnailFieldSchema),
  title: Schema.optionalKey(PodcastNameFieldSchema),
  total_episodes: Schema.optionalKey(TotalEpisodesFieldSchema),
  type: Schema.optionalKey(PodcastTypeFieldSchema),
  update_frequency_hours: Schema.optionalKey(UpdateFrequencyHoursFieldSchema),
  website: Schema.optionalKey(WebsiteFieldSchema),
})

export type PodcastFull = Schema.Schema.Type<typeof PodcastFullSchema>

export const PodcastMinimumRssSchema = Schema.Struct({
  id: Schema.optionalKey(PodcastIdFieldSchema),
  image: Schema.optionalKey(ImageFieldSchema),
  listennotes_url: Schema.optionalKey(PodcastLNUrlFieldSchema),
  publisher: Schema.optionalKey(PublisherFieldSchema),
  rss: Schema.optionalKey(RssFieldSchema),
  thumbnail: Schema.optionalKey(ThumbnailFieldSchema),
  title: Schema.optionalKey(PodcastNameFieldSchema),
})

export type PodcastMinimumRss = Schema.Schema.Type<typeof PodcastMinimumRssSchema>

export const PodcastSearchResultSchema = Schema.Struct({
  audio_length_sec: Schema.optionalKey(AvgAudioLengthSecFieldSchema),
  description_highlighted: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Highlighted segment of podcast description',
      jsonSchemaExamples: [
        '...Join host Allen Voivod for <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> news, history, interviews, trivia, and deep dives into the <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> story as told in movies, books, comics, games, cartoons, and more.\n',
      ],
    }),
  ),
  description_original: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Plain text of podcast description',
      jsonSchemaExamples: [
        "The Star Wars 7x7 Podcast is Rebel-rousing fun for everyday Jedi, between 7 and 14 minutes a day, 7 days a week. Join host Allen Voivod for Star Wars news, history, interviews, trivia, and deep dives into the Star Wars story as told in movies, books, comics, games, cartoons, and more. Subscribe now for your daily dose of Star Wars joy. It's destiny unleashed! #SW7x7\n",
      ],
    }),
  ),
  earliest_pub_date_ms: Schema.optionalKey(EarliestPubDateMsFieldSchema),
  email: Schema.optionalKey(EmailFieldSchema),
  explicit_content: Schema.optionalKey(ExplicitFieldSchema),
  genre_ids: Schema.optionalKey(GenreIdsFieldSchema),
  id: Schema.optionalKey(PodcastIdFieldSchema),
  image: Schema.optionalKey(ImageFieldSchema),
  itunes_id: Schema.optionalKey(ITunesIdFieldSchema),
  latest_episode_id: Schema.optionalKey(LatestEpisodeIdFieldSchema),
  latest_pub_date_ms: Schema.optionalKey(LatestPubDateMsFieldSchema),
  listen_score: Schema.optionalKey(ListenScoreFieldSchema),
  listen_score_global_rank: Schema.optionalKey(ListenScoreGlobalRankFieldSchema),
  listennotes_url: Schema.optionalKey(PodcastLNUrlFieldSchema),
  publisher_highlighted: Schema.optionalKey(PublisherHighlightedFieldSchema),
  publisher_original: Schema.optionalKey(PublisherOriginalFieldSchema),
  rss: Schema.optionalKey(RssFieldSchema),
  thumbnail: Schema.optionalKey(ThumbnailFieldSchema),
  title_highlighted: Schema.optionalKey(PodcastTitleHighlightedFieldSchema),
  title_original: Schema.optionalKey(PodcastTitleOriginalFieldSchema),
  total_episodes: Schema.optionalKey(TotalEpisodesFieldSchema),
  update_frequency_hours: Schema.optionalKey(UpdateFrequencyHoursFieldSchema),
  website: Schema.optionalKey(WebsiteFieldSchema),
}).annotate({ description: 'When **type** is *podcast*.' })

export type PodcastSearchResult = Schema.Schema.Type<typeof PodcastSearchResultSchema>

export const PodcastTypeaheadResultSchema = Schema.Struct({
  explicit_content: Schema.optionalKey(ExplicitFieldSchema),
  id: Schema.optionalKey(PodcastIdFieldSchema),
  image: Schema.optionalKey(ImageFieldSchema),
  publisher_highlighted: Schema.optionalKey(PublisherHighlightedFieldSchema),
  publisher_original: Schema.optionalKey(PublisherOriginalFieldSchema),
  thumbnail: Schema.optionalKey(ThumbnailFieldSchema),
  title_highlighted: Schema.optionalKey(PodcastTitleHighlightedFieldSchema),
  title_original: Schema.optionalKey(PodcastTitleOriginalFieldSchema),
})

export type PodcastTypeaheadResult = Schema.Schema.Type<typeof PodcastTypeaheadResultSchema>

export const RelatedSearchesResponseSchema = Schema.Struct({
  terms: Schema.Array(Schema.String).annotate({
    description: 'Related search terms',
    jsonSchemaExamples: [
      ['evergrande stock', 'evergrande china', 'evergrande group', 'evergrande news'],
    ],
  }),
})

export type RelatedSearchesResponse = Schema.Schema.Type<typeof RelatedSearchesResponseSchema>

export const SearchResponseSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of search results in this page.',
      jsonSchemaExamples: [10],
    }),
  ),
  next_offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Pass this value to the **offset** parameter to do pagination of search results.',
      jsonSchemaExamples: [10],
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        EpisodeSearchResultSchema,
        PodcastSearchResultSchema,
        CuratedListSearchResultSchema,
      ]),
    ).annotate({ description: 'A list of search results.' }),
  ),
  took: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The time it took to fetch these search results. In seconds.',
      jsonSchemaExamples: [0.093],
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of search results.',
      jsonSchemaExamples: [1989],
    }),
  ),
})

export type SearchResponse = Schema.Schema.Type<typeof SearchResponseSchema>

export const SpellCheckResponseSchema = Schema.Struct({
  corrected_text_html: Schema.String.annotate({
    description:
      'The corrected text for the entire search term (multiple words/tokens), where misspelled tokens are replaced with the correct texts and html tags <b><i>',
    jsonSchemaExamples: ['<b><i>evergrande</i></b> stock'],
  }),
  tokens: Schema.Array(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The zero-based offset from the beginning of the text query string to the word that is misspelled',
          jsonSchemaExamples: [5],
        }),
      ),
      suggestion: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A word that corrects the spelling error',
          jsonSchemaExamples: ['evergrande'],
        }),
      ),
      token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The misspelled word',
          jsonSchemaExamples: ['evergrand'],
        }),
      ),
    }),
  ).annotate({ description: 'The word in the text query string that is not spelled correctly' }),
})

export type SpellCheckResponse = Schema.Schema.Type<typeof SpellCheckResponseSchema>

export const SubmitPodcastFormSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A valid email address. If **email** is specified, then we'll notify this email address once the podcast is accepted.",
      jsonSchemaExamples: ['hello@example.com'],
    }),
  ),
  rss: Schema.String.annotate({
    description: 'A valid podcast rss url.',
    jsonSchemaExamples: ['https://feeds.megaphone.fm/committed'],
  }),
})

export type SubmitPodcastForm = Schema.Schema.Type<typeof SubmitPodcastFormSchema>

export const SubmitPodcastResponseSchema = Schema.Struct({
  podcast: PodcastMinimumSchema,
  status: Schema.Literals(['found', 'in review', 'rejected']).annotate({
    description: 'The status of this submission.',
    jsonSchemaExamples: ['found'],
  }),
})

export type SubmitPodcastResponse = Schema.Schema.Type<typeof SubmitPodcastResponseSchema>

export const TrendingSearchesResponseSchema = Schema.Struct({
  terms: Schema.Array(Schema.String).annotate({
    description: 'Trending search terms',
    jsonSchemaExamples: [['Taliban', 'Andrew Cuomo', 'john McAfee']],
  }),
})

export type TrendingSearchesResponse = Schema.Schema.Type<typeof TrendingSearchesResponseSchema>

export const TypeaheadResponseSchema = Schema.Struct({
  genres: Schema.optionalKey(
    Schema.Array(GenreSchema).annotate({
      description: "Genre suggestions. It'll show up when the **show_genres** parameter is *1*.",
    }),
  ),
  podcasts: Schema.optionalKey(
    Schema.Array(PodcastTypeaheadResultSchema).annotate({
      description: "Podcast suggestions. It'll show up when the **show_podcasts** parameter is 1.",
    }),
  ),
  terms: Schema.Array(Schema.String).annotate({
    description: 'Search term suggestions.',
    jsonSchemaExamples: [['startup sales', 'startup', 'startups', 'star wars']],
  }),
})

export type TypeaheadResponse = Schema.Schema.Type<typeof TypeaheadResponseSchema>

export const ApiKeyParamParamsSchema = Schema.String
export const GenreIdParamParamsSchema = Schema.String.annotate({ jsonSchemaExamples: [93] })
export const QueryParamParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['star wars'] })
export const SafeModeParamParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
  .annotate({ jsonSchemaExamples: [0] })

export const XListenAPIFreeQuotaHeaderSchema = Schema.Number.check(Schema.isInt()).annotate({
  jsonSchemaExamples: [25000],
})
export const XListenAPINextBillingDateHeaderSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ jsonSchemaExamples: ['2020-04-26T17:27:33.110641+00:00'] })
export const XListenAPIUsageHeaderSchema = Schema.Number.check(Schema.isInt()).annotate({
  jsonSchemaExamples: [19231],
})
export const XListenAPILatencySecondsHeaderSchema = Schema.Number.annotate({
  jsonSchemaExamples: [0.056],
})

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      genre_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [93] })),
      page: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [2] }),
      ),
      region: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('us'))).annotate({
        jsonSchemaExamples: ['us'],
      }),
      publisher_region: Schema.optionalKey(Schema.String),
      language: Schema.optionalKey(Schema.String),
      sort: Schema.Literals([
        'recent_added_first',
        'oldest_added_first',
        'recent_published_first',
        'oldest_published_first',
        'listen_score',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('recent_added_first'))),
      safe_mode: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ jsonSchemaExamples: [0] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  response: Schema.toStandardSchemaV1(BestPodcastsResponseSchema),
})

export const getCuratedPodcastsHandler = defineHandler({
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
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  response: Schema.toStandardSchemaV1(GetCuratedPodcastsResponseSchema),
})

export const getCuratedPodcastsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['SDFKduyJ47r'] }) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  response: Schema.toStandardSchemaV1(CuratedListFullSchema),
})

export const postEpisodesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  form: Schema.toStandardSchemaV1(GetEpisodesInBatchFormSchema),
  response: Schema.toStandardSchemaV1(GetEpisodesInBatchResponseSchema),
})

export const getEpisodesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ jsonSchemaExamples: ['6b6d65930c5a4f71b254465871fed370'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      show_transcript: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  response: Schema.toStandardSchemaV1(EpisodeFullSchema),
})

export const getEpisodesIdRecommendationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      safe_mode: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ jsonSchemaExamples: [0] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  response: Schema.toStandardSchemaV1(GetEpisodeRecommendationsResponseSchema),
})

export const getGenresHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      top_level_only: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  response: Schema.toStandardSchemaV1(GetGenresResponseSchema),
})

export const getJustListenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  response: Schema.toStandardSchemaV1(EpisodeSimpleSchema),
})

export const getLanguagesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  response: Schema.toStandardSchemaV1(GetLanguagesResponseSchema),
})

export const getPlaylistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.Literals([
        'recent_added_first',
        'oldest_added_first',
        'name_a_to_z',
        'name_z_to_a',
      ])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('recent_added_first')))
        .annotate({ jsonSchemaExamples: ['recent_added_first'] }),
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
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
        .annotate({ jsonSchemaExamples: [1] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  response: Schema.toStandardSchemaV1(PlaylistsResponseSchema),
})

export const getPlaylistsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['episode_list', 'podcast_list'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('episode_list')))
        .annotate({ jsonSchemaExamples: ['episode_list'] }),
      last_timestamp_ms: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [0] }),
      sort: Schema.Literals([
        'recent_added_first',
        'oldest_added_first',
        'recent_published_first',
        'oldest_published_first',
      ])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('recent_added_first')))
        .annotate({ jsonSchemaExamples: ['recent_added_first'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  response: Schema.toStandardSchemaV1(PlaylistResponseSchema),
})

export const postPodcastsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      ids: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Comma-separated list of podcast ids.',
          jsonSchemaExamples: [
            '3302bc71139541baa46ecb27dbf6071a,68faf62be97149c280ebcc25178aa731,37589a3e121e40debe4cef3d9638932a,9cf19c590ff0484d97b18b329fed0c6a',
          ],
        }),
      ),
      itunes_ids: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Comma-separated Apple Podcasts (iTunes) ids, e.g., 659155419',
          jsonSchemaExamples: ['1457514703,1386234384,659155419'],
        }),
      ),
      next_episode_pub_date: Schema.optionalKey(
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
              "For latest episodes pagination. It's the value of **next_episode_pub_date** from the response of last request. If not specified, just return latest 15 episodes.\n",
            jsonSchemaExamples: [1557394247000],
          }),
      ),
      rsses: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Comma-separated rss urls.',
          jsonSchemaExamples: [
            'https://rss.art19.com/recode-decode,https://rss.art19.com/the-daily,https://www.npr.org/rss/podcast.php?id=510331,https://www.npr.org/rss/podcast.php?id=510331',
          ],
        }),
      ),
      show_latest_episodes: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description:
            'Whether or not to fetch up to 15 latest episodes from these podcasts, sorted by pub_date. 1 is yes, and 0 is no.\n',
          jsonSchemaExamples: [1],
        }),
      spotify_ids: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Comma-separated Spotify ids, e.g., 3DDfEsKDIDrTlnPOiG4ZF4',
          jsonSchemaExamples: [
            '3DDfEsKDIDrTlnPOiG4ZF4,4qDNe5Gvl1XxdLinUGEXrC,23NZCM4ik6o3UYkM473Itz',
          ],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetPodcastsInBatchResponseSchema),
})

export const postPodcastsSubmitHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  form: Schema.toStandardSchemaV1(SubmitPodcastFormSchema),
  response: Schema.toStandardSchemaV1(SubmitPodcastResponseSchema),
})

export const getPodcastsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      next_episode_pub_date: Schema.optionalKey(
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
      sort: Schema.Literals(['recent_first', 'oldest_first']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('recent_first')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  response: Schema.toStandardSchemaV1(PodcastFullSchema),
})

export const deletePodcastsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ reason: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  response: Schema.toStandardSchemaV1(DeletePodcastResponseSchema),
})

export const getPodcastsIdAudienceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  response: Schema.toStandardSchemaV1(PodcastAudienceResponseSchema),
})

export const getPodcastsIdRecommendationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      safe_mode: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ jsonSchemaExamples: [0] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  response: Schema.toStandardSchemaV1(GetPodcastRecommendationsResponseSchema),
})

export const getRegionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  response: Schema.toStandardSchemaV1(GetRegionsResponseSchema),
})

export const getRelatedSearchesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ q: Schema.String.annotate({ jsonSchemaExamples: ['evergrande'] }) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  response: Schema.toStandardSchemaV1(RelatedSearchesResponseSchema),
})

export const getSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String.annotate({ jsonSchemaExamples: ['star wars'] }),
      sort_by_date: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ jsonSchemaExamples: [0] }),
      type: Schema.Literals(['episode', 'podcast', 'curated'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('episode')))
        .annotate({ jsonSchemaExamples: ['episode'] }),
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
        .annotate({ jsonSchemaExamples: [0] }),
      len_min: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [10] }),
      len_max: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [30] }),
      ),
      episode_count_min: Schema.optionalKey(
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
      episode_count_max: Schema.optionalKey(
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
      update_freq_min: Schema.optionalKey(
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
      update_freq_max: Schema.optionalKey(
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
      genre_ids: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['68,82'] })),
      published_before: Schema.optionalKey(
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
          .annotate({ jsonSchemaExamples: [1580172454000] }),
      ),
      published_after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .annotate({ jsonSchemaExamples: [0] }),
      only_in: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('title,description,author,audio')),
      ).annotate({ jsonSchemaExamples: ['title,description'] }),
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['English'] })),
      region: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
      ocid: Schema.optionalKey(Schema.String),
      ncid: Schema.optionalKey(Schema.String),
      safe_mode: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ jsonSchemaExamples: [0] }),
      unique_podcasts: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ jsonSchemaExamples: [0] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  response: Schema.toStandardSchemaV1(SearchResponseSchema),
})

export const getSpellcheckHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ q: Schema.String.annotate({ jsonSchemaExamples: ['evergrand stok'] }) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  response: Schema.toStandardSchemaV1(SpellCheckResponseSchema),
})

export const getTrendingSearchesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  response: Schema.toStandardSchemaV1(TrendingSearchesResponseSchema),
})

export const getTypeaheadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String.annotate({ jsonSchemaExamples: ['star wars'] }),
      show_podcasts: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ jsonSchemaExamples: [1] }),
      show_genres: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ jsonSchemaExamples: [1] }),
      safe_mode: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ jsonSchemaExamples: [0] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  response: Schema.toStandardSchemaV1(TypeaheadResponseSchema),
})
