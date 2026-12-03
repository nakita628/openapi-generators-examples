import { t } from 'elysia'

export const AudioFieldSchema = t.String({
  examples: ['https://www.listennotes.com/e/p/11b34041e804491b9704d11f283c74de/'],
  description: 'Audio url of this episode, which can be played directly.',
})

export const AudioLengthSecFieldSchema = t.Integer({
  maximum: 9007199254740991,
  examples: [567],
  description: 'Audio length of this episode. In seconds.',
})

export const AvgAudioLengthSecFieldSchema = t.Integer({
  maximum: 9007199254740991,
  examples: [1291],
  description: 'Average audio length of all episodes of this podcast. In seconds.',
})

export const BestPodcastsLNUrlFieldSchema = t.String({
  examples: ['https://www.listennotes.com/best-business-news-podcasts-95/'],
  description:
    'Url of the list of best podcasts on [ListenNotes.com](https://www.ListenNotes.com).',
})

export const CountryFieldSchema = t.String({
  examples: ['United States'],
  description: 'The country where this podcast is produced.',
})

export const PodcastDescriptionFieldSchema = t.String({
  examples: [
    "<p>The Star Wars 7x7 Podcast is Rebel-rousing fun for everyday Jedi, between 7 and 14 minutes a day, 7 days a week. Join host Allen Voivod for Star Wars news, history, interviews, trivia, and deep dives into the Star Wars story as told in movies, books, comics, games, cartoons, and more. Subscribe now for your daily dose of Star Wars joy. It's destiny unleashed!</p>",
  ],
  description: "Html of this episode's full description",
})

export const EarliestPubDateMsFieldSchema = t.Integer({
  maximum: 9007199254740991,
  examples: [1470667902000],
  description: 'The published date of the oldest episode of this podcast. In milliseconds',
})

export const EmailFieldSchema = t.String({
  examples: ['hello@example.com'],
  description:
    "The email of this podcast's producer. This field is available only in the PRO/ENTERPRISE plan.",
})

export const ExplicitFieldSchema = t.Boolean({
  examples: [false],
  description: 'Whether this podcast contains explicit language.',
})

export const PodcastExtraFieldSchema = t.Object({
  amazon_music_url: t.Optional(
    t.String({
      examples: [
        'https://music.amazon.com/podcasts/6fc6d683-9ef3-4850-9c35-8e8b1a42a147/the-lock-sportscast',
      ],
      description: 'Amazon Music url for this podcast',
    }),
  ),
  facebook_handle: t.Optional(
    t.String({
      examples: ['sw7x7'],
      description: 'Facebook username affiliated with this podcast',
    }),
  ),
  google_url: t.Optional(
    t.String({
      examples: [
        'https://podcasts.google.com/feed/aHR0cHM6Ly9yc3MuYXJ0MTkuY29tL2pvaG4tc29sb21vbi1yZXBvcnRz',
      ],
      description: 'Google Podcasts url for this podcast',
    }),
  ),
  instagram_handle: t.Optional(
    t.String({
      examples: ['sw7x7'],
      description: 'Instagram username affiliated with this podcast',
    }),
  ),
  linkedin_url: t.Optional(t.String({ description: 'LinkedIn url affiliated with this podcast' })),
  patreon_handle: t.Optional(
    t.String({ examples: ['sw7x7'], description: 'Patreon username affiliated with this podcast' }),
  ),
  spotify_url: t.Optional(
    t.String({
      examples: ['https://open.spotify.com/show/2rQJUP9Y3HxemiW3JHt9WV'],
      description: 'Spotify url for this podcast',
    }),
  ),
  twitter_handle: t.Optional(
    t.String({
      examples: ['SW7x7podcast'],
      description: 'Twitter username affiliated with this podcast',
    }),
  ),
  url1: t.Optional(t.String({ description: 'Url affiliated with this podcast' })),
  url2: t.Optional(t.String({ description: 'Url affiliated with this podcast' })),
  url3: t.Optional(t.String({ description: 'Url affiliated with this podcast' })),
  wechat_handle: t.Optional(
    t.String({ description: 'WeChat username affiliated with this podcast' }),
  ),
  youtube_url: t.Optional(
    t.String({
      examples: ['https://www.youtube.com/sw7x7'],
      description: 'YouTube url affiliated with this podcast',
    }),
  ),
})

export const GenreIdsFieldSchema = t.Array(
  t.Integer({ maximum: 9007199254740991, description: 'Genre ids.' }),
  { examples: [[138, 86, 160, 68, 82, 100, 101]] },
)

export const PodcastIdFieldSchema = t.String({
  examples: ['4d3fe717742d4963a85562e9f84d8c79'],
  description:
    'Podcast id, which can be used to further fetch detailed podcast metadata via `GET /podcasts/{id}`.',
})

export const ImageFieldSchema = t.String({
  examples: [
    'https://cdn-images-1.listennotes.com/podcasts/exponent-ben-thompson-james-allworth-OaJSjb4xQv3.1400x1400.jpg',
  ],
  description:
    "Image url for this podcast's artwork. If you are using PRO/ENTERPRISE plan, then it's\na high resolution image (1400x1400). If you are using FREE plan, then it's the same as **thumbnail**,\nlow resolution image (300x300).\n",
})

export const IsClaimedFieldSchema = t.Boolean({
  examples: [true],
  description:
    'Whether this podcast is claimed by its producer on [ListenNotes.com](https://www.ListenNotes.com).',
})

export const ITunesIdFieldSchema = t.Integer({
  maximum: 9007199254740991,
  examples: [896354638],
  description: 'iTunes id for this podcast.',
})

export const LanguageFieldSchema = t.String({
  examples: ['English'],
  description:
    'The language of this podcast. You can get all supported languages from `GET /languages`.',
})

export const LatestEpisodeIdFieldSchema = t.String({
  examples: ['d057092e57cc4ced80e0efaa196593d9'],
  description:
    'The id of the most recently published episode of this podcast, which can be used to further fetch detailed episode metadata via `GET /episodes/{id}`.',
})

export const LatestPubDateMsFieldSchema = t.Integer({
  maximum: 9007199254740991,
  examples: [1557499770000],
  description: 'The published date of the latest episode of this podcast. In milliseconds',
})

export const ListenScoreFieldSchema = t.Integer({
  maximum: 9007199254740991,
  examples: [81],
  description:
    "The estimated popularity score of a podcast compared to all other rss-based public podcasts in the world on a scale from 0 to 100.\nIf the score is not available, it'll be null. Learn more at listennotes.com/listen-score\n",
})

export const ListenScoreGlobalRankFieldSchema = t.String({
  examples: ['0.5%'],
  description:
    "The estimated popularity ranking of a podcast compared to all other rss-based public podcasts in the world.\nFor example, if the value is 0.5%, then this podcast is one of the top 0.5% most popular shows out of all podcasts globally, ranked by Listen Score.\nIf the ranking is not available, it'll be null. Learn more at listennotes.com/listen-score\n",
})

export const PodcastLNUrlFieldSchema = t.String({
  examples: ['https://www.listennotes.com/c/4d3fe717742d4963a85562e9f84d8c79/'],
  description: 'The url of this podcast on [ListenNotes.com](https://www.ListenNotes.com).',
})

export const PodcastLookingForFieldSchema = t.Object({
  cohosts: t.Optional(
    t.Boolean({ examples: [true], description: 'Whether this podcast is looking for cohosts.' }),
  ),
  cross_promotion: t.Optional(
    t.Boolean({
      examples: [true],
      description:
        'Whether this podcast is looking for cross promotion opportunities with other podcasts.',
    }),
  ),
  guests: t.Optional(
    t.Boolean({ examples: [true], description: 'Whether this podcast is looking for guests.' }),
  ),
  sponsors: t.Optional(
    t.Boolean({ examples: [true], description: 'Whether this podcast is looking for sponsors.' }),
  ),
})

export const PublisherFieldSchema = t.String({
  examples: ['Planet Broadcasting'],
  description: 'Podcast publisher name.',
})

export const RssFieldSchema = t.String({
  examples: ['https://sw7x7.libsyn.com/rss'],
  description: 'RSS url of this podcast. This field is available only in the PRO/ENTERPRISE plan.',
})

export const ThumbnailFieldSchema = t.String({
  examples: [
    'https://cdn-images-1.listennotes.com/podcasts/exponent-ben-thompson-james-allworth-OaJSjb4xQv3.300x300.jpg',
  ],
  description: "Thumbnail image url for this podcast's artwork (300x300).",
})

export const PodcastNameFieldSchema = t.String({
  examples: ['Star Wars 7x7 | Star Wars News, Interviews, and More!'],
  description: 'Podcast name.',
})

export const TotalEpisodesFieldSchema = t.Integer({
  maximum: 9007199254740991,
  examples: [324],
  description: 'Total number of episodes in this podcast.',
})

export const PodcastTypeFieldSchema = t.UnionEnum(['episodic', 'serial'], {
  examples: ['episodic'],
  description: 'The type of this podcast - episodic or serial.',
  default: undefined,
})

export const UpdateFrequencyHoursFieldSchema = t.Integer({
  maximum: 9007199254740991,
  examples: [168],
  description:
    "How frequently does this podcast release a new episode? In hours. For example, if the value is 166, then it's every 166 hours (or weekly).",
})

export const WebsiteFieldSchema = t.String({
  examples: ['http://sw7x7.com/'],
  description: 'Website url of this podcast.',
})

export const PodcastSimpleSchema = t.Object({
  audio_length_sec: t.Optional(AvgAudioLengthSecFieldSchema),
  country: t.Optional(CountryFieldSchema),
  description: t.Optional(PodcastDescriptionFieldSchema),
  earliest_pub_date_ms: t.Optional(EarliestPubDateMsFieldSchema),
  email: t.Optional(EmailFieldSchema),
  explicit_content: t.Optional(ExplicitFieldSchema),
  extra: t.Optional(PodcastExtraFieldSchema),
  genre_ids: t.Optional(GenreIdsFieldSchema),
  id: t.Optional(PodcastIdFieldSchema),
  image: t.Optional(ImageFieldSchema),
  is_claimed: t.Optional(IsClaimedFieldSchema),
  itunes_id: t.Optional(ITunesIdFieldSchema),
  language: t.Optional(LanguageFieldSchema),
  latest_episode_id: t.Optional(LatestEpisodeIdFieldSchema),
  latest_pub_date_ms: t.Optional(LatestPubDateMsFieldSchema),
  listen_score: t.Optional(ListenScoreFieldSchema),
  listen_score_global_rank: t.Optional(ListenScoreGlobalRankFieldSchema),
  listennotes_url: t.Optional(PodcastLNUrlFieldSchema),
  looking_for: t.Optional(PodcastLookingForFieldSchema),
  publisher: t.Optional(PublisherFieldSchema),
  rss: t.Optional(RssFieldSchema),
  thumbnail: t.Optional(ThumbnailFieldSchema),
  title: t.Optional(PodcastNameFieldSchema),
  total_episodes: t.Optional(TotalEpisodesFieldSchema),
  type: t.Optional(PodcastTypeFieldSchema),
  update_frequency_hours: t.Optional(UpdateFrequencyHoursFieldSchema),
  website: t.Optional(WebsiteFieldSchema),
})

export const BestPodcastsResponseSchema = t.Object({
  has_next: t.Boolean({ examples: [true] }),
  has_previous: t.Boolean(),
  id: t.Integer({ maximum: 9007199254740991, examples: [95], description: 'The id of this genre' }),
  listennotes_url: BestPodcastsLNUrlFieldSchema,
  name: t.String({ examples: ['Business News'], description: "This genre's name." }),
  next_page_number: t.Integer({ maximum: 9007199254740991, examples: [3] }),
  page_number: t.Integer({ maximum: 9007199254740991, examples: [2] }),
  parent_id: t.Integer({
    maximum: 9007199254740991,
    examples: [93],
    description: 'The id of parent genre.',
  }),
  podcasts: t.Array(PodcastSimpleSchema),
  previous_page_number: t.Integer({ maximum: 9007199254740991, examples: [1] }),
  total: t.Integer({ maximum: 9007199254740991, examples: [325] }),
})

export const CuratedDescriptionFieldSchema = t.String({
  examples: [
    'Commuting to work is always better when you have a great new podcast to listen to, and this year, we have discovered some of our favorite podcasts yet for readers and book-lovers. These podcasts for readers entertain us and provide no shortage of new book recommendations too.',
  ],
  description: "This curated list's description.",
})

export const CuratedIdFieldSchema = t.String({
  examples: ['Vb017Sx3l8F'],
  description:
    'Curated list id, which can be used to further fetch detailed curated list metadata via `GET /curated_podcasts/{id}`.',
})

export const CuratedLNUrlFieldSchema = t.String({
  examples: [
    'https://www.listennotes.com/curated-podcasts/7-bookish-podcasts-for-avid-readers-on-H2r-TCWai8K/',
  ],
  description: 'The url of this curated list on [ListenNotes.com](https://www.ListenNotes.com).',
})

export const CuratedPubDateMsFieldSchema = t.Integer({
  maximum: 9007199254740991,
  examples: [1556843484301],
  description: 'Published date of this curated list. In milliseconds.',
})

export const CuratedSourceDomainFieldSchema = t.String({
  examples: ['parade.com'],
  description: 'The domain name of the source of this curated list.',
})

export const CuratedSourceUrlFieldSchema = t.String({
  examples: [
    'https://parade.com/718913/ashley_johnson/7-bookish-podcasts-for-avid-readers-on-the-go/',
  ],
  description: 'Url of the source of this curated list.',
})

export const CuratedNameFieldSchema = t.String({
  examples: ['7 Bookish Podcasts for Avid Readers On the Go'],
  description: 'Curated list name.',
})

export const CuratedTotalPodcastsFieldSchema = t.Integer({
  maximum: 9007199254740991,
  examples: [25],
  description: 'The total number of podcasts in this curated list.',
})

export const CuratedListFullSchema = t.Object({
  description: t.Optional(CuratedDescriptionFieldSchema),
  id: t.Optional(CuratedIdFieldSchema),
  listennotes_url: t.Optional(CuratedLNUrlFieldSchema),
  podcasts: t.Optional(
    t.Array(PodcastSimpleSchema, {
      description: 'Complete meta data of all podcasts in this curated list.',
    }),
  ),
  pub_date_ms: t.Optional(CuratedPubDateMsFieldSchema),
  source_domain: t.Optional(CuratedSourceDomainFieldSchema),
  source_url: t.Optional(CuratedSourceUrlFieldSchema),
  title: t.Optional(CuratedNameFieldSchema),
  total: t.Optional(CuratedTotalPodcastsFieldSchema),
})

export const PodcastMinimumSchema = t.Object({
  id: t.Optional(PodcastIdFieldSchema),
  image: t.Optional(ImageFieldSchema),
  listen_score: t.Optional(ListenScoreFieldSchema),
  listen_score_global_rank: t.Optional(ListenScoreGlobalRankFieldSchema),
  listennotes_url: t.Optional(PodcastLNUrlFieldSchema),
  publisher: t.Optional(PublisherFieldSchema),
  thumbnail: t.Optional(ThumbnailFieldSchema),
  title: t.Optional(PodcastNameFieldSchema),
})

export const CuratedListSearchResultSchema = t.Object(
  {
    description_highlighted: t.Optional(
      t.String({
        examples: [
          '...<span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> fans in Reddit shared their favorite podcasts.',
        ],
        description: "Highlighted segment of this curated list's description",
      }),
    ),
    description_original: t.Optional(
      t.String({
        examples: ['Star Wars fans in Reddit shared their favorite podcasts.'],
        description: "Plain text of this curated list's description",
      }),
    ),
    id: t.Optional(CuratedIdFieldSchema),
    listennotes_url: t.Optional(CuratedLNUrlFieldSchema),
    podcasts: t.Optional(
      t.Array(PodcastMinimumSchema, { description: 'Up to 5 podcasts in this curated list.' }),
    ),
    pub_date_ms: t.Optional(CuratedPubDateMsFieldSchema),
    source_domain: t.Optional(CuratedSourceDomainFieldSchema),
    source_url: t.Optional(CuratedSourceUrlFieldSchema),
    title_highlighted: t.Optional(
      t.String({
        examples: [
          'What are some good <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> Podcast to listen to?\n',
        ],
        description: "Highlighted segment of this curated list's title",
      }),
    ),
    title_original: t.Optional(
      t.String({
        examples: ['What are some good Star Wars Podcast to listen to?'],
        description: "Plain text of this curated list's title",
      }),
    ),
    total: t.Optional(CuratedTotalPodcastsFieldSchema),
  },
  { description: 'When **type** is *curated*.' },
)

export const CuratedListSimpleSchema = t.Object({
  description: t.Optional(CuratedDescriptionFieldSchema),
  id: t.Optional(CuratedIdFieldSchema),
  listennotes_url: t.Optional(CuratedLNUrlFieldSchema),
  podcasts: t.Optional(
    t.Array(PodcastMinimumSchema, {
      description: 'Minimum meta data of up to 5 podcasts in this curated list.',
    }),
  ),
  pub_date_ms: t.Optional(CuratedPubDateMsFieldSchema),
  source_domain: t.Optional(CuratedSourceDomainFieldSchema),
  source_url: t.Optional(CuratedSourceUrlFieldSchema),
  title: t.Optional(CuratedNameFieldSchema),
  total: t.Optional(CuratedTotalPodcastsFieldSchema),
})

export const CustomAudioSchema = t.Object(
  {
    audio: t.Optional(
      t.String({
        examples: ['https://example.com/audio.mp3'],
        description: 'Audio url, which can be played directly.',
      }),
    ),
    audio_length_sec: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        examples: [253],
        description: 'Audio length in seconds.',
      }),
    ),
    image: t.Optional(
      t.String({
        examples: [
          'https://cdn-images-1.listennotes.com/playlist/image/6907e8ff6b6c45df94cc059753f369cc.JPEG',
        ],
        description: 'High resolution image url of this custom audio.',
      }),
    ),
    pub_date_ms: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        examples: [1595567028133],
        description:
          "Published date (in milliseconds) of this custom audio.\nFor now, it's the same as **added_at_ms** of this playlist item.\n",
      }),
    ),
    thumbnail: t.Optional(
      t.String({
        examples: [
          'https://d3sv2eduhewoas.cloudfront.net/playlist/image/48477deae02649d7ab9d3f1b3966af38.JPEG',
        ],
        description: 'Low resolution image url of this custom audio.',
      }),
    ),
    title: t.Optional(
      t.String({ examples: ['An awesome audio to listen.'], description: 'Custom audio title.' }),
    ),
  },
  { description: 'A custom audio in a playlist, which is a type of playlist item.' },
)

export const DeletePodcastResponseSchema = t.Object({
  status: t.UnionEnum(['deleted', 'in review'], {
    examples: ['deleted'],
    description: 'The status of this podcast deletion request.',
    default: undefined,
  }),
})

export const DeletedItemSchema = t.Object(
  {
    error: t.Optional(
      t.String({
        examples: ['This episode is deleted from the podcast database, because...'],
        description: 'Why this episode or podcast is deleted?',
      }),
    ),
    id: t.Optional(
      t.String({
        examples: ['96fc400171364e32897b25d84a8ed8ec'],
        description: 'Episode id or podcast id.',
      }),
    ),
    status: t.Optional(
      t.String({
        examples: ['deleted'],
        description:
          'The status of this episode or podcast. For now, the only possible value is **deleted**.',
      }),
    ),
    title: t.Optional(
      t.String({
        examples: ['This is a test episode'],
        description: 'Episode title or podcast title.',
      }),
    ),
  },
  {
    description:
      'A deleted episode or podcast.\nAn episode or a podcast could be deleted from our podcast database.\nPossible reasons: 1) Podcast producers sometimes delete their old episodes. 2) Copyright issues.\n',
  },
)

export const EpisodeDescriptionFieldSchema = t.String({
  examples: [
    "<p>Disney chief Bob Iger shared news about Star Wars movies in 2020 and beyond, but some media outlets gave conflicting reports about it. Here's the real scoop. Punch it!</p> <p>***We’re listener supported! Go to http://Patreon.com/sw7x7 to donate to the Star Wars 7x7 podcast, and you’ll get some fabulous rewards for your pledge.*** </p> <p>Check out SW7x7.com for full Star Wars 7x7 show notes and links, and to comment on any of the content of this episode! If you like what you've heard, please leave us a rating or review on iTunes or Stitcher, which will also help more people discover this Star Wars podcast.</p> <p>Don't forget to join the Star Wars 7x7 fun on Facebook at Facebook.com/SW7x7, and follow the breaking news Twitter feed at Twitter.com/SW7x7Podcast. We're also on Pinterest and Instagram as \"SW7x7\" too, and we'd love to connect with you there!</p>\n",
  ],
  description: "Html of this episode's full description",
})

export const EpisodeIdFieldSchema = t.String({
  examples: ['4d82e50314174754a3b603912448e812'],
  description:
    'Episode id, which can be used to further fetch detailed episode metadata via `GET /episodes/{id}`.',
})

export const EpisodeImageFieldSchema = t.String({
  examples: [
    'https://cdn-images-1.listennotes.com/podcasts/exponent-ben-thompson-james-allworth-OaJSjb4xQv3.1400x1400.jpg',
  ],
  description:
    "Image url for this episode.\nIf an episode doesn't have its own image, then this field would be the url of the podcast artwork image.\nIf you are using PRO/ENTERPRISE plan, then it's\na high resolution image (1400x1400). If you are using FREE plan, then it's the same as **thumbnail**,\nlow resolution image (300x300).\n",
})

export const LinkFieldSchema = t.String({
  examples: ['https://www.npr.org/2020/01/22/798532179/soleimanis-iran'],
  description: 'Web link of this episode.',
})

export const EpisodeLNEditUrlFieldSchema = t.String({
  examples: ['https://www.listennotes.com/e/11b34041e804491b9704d11f283c74de/#edit'],
  description:
    'Edit url of this episode where you can update the audio url if you find the audio is broken.',
})

export const EpisodeLNUrlFieldSchema = t.String({
  examples: ['https://www.listennotes.com/e/4d82e50314174754a3b603912448e812/'],
  description: 'The url of this episode on [ListenNotes.com](https://www.ListenNotes.com).',
})

export const MaybeAudioInvalidFieldSchema = t.Boolean({
  examples: [false],
  description:
    "Whether or not this episode's audio is invalid. Podcasters may delete the original audio.",
})

export const EpisodePubDateMsFieldSchema = t.Integer({
  maximum: 9007199254740991,
  examples: [1474873200000],
  description: 'Published date for this episode. In millisecond.',
})

export const EpisodeThumbnailFieldSchema = t.String({
  examples: [
    'https://cdn-images-1.listennotes.com/podcasts/exponent-ben-thompson-james-allworth-OaJSjb4xQv3.300x300.jpg',
  ],
  description:
    "Thumbnail image (300x300) url for this episode.\nIf an episode doesn't have its own image, then this field would be the url of the podcast artwork thumbnail image.\n",
})

export const EpisodeNameFieldSchema = t.String({
  examples: ['Celebration Recap, Jason Fry and Christian Blauvelt Interviews – SWBW #101'],
  description: 'Episode name.',
})

export const TranscriptFieldSchema = t.String({
  examples: ['00:00:07 Welcome to this podcast...\n'],
  description:
    "The transcript of this episode, in plain text (with the newline character \\n). If there's not transcript, it is null. This field is available only in the PRO/ENTERPRISE plan.",
})

export const EpisodeFullSchema = t.Object({
  audio: t.Optional(AudioFieldSchema),
  audio_length_sec: t.Optional(AudioLengthSecFieldSchema),
  description: t.Optional(EpisodeDescriptionFieldSchema),
  explicit_content: t.Optional(ExplicitFieldSchema),
  id: t.Optional(EpisodeIdFieldSchema),
  image: t.Optional(EpisodeImageFieldSchema),
  link: t.Optional(LinkFieldSchema),
  listennotes_edit_url: t.Optional(EpisodeLNEditUrlFieldSchema),
  listennotes_url: t.Optional(EpisodeLNUrlFieldSchema),
  maybe_audio_invalid: t.Optional(MaybeAudioInvalidFieldSchema),
  podcast: t.Optional(PodcastSimpleSchema),
  pub_date_ms: t.Optional(EpisodePubDateMsFieldSchema),
  thumbnail: t.Optional(EpisodeThumbnailFieldSchema),
  title: t.Optional(EpisodeNameFieldSchema),
  transcript: t.Optional(TranscriptFieldSchema),
})

export const EpisodeMinimumSchema = t.Object({
  audio: t.Optional(AudioFieldSchema),
  audio_length_sec: t.Optional(AudioLengthSecFieldSchema),
  description: t.Optional(EpisodeDescriptionFieldSchema),
  explicit_content: t.Optional(ExplicitFieldSchema),
  id: t.Optional(EpisodeIdFieldSchema),
  image: t.Optional(ImageFieldSchema),
  link: t.Optional(LinkFieldSchema),
  listennotes_edit_url: t.Optional(EpisodeLNEditUrlFieldSchema),
  listennotes_url: t.Optional(EpisodeLNUrlFieldSchema),
  maybe_audio_invalid: t.Optional(MaybeAudioInvalidFieldSchema),
  pub_date_ms: t.Optional(EpisodePubDateMsFieldSchema),
  thumbnail: t.Optional(ThumbnailFieldSchema),
  title: t.Optional(EpisodeNameFieldSchema),
})

export const PublisherHighlightedFieldSchema = t.String({
  examples: [
    '<span class=\\"ln-search-highlight\\">Star</span> <span class=\\"ln-search-highlight\\">Wars</span> Daily, by Allen Voivod',
  ],
  description: "Highlighted segment of this podcast's publisher name.",
})

export const PublisherOriginalFieldSchema = t.String({
  examples: ['Star Wars Daily, by Allen Voivod'],
  description: "Plain text of this podcast's publisher name.",
})

export const PodcastTitleHighlightedFieldSchema = t.String({
  examples: [
    '<span class=\\"ln-search-highlight\\">Star</span> <span class=\\"ln-search-highlight\\">Wars</span> 7x7 | <span class=\\"ln-search-highlight\\">Star</span> <span class=\\"ln-search-highlight\\">Wars</span> News, Interviews, and More!',
  ],
  description: 'Highlighted segment of podcast name.',
})

export const PodcastTitleOriginalFieldSchema = t.String({
  examples: ['Star Wars 7x7 | Star Wars News, Interviews, and More!'],
  description: 'Plain text of podcast name.',
})

export const EpisodeSearchResultSchema = t.Object(
  {
    audio: t.Optional(AudioFieldSchema),
    audio_length_sec: t.Optional(AudioLengthSecFieldSchema),
    description_highlighted: t.Optional(
      t.String({
        examples: [
          '...Go to http://Patreon.com/sw7x7 to donate to the <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> 7x7 podcast, and you\'ll get some fabulous rewards for your pledge.***  Check out SW7x7.com for full <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> 7x7 show notes and links, and to\n',
        ],
        description: "Highlighted segment of this episode's description",
      }),
    ),
    description_original: t.Optional(
      t.String({
        examples: [
          "Yeah, Star Wars Celebration Orlando is 32 days away, but what's the scoop on Celebration 2018? Plus, Rebels Day is Saturday, and much more in our update. Punch it! ***We're listener supported! Go to http://Patreon.com/sw7x7 to donate to the Star Wars 7x7 podcast, and youâ€™ll get some fabulous rewards for your pledge.***  Check out SW7x7.com for full Star Wars 7x7 show notes and links, and to comment on any of the content of this episode! If you like what you've heard, please leave us a rating or review on iTunes or Stitcher, which will also help more people discover this Star Wars podcast. Don't forget to join the Star Wars 7x7 fun on Facebook at Facebook.com/SW7x7, and follow the breaking news Twitter feed at Twitter.com/SW7x7Podcast. We're also on Pinterest and Instagram as \"SW7x7\" too, and we'd love to connect with you there!\n",
        ],
        description: "Plain text of this episode's description",
      }),
    ),
    explicit_content: t.Optional(ExplicitFieldSchema),
    id: t.Optional(EpisodeIdFieldSchema),
    image: t.Optional(EpisodeImageFieldSchema),
    itunes_id: t.Optional(ITunesIdFieldSchema),
    link: t.Optional(LinkFieldSchema),
    listennotes_url: t.Optional(EpisodeLNUrlFieldSchema),
    podcast: t.Optional(
      t.Object(
        {
          genre_ids: t.Optional(GenreIdsFieldSchema),
          id: t.Optional(PodcastIdFieldSchema),
          image: t.Optional(ImageFieldSchema),
          listen_score: t.Optional(ListenScoreFieldSchema),
          listen_score_global_rank: t.Optional(ListenScoreGlobalRankFieldSchema),
          listennotes_url: t.Optional(PodcastLNUrlFieldSchema),
          publisher_highlighted: t.Optional(PublisherHighlightedFieldSchema),
          publisher_original: t.Optional(PublisherOriginalFieldSchema),
          thumbnail: t.Optional(ThumbnailFieldSchema),
          title_highlighted: t.Optional(PodcastTitleHighlightedFieldSchema),
          title_original: t.Optional(PodcastTitleOriginalFieldSchema),
        },
        { description: 'The podcast that this episode belongs to.' },
      ),
    ),
    pub_date_ms: t.Optional(EpisodePubDateMsFieldSchema),
    rss: t.Optional(RssFieldSchema),
    thumbnail: t.Optional(EpisodeThumbnailFieldSchema),
    title_highlighted: t.Optional(
      t.String({
        examples: [
          '815: <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> 2020 Movie and Beyond!',
        ],
        description: "Highlighted segment of this episode's title",
      }),
    ),
    title_original: t.Optional(
      t.String({
        examples: ['815: Star Wars 2020 Movie and Beyond!'],
        description: "Plain text of this episode' title",
      }),
    ),
    transcripts_highlighted: t.Optional(
      t.Array(
        t.String({
          examples: [
            '00:21:27  when Disney bought the <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> franchise from George Lucas they had a plan lots of <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> movies new <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> movies every month another one was just released while I was talking\n',
          ],
        }),
        { description: 'Up to 2 highlighted segments of the audio transcript of this episode.' },
      ),
    ),
  },
  { description: 'When **type** is *episode*.' },
)

export const EpisodeSimpleSchema = t.Object({
  audio: t.Optional(AudioFieldSchema),
  audio_length_sec: t.Optional(AudioLengthSecFieldSchema),
  description: t.Optional(EpisodeDescriptionFieldSchema),
  explicit_content: t.Optional(ExplicitFieldSchema),
  id: t.Optional(EpisodeIdFieldSchema),
  image: t.Optional(EpisodeImageFieldSchema),
  link: t.Optional(LinkFieldSchema),
  listennotes_edit_url: t.Optional(EpisodeLNEditUrlFieldSchema),
  listennotes_url: t.Optional(EpisodeLNUrlFieldSchema),
  maybe_audio_invalid: t.Optional(MaybeAudioInvalidFieldSchema),
  podcast: t.Optional(PodcastMinimumSchema),
  pub_date_ms: t.Optional(EpisodePubDateMsFieldSchema),
  thumbnail: t.Optional(EpisodeThumbnailFieldSchema),
  title: t.Optional(EpisodeNameFieldSchema),
})

export const GenreSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({ maximum: 9007199254740991, examples: [93], description: 'Genre id' }),
    ),
    name: t.Optional(t.String({ examples: ['Business'], description: 'Genre name.' })),
    parent_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, examples: [95], description: 'Parent genre id.' }),
    ),
  },
  { examples: [{ id: 140, name: 'Web Design', parent_id: 127 }] },
)

export const GetCuratedPodcastsResponseSchema = t.Object({
  curated_lists: t.Array(CuratedListSimpleSchema),
  has_next: t.Boolean({ examples: [true] }),
  has_previous: t.Boolean({ examples: [true] }),
  next_page_number: t.Integer({ maximum: 9007199254740991, examples: [3] }),
  page_number: t.Integer({ maximum: 9007199254740991, examples: [2] }),
  previous_page_number: t.Integer({ maximum: 9007199254740991, examples: [1] }),
  total: t.Integer({ maximum: 9007199254740991, examples: [25] }),
})

export const GetEpisodeRecommendationsResponseSchema = t.Object({
  recommendations: t.Array(EpisodeSimpleSchema),
})

export const GetEpisodesInBatchFormSchema = t.Object({
  ids: t.String({
    examples: ['c577d55b2b2b483c969fae3ceb58e362,0f34a9099579490993eec9e8c8cebb82'],
    description: 'Comma-separated list of episode ids.',
  }),
})

export const GetEpisodesInBatchResponseSchema = t.Object({ episodes: t.Array(EpisodeSimpleSchema) })

export const GetGenresResponseSchema = t.Object({ genres: t.Array(GenreSchema) })

export const GetLanguagesResponseSchema = t.Object({
  languages: t.Array(t.String(), {
    examples: [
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

export const GetPodcastRecommendationsResponseSchema = t.Object({
  recommendations: t.Array(PodcastSimpleSchema),
})

export const GetPodcastsInBatchFormSchema = t.Object({
  ids: t.Optional(
    t.String({
      examples: [
        '3302bc71139541baa46ecb27dbf6071a,68faf62be97149c280ebcc25178aa731,37589a3e121e40debe4cef3d9638932a,9cf19c590ff0484d97b18b329fed0c6a',
      ],
      description: 'Comma-separated list of podcast ids.',
    }),
  ),
  itunes_ids: t.Optional(
    t.String({
      examples: ['1457514703,1386234384,659155419'],
      description: 'Comma-separated Apple Podcasts (iTunes) ids, e.g., 659155419',
    }),
  ),
  next_episode_pub_date: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      examples: [1557394247000],
      description:
        "For latest episodes pagination. It's the value of **next_episode_pub_date** from the response of last request. If not specified, just return latest 15 episodes.\n",
    }),
  ),
  rsses: t.Optional(
    t.String({
      examples: [
        'https://rss.art19.com/recode-decode,https://rss.art19.com/the-daily,https://www.npr.org/rss/podcast.php?id=510331,https://www.npr.org/rss/podcast.php?id=510331',
      ],
      description: 'Comma-separated rss urls.',
    }),
  ),
  show_latest_episodes: t.Optional(
    t.UnionEnum([0, 1], {
      examples: [1],
      description:
        'Whether or not to fetch up to 15 latest episodes from these podcasts, sorted by pub_date. 1 is yes, and 0 is no.\n',
      default: 0,
    }),
  ),
  spotify_ids: t.Optional(
    t.String({
      examples: ['3DDfEsKDIDrTlnPOiG4ZF4,4qDNe5Gvl1XxdLinUGEXrC,23NZCM4ik6o3UYkM473Itz'],
      description: 'Comma-separated Spotify ids, e.g., 3DDfEsKDIDrTlnPOiG4ZF4',
    }),
  ),
})

export const GetPodcastsInBatchResponseSchema = t.Object({
  latest_episodes: t.Optional(
    t.Array(EpisodeSimpleSchema, {
      description:
        'Up to 10 latest episodes from these podcasts, sorted by **pub_date**. This field shows up only when **show_latest_episodes** is 1.\n',
    }),
  ),
  podcasts: t.Array(PodcastSimpleSchema),
})

export const GetRegionsResponseSchema = t.Object({
  regions: t.Object(
    {},
    { examples: [{ au: 'Australia', de: 'Germany', ua: 'Ukraine', us: 'United States' }] },
  ),
})

export const NextEpisodePubDateFieldSchema = t.Integer({
  maximum: 9007199254740991,
  examples: [1470667902000],
  description:
    'Passed to the **next_episode_pub_date** parameter of `GET /podcasts/{id}` to paginate through episodes of that podcast.',
})

export const PlaylistDescriptionFieldSchema = t.String({
  examples: ['A curated playlist of podcasts about podcasting.'],
  description: 'Playlist description.',
})

export const PlaylistIdFieldSchema = t.String({
  examples: ['m1pe7z60bsw'],
  description:
    'A 11-character playlist id, which can be used to further fetch detailed playlist metadata via `GET /playlists/{id}`.',
})

export const PlaylistImageFieldSchema = t.String({
  examples: [
    'https://cdn-images-1.listennotes.com/playlist/image/6907e8ff6b6c45df94cc059753f369cc.JPEG',
  ],
  description: 'High resolution image url of the playlist.',
})

export const PlaylistItemSchema = t.Object(
  {
    added_at_ms: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        examples: [1595567004958],
        description: 'Timestamp (in milliseconds) when this item is added.',
      }),
    ),
    data: t.Optional(
      t.Union([EpisodeSimpleSchema, PodcastSimpleSchema, CustomAudioSchema, DeletedItemSchema]),
    ),
    id: t.Optional(
      t.Integer({ maximum: 9007199254740991, examples: [23], description: 'Playlist item id.' }),
    ),
    notes: t.Optional(
      t.String({ examples: ['This is a good episode.'], description: 'Notes for this item.' }),
    ),
    type: t.Optional(
      t.UnionEnum(['episode', 'custom_audio', 'podcast'], {
        examples: ['episode'],
        description:
          "The type of this playlist item.\nIf a playlist is **episode_list**, then an item could be either **episode** or **custom_audio**.\nIf it's **podcast_list**, then an item can only be **podcast**.\n",
        default: undefined,
      }),
    ),
  },
  { description: 'An item in a playlist' },
)

export const PlaylistLastTimestampMsFieldSchema = t.Integer({
  maximum: 9007199254740991,
  examples: [1595641092907],
  description:
    'Passed to the **last_timestamp_ms** parameter of `GET /playlists/{id}` to paginate through items of that playlist.\n',
})

export const PlaylistListennotesUrlFieldSchema = t.String({
  examples: [
    'https://www.listennotes.com/listen/podcasts-about-podcasting-m1pe7z60bsw/?display=episode',
  ],
  description: 'The url of this playlist on ListenNotes.com.',
})

export const PlaylistNameFieldSchema = t.String({
  examples: ['My podcast playlist'],
  description: 'Playlist name.',
})

export const PlaylistThumbnailFieldSchema = t.String({
  examples: [
    'https://d3sv2eduhewoas.cloudfront.net/playlist/image/48477deae02649d7ab9d3f1b3966af38.JPEG',
  ],
  description: 'Low resolution image url of the playlist.',
})

export const PlaylistVisibilityFieldSchema = t.UnionEnum(['public', 'unlisted', 'private'], {
  examples: ['public'],
  description: 'Visibility of this playlist.',
  default: undefined,
})

export const PlaylistResponseSchema = t.Object({
  description: t.Optional(PlaylistDescriptionFieldSchema),
  id: t.Optional(PlaylistIdFieldSchema),
  image: t.Optional(PlaylistImageFieldSchema),
  items: t.Optional(t.Array(PlaylistItemSchema, { description: 'A list of playlist items.' })),
  last_timestamp_ms: t.Optional(PlaylistLastTimestampMsFieldSchema),
  listennotes_url: t.Optional(PlaylistListennotesUrlFieldSchema),
  name: t.Optional(PlaylistNameFieldSchema),
  thumbnail: t.Optional(PlaylistThumbnailFieldSchema),
  total: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      examples: [325],
      description: 'Total number of items in this playlist.',
    }),
  ),
  total_audio_length_sec: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      examples: [234567],
      description:
        'Total audio length of all episodes in this playlist, in seconds. It will have a valid value only when type is **episode_list**. In other words, it will be 0 if type is **podcast_list**.',
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['episode_list', 'podcast_list'], {
      examples: ['episode_list'],
      description:
        'The type of this playlist, which should be either **episode_list** or **podcast_list**.\n',
      default: undefined,
    }),
  ),
  visibility: t.Optional(PlaylistVisibilityFieldSchema),
})

export const PlaylistsResponseSchema = t.Object({
  has_next: t.Optional(t.Boolean({ examples: [true] })),
  has_previous: t.Optional(t.Boolean({ examples: [true] })),
  next_page_number: t.Optional(t.Integer({ maximum: 9007199254740991, examples: [3] })),
  page_number: t.Optional(t.Integer({ maximum: 9007199254740991, examples: [2] })),
  playlists: t.Optional(
    t.Array(
      t.Object(
        {
          description: t.Optional(PlaylistDescriptionFieldSchema),
          episode_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              examples: [23],
              description: 'The number of episodes (including custom audio) in this playlist.',
            }),
          ),
          id: t.Optional(PlaylistIdFieldSchema),
          image: t.Optional(PlaylistImageFieldSchema),
          last_timestamp_ms: t.Optional(PlaylistLastTimestampMsFieldSchema),
          listennotes_url: t.Optional(PlaylistListennotesUrlFieldSchema),
          name: t.Optional(PlaylistNameFieldSchema),
          podcast_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              examples: [10],
              description: 'The number of podcasts in this playlist.',
            }),
          ),
          thumbnail: t.Optional(PlaylistThumbnailFieldSchema),
          total_audio_length_sec: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              examples: [234567],
              description: 'Total audio length of all episodes in this playlist, in seconds.',
            }),
          ),
          visibility: t.Optional(PlaylistVisibilityFieldSchema),
        },
        { description: 'A playlist' },
      ),
    ),
  ),
  previous_page_number: t.Optional(t.Integer({ maximum: 9007199254740991, examples: [1] })),
  total: t.Optional(t.Integer({ maximum: 9007199254740991, examples: [325] })),
})

export const PodcastAudienceResponseSchema = t.Object({
  by_regions: t.Optional(
    t.Array(
      t.Object({
        ratio: t.Optional(
          t.String({
            examples: ['20.22%'],
            description: 'percentage of audience from this specific region',
          }),
        ),
        region: t.Optional(
          t.String({ examples: ['us'], description: '2-letter country code of a region.' }),
        ),
      }),
    ),
  ),
})

export const PodcastFullSchema = t.Object({
  audio_length_sec: t.Optional(AvgAudioLengthSecFieldSchema),
  country: t.Optional(CountryFieldSchema),
  description: t.Optional(PodcastDescriptionFieldSchema),
  earliest_pub_date_ms: t.Optional(EarliestPubDateMsFieldSchema),
  email: t.Optional(EmailFieldSchema),
  episodes: t.Optional(t.Array(EpisodeMinimumSchema)),
  explicit_content: t.Optional(ExplicitFieldSchema),
  extra: t.Optional(PodcastExtraFieldSchema),
  genre_ids: t.Optional(GenreIdsFieldSchema),
  id: t.Optional(PodcastIdFieldSchema),
  image: t.Optional(ImageFieldSchema),
  is_claimed: t.Optional(IsClaimedFieldSchema),
  itunes_id: t.Optional(ITunesIdFieldSchema),
  language: t.Optional(LanguageFieldSchema),
  latest_episode_id: t.Optional(LatestEpisodeIdFieldSchema),
  latest_pub_date_ms: t.Optional(LatestPubDateMsFieldSchema),
  listen_score: t.Optional(ListenScoreFieldSchema),
  listen_score_global_rank: t.Optional(ListenScoreGlobalRankFieldSchema),
  listennotes_url: t.Optional(PodcastLNUrlFieldSchema),
  looking_for: t.Optional(PodcastLookingForFieldSchema),
  next_episode_pub_date: t.Optional(NextEpisodePubDateFieldSchema),
  publisher: t.Optional(PublisherFieldSchema),
  rss: t.Optional(RssFieldSchema),
  thumbnail: t.Optional(ThumbnailFieldSchema),
  title: t.Optional(PodcastNameFieldSchema),
  total_episodes: t.Optional(TotalEpisodesFieldSchema),
  type: t.Optional(PodcastTypeFieldSchema),
  update_frequency_hours: t.Optional(UpdateFrequencyHoursFieldSchema),
  website: t.Optional(WebsiteFieldSchema),
})

export const PodcastMinimumRssSchema = t.Object({
  id: t.Optional(PodcastIdFieldSchema),
  image: t.Optional(ImageFieldSchema),
  listennotes_url: t.Optional(PodcastLNUrlFieldSchema),
  publisher: t.Optional(PublisherFieldSchema),
  rss: t.Optional(RssFieldSchema),
  thumbnail: t.Optional(ThumbnailFieldSchema),
  title: t.Optional(PodcastNameFieldSchema),
})

export const PodcastSearchResultSchema = t.Object(
  {
    audio_length_sec: t.Optional(AvgAudioLengthSecFieldSchema),
    description_highlighted: t.Optional(
      t.String({
        examples: [
          '...Join host Allen Voivod for <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> news, history, interviews, trivia, and deep dives into the <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> story as told in movies, books, comics, games, cartoons, and more.\n',
        ],
        description: 'Highlighted segment of podcast description',
      }),
    ),
    description_original: t.Optional(
      t.String({
        examples: [
          "The Star Wars 7x7 Podcast is Rebel-rousing fun for everyday Jedi, between 7 and 14 minutes a day, 7 days a week. Join host Allen Voivod for Star Wars news, history, interviews, trivia, and deep dives into the Star Wars story as told in movies, books, comics, games, cartoons, and more. Subscribe now for your daily dose of Star Wars joy. It's destiny unleashed! #SW7x7\n",
        ],
        description: 'Plain text of podcast description',
      }),
    ),
    earliest_pub_date_ms: t.Optional(EarliestPubDateMsFieldSchema),
    email: t.Optional(EmailFieldSchema),
    explicit_content: t.Optional(ExplicitFieldSchema),
    genre_ids: t.Optional(GenreIdsFieldSchema),
    id: t.Optional(PodcastIdFieldSchema),
    image: t.Optional(ImageFieldSchema),
    itunes_id: t.Optional(ITunesIdFieldSchema),
    latest_episode_id: t.Optional(LatestEpisodeIdFieldSchema),
    latest_pub_date_ms: t.Optional(LatestPubDateMsFieldSchema),
    listen_score: t.Optional(ListenScoreFieldSchema),
    listen_score_global_rank: t.Optional(ListenScoreGlobalRankFieldSchema),
    listennotes_url: t.Optional(PodcastLNUrlFieldSchema),
    publisher_highlighted: t.Optional(PublisherHighlightedFieldSchema),
    publisher_original: t.Optional(PublisherOriginalFieldSchema),
    rss: t.Optional(RssFieldSchema),
    thumbnail: t.Optional(ThumbnailFieldSchema),
    title_highlighted: t.Optional(PodcastTitleHighlightedFieldSchema),
    title_original: t.Optional(PodcastTitleOriginalFieldSchema),
    total_episodes: t.Optional(TotalEpisodesFieldSchema),
    update_frequency_hours: t.Optional(UpdateFrequencyHoursFieldSchema),
    website: t.Optional(WebsiteFieldSchema),
  },
  { description: 'When **type** is *podcast*.' },
)

export const PodcastTypeaheadResultSchema = t.Object({
  explicit_content: t.Optional(ExplicitFieldSchema),
  id: t.Optional(PodcastIdFieldSchema),
  image: t.Optional(ImageFieldSchema),
  publisher_highlighted: t.Optional(PublisherHighlightedFieldSchema),
  publisher_original: t.Optional(PublisherOriginalFieldSchema),
  thumbnail: t.Optional(ThumbnailFieldSchema),
  title_highlighted: t.Optional(PodcastTitleHighlightedFieldSchema),
  title_original: t.Optional(PodcastTitleOriginalFieldSchema),
})

export const RelatedSearchesResponseSchema = t.Object({
  terms: t.Array(t.String(), {
    examples: [['evergrande stock', 'evergrande china', 'evergrande group', 'evergrande news']],
    description: 'Related search terms',
  }),
})

export const SearchResponseSchema = t.Object({
  count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      examples: [10],
      description: 'The number of search results in this page.',
    }),
  ),
  next_offset: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      examples: [10],
      description:
        'Pass this value to the **offset** parameter to do pagination of search results.',
    }),
  ),
  results: t.Optional(
    t.Array(
      t.Union([
        EpisodeSearchResultSchema,
        PodcastSearchResultSchema,
        CuratedListSearchResultSchema,
      ]),
      { description: 'A list of search results.' },
    ),
  ),
  took: t.Optional(
    t.Number({
      examples: [0.093],
      description: 'The time it took to fetch these search results. In seconds.',
    }),
  ),
  total: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      examples: [1989],
      description: 'The total number of search results.',
    }),
  ),
})

export const SpellCheckResponseSchema = t.Object({
  corrected_text_html: t.String({
    examples: ['<b><i>evergrande</i></b> stock'],
    description:
      'The corrected text for the entire search term (multiple words/tokens), where misspelled tokens are replaced with the correct texts and html tags <b><i>',
  }),
  tokens: t.Array(
    t.Object({
      offset: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          examples: [5],
          description:
            'The zero-based offset from the beginning of the text query string to the word that is misspelled',
        }),
      ),
      suggestion: t.Optional(
        t.String({
          examples: ['evergrande'],
          description: 'A word that corrects the spelling error',
        }),
      ),
      token: t.Optional(t.String({ examples: ['evergrand'], description: 'The misspelled word' })),
    }),
    { description: 'The word in the text query string that is not spelled correctly' },
  ),
})

export const SubmitPodcastFormSchema = t.Object({
  email: t.Optional(
    t.String({
      examples: ['hello@example.com'],
      description:
        "A valid email address. If **email** is specified, then we'll notify this email address once the podcast is accepted.",
    }),
  ),
  rss: t.String({
    examples: ['https://feeds.megaphone.fm/committed'],
    description: 'A valid podcast rss url.',
  }),
})

export const SubmitPodcastResponseSchema = t.Object({
  podcast: PodcastMinimumSchema,
  status: t.UnionEnum(['found', 'in review', 'rejected'], {
    examples: ['found'],
    description: 'The status of this submission.',
    default: undefined,
  }),
})

export const TrendingSearchesResponseSchema = t.Object({
  terms: t.Array(t.String(), {
    examples: [['Taliban', 'Andrew Cuomo', 'john McAfee']],
    description: 'Trending search terms',
  }),
})

export const TypeaheadResponseSchema = t.Object({
  genres: t.Optional(
    t.Array(GenreSchema, {
      description: "Genre suggestions. It'll show up when the **show_genres** parameter is *1*.",
    }),
  ),
  podcasts: t.Optional(
    t.Array(PodcastTypeaheadResultSchema, {
      description: "Podcast suggestions. It'll show up when the **show_podcasts** parameter is 1.",
    }),
  ),
  terms: t.Array(t.String(), {
    examples: [['startup sales', 'startup', 'startups', 'star wars']],
    description: 'Search term suggestions.',
  }),
})
