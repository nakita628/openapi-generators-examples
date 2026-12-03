import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AudioFieldSchema = v.pipe(
  v.string(),
  v.description('Audio url of this episode, which can be played directly.'),
  v.metadata({ examples: ['https://www.listennotes.com/e/p/11b34041e804491b9704d11f283c74de/'] }),
)

export type AudioField = v.InferOutput<typeof AudioFieldSchema>

export const AudioLengthSecFieldSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Audio length of this episode. In seconds.'),
  v.metadata({ examples: [567] }),
)

export type AudioLengthSecField = v.InferOutput<typeof AudioLengthSecFieldSchema>

export const AvgAudioLengthSecFieldSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Average audio length of all episodes of this podcast. In seconds.'),
  v.metadata({ examples: [1291] }),
)

export type AvgAudioLengthSecField = v.InferOutput<typeof AvgAudioLengthSecFieldSchema>

export const BestPodcastsLNUrlFieldSchema = v.pipe(
  v.string(),
  v.description(
    'Url of the list of best podcasts on [ListenNotes.com](https://www.ListenNotes.com).',
  ),
  v.metadata({ examples: ['https://www.listennotes.com/best-business-news-podcasts-95/'] }),
)

export type BestPodcastsLNUrlField = v.InferOutput<typeof BestPodcastsLNUrlFieldSchema>

export const CountryFieldSchema = v.pipe(
  v.string(),
  v.description('The country where this podcast is produced.'),
  v.metadata({ examples: ['United States'] }),
)

export type CountryField = v.InferOutput<typeof CountryFieldSchema>

export const PodcastDescriptionFieldSchema = v.pipe(
  v.string(),
  v.description("Html of this episode's full description"),
  v.metadata({
    examples: [
      "<p>The Star Wars 7x7 Podcast is Rebel-rousing fun for everyday Jedi, between 7 and 14 minutes a day, 7 days a week. Join host Allen Voivod for Star Wars news, history, interviews, trivia, and deep dives into the Star Wars story as told in movies, books, comics, games, cartoons, and more. Subscribe now for your daily dose of Star Wars joy. It's destiny unleashed!</p>",
    ],
  }),
)

export type PodcastDescriptionField = v.InferOutput<typeof PodcastDescriptionFieldSchema>

export const EarliestPubDateMsFieldSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('The published date of the oldest episode of this podcast. In milliseconds'),
  v.metadata({ examples: [1470667902000] }),
)

export type EarliestPubDateMsField = v.InferOutput<typeof EarliestPubDateMsFieldSchema>

export const EmailFieldSchema = v.pipe(
  v.string(),
  v.description(
    "The email of this podcast's producer. This field is available only in the PRO/ENTERPRISE plan.",
  ),
  v.metadata({ examples: ['hello@example.com'] }),
)

export type EmailField = v.InferOutput<typeof EmailFieldSchema>

export const ExplicitFieldSchema = v.pipe(
  v.boolean(),
  v.description('Whether this podcast contains explicit language.'),
  v.metadata({ examples: [false] }),
)

export type ExplicitField = v.InferOutput<typeof ExplicitFieldSchema>

export const PodcastExtraFieldSchema = v.partial(
  v.object({
    amazon_music_url: v.pipe(
      v.string(),
      v.description('Amazon Music url for this podcast'),
      v.metadata({
        examples: [
          'https://music.amazon.com/podcasts/6fc6d683-9ef3-4850-9c35-8e8b1a42a147/the-lock-sportscast',
        ],
      }),
    ),
    facebook_handle: v.pipe(
      v.string(),
      v.description('Facebook username affiliated with this podcast'),
      v.metadata({ examples: ['sw7x7'] }),
    ),
    google_url: v.pipe(
      v.string(),
      v.description('Google Podcasts url for this podcast'),
      v.metadata({
        examples: [
          'https://podcasts.google.com/feed/aHR0cHM6Ly9yc3MuYXJ0MTkuY29tL2pvaG4tc29sb21vbi1yZXBvcnRz',
        ],
      }),
    ),
    instagram_handle: v.pipe(
      v.string(),
      v.description('Instagram username affiliated with this podcast'),
      v.metadata({ examples: ['sw7x7'] }),
    ),
    linkedin_url: v.pipe(v.string(), v.description('LinkedIn url affiliated with this podcast')),
    patreon_handle: v.pipe(
      v.string(),
      v.description('Patreon username affiliated with this podcast'),
      v.metadata({ examples: ['sw7x7'] }),
    ),
    spotify_url: v.pipe(
      v.string(),
      v.description('Spotify url for this podcast'),
      v.metadata({ examples: ['https://open.spotify.com/show/2rQJUP9Y3HxemiW3JHt9WV'] }),
    ),
    twitter_handle: v.pipe(
      v.string(),
      v.description('Twitter username affiliated with this podcast'),
      v.metadata({ examples: ['SW7x7podcast'] }),
    ),
    url1: v.pipe(v.string(), v.description('Url affiliated with this podcast')),
    url2: v.pipe(v.string(), v.description('Url affiliated with this podcast')),
    url3: v.pipe(v.string(), v.description('Url affiliated with this podcast')),
    wechat_handle: v.pipe(
      v.string(),
      v.description('WeChat username affiliated with this podcast'),
    ),
    youtube_url: v.pipe(
      v.string(),
      v.description('YouTube url affiliated with this podcast'),
      v.metadata({ examples: ['https://www.youtube.com/sw7x7'] }),
    ),
  }),
)

export type PodcastExtraField = v.InferOutput<typeof PodcastExtraFieldSchema>

export const GenreIdsFieldSchema = v.pipe(
  v.array(v.pipe(v.pipe(v.number(), v.integer()), v.description('Genre ids.'))),
  v.metadata({ examples: [[138, 86, 160, 68, 82, 100, 101]] }),
)

export type GenreIdsField = v.InferOutput<typeof GenreIdsFieldSchema>

export const PodcastIdFieldSchema = v.pipe(
  v.string(),
  v.description(
    'Podcast id, which can be used to further fetch detailed podcast metadata via `GET /podcasts/{id}`.',
  ),
  v.metadata({ examples: ['4d3fe717742d4963a85562e9f84d8c79'] }),
)

export type PodcastIdField = v.InferOutput<typeof PodcastIdFieldSchema>

export const ImageFieldSchema = v.pipe(
  v.string(),
  v.description(
    "Image url for this podcast's artwork. If you are using PRO/ENTERPRISE plan, then it's\na high resolution image (1400x1400). If you are using FREE plan, then it's the same as **thumbnail**,\nlow resolution image (300x300).\n",
  ),
  v.metadata({
    examples: [
      'https://cdn-images-1.listennotes.com/podcasts/exponent-ben-thompson-james-allworth-OaJSjb4xQv3.1400x1400.jpg',
    ],
  }),
)

export type ImageField = v.InferOutput<typeof ImageFieldSchema>

export const IsClaimedFieldSchema = v.pipe(
  v.boolean(),
  v.description(
    'Whether this podcast is claimed by its producer on [ListenNotes.com](https://www.ListenNotes.com).',
  ),
  v.metadata({ examples: [true] }),
)

export type IsClaimedField = v.InferOutput<typeof IsClaimedFieldSchema>

export const ITunesIdFieldSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('iTunes id for this podcast.'),
  v.metadata({ examples: [896354638] }),
)

export type ITunesIdField = v.InferOutput<typeof ITunesIdFieldSchema>

export const LanguageFieldSchema = v.pipe(
  v.string(),
  v.description(
    'The language of this podcast. You can get all supported languages from `GET /languages`.',
  ),
  v.metadata({ examples: ['English'] }),
)

export type LanguageField = v.InferOutput<typeof LanguageFieldSchema>

export const LatestEpisodeIdFieldSchema = v.pipe(
  v.string(),
  v.description(
    'The id of the most recently published episode of this podcast, which can be used to further fetch detailed episode metadata via `GET /episodes/{id}`.',
  ),
  v.metadata({ examples: ['d057092e57cc4ced80e0efaa196593d9'] }),
)

export type LatestEpisodeIdField = v.InferOutput<typeof LatestEpisodeIdFieldSchema>

export const LatestPubDateMsFieldSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('The published date of the latest episode of this podcast. In milliseconds'),
  v.metadata({ examples: [1557499770000] }),
)

export type LatestPubDateMsField = v.InferOutput<typeof LatestPubDateMsFieldSchema>

export const ListenScoreFieldSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    "The estimated popularity score of a podcast compared to all other rss-based public podcasts in the world on a scale from 0 to 100.\nIf the score is not available, it'll be null. Learn more at listennotes.com/listen-score\n",
  ),
  v.metadata({ examples: [81] }),
)

export type ListenScoreField = v.InferOutput<typeof ListenScoreFieldSchema>

export const ListenScoreGlobalRankFieldSchema = v.pipe(
  v.string(),
  v.description(
    "The estimated popularity ranking of a podcast compared to all other rss-based public podcasts in the world.\nFor example, if the value is 0.5%, then this podcast is one of the top 0.5% most popular shows out of all podcasts globally, ranked by Listen Score.\nIf the ranking is not available, it'll be null. Learn more at listennotes.com/listen-score\n",
  ),
  v.metadata({ examples: ['0.5%'] }),
)

export type ListenScoreGlobalRankField = v.InferOutput<typeof ListenScoreGlobalRankFieldSchema>

export const PodcastLNUrlFieldSchema = v.pipe(
  v.string(),
  v.description('The url of this podcast on [ListenNotes.com](https://www.ListenNotes.com).'),
  v.metadata({ examples: ['https://www.listennotes.com/c/4d3fe717742d4963a85562e9f84d8c79/'] }),
)

export type PodcastLNUrlField = v.InferOutput<typeof PodcastLNUrlFieldSchema>

export const PodcastLookingForFieldSchema = v.partial(
  v.object({
    cohosts: v.pipe(
      v.boolean(),
      v.description('Whether this podcast is looking for cohosts.'),
      v.metadata({ examples: [true] }),
    ),
    cross_promotion: v.pipe(
      v.boolean(),
      v.description(
        'Whether this podcast is looking for cross promotion opportunities with other podcasts.',
      ),
      v.metadata({ examples: [true] }),
    ),
    guests: v.pipe(
      v.boolean(),
      v.description('Whether this podcast is looking for guests.'),
      v.metadata({ examples: [true] }),
    ),
    sponsors: v.pipe(
      v.boolean(),
      v.description('Whether this podcast is looking for sponsors.'),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type PodcastLookingForField = v.InferOutput<typeof PodcastLookingForFieldSchema>

export const PublisherFieldSchema = v.pipe(
  v.string(),
  v.description('Podcast publisher name.'),
  v.metadata({ examples: ['Planet Broadcasting'] }),
)

export type PublisherField = v.InferOutput<typeof PublisherFieldSchema>

export const RssFieldSchema = v.pipe(
  v.string(),
  v.description(
    'RSS url of this podcast. This field is available only in the PRO/ENTERPRISE plan.',
  ),
  v.metadata({ examples: ['https://sw7x7.libsyn.com/rss'] }),
)

export type RssField = v.InferOutput<typeof RssFieldSchema>

export const ThumbnailFieldSchema = v.pipe(
  v.string(),
  v.description("Thumbnail image url for this podcast's artwork (300x300)."),
  v.metadata({
    examples: [
      'https://cdn-images-1.listennotes.com/podcasts/exponent-ben-thompson-james-allworth-OaJSjb4xQv3.300x300.jpg',
    ],
  }),
)

export type ThumbnailField = v.InferOutput<typeof ThumbnailFieldSchema>

export const PodcastNameFieldSchema = v.pipe(
  v.string(),
  v.description('Podcast name.'),
  v.metadata({ examples: ['Star Wars 7x7 | Star Wars News, Interviews, and More!'] }),
)

export type PodcastNameField = v.InferOutput<typeof PodcastNameFieldSchema>

export const TotalEpisodesFieldSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Total number of episodes in this podcast.'),
  v.metadata({ examples: [324] }),
)

export type TotalEpisodesField = v.InferOutput<typeof TotalEpisodesFieldSchema>

export const PodcastTypeFieldSchema = v.pipe(
  v.picklist(['episodic', 'serial']),
  v.description('The type of this podcast - episodic or serial.'),
  v.metadata({ examples: ['episodic'] }),
)

export type PodcastTypeField = v.InferOutput<typeof PodcastTypeFieldSchema>

export const UpdateFrequencyHoursFieldSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    "How frequently does this podcast release a new episode? In hours. For example, if the value is 166, then it's every 166 hours (or weekly).",
  ),
  v.metadata({ examples: [168] }),
)

export type UpdateFrequencyHoursField = v.InferOutput<typeof UpdateFrequencyHoursFieldSchema>

export const WebsiteFieldSchema = v.pipe(
  v.string(),
  v.description('Website url of this podcast.'),
  v.metadata({ examples: ['http://sw7x7.com/'] }),
)

export type WebsiteField = v.InferOutput<typeof WebsiteFieldSchema>

export const PodcastSimpleSchema = v.partial(
  v.object({
    audio_length_sec: AvgAudioLengthSecFieldSchema,
    country: CountryFieldSchema,
    description: PodcastDescriptionFieldSchema,
    earliest_pub_date_ms: EarliestPubDateMsFieldSchema,
    email: EmailFieldSchema,
    explicit_content: ExplicitFieldSchema,
    extra: PodcastExtraFieldSchema,
    genre_ids: GenreIdsFieldSchema,
    id: PodcastIdFieldSchema,
    image: ImageFieldSchema,
    is_claimed: IsClaimedFieldSchema,
    itunes_id: ITunesIdFieldSchema,
    language: LanguageFieldSchema,
    latest_episode_id: LatestEpisodeIdFieldSchema,
    latest_pub_date_ms: LatestPubDateMsFieldSchema,
    listen_score: ListenScoreFieldSchema,
    listen_score_global_rank: ListenScoreGlobalRankFieldSchema,
    listennotes_url: PodcastLNUrlFieldSchema,
    looking_for: PodcastLookingForFieldSchema,
    publisher: PublisherFieldSchema,
    rss: RssFieldSchema,
    thumbnail: ThumbnailFieldSchema,
    title: PodcastNameFieldSchema,
    total_episodes: TotalEpisodesFieldSchema,
    type: PodcastTypeFieldSchema,
    update_frequency_hours: UpdateFrequencyHoursFieldSchema,
    website: WebsiteFieldSchema,
  }),
)

export type PodcastSimple = v.InferOutput<typeof PodcastSimpleSchema>

export const BestPodcastsResponseSchema = v.object({
  has_next: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  has_previous: v.boolean(),
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The id of this genre'),
    v.metadata({ examples: [95] }),
  ),
  listennotes_url: BestPodcastsLNUrlFieldSchema,
  name: v.pipe(
    v.string(),
    v.description("This genre's name."),
    v.metadata({ examples: ['Business News'] }),
  ),
  next_page_number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
  page_number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
  parent_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The id of parent genre.'),
    v.metadata({ examples: [93] }),
  ),
  podcasts: v.array(PodcastSimpleSchema),
  previous_page_number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
  total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [325] })),
})

export type BestPodcastsResponse = v.InferOutput<typeof BestPodcastsResponseSchema>

export const CuratedDescriptionFieldSchema = v.pipe(
  v.string(),
  v.description("This curated list's description."),
  v.metadata({
    examples: [
      'Commuting to work is always better when you have a great new podcast to listen to, and this year, we have discovered some of our favorite podcasts yet for readers and book-lovers. These podcasts for readers entertain us and provide no shortage of new book recommendations too.',
    ],
  }),
)

export type CuratedDescriptionField = v.InferOutput<typeof CuratedDescriptionFieldSchema>

export const CuratedIdFieldSchema = v.pipe(
  v.string(),
  v.description(
    'Curated list id, which can be used to further fetch detailed curated list metadata via `GET /curated_podcasts/{id}`.',
  ),
  v.metadata({ examples: ['Vb017Sx3l8F'] }),
)

export type CuratedIdField = v.InferOutput<typeof CuratedIdFieldSchema>

export const CuratedLNUrlFieldSchema = v.pipe(
  v.string(),
  v.description('The url of this curated list on [ListenNotes.com](https://www.ListenNotes.com).'),
  v.metadata({
    examples: [
      'https://www.listennotes.com/curated-podcasts/7-bookish-podcasts-for-avid-readers-on-H2r-TCWai8K/',
    ],
  }),
)

export type CuratedLNUrlField = v.InferOutput<typeof CuratedLNUrlFieldSchema>

export const CuratedPubDateMsFieldSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Published date of this curated list. In milliseconds.'),
  v.metadata({ examples: [1556843484301] }),
)

export type CuratedPubDateMsField = v.InferOutput<typeof CuratedPubDateMsFieldSchema>

export const CuratedSourceDomainFieldSchema = v.pipe(
  v.string(),
  v.description('The domain name of the source of this curated list.'),
  v.metadata({ examples: ['parade.com'] }),
)

export type CuratedSourceDomainField = v.InferOutput<typeof CuratedSourceDomainFieldSchema>

export const CuratedSourceUrlFieldSchema = v.pipe(
  v.string(),
  v.description('Url of the source of this curated list.'),
  v.metadata({
    examples: [
      'https://parade.com/718913/ashley_johnson/7-bookish-podcasts-for-avid-readers-on-the-go/',
    ],
  }),
)

export type CuratedSourceUrlField = v.InferOutput<typeof CuratedSourceUrlFieldSchema>

export const CuratedNameFieldSchema = v.pipe(
  v.string(),
  v.description('Curated list name.'),
  v.metadata({ examples: ['7 Bookish Podcasts for Avid Readers On the Go'] }),
)

export type CuratedNameField = v.InferOutput<typeof CuratedNameFieldSchema>

export const CuratedTotalPodcastsFieldSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('The total number of podcasts in this curated list.'),
  v.metadata({ examples: [25] }),
)

export type CuratedTotalPodcastsField = v.InferOutput<typeof CuratedTotalPodcastsFieldSchema>

export const CuratedListFullSchema = v.partial(
  v.object({
    description: CuratedDescriptionFieldSchema,
    id: CuratedIdFieldSchema,
    listennotes_url: CuratedLNUrlFieldSchema,
    podcasts: v.pipe(
      v.array(PodcastSimpleSchema),
      v.description('Complete meta data of all podcasts in this curated list.'),
    ),
    pub_date_ms: CuratedPubDateMsFieldSchema,
    source_domain: CuratedSourceDomainFieldSchema,
    source_url: CuratedSourceUrlFieldSchema,
    title: CuratedNameFieldSchema,
    total: CuratedTotalPodcastsFieldSchema,
  }),
)

export type CuratedListFull = v.InferOutput<typeof CuratedListFullSchema>

export const PodcastMinimumSchema = v.partial(
  v.object({
    id: PodcastIdFieldSchema,
    image: ImageFieldSchema,
    listen_score: ListenScoreFieldSchema,
    listen_score_global_rank: ListenScoreGlobalRankFieldSchema,
    listennotes_url: PodcastLNUrlFieldSchema,
    publisher: PublisherFieldSchema,
    thumbnail: ThumbnailFieldSchema,
    title: PodcastNameFieldSchema,
  }),
)

export type PodcastMinimum = v.InferOutput<typeof PodcastMinimumSchema>

export const CuratedListSearchResultSchema = v.pipe(
  v.partial(
    v.object({
      description_highlighted: v.pipe(
        v.string(),
        v.description("Highlighted segment of this curated list's description"),
        v.metadata({
          examples: [
            '...<span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> fans in Reddit shared their favorite podcasts.',
          ],
        }),
      ),
      description_original: v.pipe(
        v.string(),
        v.description("Plain text of this curated list's description"),
        v.metadata({ examples: ['Star Wars fans in Reddit shared their favorite podcasts.'] }),
      ),
      id: CuratedIdFieldSchema,
      listennotes_url: CuratedLNUrlFieldSchema,
      podcasts: v.pipe(
        v.array(PodcastMinimumSchema),
        v.description('Up to 5 podcasts in this curated list.'),
      ),
      pub_date_ms: CuratedPubDateMsFieldSchema,
      source_domain: CuratedSourceDomainFieldSchema,
      source_url: CuratedSourceUrlFieldSchema,
      title_highlighted: v.pipe(
        v.string(),
        v.description("Highlighted segment of this curated list's title"),
        v.metadata({
          examples: [
            'What are some good <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> Podcast to listen to?\n',
          ],
        }),
      ),
      title_original: v.pipe(
        v.string(),
        v.description("Plain text of this curated list's title"),
        v.metadata({ examples: ['What are some good Star Wars Podcast to listen to?'] }),
      ),
      total: CuratedTotalPodcastsFieldSchema,
    }),
  ),
  v.description('When **type** is *curated*.'),
)

export type CuratedListSearchResult = v.InferOutput<typeof CuratedListSearchResultSchema>

export const CuratedListSimpleSchema = v.partial(
  v.object({
    description: CuratedDescriptionFieldSchema,
    id: CuratedIdFieldSchema,
    listennotes_url: CuratedLNUrlFieldSchema,
    podcasts: v.pipe(
      v.array(PodcastMinimumSchema),
      v.description('Minimum meta data of up to 5 podcasts in this curated list.'),
    ),
    pub_date_ms: CuratedPubDateMsFieldSchema,
    source_domain: CuratedSourceDomainFieldSchema,
    source_url: CuratedSourceUrlFieldSchema,
    title: CuratedNameFieldSchema,
    total: CuratedTotalPodcastsFieldSchema,
  }),
)

export type CuratedListSimple = v.InferOutput<typeof CuratedListSimpleSchema>

export const CustomAudioSchema = v.pipe(
  v.partial(
    v.object({
      audio: v.pipe(
        v.string(),
        v.description('Audio url, which can be played directly.'),
        v.metadata({ examples: ['https://example.com/audio.mp3'] }),
      ),
      audio_length_sec: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Audio length in seconds.'),
        v.metadata({ examples: [253] }),
      ),
      image: v.pipe(
        v.string(),
        v.description('High resolution image url of this custom audio.'),
        v.metadata({
          examples: [
            'https://cdn-images-1.listennotes.com/playlist/image/6907e8ff6b6c45df94cc059753f369cc.JPEG',
          ],
        }),
      ),
      pub_date_ms: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Published date (in milliseconds) of this custom audio.\nFor now, it's the same as **added_at_ms** of this playlist item.\n",
        ),
        v.metadata({ examples: [1595567028133] }),
      ),
      thumbnail: v.pipe(
        v.string(),
        v.description('Low resolution image url of this custom audio.'),
        v.metadata({
          examples: [
            'https://d3sv2eduhewoas.cloudfront.net/playlist/image/48477deae02649d7ab9d3f1b3966af38.JPEG',
          ],
        }),
      ),
      title: v.pipe(
        v.string(),
        v.description('Custom audio title.'),
        v.metadata({ examples: ['An awesome audio to listen.'] }),
      ),
    }),
  ),
  v.description('A custom audio in a playlist, which is a type of playlist item.'),
)

export type CustomAudio = v.InferOutput<typeof CustomAudioSchema>

export const DeletePodcastResponseSchema = v.object({
  status: v.pipe(
    v.picklist(['deleted', 'in review']),
    v.description('The status of this podcast deletion request.'),
    v.metadata({ examples: ['deleted'] }),
  ),
})

export type DeletePodcastResponse = v.InferOutput<typeof DeletePodcastResponseSchema>

export const DeletedItemSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(
        v.string(),
        v.description('Why this episode or podcast is deleted?'),
        v.metadata({ examples: ['This episode is deleted from the podcast database, because...'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Episode id or podcast id.'),
        v.metadata({ examples: ['96fc400171364e32897b25d84a8ed8ec'] }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of this episode or podcast. For now, the only possible value is **deleted**.',
        ),
        v.metadata({ examples: ['deleted'] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('Episode title or podcast title.'),
        v.metadata({ examples: ['This is a test episode'] }),
      ),
    }),
  ),
  v.description(
    'A deleted episode or podcast.\nAn episode or a podcast could be deleted from our podcast database.\nPossible reasons: 1) Podcast producers sometimes delete their old episodes. 2) Copyright issues.\n',
  ),
)

export type DeletedItem = v.InferOutput<typeof DeletedItemSchema>

export const EpisodeDescriptionFieldSchema = v.pipe(
  v.string(),
  v.description("Html of this episode's full description"),
  v.metadata({
    examples: [
      "<p>Disney chief Bob Iger shared news about Star Wars movies in 2020 and beyond, but some media outlets gave conflicting reports about it. Here's the real scoop. Punch it!</p> <p>***We’re listener supported! Go to http://Patreon.com/sw7x7 to donate to the Star Wars 7x7 podcast, and you’ll get some fabulous rewards for your pledge.*** </p> <p>Check out SW7x7.com for full Star Wars 7x7 show notes and links, and to comment on any of the content of this episode! If you like what you've heard, please leave us a rating or review on iTunes or Stitcher, which will also help more people discover this Star Wars podcast.</p> <p>Don't forget to join the Star Wars 7x7 fun on Facebook at Facebook.com/SW7x7, and follow the breaking news Twitter feed at Twitter.com/SW7x7Podcast. We're also on Pinterest and Instagram as \"SW7x7\" too, and we'd love to connect with you there!</p>\n",
    ],
  }),
)

export type EpisodeDescriptionField = v.InferOutput<typeof EpisodeDescriptionFieldSchema>

export const EpisodeIdFieldSchema = v.pipe(
  v.string(),
  v.description(
    'Episode id, which can be used to further fetch detailed episode metadata via `GET /episodes/{id}`.',
  ),
  v.metadata({ examples: ['4d82e50314174754a3b603912448e812'] }),
)

export type EpisodeIdField = v.InferOutput<typeof EpisodeIdFieldSchema>

export const EpisodeImageFieldSchema = v.pipe(
  v.string(),
  v.description(
    "Image url for this episode.\nIf an episode doesn't have its own image, then this field would be the url of the podcast artwork image.\nIf you are using PRO/ENTERPRISE plan, then it's\na high resolution image (1400x1400). If you are using FREE plan, then it's the same as **thumbnail**,\nlow resolution image (300x300).\n",
  ),
  v.metadata({
    examples: [
      'https://cdn-images-1.listennotes.com/podcasts/exponent-ben-thompson-james-allworth-OaJSjb4xQv3.1400x1400.jpg',
    ],
  }),
)

export type EpisodeImageField = v.InferOutput<typeof EpisodeImageFieldSchema>

export const LinkFieldSchema = v.pipe(
  v.string(),
  v.description('Web link of this episode.'),
  v.metadata({ examples: ['https://www.npr.org/2020/01/22/798532179/soleimanis-iran'] }),
)

export type LinkField = v.InferOutput<typeof LinkFieldSchema>

export const EpisodeLNEditUrlFieldSchema = v.pipe(
  v.string(),
  v.description(
    'Edit url of this episode where you can update the audio url if you find the audio is broken.',
  ),
  v.metadata({
    examples: ['https://www.listennotes.com/e/11b34041e804491b9704d11f283c74de/#edit'],
  }),
)

export type EpisodeLNEditUrlField = v.InferOutput<typeof EpisodeLNEditUrlFieldSchema>

export const EpisodeLNUrlFieldSchema = v.pipe(
  v.string(),
  v.description('The url of this episode on [ListenNotes.com](https://www.ListenNotes.com).'),
  v.metadata({ examples: ['https://www.listennotes.com/e/4d82e50314174754a3b603912448e812/'] }),
)

export type EpisodeLNUrlField = v.InferOutput<typeof EpisodeLNUrlFieldSchema>

export const MaybeAudioInvalidFieldSchema = v.pipe(
  v.boolean(),
  v.description(
    "Whether or not this episode's audio is invalid. Podcasters may delete the original audio.",
  ),
  v.metadata({ examples: [false] }),
)

export type MaybeAudioInvalidField = v.InferOutput<typeof MaybeAudioInvalidFieldSchema>

export const EpisodePubDateMsFieldSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Published date for this episode. In millisecond.'),
  v.metadata({ examples: [1474873200000] }),
)

export type EpisodePubDateMsField = v.InferOutput<typeof EpisodePubDateMsFieldSchema>

export const EpisodeThumbnailFieldSchema = v.pipe(
  v.string(),
  v.description(
    "Thumbnail image (300x300) url for this episode.\nIf an episode doesn't have its own image, then this field would be the url of the podcast artwork thumbnail image.\n",
  ),
  v.metadata({
    examples: [
      'https://cdn-images-1.listennotes.com/podcasts/exponent-ben-thompson-james-allworth-OaJSjb4xQv3.300x300.jpg',
    ],
  }),
)

export type EpisodeThumbnailField = v.InferOutput<typeof EpisodeThumbnailFieldSchema>

export const EpisodeNameFieldSchema = v.pipe(
  v.string(),
  v.description('Episode name.'),
  v.metadata({
    examples: ['Celebration Recap, Jason Fry and Christian Blauvelt Interviews – SWBW #101'],
  }),
)

export type EpisodeNameField = v.InferOutput<typeof EpisodeNameFieldSchema>

export const TranscriptFieldSchema = v.pipe(
  v.string(),
  v.description(
    "The transcript of this episode, in plain text (with the newline character \\n). If there's not transcript, it is null. This field is available only in the PRO/ENTERPRISE plan.",
  ),
  v.metadata({ examples: ['00:00:07 Welcome to this podcast...\n'] }),
)

export type TranscriptField = v.InferOutput<typeof TranscriptFieldSchema>

export const EpisodeFullSchema = v.partial(
  v.object({
    audio: AudioFieldSchema,
    audio_length_sec: AudioLengthSecFieldSchema,
    description: EpisodeDescriptionFieldSchema,
    explicit_content: ExplicitFieldSchema,
    id: EpisodeIdFieldSchema,
    image: EpisodeImageFieldSchema,
    link: LinkFieldSchema,
    listennotes_edit_url: EpisodeLNEditUrlFieldSchema,
    listennotes_url: EpisodeLNUrlFieldSchema,
    maybe_audio_invalid: MaybeAudioInvalidFieldSchema,
    podcast: PodcastSimpleSchema,
    pub_date_ms: EpisodePubDateMsFieldSchema,
    thumbnail: EpisodeThumbnailFieldSchema,
    title: EpisodeNameFieldSchema,
    transcript: TranscriptFieldSchema,
  }),
)

export type EpisodeFull = v.InferOutput<typeof EpisodeFullSchema>

export const EpisodeMinimumSchema = v.partial(
  v.object({
    audio: AudioFieldSchema,
    audio_length_sec: AudioLengthSecFieldSchema,
    description: EpisodeDescriptionFieldSchema,
    explicit_content: ExplicitFieldSchema,
    id: EpisodeIdFieldSchema,
    image: ImageFieldSchema,
    link: LinkFieldSchema,
    listennotes_edit_url: EpisodeLNEditUrlFieldSchema,
    listennotes_url: EpisodeLNUrlFieldSchema,
    maybe_audio_invalid: MaybeAudioInvalidFieldSchema,
    pub_date_ms: EpisodePubDateMsFieldSchema,
    thumbnail: ThumbnailFieldSchema,
    title: EpisodeNameFieldSchema,
  }),
)

export type EpisodeMinimum = v.InferOutput<typeof EpisodeMinimumSchema>

export const PublisherHighlightedFieldSchema = v.pipe(
  v.string(),
  v.description("Highlighted segment of this podcast's publisher name."),
  v.metadata({
    examples: [
      '<span class=\\"ln-search-highlight\\">Star</span> <span class=\\"ln-search-highlight\\">Wars</span> Daily, by Allen Voivod',
    ],
  }),
)

export type PublisherHighlightedField = v.InferOutput<typeof PublisherHighlightedFieldSchema>

export const PublisherOriginalFieldSchema = v.pipe(
  v.string(),
  v.description("Plain text of this podcast's publisher name."),
  v.metadata({ examples: ['Star Wars Daily, by Allen Voivod'] }),
)

export type PublisherOriginalField = v.InferOutput<typeof PublisherOriginalFieldSchema>

export const PodcastTitleHighlightedFieldSchema = v.pipe(
  v.string(),
  v.description('Highlighted segment of podcast name.'),
  v.metadata({
    examples: [
      '<span class=\\"ln-search-highlight\\">Star</span> <span class=\\"ln-search-highlight\\">Wars</span> 7x7 | <span class=\\"ln-search-highlight\\">Star</span> <span class=\\"ln-search-highlight\\">Wars</span> News, Interviews, and More!',
    ],
  }),
)

export type PodcastTitleHighlightedField = v.InferOutput<typeof PodcastTitleHighlightedFieldSchema>

export const PodcastTitleOriginalFieldSchema = v.pipe(
  v.string(),
  v.description('Plain text of podcast name.'),
  v.metadata({ examples: ['Star Wars 7x7 | Star Wars News, Interviews, and More!'] }),
)

export type PodcastTitleOriginalField = v.InferOutput<typeof PodcastTitleOriginalFieldSchema>

export const EpisodeSearchResultSchema = v.pipe(
  v.partial(
    v.object({
      audio: AudioFieldSchema,
      audio_length_sec: AudioLengthSecFieldSchema,
      description_highlighted: v.pipe(
        v.string(),
        v.description("Highlighted segment of this episode's description"),
        v.metadata({
          examples: [
            '...Go to http://Patreon.com/sw7x7 to donate to the <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> 7x7 podcast, and you\'ll get some fabulous rewards for your pledge.***  Check out SW7x7.com for full <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> 7x7 show notes and links, and to\n',
          ],
        }),
      ),
      description_original: v.pipe(
        v.string(),
        v.description("Plain text of this episode's description"),
        v.metadata({
          examples: [
            "Yeah, Star Wars Celebration Orlando is 32 days away, but what's the scoop on Celebration 2018? Plus, Rebels Day is Saturday, and much more in our update. Punch it! ***We're listener supported! Go to http://Patreon.com/sw7x7 to donate to the Star Wars 7x7 podcast, and youâ€™ll get some fabulous rewards for your pledge.***  Check out SW7x7.com for full Star Wars 7x7 show notes and links, and to comment on any of the content of this episode! If you like what you've heard, please leave us a rating or review on iTunes or Stitcher, which will also help more people discover this Star Wars podcast. Don't forget to join the Star Wars 7x7 fun on Facebook at Facebook.com/SW7x7, and follow the breaking news Twitter feed at Twitter.com/SW7x7Podcast. We're also on Pinterest and Instagram as \"SW7x7\" too, and we'd love to connect with you there!\n",
          ],
        }),
      ),
      explicit_content: ExplicitFieldSchema,
      id: EpisodeIdFieldSchema,
      image: EpisodeImageFieldSchema,
      itunes_id: ITunesIdFieldSchema,
      link: LinkFieldSchema,
      listennotes_url: EpisodeLNUrlFieldSchema,
      podcast: v.pipe(
        v.partial(
          v.object({
            genre_ids: GenreIdsFieldSchema,
            id: PodcastIdFieldSchema,
            image: ImageFieldSchema,
            listen_score: ListenScoreFieldSchema,
            listen_score_global_rank: ListenScoreGlobalRankFieldSchema,
            listennotes_url: PodcastLNUrlFieldSchema,
            publisher_highlighted: PublisherHighlightedFieldSchema,
            publisher_original: PublisherOriginalFieldSchema,
            thumbnail: ThumbnailFieldSchema,
            title_highlighted: PodcastTitleHighlightedFieldSchema,
            title_original: PodcastTitleOriginalFieldSchema,
          }),
        ),
        v.description('The podcast that this episode belongs to.'),
      ),
      pub_date_ms: EpisodePubDateMsFieldSchema,
      rss: RssFieldSchema,
      thumbnail: EpisodeThumbnailFieldSchema,
      title_highlighted: v.pipe(
        v.string(),
        v.description("Highlighted segment of this episode's title"),
        v.metadata({
          examples: [
            '815: <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> 2020 Movie and Beyond!',
          ],
        }),
      ),
      title_original: v.pipe(
        v.string(),
        v.description("Plain text of this episode' title"),
        v.metadata({ examples: ['815: Star Wars 2020 Movie and Beyond!'] }),
      ),
      transcripts_highlighted: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                '00:21:27  when Disney bought the <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> franchise from George Lucas they had a plan lots of <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> movies new <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> movies every month another one was just released while I was talking\n',
              ],
            }),
          ),
        ),
        v.description('Up to 2 highlighted segments of the audio transcript of this episode.'),
      ),
    }),
  ),
  v.description('When **type** is *episode*.'),
)

export type EpisodeSearchResult = v.InferOutput<typeof EpisodeSearchResultSchema>

export const EpisodeSimpleSchema = v.partial(
  v.object({
    audio: AudioFieldSchema,
    audio_length_sec: AudioLengthSecFieldSchema,
    description: EpisodeDescriptionFieldSchema,
    explicit_content: ExplicitFieldSchema,
    id: EpisodeIdFieldSchema,
    image: EpisodeImageFieldSchema,
    link: LinkFieldSchema,
    listennotes_edit_url: EpisodeLNEditUrlFieldSchema,
    listennotes_url: EpisodeLNUrlFieldSchema,
    maybe_audio_invalid: MaybeAudioInvalidFieldSchema,
    podcast: PodcastMinimumSchema,
    pub_date_ms: EpisodePubDateMsFieldSchema,
    thumbnail: EpisodeThumbnailFieldSchema,
    title: EpisodeNameFieldSchema,
  }),
)

export type EpisodeSimple = v.InferOutput<typeof EpisodeSimpleSchema>

export const GenreSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Genre id'),
        v.metadata({ examples: [93] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Genre name.'),
        v.metadata({ examples: ['Business'] }),
      ),
      parent_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Parent genre id.'),
        v.metadata({ examples: [95] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ id: 140, name: 'Web Design', parent_id: 127 }] }),
)

export type Genre = v.InferOutput<typeof GenreSchema>

export const GetCuratedPodcastsResponseSchema = v.object({
  curated_lists: v.array(CuratedListSimpleSchema),
  has_next: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  has_previous: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  next_page_number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
  page_number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
  previous_page_number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
  total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [25] })),
})

export type GetCuratedPodcastsResponse = v.InferOutput<typeof GetCuratedPodcastsResponseSchema>

export const GetEpisodeRecommendationsResponseSchema = v.object({
  recommendations: v.array(EpisodeSimpleSchema),
})

export type GetEpisodeRecommendationsResponse = v.InferOutput<
  typeof GetEpisodeRecommendationsResponseSchema
>

export const GetEpisodesInBatchFormSchema = v.object({
  ids: v.pipe(
    v.string(),
    v.description('Comma-separated list of episode ids.'),
    v.metadata({ examples: ['c577d55b2b2b483c969fae3ceb58e362,0f34a9099579490993eec9e8c8cebb82'] }),
  ),
})

export type GetEpisodesInBatchForm = v.InferOutput<typeof GetEpisodesInBatchFormSchema>

export const GetEpisodesInBatchResponseSchema = v.object({ episodes: v.array(EpisodeSimpleSchema) })

export type GetEpisodesInBatchResponse = v.InferOutput<typeof GetEpisodesInBatchResponseSchema>

export const GetGenresResponseSchema = v.object({ genres: v.array(GenreSchema) })

export type GetGenresResponse = v.InferOutput<typeof GetGenresResponseSchema>

export const GetLanguagesResponseSchema = v.object({
  languages: v.pipe(
    v.array(v.string()),
    v.metadata({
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
  ),
})

export type GetLanguagesResponse = v.InferOutput<typeof GetLanguagesResponseSchema>

export const GetPodcastRecommendationsResponseSchema = v.object({
  recommendations: v.array(PodcastSimpleSchema),
})

export type GetPodcastRecommendationsResponse = v.InferOutput<
  typeof GetPodcastRecommendationsResponseSchema
>

export const GetPodcastsInBatchFormSchema = v.object({
  ids: v.optional(
    v.pipe(
      v.string(),
      v.description('Comma-separated list of podcast ids.'),
      v.metadata({
        examples: [
          '3302bc71139541baa46ecb27dbf6071a,68faf62be97149c280ebcc25178aa731,37589a3e121e40debe4cef3d9638932a,9cf19c590ff0484d97b18b329fed0c6a',
        ],
      }),
    ),
  ),
  itunes_ids: v.optional(
    v.pipe(
      v.string(),
      v.description('Comma-separated Apple Podcasts (iTunes) ids, e.g., 659155419'),
      v.metadata({ examples: ['1457514703,1386234384,659155419'] }),
    ),
  ),
  next_episode_pub_date: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "For latest episodes pagination. It's the value of **next_episode_pub_date** from the response of last request. If not specified, just return latest 15 episodes.\n",
      ),
      v.metadata({ examples: [1557394247000] }),
    ),
  ),
  rsses: v.optional(
    v.pipe(
      v.string(),
      v.description('Comma-separated rss urls.'),
      v.metadata({
        examples: [
          'https://rss.art19.com/recode-decode,https://rss.art19.com/the-daily,https://www.npr.org/rss/podcast.php?id=510331,https://www.npr.org/rss/podcast.php?id=510331',
        ],
      }),
    ),
  ),
  show_latest_episodes: v.pipe(
    v.optional(v.union([v.literal(0), v.literal(1)]), 0),
    v.description(
      'Whether or not to fetch up to 15 latest episodes from these podcasts, sorted by pub_date. 1 is yes, and 0 is no.\n',
    ),
    v.metadata({ examples: [1] }),
  ),
  spotify_ids: v.optional(
    v.pipe(
      v.string(),
      v.description('Comma-separated Spotify ids, e.g., 3DDfEsKDIDrTlnPOiG4ZF4'),
      v.metadata({
        examples: ['3DDfEsKDIDrTlnPOiG4ZF4,4qDNe5Gvl1XxdLinUGEXrC,23NZCM4ik6o3UYkM473Itz'],
      }),
    ),
  ),
})

export type GetPodcastsInBatchForm = v.InferOutput<typeof GetPodcastsInBatchFormSchema>

export const GetPodcastsInBatchResponseSchema = v.object({
  latest_episodes: v.optional(
    v.pipe(
      v.array(EpisodeSimpleSchema),
      v.description(
        'Up to 10 latest episodes from these podcasts, sorted by **pub_date**. This field shows up only when **show_latest_episodes** is 1.\n',
      ),
    ),
  ),
  podcasts: v.array(PodcastSimpleSchema),
})

export type GetPodcastsInBatchResponse = v.InferOutput<typeof GetPodcastsInBatchResponseSchema>

export const GetRegionsResponseSchema = v.object({
  regions: v.pipe(
    v.object({}),
    v.metadata({
      examples: [{ au: 'Australia', de: 'Germany', ua: 'Ukraine', us: 'United States' }],
    }),
  ),
})

export type GetRegionsResponse = v.InferOutput<typeof GetRegionsResponseSchema>

export const NextEpisodePubDateFieldSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'Passed to the **next_episode_pub_date** parameter of `GET /podcasts/{id}` to paginate through episodes of that podcast.',
  ),
  v.metadata({ examples: [1470667902000] }),
)

export type NextEpisodePubDateField = v.InferOutput<typeof NextEpisodePubDateFieldSchema>

export const PlaylistDescriptionFieldSchema = v.pipe(
  v.string(),
  v.description('Playlist description.'),
  v.metadata({ examples: ['A curated playlist of podcasts about podcasting.'] }),
)

export type PlaylistDescriptionField = v.InferOutput<typeof PlaylistDescriptionFieldSchema>

export const PlaylistIdFieldSchema = v.pipe(
  v.string(),
  v.description(
    'A 11-character playlist id, which can be used to further fetch detailed playlist metadata via `GET /playlists/{id}`.',
  ),
  v.metadata({ examples: ['m1pe7z60bsw'] }),
)

export type PlaylistIdField = v.InferOutput<typeof PlaylistIdFieldSchema>

export const PlaylistImageFieldSchema = v.pipe(
  v.string(),
  v.description('High resolution image url of the playlist.'),
  v.metadata({
    examples: [
      'https://cdn-images-1.listennotes.com/playlist/image/6907e8ff6b6c45df94cc059753f369cc.JPEG',
    ],
  }),
)

export type PlaylistImageField = v.InferOutput<typeof PlaylistImageFieldSchema>

export const PlaylistItemSchema = v.pipe(
  v.partial(
    v.object({
      added_at_ms: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Timestamp (in milliseconds) when this item is added.'),
        v.metadata({ examples: [1595567004958] }),
      ),
      data: v.union([
        EpisodeSimpleSchema,
        PodcastSimpleSchema,
        CustomAudioSchema,
        DeletedItemSchema,
      ]),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Playlist item id.'),
        v.metadata({ examples: [23] }),
      ),
      notes: v.pipe(
        v.string(),
        v.description('Notes for this item.'),
        v.metadata({ examples: ['This is a good episode.'] }),
      ),
      type: v.pipe(
        v.picklist(['episode', 'custom_audio', 'podcast']),
        v.description(
          "The type of this playlist item.\nIf a playlist is **episode_list**, then an item could be either **episode** or **custom_audio**.\nIf it's **podcast_list**, then an item can only be **podcast**.\n",
        ),
        v.metadata({ examples: ['episode'] }),
      ),
    }),
  ),
  v.description('An item in a playlist'),
)

export type PlaylistItem = v.InferOutput<typeof PlaylistItemSchema>

export const PlaylistLastTimestampMsFieldSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'Passed to the **last_timestamp_ms** parameter of `GET /playlists/{id}` to paginate through items of that playlist.\n',
  ),
  v.metadata({ examples: [1595641092907] }),
)

export type PlaylistLastTimestampMsField = v.InferOutput<typeof PlaylistLastTimestampMsFieldSchema>

export const PlaylistListennotesUrlFieldSchema = v.pipe(
  v.string(),
  v.description('The url of this playlist on ListenNotes.com.'),
  v.metadata({
    examples: [
      'https://www.listennotes.com/listen/podcasts-about-podcasting-m1pe7z60bsw/?display=episode',
    ],
  }),
)

export type PlaylistListennotesUrlField = v.InferOutput<typeof PlaylistListennotesUrlFieldSchema>

export const PlaylistNameFieldSchema = v.pipe(
  v.string(),
  v.description('Playlist name.'),
  v.metadata({ examples: ['My podcast playlist'] }),
)

export type PlaylistNameField = v.InferOutput<typeof PlaylistNameFieldSchema>

export const PlaylistThumbnailFieldSchema = v.pipe(
  v.string(),
  v.description('Low resolution image url of the playlist.'),
  v.metadata({
    examples: [
      'https://d3sv2eduhewoas.cloudfront.net/playlist/image/48477deae02649d7ab9d3f1b3966af38.JPEG',
    ],
  }),
)

export type PlaylistThumbnailField = v.InferOutput<typeof PlaylistThumbnailFieldSchema>

export const PlaylistVisibilityFieldSchema = v.pipe(
  v.picklist(['public', 'unlisted', 'private']),
  v.description('Visibility of this playlist.'),
  v.metadata({ examples: ['public'] }),
)

export type PlaylistVisibilityField = v.InferOutput<typeof PlaylistVisibilityFieldSchema>

export const PlaylistResponseSchema = v.partial(
  v.object({
    description: PlaylistDescriptionFieldSchema,
    id: PlaylistIdFieldSchema,
    image: PlaylistImageFieldSchema,
    items: v.pipe(v.array(PlaylistItemSchema), v.description('A list of playlist items.')),
    last_timestamp_ms: PlaylistLastTimestampMsFieldSchema,
    listennotes_url: PlaylistListennotesUrlFieldSchema,
    name: PlaylistNameFieldSchema,
    thumbnail: PlaylistThumbnailFieldSchema,
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of items in this playlist.'),
      v.metadata({ examples: [325] }),
    ),
    total_audio_length_sec: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Total audio length of all episodes in this playlist, in seconds. It will have a valid value only when type is **episode_list**. In other words, it will be 0 if type is **podcast_list**.',
      ),
      v.metadata({ examples: [234567] }),
    ),
    type: v.pipe(
      v.picklist(['episode_list', 'podcast_list']),
      v.description(
        'The type of this playlist, which should be either **episode_list** or **podcast_list**.\n',
      ),
      v.metadata({ examples: ['episode_list'] }),
    ),
    visibility: PlaylistVisibilityFieldSchema,
  }),
)

export type PlaylistResponse = v.InferOutput<typeof PlaylistResponseSchema>

export const PlaylistsResponseSchema = v.partial(
  v.object({
    has_next: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    has_previous: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    next_page_number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
    page_number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
    playlists: v.array(
      v.pipe(
        v.partial(
          v.object({
            description: PlaylistDescriptionFieldSchema,
            episode_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of episodes (including custom audio) in this playlist.'),
              v.metadata({ examples: [23] }),
            ),
            id: PlaylistIdFieldSchema,
            image: PlaylistImageFieldSchema,
            last_timestamp_ms: PlaylistLastTimestampMsFieldSchema,
            listennotes_url: PlaylistListennotesUrlFieldSchema,
            name: PlaylistNameFieldSchema,
            podcast_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of podcasts in this playlist.'),
              v.metadata({ examples: [10] }),
            ),
            thumbnail: PlaylistThumbnailFieldSchema,
            total_audio_length_sec: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Total audio length of all episodes in this playlist, in seconds.'),
              v.metadata({ examples: [234567] }),
            ),
            visibility: PlaylistVisibilityFieldSchema,
          }),
        ),
        v.description('A playlist'),
      ),
    ),
    previous_page_number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [325] })),
  }),
)

export type PlaylistsResponse = v.InferOutput<typeof PlaylistsResponseSchema>

export const PodcastAudienceResponseSchema = v.partial(
  v.object({
    by_regions: v.array(
      v.partial(
        v.object({
          ratio: v.pipe(
            v.string(),
            v.description('percentage of audience from this specific region'),
            v.metadata({ examples: ['20.22%'] }),
          ),
          region: v.pipe(
            v.string(),
            v.description('2-letter country code of a region.'),
            v.metadata({ examples: ['us'] }),
          ),
        }),
      ),
    ),
  }),
)

export type PodcastAudienceResponse = v.InferOutput<typeof PodcastAudienceResponseSchema>

export const PodcastFullSchema = v.partial(
  v.object({
    audio_length_sec: AvgAudioLengthSecFieldSchema,
    country: CountryFieldSchema,
    description: PodcastDescriptionFieldSchema,
    earliest_pub_date_ms: EarliestPubDateMsFieldSchema,
    email: EmailFieldSchema,
    episodes: v.array(EpisodeMinimumSchema),
    explicit_content: ExplicitFieldSchema,
    extra: PodcastExtraFieldSchema,
    genre_ids: GenreIdsFieldSchema,
    id: PodcastIdFieldSchema,
    image: ImageFieldSchema,
    is_claimed: IsClaimedFieldSchema,
    itunes_id: ITunesIdFieldSchema,
    language: LanguageFieldSchema,
    latest_episode_id: LatestEpisodeIdFieldSchema,
    latest_pub_date_ms: LatestPubDateMsFieldSchema,
    listen_score: ListenScoreFieldSchema,
    listen_score_global_rank: ListenScoreGlobalRankFieldSchema,
    listennotes_url: PodcastLNUrlFieldSchema,
    looking_for: PodcastLookingForFieldSchema,
    next_episode_pub_date: NextEpisodePubDateFieldSchema,
    publisher: PublisherFieldSchema,
    rss: RssFieldSchema,
    thumbnail: ThumbnailFieldSchema,
    title: PodcastNameFieldSchema,
    total_episodes: TotalEpisodesFieldSchema,
    type: PodcastTypeFieldSchema,
    update_frequency_hours: UpdateFrequencyHoursFieldSchema,
    website: WebsiteFieldSchema,
  }),
)

export type PodcastFull = v.InferOutput<typeof PodcastFullSchema>

export const PodcastMinimumRssSchema = v.partial(
  v.object({
    id: PodcastIdFieldSchema,
    image: ImageFieldSchema,
    listennotes_url: PodcastLNUrlFieldSchema,
    publisher: PublisherFieldSchema,
    rss: RssFieldSchema,
    thumbnail: ThumbnailFieldSchema,
    title: PodcastNameFieldSchema,
  }),
)

export type PodcastMinimumRss = v.InferOutput<typeof PodcastMinimumRssSchema>

export const PodcastSearchResultSchema = v.pipe(
  v.partial(
    v.object({
      audio_length_sec: AvgAudioLengthSecFieldSchema,
      description_highlighted: v.pipe(
        v.string(),
        v.description('Highlighted segment of podcast description'),
        v.metadata({
          examples: [
            '...Join host Allen Voivod for <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> news, history, interviews, trivia, and deep dives into the <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> story as told in movies, books, comics, games, cartoons, and more.\n',
          ],
        }),
      ),
      description_original: v.pipe(
        v.string(),
        v.description('Plain text of podcast description'),
        v.metadata({
          examples: [
            "The Star Wars 7x7 Podcast is Rebel-rousing fun for everyday Jedi, between 7 and 14 minutes a day, 7 days a week. Join host Allen Voivod for Star Wars news, history, interviews, trivia, and deep dives into the Star Wars story as told in movies, books, comics, games, cartoons, and more. Subscribe now for your daily dose of Star Wars joy. It's destiny unleashed! #SW7x7\n",
          ],
        }),
      ),
      earliest_pub_date_ms: EarliestPubDateMsFieldSchema,
      email: EmailFieldSchema,
      explicit_content: ExplicitFieldSchema,
      genre_ids: GenreIdsFieldSchema,
      id: PodcastIdFieldSchema,
      image: ImageFieldSchema,
      itunes_id: ITunesIdFieldSchema,
      latest_episode_id: LatestEpisodeIdFieldSchema,
      latest_pub_date_ms: LatestPubDateMsFieldSchema,
      listen_score: ListenScoreFieldSchema,
      listen_score_global_rank: ListenScoreGlobalRankFieldSchema,
      listennotes_url: PodcastLNUrlFieldSchema,
      publisher_highlighted: PublisherHighlightedFieldSchema,
      publisher_original: PublisherOriginalFieldSchema,
      rss: RssFieldSchema,
      thumbnail: ThumbnailFieldSchema,
      title_highlighted: PodcastTitleHighlightedFieldSchema,
      title_original: PodcastTitleOriginalFieldSchema,
      total_episodes: TotalEpisodesFieldSchema,
      update_frequency_hours: UpdateFrequencyHoursFieldSchema,
      website: WebsiteFieldSchema,
    }),
  ),
  v.description('When **type** is *podcast*.'),
)

export type PodcastSearchResult = v.InferOutput<typeof PodcastSearchResultSchema>

export const PodcastTypeaheadResultSchema = v.partial(
  v.object({
    explicit_content: ExplicitFieldSchema,
    id: PodcastIdFieldSchema,
    image: ImageFieldSchema,
    publisher_highlighted: PublisherHighlightedFieldSchema,
    publisher_original: PublisherOriginalFieldSchema,
    thumbnail: ThumbnailFieldSchema,
    title_highlighted: PodcastTitleHighlightedFieldSchema,
    title_original: PodcastTitleOriginalFieldSchema,
  }),
)

export type PodcastTypeaheadResult = v.InferOutput<typeof PodcastTypeaheadResultSchema>

export const RelatedSearchesResponseSchema = v.object({
  terms: v.pipe(
    v.array(v.string()),
    v.description('Related search terms'),
    v.metadata({
      examples: [['evergrande stock', 'evergrande china', 'evergrande group', 'evergrande news']],
    }),
  ),
})

export type RelatedSearchesResponse = v.InferOutput<typeof RelatedSearchesResponseSchema>

export const SearchResponseSchema = v.partial(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of search results in this page.'),
      v.metadata({ examples: [10] }),
    ),
    next_offset: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Pass this value to the **offset** parameter to do pagination of search results.',
      ),
      v.metadata({ examples: [10] }),
    ),
    results: v.pipe(
      v.array(
        v.union([
          EpisodeSearchResultSchema,
          PodcastSearchResultSchema,
          CuratedListSearchResultSchema,
        ]),
      ),
      v.description('A list of search results.'),
    ),
    took: v.pipe(
      v.number(),
      v.description('The time it took to fetch these search results. In seconds.'),
      v.metadata({ examples: [0.093] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of search results.'),
      v.metadata({ examples: [1989] }),
    ),
  }),
)

export type SearchResponse = v.InferOutput<typeof SearchResponseSchema>

export const SpellCheckResponseSchema = v.object({
  corrected_text_html: v.pipe(
    v.string(),
    v.description(
      'The corrected text for the entire search term (multiple words/tokens), where misspelled tokens are replaced with the correct texts and html tags <b><i>',
    ),
    v.metadata({ examples: ['<b><i>evergrande</i></b> stock'] }),
  ),
  tokens: v.pipe(
    v.array(
      v.partial(
        v.object({
          offset: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The zero-based offset from the beginning of the text query string to the word that is misspelled',
            ),
            v.metadata({ examples: [5] }),
          ),
          suggestion: v.pipe(
            v.string(),
            v.description('A word that corrects the spelling error'),
            v.metadata({ examples: ['evergrande'] }),
          ),
          token: v.pipe(
            v.string(),
            v.description('The misspelled word'),
            v.metadata({ examples: ['evergrand'] }),
          ),
        }),
      ),
    ),
    v.description('The word in the text query string that is not spelled correctly'),
  ),
})

export type SpellCheckResponse = v.InferOutput<typeof SpellCheckResponseSchema>

export const SubmitPodcastFormSchema = v.object({
  email: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "A valid email address. If **email** is specified, then we'll notify this email address once the podcast is accepted.",
      ),
      v.metadata({ examples: ['hello@example.com'] }),
    ),
  ),
  rss: v.pipe(
    v.string(),
    v.description('A valid podcast rss url.'),
    v.metadata({ examples: ['https://feeds.megaphone.fm/committed'] }),
  ),
})

export type SubmitPodcastForm = v.InferOutput<typeof SubmitPodcastFormSchema>

export const SubmitPodcastResponseSchema = v.object({
  podcast: PodcastMinimumSchema,
  status: v.pipe(
    v.picklist(['found', 'in review', 'rejected']),
    v.description('The status of this submission.'),
    v.metadata({ examples: ['found'] }),
  ),
})

export type SubmitPodcastResponse = v.InferOutput<typeof SubmitPodcastResponseSchema>

export const TrendingSearchesResponseSchema = v.object({
  terms: v.pipe(
    v.array(v.string()),
    v.description('Trending search terms'),
    v.metadata({ examples: [['Taliban', 'Andrew Cuomo', 'john McAfee']] }),
  ),
})

export type TrendingSearchesResponse = v.InferOutput<typeof TrendingSearchesResponseSchema>

export const TypeaheadResponseSchema = v.object({
  genres: v.optional(
    v.pipe(
      v.array(GenreSchema),
      v.description("Genre suggestions. It'll show up when the **show_genres** parameter is *1*."),
    ),
  ),
  podcasts: v.optional(
    v.pipe(
      v.array(PodcastTypeaheadResultSchema),
      v.description(
        "Podcast suggestions. It'll show up when the **show_podcasts** parameter is 1.",
      ),
    ),
  ),
  terms: v.pipe(
    v.array(v.string()),
    v.description('Search term suggestions.'),
    v.metadata({ examples: [['startup sales', 'startup', 'startups', 'star wars']] }),
  ),
})

export type TypeaheadResponse = v.InferOutput<typeof TypeaheadResponseSchema>

export const ApiKeyParamParamsSchema = v.string()
export const GenreIdParamParamsSchema = v.pipe(v.string(), v.metadata({ examples: [93] }))
export const QueryParamParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['star wars'] }))
export const SafeModeParamParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [0, 1] }),
      v.transform((input) => Number(input)),
      v.union([v.literal(0), v.literal(1)]),
    ),
    '0',
  ),
  v.metadata({ examples: [0], default: 0 }),
)

export const XListenAPIFreeQuotaHeaderSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ examples: [25000] }),
)
export const XListenAPINextBillingDateHeaderSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ examples: ['2020-04-26T17:27:33.110641+00:00'] }),
)
export const XListenAPIUsageHeaderSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ examples: [19231] }),
)
export const XListenAPILatencySecondsHeaderSchema = v.pipe(
  v.number(),
  v.metadata({ examples: [0.056] }),
)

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
  query: v.object({
    genre_id: v.optional(v.pipe(v.string(), v.metadata({ examples: [93] }))),
    page: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [2] }),
      ),
    ),
    region: v.pipe(v.optional(v.string(), 'us'), v.metadata({ examples: ['us'] })),
    publisher_region: v.optional(v.string()),
    language: v.optional(v.string()),
    sort: v.optional(
      v.picklist([
        'recent_added_first',
        'oldest_added_first',
        'recent_published_first',
        'oldest_published_first',
        'listen_score',
      ]),
      'recent_added_first',
    ),
    safe_mode: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
        '0',
      ),
      v.metadata({ examples: [0], default: 0 }),
    ),
  }),
  header: v.object({ 'x-listenapi-key': v.string() }),
  response: BestPodcastsResponseSchema,
})

export const getCuratedPodcastsHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  header: v.object({ 'x-listenapi-key': v.string() }),
  response: GetCuratedPodcastsResponseSchema,
})

export const getCuratedPodcastsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['SDFKduyJ47r'] })) }),
  header: v.object({ 'x-listenapi-key': v.string() }),
  response: CuratedListFullSchema,
})

export const postEpisodesHandler = defineHandler({
  header: v.object({ 'x-listenapi-key': v.string() }),
  form: GetEpisodesInBatchFormSchema,
  response: GetEpisodesInBatchResponseSchema,
})

export const getEpisodesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['6b6d65930c5a4f71b254465871fed370'] })),
  }),
  query: v.object({
    show_transcript: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ examples: [1], default: 0 }),
    ),
  }),
  header: v.object({ 'x-listenapi-key': v.string() }),
  response: EpisodeFullSchema,
})

export const getEpisodesIdRecommendationsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    safe_mode: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
        '0',
      ),
      v.metadata({ examples: [0], default: 0 }),
    ),
  }),
  header: v.object({ 'x-listenapi-key': v.string() }),
  response: GetEpisodeRecommendationsResponseSchema,
})

export const getGenresHandler = defineHandler({
  query: v.object({
    top_level_only: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
        '0',
      ),
      v.metadata({ examples: [1], default: 0 }),
    ),
  }),
  header: v.object({ 'x-listenapi-key': v.string() }),
  response: GetGenresResponseSchema,
})

export const getJustListenHandler = defineHandler({
  header: v.object({ 'x-listenapi-key': v.string() }),
  response: EpisodeSimpleSchema,
})

export const getLanguagesHandler = defineHandler({
  header: v.object({ 'x-listenapi-key': v.string() }),
  response: GetLanguagesResponseSchema,
})

export const getPlaylistsHandler = defineHandler({
  query: v.object({
    sort: v.pipe(
      v.optional(
        v.picklist(['recent_added_first', 'oldest_added_first', 'name_a_to_z', 'name_z_to_a']),
        'recent_added_first',
      ),
      v.metadata({ examples: ['recent_added_first'] }),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ examples: [1], default: 1 }),
    ),
  }),
  header: v.object({ 'x-listenapi-key': v.string() }),
  response: PlaylistsResponseSchema,
})

export const getPlaylistsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    type: v.pipe(
      v.optional(v.picklist(['episode_list', 'podcast_list']), 'episode_list'),
      v.metadata({ examples: ['episode_list'] }),
    ),
    last_timestamp_ms: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ examples: [0], default: 0 }),
    ),
    sort: v.pipe(
      v.optional(
        v.picklist([
          'recent_added_first',
          'oldest_added_first',
          'recent_published_first',
          'oldest_published_first',
        ]),
        'recent_added_first',
      ),
      v.metadata({ examples: ['recent_added_first'] }),
    ),
  }),
  header: v.object({ 'x-listenapi-key': v.string() }),
  response: PlaylistResponseSchema,
})

export const postPodcastsHandler = defineHandler({
  header: v.object({ 'x-listenapi-key': v.string() }),
  form: v.object({
    ids: v.optional(
      v.pipe(
        v.string(),
        v.description('Comma-separated list of podcast ids.'),
        v.metadata({
          examples: [
            '3302bc71139541baa46ecb27dbf6071a,68faf62be97149c280ebcc25178aa731,37589a3e121e40debe4cef3d9638932a,9cf19c590ff0484d97b18b329fed0c6a',
          ],
        }),
      ),
    ),
    itunes_ids: v.optional(
      v.pipe(
        v.string(),
        v.description('Comma-separated Apple Podcasts (iTunes) ids, e.g., 659155419'),
        v.metadata({ examples: ['1457514703,1386234384,659155419'] }),
      ),
    ),
    next_episode_pub_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          "For latest episodes pagination. It's the value of **next_episode_pub_date** from the response of last request. If not specified, just return latest 15 episodes.\n",
        ),
        v.metadata({ examples: [1557394247000] }),
      ),
    ),
    rsses: v.optional(
      v.pipe(
        v.string(),
        v.description('Comma-separated rss urls.'),
        v.metadata({
          examples: [
            'https://rss.art19.com/recode-decode,https://rss.art19.com/the-daily,https://www.npr.org/rss/podcast.php?id=510331,https://www.npr.org/rss/podcast.php?id=510331',
          ],
        }),
      ),
    ),
    show_latest_episodes: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
        '0',
      ),
      v.description(
        'Whether or not to fetch up to 15 latest episodes from these podcasts, sorted by pub_date. 1 is yes, and 0 is no.\n',
      ),
      v.metadata({ examples: [1], default: 0 }),
    ),
    spotify_ids: v.optional(
      v.pipe(
        v.string(),
        v.description('Comma-separated Spotify ids, e.g., 3DDfEsKDIDrTlnPOiG4ZF4'),
        v.metadata({
          examples: ['3DDfEsKDIDrTlnPOiG4ZF4,4qDNe5Gvl1XxdLinUGEXrC,23NZCM4ik6o3UYkM473Itz'],
        }),
      ),
    ),
  }),
  response: GetPodcastsInBatchResponseSchema,
})

export const postPodcastsSubmitHandler = defineHandler({
  header: v.object({ 'x-listenapi-key': v.string() }),
  form: SubmitPodcastFormSchema,
  response: SubmitPodcastResponseSchema,
})

export const getPodcastsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    next_episode_pub_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    sort: v.optional(v.picklist(['recent_first', 'oldest_first']), 'recent_first'),
  }),
  header: v.object({ 'x-listenapi-key': v.string() }),
  response: PodcastFullSchema,
})

export const deletePodcastsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ reason: v.string() })),
  header: v.object({ 'x-listenapi-key': v.string() }),
  response: DeletePodcastResponseSchema,
})

export const getPodcastsIdAudienceHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.object({ 'x-listenapi-key': v.string() }),
  response: PodcastAudienceResponseSchema,
})

export const getPodcastsIdRecommendationsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    safe_mode: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
        '0',
      ),
      v.metadata({ examples: [0], default: 0 }),
    ),
  }),
  header: v.object({ 'x-listenapi-key': v.string() }),
  response: GetPodcastRecommendationsResponseSchema,
})

export const getRegionsHandler = defineHandler({
  header: v.object({ 'x-listenapi-key': v.string() }),
  response: GetRegionsResponseSchema,
})

export const getRelatedSearchesHandler = defineHandler({
  query: v.object({ q: v.pipe(v.string(), v.metadata({ examples: ['evergrande'] })) }),
  header: v.object({ 'x-listenapi-key': v.string() }),
  response: RelatedSearchesResponseSchema,
})

export const getSearchHandler = defineHandler({
  query: v.object({
    q: v.pipe(v.string(), v.metadata({ examples: ['star wars'] })),
    sort_by_date: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
        '0',
      ),
      v.metadata({ examples: [0], default: 0 }),
    ),
    type: v.pipe(
      v.optional(v.picklist(['episode', 'podcast', 'curated']), 'episode'),
      v.metadata({ examples: ['episode'] }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ examples: [0], default: 0 }),
    ),
    len_min: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ examples: [10], default: 0 }),
    ),
    len_max: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [30] }),
      ),
    ),
    episode_count_min: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    episode_count_max: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    update_freq_min: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    update_freq_max: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    genre_ids: v.optional(v.pipe(v.string(), v.metadata({ examples: ['68,82'] }))),
    published_before: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1580172454000] }),
      ),
    ),
    published_after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ examples: [0], default: 0 }),
    ),
    only_in: v.pipe(
      v.optional(v.string(), 'title,description,author,audio'),
      v.metadata({ examples: ['title,description'] }),
    ),
    language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['English'] }))),
    region: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
    ocid: v.optional(v.string()),
    ncid: v.optional(v.string()),
    safe_mode: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
        '0',
      ),
      v.metadata({ examples: [0], default: 0 }),
    ),
    unique_podcasts: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
        '0',
      ),
      v.metadata({ examples: [0], default: 0 }),
    ),
  }),
  header: v.object({ 'x-listenapi-key': v.string() }),
  response: SearchResponseSchema,
})

export const getSpellcheckHandler = defineHandler({
  query: v.object({ q: v.pipe(v.string(), v.metadata({ examples: ['evergrand stok'] })) }),
  header: v.object({ 'x-listenapi-key': v.string() }),
  response: SpellCheckResponseSchema,
})

export const getTrendingSearchesHandler = defineHandler({
  header: v.object({ 'x-listenapi-key': v.string() }),
  response: TrendingSearchesResponseSchema,
})

export const getTypeaheadHandler = defineHandler({
  query: v.object({
    q: v.pipe(v.string(), v.metadata({ examples: ['star wars'] })),
    show_podcasts: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
        '0',
      ),
      v.metadata({ examples: [1], default: 0 }),
    ),
    show_genres: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
        '0',
      ),
      v.metadata({ examples: [1], default: 0 }),
    ),
    safe_mode: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
        '0',
      ),
      v.metadata({ examples: [0], default: 0 }),
    ),
  }),
  header: v.object({ 'x-listenapi-key': v.string() }),
  response: TypeaheadResponseSchema,
})
