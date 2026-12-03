import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AudioFieldSchema = z
  .string()
  .meta({
    description: 'Audio url of this episode, which can be played directly.',
    examples: ['https://www.listennotes.com/e/p/11b34041e804491b9704d11f283c74de/'],
  })
  .meta({ ref: 'AudioField' })

export type AudioField = z.infer<typeof AudioFieldSchema>

export const AudioLengthSecFieldSchema = z
  .int()
  .meta({ description: 'Audio length of this episode. In seconds.', examples: [567] })
  .meta({ ref: 'AudioLengthSecField' })

export type AudioLengthSecField = z.infer<typeof AudioLengthSecFieldSchema>

export const AvgAudioLengthSecFieldSchema = z
  .int()
  .meta({
    description: 'Average audio length of all episodes of this podcast. In seconds.',
    examples: [1291],
  })
  .meta({ ref: 'AvgAudioLengthSecField' })

export type AvgAudioLengthSecField = z.infer<typeof AvgAudioLengthSecFieldSchema>

export const BestPodcastsLNUrlFieldSchema = z
  .string()
  .meta({
    description:
      'Url of the list of best podcasts on [ListenNotes.com](https://www.ListenNotes.com).',
    examples: ['https://www.listennotes.com/best-business-news-podcasts-95/'],
  })
  .meta({ ref: 'BestPodcastsLNUrlField' })

export type BestPodcastsLNUrlField = z.infer<typeof BestPodcastsLNUrlFieldSchema>

export const CountryFieldSchema = z
  .string()
  .meta({ description: 'The country where this podcast is produced.', examples: ['United States'] })
  .meta({ ref: 'CountryField' })

export type CountryField = z.infer<typeof CountryFieldSchema>

export const PodcastDescriptionFieldSchema = z
  .string()
  .meta({
    description: "Html of this episode's full description",
    examples: [
      "<p>The Star Wars 7x7 Podcast is Rebel-rousing fun for everyday Jedi, between 7 and 14 minutes a day, 7 days a week. Join host Allen Voivod for Star Wars news, history, interviews, trivia, and deep dives into the Star Wars story as told in movies, books, comics, games, cartoons, and more. Subscribe now for your daily dose of Star Wars joy. It's destiny unleashed!</p>",
    ],
  })
  .meta({ ref: 'PodcastDescriptionField' })

export type PodcastDescriptionField = z.infer<typeof PodcastDescriptionFieldSchema>

export const EarliestPubDateMsFieldSchema = z
  .int()
  .meta({
    description: 'The published date of the oldest episode of this podcast. In milliseconds',
    examples: [1470667902000],
  })
  .meta({ ref: 'EarliestPubDateMsField' })

export type EarliestPubDateMsField = z.infer<typeof EarliestPubDateMsFieldSchema>

export const EmailFieldSchema = z
  .string()
  .meta({
    description:
      "The email of this podcast's producer. This field is available only in the PRO/ENTERPRISE plan.",
    examples: ['hello@example.com'],
  })
  .meta({ ref: 'EmailField' })

export type EmailField = z.infer<typeof EmailFieldSchema>

export const ExplicitFieldSchema = z
  .boolean()
  .meta({ description: 'Whether this podcast contains explicit language.', examples: [false] })
  .meta({ ref: 'ExplicitField' })

export type ExplicitField = z.infer<typeof ExplicitFieldSchema>

export const PodcastExtraFieldSchema = z
  .object({
    amazon_music_url: z
      .string()
      .meta({
        description: 'Amazon Music url for this podcast',
        examples: [
          'https://music.amazon.com/podcasts/6fc6d683-9ef3-4850-9c35-8e8b1a42a147/the-lock-sportscast',
        ],
      })
      .exactOptional(),
    facebook_handle: z
      .string()
      .meta({ description: 'Facebook username affiliated with this podcast', examples: ['sw7x7'] })
      .exactOptional(),
    google_url: z
      .string()
      .meta({
        description: 'Google Podcasts url for this podcast',
        examples: [
          'https://podcasts.google.com/feed/aHR0cHM6Ly9yc3MuYXJ0MTkuY29tL2pvaG4tc29sb21vbi1yZXBvcnRz',
        ],
      })
      .exactOptional(),
    instagram_handle: z
      .string()
      .meta({ description: 'Instagram username affiliated with this podcast', examples: ['sw7x7'] })
      .exactOptional(),
    linkedin_url: z
      .string()
      .meta({ description: 'LinkedIn url affiliated with this podcast' })
      .exactOptional(),
    patreon_handle: z
      .string()
      .meta({ description: 'Patreon username affiliated with this podcast', examples: ['sw7x7'] })
      .exactOptional(),
    spotify_url: z
      .string()
      .meta({
        description: 'Spotify url for this podcast',
        examples: ['https://open.spotify.com/show/2rQJUP9Y3HxemiW3JHt9WV'],
      })
      .exactOptional(),
    twitter_handle: z
      .string()
      .meta({
        description: 'Twitter username affiliated with this podcast',
        examples: ['SW7x7podcast'],
      })
      .exactOptional(),
    url1: z.string().meta({ description: 'Url affiliated with this podcast' }).exactOptional(),
    url2: z.string().meta({ description: 'Url affiliated with this podcast' }).exactOptional(),
    url3: z.string().meta({ description: 'Url affiliated with this podcast' }).exactOptional(),
    wechat_handle: z
      .string()
      .meta({ description: 'WeChat username affiliated with this podcast' })
      .exactOptional(),
    youtube_url: z
      .string()
      .meta({
        description: 'YouTube url affiliated with this podcast',
        examples: ['https://www.youtube.com/sw7x7'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'PodcastExtraField' })

export type PodcastExtraField = z.infer<typeof PodcastExtraFieldSchema>

export const GenreIdsFieldSchema = z
  .array(z.int().meta({ description: 'Genre ids.' }))
  .meta({ examples: [[138, 86, 160, 68, 82, 100, 101]] })
  .meta({ ref: 'GenreIdsField' })

export type GenreIdsField = z.infer<typeof GenreIdsFieldSchema>

export const PodcastIdFieldSchema = z
  .string()
  .meta({
    description:
      'Podcast id, which can be used to further fetch detailed podcast metadata via `GET /podcasts/{id}`.',
    examples: ['4d3fe717742d4963a85562e9f84d8c79'],
  })
  .meta({ ref: 'PodcastIdField' })

export type PodcastIdField = z.infer<typeof PodcastIdFieldSchema>

export const ImageFieldSchema = z
  .string()
  .meta({
    description:
      "Image url for this podcast's artwork. If you are using PRO/ENTERPRISE plan, then it's\na high resolution image (1400x1400). If you are using FREE plan, then it's the same as **thumbnail**,\nlow resolution image (300x300).\n",
    examples: [
      'https://cdn-images-1.listennotes.com/podcasts/exponent-ben-thompson-james-allworth-OaJSjb4xQv3.1400x1400.jpg',
    ],
  })
  .meta({ ref: 'ImageField' })

export type ImageField = z.infer<typeof ImageFieldSchema>

export const IsClaimedFieldSchema = z
  .boolean()
  .meta({
    description:
      'Whether this podcast is claimed by its producer on [ListenNotes.com](https://www.ListenNotes.com).',
    examples: [true],
  })
  .meta({ ref: 'IsClaimedField' })

export type IsClaimedField = z.infer<typeof IsClaimedFieldSchema>

export const ITunesIdFieldSchema = z
  .int()
  .meta({ description: 'iTunes id for this podcast.', examples: [896354638] })
  .meta({ ref: 'iTunesIdField' })

export type ITunesIdField = z.infer<typeof ITunesIdFieldSchema>

export const LanguageFieldSchema = z
  .string()
  .meta({
    description:
      'The language of this podcast. You can get all supported languages from `GET /languages`.',
    examples: ['English'],
  })
  .meta({ ref: 'LanguageField' })

export type LanguageField = z.infer<typeof LanguageFieldSchema>

export const LatestEpisodeIdFieldSchema = z
  .string()
  .meta({
    description:
      'The id of the most recently published episode of this podcast, which can be used to further fetch detailed episode metadata via `GET /episodes/{id}`.',
    examples: ['d057092e57cc4ced80e0efaa196593d9'],
  })
  .meta({ ref: 'LatestEpisodeIdField' })

export type LatestEpisodeIdField = z.infer<typeof LatestEpisodeIdFieldSchema>

export const LatestPubDateMsFieldSchema = z
  .int()
  .meta({
    description: 'The published date of the latest episode of this podcast. In milliseconds',
    examples: [1557499770000],
  })
  .meta({ ref: 'LatestPubDateMsField' })

export type LatestPubDateMsField = z.infer<typeof LatestPubDateMsFieldSchema>

export const ListenScoreFieldSchema = z
  .int()
  .meta({
    description:
      "The estimated popularity score of a podcast compared to all other rss-based public podcasts in the world on a scale from 0 to 100.\nIf the score is not available, it'll be null. Learn more at listennotes.com/listen-score\n",
    examples: [81],
  })
  .meta({ ref: 'ListenScoreField' })

export type ListenScoreField = z.infer<typeof ListenScoreFieldSchema>

export const ListenScoreGlobalRankFieldSchema = z
  .string()
  .meta({
    description:
      "The estimated popularity ranking of a podcast compared to all other rss-based public podcasts in the world.\nFor example, if the value is 0.5%, then this podcast is one of the top 0.5% most popular shows out of all podcasts globally, ranked by Listen Score.\nIf the ranking is not available, it'll be null. Learn more at listennotes.com/listen-score\n",
    examples: ['0.5%'],
  })
  .meta({ ref: 'ListenScoreGlobalRankField' })

export type ListenScoreGlobalRankField = z.infer<typeof ListenScoreGlobalRankFieldSchema>

export const PodcastLNUrlFieldSchema = z
  .string()
  .meta({
    description: 'The url of this podcast on [ListenNotes.com](https://www.ListenNotes.com).',
    examples: ['https://www.listennotes.com/c/4d3fe717742d4963a85562e9f84d8c79/'],
  })
  .meta({ ref: 'PodcastLNUrlField' })

export type PodcastLNUrlField = z.infer<typeof PodcastLNUrlFieldSchema>

export const PodcastLookingForFieldSchema = z
  .object({
    cohosts: z
      .boolean()
      .meta({ description: 'Whether this podcast is looking for cohosts.', examples: [true] })
      .exactOptional(),
    cross_promotion: z
      .boolean()
      .meta({
        description:
          'Whether this podcast is looking for cross promotion opportunities with other podcasts.',
        examples: [true],
      })
      .exactOptional(),
    guests: z
      .boolean()
      .meta({ description: 'Whether this podcast is looking for guests.', examples: [true] })
      .exactOptional(),
    sponsors: z
      .boolean()
      .meta({ description: 'Whether this podcast is looking for sponsors.', examples: [true] })
      .exactOptional(),
  })
  .meta({ ref: 'PodcastLookingForField' })

export type PodcastLookingForField = z.infer<typeof PodcastLookingForFieldSchema>

export const PublisherFieldSchema = z
  .string()
  .meta({ description: 'Podcast publisher name.', examples: ['Planet Broadcasting'] })
  .meta({ ref: 'PublisherField' })

export type PublisherField = z.infer<typeof PublisherFieldSchema>

export const RssFieldSchema = z
  .string()
  .meta({
    description:
      'RSS url of this podcast. This field is available only in the PRO/ENTERPRISE plan.',
    examples: ['https://sw7x7.libsyn.com/rss'],
  })
  .meta({ ref: 'RssField' })

export type RssField = z.infer<typeof RssFieldSchema>

export const ThumbnailFieldSchema = z
  .string()
  .meta({
    description: "Thumbnail image url for this podcast's artwork (300x300).",
    examples: [
      'https://cdn-images-1.listennotes.com/podcasts/exponent-ben-thompson-james-allworth-OaJSjb4xQv3.300x300.jpg',
    ],
  })
  .meta({ ref: 'ThumbnailField' })

export type ThumbnailField = z.infer<typeof ThumbnailFieldSchema>

export const PodcastNameFieldSchema = z
  .string()
  .meta({
    description: 'Podcast name.',
    examples: ['Star Wars 7x7 | Star Wars News, Interviews, and More!'],
  })
  .meta({ ref: 'PodcastNameField' })

export type PodcastNameField = z.infer<typeof PodcastNameFieldSchema>

export const TotalEpisodesFieldSchema = z
  .int()
  .meta({ description: 'Total number of episodes in this podcast.', examples: [324] })
  .meta({ ref: 'TotalEpisodesField' })

export type TotalEpisodesField = z.infer<typeof TotalEpisodesFieldSchema>

export const PodcastTypeFieldSchema = z
  .enum(['episodic', 'serial'])
  .meta({ description: 'The type of this podcast - episodic or serial.', examples: ['episodic'] })
  .meta({ ref: 'PodcastTypeField' })

export type PodcastTypeField = z.infer<typeof PodcastTypeFieldSchema>

export const UpdateFrequencyHoursFieldSchema = z
  .int()
  .meta({
    description:
      "How frequently does this podcast release a new episode? In hours. For example, if the value is 166, then it's every 166 hours (or weekly).",
    examples: [168],
  })
  .meta({ ref: 'UpdateFrequencyHoursField' })

export type UpdateFrequencyHoursField = z.infer<typeof UpdateFrequencyHoursFieldSchema>

export const WebsiteFieldSchema = z
  .string()
  .meta({ description: 'Website url of this podcast.', examples: ['http://sw7x7.com/'] })
  .meta({ ref: 'WebsiteField' })

export type WebsiteField = z.infer<typeof WebsiteFieldSchema>

export const PodcastSimpleSchema = z
  .object({
    audio_length_sec: AvgAudioLengthSecFieldSchema.exactOptional(),
    country: CountryFieldSchema.exactOptional(),
    description: PodcastDescriptionFieldSchema.exactOptional(),
    earliest_pub_date_ms: EarliestPubDateMsFieldSchema.exactOptional(),
    email: EmailFieldSchema.exactOptional(),
    explicit_content: ExplicitFieldSchema.exactOptional(),
    extra: PodcastExtraFieldSchema.exactOptional(),
    genre_ids: GenreIdsFieldSchema.exactOptional(),
    id: PodcastIdFieldSchema.exactOptional(),
    image: ImageFieldSchema.exactOptional(),
    is_claimed: IsClaimedFieldSchema.exactOptional(),
    itunes_id: ITunesIdFieldSchema.exactOptional(),
    language: LanguageFieldSchema.exactOptional(),
    latest_episode_id: LatestEpisodeIdFieldSchema.exactOptional(),
    latest_pub_date_ms: LatestPubDateMsFieldSchema.exactOptional(),
    listen_score: ListenScoreFieldSchema.exactOptional(),
    listen_score_global_rank: ListenScoreGlobalRankFieldSchema.exactOptional(),
    listennotes_url: PodcastLNUrlFieldSchema.exactOptional(),
    looking_for: PodcastLookingForFieldSchema.exactOptional(),
    publisher: PublisherFieldSchema.exactOptional(),
    rss: RssFieldSchema.exactOptional(),
    thumbnail: ThumbnailFieldSchema.exactOptional(),
    title: PodcastNameFieldSchema.exactOptional(),
    total_episodes: TotalEpisodesFieldSchema.exactOptional(),
    type: PodcastTypeFieldSchema.exactOptional(),
    update_frequency_hours: UpdateFrequencyHoursFieldSchema.exactOptional(),
    website: WebsiteFieldSchema.exactOptional(),
  })
  .meta({ ref: 'PodcastSimple' })

export type PodcastSimple = z.infer<typeof PodcastSimpleSchema>

export const BestPodcastsResponseSchema = z
  .object({
    has_next: z.boolean().meta({ examples: [true] }),
    has_previous: z.boolean(),
    id: z.int().meta({ description: 'The id of this genre', examples: [95] }),
    listennotes_url: BestPodcastsLNUrlFieldSchema,
    name: z.string().meta({ description: "This genre's name.", examples: ['Business News'] }),
    next_page_number: z.int().meta({ examples: [3] }),
    page_number: z.int().meta({ examples: [2] }),
    parent_id: z.int().meta({ description: 'The id of parent genre.', examples: [93] }),
    podcasts: z.array(PodcastSimpleSchema),
    previous_page_number: z.int().meta({ examples: [1] }),
    total: z.int().meta({ examples: [325] }),
  })
  .meta({ ref: 'BestPodcastsResponse' })

export type BestPodcastsResponse = z.infer<typeof BestPodcastsResponseSchema>

export const CuratedDescriptionFieldSchema = z
  .string()
  .meta({
    description: "This curated list's description.",
    examples: [
      'Commuting to work is always better when you have a great new podcast to listen to, and this year, we have discovered some of our favorite podcasts yet for readers and book-lovers. These podcasts for readers entertain us and provide no shortage of new book recommendations too.',
    ],
  })
  .meta({ ref: 'CuratedDescriptionField' })

export type CuratedDescriptionField = z.infer<typeof CuratedDescriptionFieldSchema>

export const CuratedIdFieldSchema = z
  .string()
  .meta({
    description:
      'Curated list id, which can be used to further fetch detailed curated list metadata via `GET /curated_podcasts/{id}`.',
    examples: ['Vb017Sx3l8F'],
  })
  .meta({ ref: 'CuratedIdField' })

export type CuratedIdField = z.infer<typeof CuratedIdFieldSchema>

export const CuratedLNUrlFieldSchema = z
  .string()
  .meta({
    description: 'The url of this curated list on [ListenNotes.com](https://www.ListenNotes.com).',
    examples: [
      'https://www.listennotes.com/curated-podcasts/7-bookish-podcasts-for-avid-readers-on-H2r-TCWai8K/',
    ],
  })
  .meta({ ref: 'CuratedLNUrlField' })

export type CuratedLNUrlField = z.infer<typeof CuratedLNUrlFieldSchema>

export const CuratedPubDateMsFieldSchema = z
  .int()
  .meta({
    description: 'Published date of this curated list. In milliseconds.',
    examples: [1556843484301],
  })
  .meta({ ref: 'CuratedPubDateMsField' })

export type CuratedPubDateMsField = z.infer<typeof CuratedPubDateMsFieldSchema>

export const CuratedSourceDomainFieldSchema = z
  .string()
  .meta({
    description: 'The domain name of the source of this curated list.',
    examples: ['parade.com'],
  })
  .meta({ ref: 'CuratedSourceDomainField' })

export type CuratedSourceDomainField = z.infer<typeof CuratedSourceDomainFieldSchema>

export const CuratedSourceUrlFieldSchema = z
  .string()
  .meta({
    description: 'Url of the source of this curated list.',
    examples: [
      'https://parade.com/718913/ashley_johnson/7-bookish-podcasts-for-avid-readers-on-the-go/',
    ],
  })
  .meta({ ref: 'CuratedSourceUrlField' })

export type CuratedSourceUrlField = z.infer<typeof CuratedSourceUrlFieldSchema>

export const CuratedNameFieldSchema = z
  .string()
  .meta({
    description: 'Curated list name.',
    examples: ['7 Bookish Podcasts for Avid Readers On the Go'],
  })
  .meta({ ref: 'CuratedNameField' })

export type CuratedNameField = z.infer<typeof CuratedNameFieldSchema>

export const CuratedTotalPodcastsFieldSchema = z
  .int()
  .meta({ description: 'The total number of podcasts in this curated list.', examples: [25] })
  .meta({ ref: 'CuratedTotalPodcastsField' })

export type CuratedTotalPodcastsField = z.infer<typeof CuratedTotalPodcastsFieldSchema>

export const CuratedListFullSchema = z
  .object({
    description: CuratedDescriptionFieldSchema.exactOptional(),
    id: CuratedIdFieldSchema.exactOptional(),
    listennotes_url: CuratedLNUrlFieldSchema.exactOptional(),
    podcasts: z
      .array(PodcastSimpleSchema)
      .meta({ description: 'Complete meta data of all podcasts in this curated list.' })
      .exactOptional(),
    pub_date_ms: CuratedPubDateMsFieldSchema.exactOptional(),
    source_domain: CuratedSourceDomainFieldSchema.exactOptional(),
    source_url: CuratedSourceUrlFieldSchema.exactOptional(),
    title: CuratedNameFieldSchema.exactOptional(),
    total: CuratedTotalPodcastsFieldSchema.exactOptional(),
  })
  .meta({ ref: 'CuratedListFull' })

export type CuratedListFull = z.infer<typeof CuratedListFullSchema>

export const PodcastMinimumSchema = z
  .object({
    id: PodcastIdFieldSchema.exactOptional(),
    image: ImageFieldSchema.exactOptional(),
    listen_score: ListenScoreFieldSchema.exactOptional(),
    listen_score_global_rank: ListenScoreGlobalRankFieldSchema.exactOptional(),
    listennotes_url: PodcastLNUrlFieldSchema.exactOptional(),
    publisher: PublisherFieldSchema.exactOptional(),
    thumbnail: ThumbnailFieldSchema.exactOptional(),
    title: PodcastNameFieldSchema.exactOptional(),
  })
  .meta({ ref: 'PodcastMinimum' })

export type PodcastMinimum = z.infer<typeof PodcastMinimumSchema>

export const CuratedListSearchResultSchema = z
  .object({
    description_highlighted: z
      .string()
      .meta({
        description: "Highlighted segment of this curated list's description",
        examples: [
          '...<span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> fans in Reddit shared their favorite podcasts.',
        ],
      })
      .exactOptional(),
    description_original: z
      .string()
      .meta({
        description: "Plain text of this curated list's description",
        examples: ['Star Wars fans in Reddit shared their favorite podcasts.'],
      })
      .exactOptional(),
    id: CuratedIdFieldSchema.exactOptional(),
    listennotes_url: CuratedLNUrlFieldSchema.exactOptional(),
    podcasts: z
      .array(PodcastMinimumSchema)
      .meta({ description: 'Up to 5 podcasts in this curated list.' })
      .exactOptional(),
    pub_date_ms: CuratedPubDateMsFieldSchema.exactOptional(),
    source_domain: CuratedSourceDomainFieldSchema.exactOptional(),
    source_url: CuratedSourceUrlFieldSchema.exactOptional(),
    title_highlighted: z
      .string()
      .meta({
        description: "Highlighted segment of this curated list's title",
        examples: [
          'What are some good <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> Podcast to listen to?\n',
        ],
      })
      .exactOptional(),
    title_original: z
      .string()
      .meta({
        description: "Plain text of this curated list's title",
        examples: ['What are some good Star Wars Podcast to listen to?'],
      })
      .exactOptional(),
    total: CuratedTotalPodcastsFieldSchema.exactOptional(),
  })
  .meta({ description: 'When **type** is *curated*.' })
  .meta({ ref: 'CuratedListSearchResult' })

export type CuratedListSearchResult = z.infer<typeof CuratedListSearchResultSchema>

export const CuratedListSimpleSchema = z
  .object({
    description: CuratedDescriptionFieldSchema.exactOptional(),
    id: CuratedIdFieldSchema.exactOptional(),
    listennotes_url: CuratedLNUrlFieldSchema.exactOptional(),
    podcasts: z
      .array(PodcastMinimumSchema)
      .meta({ description: 'Minimum meta data of up to 5 podcasts in this curated list.' })
      .exactOptional(),
    pub_date_ms: CuratedPubDateMsFieldSchema.exactOptional(),
    source_domain: CuratedSourceDomainFieldSchema.exactOptional(),
    source_url: CuratedSourceUrlFieldSchema.exactOptional(),
    title: CuratedNameFieldSchema.exactOptional(),
    total: CuratedTotalPodcastsFieldSchema.exactOptional(),
  })
  .meta({ ref: 'CuratedListSimple' })

export type CuratedListSimple = z.infer<typeof CuratedListSimpleSchema>

export const CustomAudioSchema = z
  .object({
    audio: z
      .string()
      .meta({
        description: 'Audio url, which can be played directly.',
        examples: ['https://example.com/audio.mp3'],
      })
      .exactOptional(),
    audio_length_sec: z
      .int()
      .meta({ description: 'Audio length in seconds.', examples: [253] })
      .exactOptional(),
    image: z
      .string()
      .meta({
        description: 'High resolution image url of this custom audio.',
        examples: [
          'https://cdn-images-1.listennotes.com/playlist/image/6907e8ff6b6c45df94cc059753f369cc.JPEG',
        ],
      })
      .exactOptional(),
    pub_date_ms: z
      .int()
      .meta({
        description:
          "Published date (in milliseconds) of this custom audio.\nFor now, it's the same as **added_at_ms** of this playlist item.\n",
        examples: [1595567028133],
      })
      .exactOptional(),
    thumbnail: z
      .string()
      .meta({
        description: 'Low resolution image url of this custom audio.',
        examples: [
          'https://d3sv2eduhewoas.cloudfront.net/playlist/image/48477deae02649d7ab9d3f1b3966af38.JPEG',
        ],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Custom audio title.', examples: ['An awesome audio to listen.'] })
      .exactOptional(),
  })
  .meta({ description: 'A custom audio in a playlist, which is a type of playlist item.' })
  .meta({ ref: 'CustomAudio' })

export type CustomAudio = z.infer<typeof CustomAudioSchema>

export const DeletePodcastResponseSchema = z
  .object({
    status: z
      .enum(['deleted', 'in review'])
      .meta({ description: 'The status of this podcast deletion request.', examples: ['deleted'] }),
  })
  .meta({ ref: 'DeletePodcastResponse' })

export type DeletePodcastResponse = z.infer<typeof DeletePodcastResponseSchema>

export const DeletedItemSchema = z
  .object({
    error: z
      .string()
      .meta({
        description: 'Why this episode or podcast is deleted?',
        examples: ['This episode is deleted from the podcast database, because...'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Episode id or podcast id.',
        examples: ['96fc400171364e32897b25d84a8ed8ec'],
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of this episode or podcast. For now, the only possible value is **deleted**.',
        examples: ['deleted'],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'Episode title or podcast title.',
        examples: ['This is a test episode'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A deleted episode or podcast.\nAn episode or a podcast could be deleted from our podcast database.\nPossible reasons: 1) Podcast producers sometimes delete their old episodes. 2) Copyright issues.\n',
  })
  .meta({ ref: 'DeletedItem' })

export type DeletedItem = z.infer<typeof DeletedItemSchema>

export const EpisodeDescriptionFieldSchema = z
  .string()
  .meta({
    description: "Html of this episode's full description",
    examples: [
      "<p>Disney chief Bob Iger shared news about Star Wars movies in 2020 and beyond, but some media outlets gave conflicting reports about it. Here's the real scoop. Punch it!</p> <p>***We’re listener supported! Go to http://Patreon.com/sw7x7 to donate to the Star Wars 7x7 podcast, and you’ll get some fabulous rewards for your pledge.*** </p> <p>Check out SW7x7.com for full Star Wars 7x7 show notes and links, and to comment on any of the content of this episode! If you like what you've heard, please leave us a rating or review on iTunes or Stitcher, which will also help more people discover this Star Wars podcast.</p> <p>Don't forget to join the Star Wars 7x7 fun on Facebook at Facebook.com/SW7x7, and follow the breaking news Twitter feed at Twitter.com/SW7x7Podcast. We're also on Pinterest and Instagram as \"SW7x7\" too, and we'd love to connect with you there!</p>\n",
    ],
  })
  .meta({ ref: 'EpisodeDescriptionField' })

export type EpisodeDescriptionField = z.infer<typeof EpisodeDescriptionFieldSchema>

export const EpisodeIdFieldSchema = z
  .string()
  .meta({
    description:
      'Episode id, which can be used to further fetch detailed episode metadata via `GET /episodes/{id}`.',
    examples: ['4d82e50314174754a3b603912448e812'],
  })
  .meta({ ref: 'EpisodeIdField' })

export type EpisodeIdField = z.infer<typeof EpisodeIdFieldSchema>

export const EpisodeImageFieldSchema = z
  .string()
  .meta({
    description:
      "Image url for this episode.\nIf an episode doesn't have its own image, then this field would be the url of the podcast artwork image.\nIf you are using PRO/ENTERPRISE plan, then it's\na high resolution image (1400x1400). If you are using FREE plan, then it's the same as **thumbnail**,\nlow resolution image (300x300).\n",
    examples: [
      'https://cdn-images-1.listennotes.com/podcasts/exponent-ben-thompson-james-allworth-OaJSjb4xQv3.1400x1400.jpg',
    ],
  })
  .meta({ ref: 'EpisodeImageField' })

export type EpisodeImageField = z.infer<typeof EpisodeImageFieldSchema>

export const LinkFieldSchema = z
  .string()
  .meta({
    description: 'Web link of this episode.',
    examples: ['https://www.npr.org/2020/01/22/798532179/soleimanis-iran'],
  })
  .meta({ ref: 'LinkField' })

export type LinkField = z.infer<typeof LinkFieldSchema>

export const EpisodeLNEditUrlFieldSchema = z
  .string()
  .meta({
    description:
      'Edit url of this episode where you can update the audio url if you find the audio is broken.',
    examples: ['https://www.listennotes.com/e/11b34041e804491b9704d11f283c74de/#edit'],
  })
  .meta({ ref: 'EpisodeLNEditUrlField' })

export type EpisodeLNEditUrlField = z.infer<typeof EpisodeLNEditUrlFieldSchema>

export const EpisodeLNUrlFieldSchema = z
  .string()
  .meta({
    description: 'The url of this episode on [ListenNotes.com](https://www.ListenNotes.com).',
    examples: ['https://www.listennotes.com/e/4d82e50314174754a3b603912448e812/'],
  })
  .meta({ ref: 'EpisodeLNUrlField' })

export type EpisodeLNUrlField = z.infer<typeof EpisodeLNUrlFieldSchema>

export const MaybeAudioInvalidFieldSchema = z
  .boolean()
  .meta({
    description:
      "Whether or not this episode's audio is invalid. Podcasters may delete the original audio.",
    examples: [false],
  })
  .meta({ ref: 'MaybeAudioInvalidField' })

export type MaybeAudioInvalidField = z.infer<typeof MaybeAudioInvalidFieldSchema>

export const EpisodePubDateMsFieldSchema = z
  .int()
  .meta({
    description: 'Published date for this episode. In millisecond.',
    examples: [1474873200000],
  })
  .meta({ ref: 'EpisodePubDateMsField' })

export type EpisodePubDateMsField = z.infer<typeof EpisodePubDateMsFieldSchema>

export const EpisodeThumbnailFieldSchema = z
  .string()
  .meta({
    description:
      "Thumbnail image (300x300) url for this episode.\nIf an episode doesn't have its own image, then this field would be the url of the podcast artwork thumbnail image.\n",
    examples: [
      'https://cdn-images-1.listennotes.com/podcasts/exponent-ben-thompson-james-allworth-OaJSjb4xQv3.300x300.jpg',
    ],
  })
  .meta({ ref: 'EpisodeThumbnailField' })

export type EpisodeThumbnailField = z.infer<typeof EpisodeThumbnailFieldSchema>

export const EpisodeNameFieldSchema = z
  .string()
  .meta({
    description: 'Episode name.',
    examples: ['Celebration Recap, Jason Fry and Christian Blauvelt Interviews – SWBW #101'],
  })
  .meta({ ref: 'EpisodeNameField' })

export type EpisodeNameField = z.infer<typeof EpisodeNameFieldSchema>

export const TranscriptFieldSchema = z
  .string()
  .meta({
    description:
      "The transcript of this episode, in plain text (with the newline character \\n). If there's not transcript, it is null. This field is available only in the PRO/ENTERPRISE plan.",
    examples: ['00:00:07 Welcome to this podcast...\n'],
  })
  .meta({ ref: 'TranscriptField' })

export type TranscriptField = z.infer<typeof TranscriptFieldSchema>

export const EpisodeFullSchema = z
  .object({
    audio: AudioFieldSchema.exactOptional(),
    audio_length_sec: AudioLengthSecFieldSchema.exactOptional(),
    description: EpisodeDescriptionFieldSchema.exactOptional(),
    explicit_content: ExplicitFieldSchema.exactOptional(),
    id: EpisodeIdFieldSchema.exactOptional(),
    image: EpisodeImageFieldSchema.exactOptional(),
    link: LinkFieldSchema.exactOptional(),
    listennotes_edit_url: EpisodeLNEditUrlFieldSchema.exactOptional(),
    listennotes_url: EpisodeLNUrlFieldSchema.exactOptional(),
    maybe_audio_invalid: MaybeAudioInvalidFieldSchema.exactOptional(),
    podcast: PodcastSimpleSchema.exactOptional(),
    pub_date_ms: EpisodePubDateMsFieldSchema.exactOptional(),
    thumbnail: EpisodeThumbnailFieldSchema.exactOptional(),
    title: EpisodeNameFieldSchema.exactOptional(),
    transcript: TranscriptFieldSchema.exactOptional(),
  })
  .meta({ ref: 'EpisodeFull' })

export type EpisodeFull = z.infer<typeof EpisodeFullSchema>

export const EpisodeMinimumSchema = z
  .object({
    audio: AudioFieldSchema.exactOptional(),
    audio_length_sec: AudioLengthSecFieldSchema.exactOptional(),
    description: EpisodeDescriptionFieldSchema.exactOptional(),
    explicit_content: ExplicitFieldSchema.exactOptional(),
    id: EpisodeIdFieldSchema.exactOptional(),
    image: ImageFieldSchema.exactOptional(),
    link: LinkFieldSchema.exactOptional(),
    listennotes_edit_url: EpisodeLNEditUrlFieldSchema.exactOptional(),
    listennotes_url: EpisodeLNUrlFieldSchema.exactOptional(),
    maybe_audio_invalid: MaybeAudioInvalidFieldSchema.exactOptional(),
    pub_date_ms: EpisodePubDateMsFieldSchema.exactOptional(),
    thumbnail: ThumbnailFieldSchema.exactOptional(),
    title: EpisodeNameFieldSchema.exactOptional(),
  })
  .meta({ ref: 'EpisodeMinimum' })

export type EpisodeMinimum = z.infer<typeof EpisodeMinimumSchema>

export const PublisherHighlightedFieldSchema = z
  .string()
  .meta({
    description: "Highlighted segment of this podcast's publisher name.",
    examples: [
      '<span class=\\"ln-search-highlight\\">Star</span> <span class=\\"ln-search-highlight\\">Wars</span> Daily, by Allen Voivod',
    ],
  })
  .meta({ ref: 'PublisherHighlightedField' })

export type PublisherHighlightedField = z.infer<typeof PublisherHighlightedFieldSchema>

export const PublisherOriginalFieldSchema = z
  .string()
  .meta({
    description: "Plain text of this podcast's publisher name.",
    examples: ['Star Wars Daily, by Allen Voivod'],
  })
  .meta({ ref: 'PublisherOriginalField' })

export type PublisherOriginalField = z.infer<typeof PublisherOriginalFieldSchema>

export const PodcastTitleHighlightedFieldSchema = z
  .string()
  .meta({
    description: 'Highlighted segment of podcast name.',
    examples: [
      '<span class=\\"ln-search-highlight\\">Star</span> <span class=\\"ln-search-highlight\\">Wars</span> 7x7 | <span class=\\"ln-search-highlight\\">Star</span> <span class=\\"ln-search-highlight\\">Wars</span> News, Interviews, and More!',
    ],
  })
  .meta({ ref: 'PodcastTitleHighlightedField' })

export type PodcastTitleHighlightedField = z.infer<typeof PodcastTitleHighlightedFieldSchema>

export const PodcastTitleOriginalFieldSchema = z
  .string()
  .meta({
    description: 'Plain text of podcast name.',
    examples: ['Star Wars 7x7 | Star Wars News, Interviews, and More!'],
  })
  .meta({ ref: 'PodcastTitleOriginalField' })

export type PodcastTitleOriginalField = z.infer<typeof PodcastTitleOriginalFieldSchema>

export const EpisodeSearchResultSchema = z
  .object({
    audio: AudioFieldSchema.exactOptional(),
    audio_length_sec: AudioLengthSecFieldSchema.exactOptional(),
    description_highlighted: z
      .string()
      .meta({
        description: "Highlighted segment of this episode's description",
        examples: [
          '...Go to http://Patreon.com/sw7x7 to donate to the <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> 7x7 podcast, and you\'ll get some fabulous rewards for your pledge.***  Check out SW7x7.com for full <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> 7x7 show notes and links, and to\n',
        ],
      })
      .exactOptional(),
    description_original: z
      .string()
      .meta({
        description: "Plain text of this episode's description",
        examples: [
          "Yeah, Star Wars Celebration Orlando is 32 days away, but what's the scoop on Celebration 2018? Plus, Rebels Day is Saturday, and much more in our update. Punch it! ***We're listener supported! Go to http://Patreon.com/sw7x7 to donate to the Star Wars 7x7 podcast, and youâ€™ll get some fabulous rewards for your pledge.***  Check out SW7x7.com for full Star Wars 7x7 show notes and links, and to comment on any of the content of this episode! If you like what you've heard, please leave us a rating or review on iTunes or Stitcher, which will also help more people discover this Star Wars podcast. Don't forget to join the Star Wars 7x7 fun on Facebook at Facebook.com/SW7x7, and follow the breaking news Twitter feed at Twitter.com/SW7x7Podcast. We're also on Pinterest and Instagram as \"SW7x7\" too, and we'd love to connect with you there!\n",
        ],
      })
      .exactOptional(),
    explicit_content: ExplicitFieldSchema.exactOptional(),
    id: EpisodeIdFieldSchema.exactOptional(),
    image: EpisodeImageFieldSchema.exactOptional(),
    itunes_id: ITunesIdFieldSchema.exactOptional(),
    link: LinkFieldSchema.exactOptional(),
    listennotes_url: EpisodeLNUrlFieldSchema.exactOptional(),
    podcast: z
      .object({
        genre_ids: GenreIdsFieldSchema.exactOptional(),
        id: PodcastIdFieldSchema.exactOptional(),
        image: ImageFieldSchema.exactOptional(),
        listen_score: ListenScoreFieldSchema.exactOptional(),
        listen_score_global_rank: ListenScoreGlobalRankFieldSchema.exactOptional(),
        listennotes_url: PodcastLNUrlFieldSchema.exactOptional(),
        publisher_highlighted: PublisherHighlightedFieldSchema.exactOptional(),
        publisher_original: PublisherOriginalFieldSchema.exactOptional(),
        thumbnail: ThumbnailFieldSchema.exactOptional(),
        title_highlighted: PodcastTitleHighlightedFieldSchema.exactOptional(),
        title_original: PodcastTitleOriginalFieldSchema.exactOptional(),
      })
      .meta({ description: 'The podcast that this episode belongs to.' })
      .exactOptional(),
    pub_date_ms: EpisodePubDateMsFieldSchema.exactOptional(),
    rss: RssFieldSchema.exactOptional(),
    thumbnail: EpisodeThumbnailFieldSchema.exactOptional(),
    title_highlighted: z
      .string()
      .meta({
        description: "Highlighted segment of this episode's title",
        examples: [
          '815: <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> 2020 Movie and Beyond!',
        ],
      })
      .exactOptional(),
    title_original: z
      .string()
      .meta({
        description: "Plain text of this episode' title",
        examples: ['815: Star Wars 2020 Movie and Beyond!'],
      })
      .exactOptional(),
    transcripts_highlighted: z
      .array(
        z
          .string()
          .meta({
            examples: [
              '00:21:27  when Disney bought the <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> franchise from George Lucas they had a plan lots of <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> movies new <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> movies every month another one was just released while I was talking\n',
            ],
          }),
      )
      .meta({
        description: 'Up to 2 highlighted segments of the audio transcript of this episode.',
      })
      .exactOptional(),
  })
  .meta({ description: 'When **type** is *episode*.' })
  .meta({ ref: 'EpisodeSearchResult' })

export type EpisodeSearchResult = z.infer<typeof EpisodeSearchResultSchema>

export const EpisodeSimpleSchema = z
  .object({
    audio: AudioFieldSchema.exactOptional(),
    audio_length_sec: AudioLengthSecFieldSchema.exactOptional(),
    description: EpisodeDescriptionFieldSchema.exactOptional(),
    explicit_content: ExplicitFieldSchema.exactOptional(),
    id: EpisodeIdFieldSchema.exactOptional(),
    image: EpisodeImageFieldSchema.exactOptional(),
    link: LinkFieldSchema.exactOptional(),
    listennotes_edit_url: EpisodeLNEditUrlFieldSchema.exactOptional(),
    listennotes_url: EpisodeLNUrlFieldSchema.exactOptional(),
    maybe_audio_invalid: MaybeAudioInvalidFieldSchema.exactOptional(),
    podcast: PodcastMinimumSchema.exactOptional(),
    pub_date_ms: EpisodePubDateMsFieldSchema.exactOptional(),
    thumbnail: EpisodeThumbnailFieldSchema.exactOptional(),
    title: EpisodeNameFieldSchema.exactOptional(),
  })
  .meta({ ref: 'EpisodeSimple' })

export type EpisodeSimple = z.infer<typeof EpisodeSimpleSchema>

export const GenreSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'Genre id', examples: [93] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Genre name.', examples: ['Business'] })
      .exactOptional(),
    parent_id: z
      .int()
      .meta({ description: 'Parent genre id.', examples: [95] })
      .exactOptional(),
  })
  .meta({ examples: [{ id: 140, name: 'Web Design', parent_id: 127 }] })
  .meta({ ref: 'Genre' })

export type Genre = z.infer<typeof GenreSchema>

export const GetCuratedPodcastsResponseSchema = z
  .object({
    curated_lists: z.array(CuratedListSimpleSchema),
    has_next: z.boolean().meta({ examples: [true] }),
    has_previous: z.boolean().meta({ examples: [true] }),
    next_page_number: z.int().meta({ examples: [3] }),
    page_number: z.int().meta({ examples: [2] }),
    previous_page_number: z.int().meta({ examples: [1] }),
    total: z.int().meta({ examples: [25] }),
  })
  .meta({ ref: 'GetCuratedPodcastsResponse' })

export type GetCuratedPodcastsResponse = z.infer<typeof GetCuratedPodcastsResponseSchema>

export const GetEpisodeRecommendationsResponseSchema = z
  .object({ recommendations: z.array(EpisodeSimpleSchema) })
  .meta({ ref: 'GetEpisodeRecommendationsResponse' })

export type GetEpisodeRecommendationsResponse = z.infer<
  typeof GetEpisodeRecommendationsResponseSchema
>

export const GetEpisodesInBatchFormSchema = z
  .object({
    ids: z
      .string()
      .meta({
        description: 'Comma-separated list of episode ids.',
        examples: ['c577d55b2b2b483c969fae3ceb58e362,0f34a9099579490993eec9e8c8cebb82'],
      }),
  })
  .meta({ ref: 'GetEpisodesInBatchForm' })

export type GetEpisodesInBatchForm = z.infer<typeof GetEpisodesInBatchFormSchema>

export const GetEpisodesInBatchResponseSchema = z
  .object({ episodes: z.array(EpisodeSimpleSchema) })
  .meta({ ref: 'GetEpisodesInBatchResponse' })

export type GetEpisodesInBatchResponse = z.infer<typeof GetEpisodesInBatchResponseSchema>

export const GetGenresResponseSchema = z
  .object({ genres: z.array(GenreSchema) })
  .meta({ ref: 'GetGenresResponse' })

export type GetGenresResponse = z.infer<typeof GetGenresResponseSchema>

export const GetLanguagesResponseSchema = z
  .object({
    languages: z
      .array(z.string())
      .meta({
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
  .meta({ ref: 'GetLanguagesResponse' })

export type GetLanguagesResponse = z.infer<typeof GetLanguagesResponseSchema>

export const GetPodcastRecommendationsResponseSchema = z
  .object({ recommendations: z.array(PodcastSimpleSchema) })
  .meta({ ref: 'GetPodcastRecommendationsResponse' })

export type GetPodcastRecommendationsResponse = z.infer<
  typeof GetPodcastRecommendationsResponseSchema
>

export const GetPodcastsInBatchFormSchema = z
  .object({
    ids: z
      .string()
      .meta({
        description: 'Comma-separated list of podcast ids.',
        examples: [
          '3302bc71139541baa46ecb27dbf6071a,68faf62be97149c280ebcc25178aa731,37589a3e121e40debe4cef3d9638932a,9cf19c590ff0484d97b18b329fed0c6a',
        ],
      })
      .exactOptional(),
    itunes_ids: z
      .string()
      .meta({
        description: 'Comma-separated Apple Podcasts (iTunes) ids, e.g., 659155419',
        examples: ['1457514703,1386234384,659155419'],
      })
      .exactOptional(),
    next_episode_pub_date: z
      .int()
      .meta({
        description:
          "For latest episodes pagination. It's the value of **next_episode_pub_date** from the response of last request. If not specified, just return latest 15 episodes.\n",
        examples: [1557394247000],
      })
      .exactOptional(),
    rsses: z
      .string()
      .meta({
        description: 'Comma-separated rss urls.',
        examples: [
          'https://rss.art19.com/recode-decode,https://rss.art19.com/the-daily,https://www.npr.org/rss/podcast.php?id=510331,https://www.npr.org/rss/podcast.php?id=510331',
        ],
      })
      .exactOptional(),
    show_latest_episodes: z
      .union([z.literal(0), z.literal(1)])
      .default(0)
      .meta({
        description:
          'Whether or not to fetch up to 15 latest episodes from these podcasts, sorted by pub_date. 1 is yes, and 0 is no.\n',
        examples: [1],
      })
      .exactOptional(),
    spotify_ids: z
      .string()
      .meta({
        description: 'Comma-separated Spotify ids, e.g., 3DDfEsKDIDrTlnPOiG4ZF4',
        examples: ['3DDfEsKDIDrTlnPOiG4ZF4,4qDNe5Gvl1XxdLinUGEXrC,23NZCM4ik6o3UYkM473Itz'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'GetPodcastsInBatchForm' })

export type GetPodcastsInBatchForm = z.infer<typeof GetPodcastsInBatchFormSchema>

export const GetPodcastsInBatchResponseSchema = z
  .object({
    latest_episodes: z
      .array(EpisodeSimpleSchema)
      .meta({
        description:
          'Up to 10 latest episodes from these podcasts, sorted by **pub_date**. This field shows up only when **show_latest_episodes** is 1.\n',
      })
      .exactOptional(),
    podcasts: z.array(PodcastSimpleSchema),
  })
  .meta({ ref: 'GetPodcastsInBatchResponse' })

export type GetPodcastsInBatchResponse = z.infer<typeof GetPodcastsInBatchResponseSchema>

export const GetRegionsResponseSchema = z
  .object({
    regions: z
      .object({})
      .meta({ examples: [{ au: 'Australia', de: 'Germany', ua: 'Ukraine', us: 'United States' }] }),
  })
  .meta({ ref: 'GetRegionsResponse' })

export type GetRegionsResponse = z.infer<typeof GetRegionsResponseSchema>

export const NextEpisodePubDateFieldSchema = z
  .int()
  .meta({
    description:
      'Passed to the **next_episode_pub_date** parameter of `GET /podcasts/{id}` to paginate through episodes of that podcast.',
    examples: [1470667902000],
  })
  .meta({ ref: 'NextEpisodePubDateField' })

export type NextEpisodePubDateField = z.infer<typeof NextEpisodePubDateFieldSchema>

export const PlaylistDescriptionFieldSchema = z
  .string()
  .meta({
    description: 'Playlist description.',
    examples: ['A curated playlist of podcasts about podcasting.'],
  })
  .meta({ ref: 'PlaylistDescriptionField' })

export type PlaylistDescriptionField = z.infer<typeof PlaylistDescriptionFieldSchema>

export const PlaylistIdFieldSchema = z
  .string()
  .meta({
    description:
      'A 11-character playlist id, which can be used to further fetch detailed playlist metadata via `GET /playlists/{id}`.',
    examples: ['m1pe7z60bsw'],
  })
  .meta({ ref: 'PlaylistIdField' })

export type PlaylistIdField = z.infer<typeof PlaylistIdFieldSchema>

export const PlaylistImageFieldSchema = z
  .string()
  .meta({
    description: 'High resolution image url of the playlist.',
    examples: [
      'https://cdn-images-1.listennotes.com/playlist/image/6907e8ff6b6c45df94cc059753f369cc.JPEG',
    ],
  })
  .meta({ ref: 'PlaylistImageField' })

export type PlaylistImageField = z.infer<typeof PlaylistImageFieldSchema>

export const PlaylistItemSchema = z
  .object({
    added_at_ms: z
      .int()
      .meta({
        description: 'Timestamp (in milliseconds) when this item is added.',
        examples: [1595567004958],
      })
      .exactOptional(),
    data: z
      .xor([EpisodeSimpleSchema, PodcastSimpleSchema, CustomAudioSchema, DeletedItemSchema])
      .exactOptional(),
    id: z
      .int()
      .meta({ description: 'Playlist item id.', examples: [23] })
      .exactOptional(),
    notes: z
      .string()
      .meta({ description: 'Notes for this item.', examples: ['This is a good episode.'] })
      .exactOptional(),
    type: z
      .enum(['episode', 'custom_audio', 'podcast'])
      .meta({
        description:
          "The type of this playlist item.\nIf a playlist is **episode_list**, then an item could be either **episode** or **custom_audio**.\nIf it's **podcast_list**, then an item can only be **podcast**.\n",
        examples: ['episode'],
      })
      .exactOptional(),
  })
  .meta({ description: 'An item in a playlist' })
  .meta({ ref: 'PlaylistItem' })

export type PlaylistItem = z.infer<typeof PlaylistItemSchema>

export const PlaylistLastTimestampMsFieldSchema = z
  .int()
  .meta({
    description:
      'Passed to the **last_timestamp_ms** parameter of `GET /playlists/{id}` to paginate through items of that playlist.\n',
    examples: [1595641092907],
  })
  .meta({ ref: 'PlaylistLastTimestampMsField' })

export type PlaylistLastTimestampMsField = z.infer<typeof PlaylistLastTimestampMsFieldSchema>

export const PlaylistListennotesUrlFieldSchema = z
  .string()
  .meta({
    description: 'The url of this playlist on ListenNotes.com.',
    examples: [
      'https://www.listennotes.com/listen/podcasts-about-podcasting-m1pe7z60bsw/?display=episode',
    ],
  })
  .meta({ ref: 'PlaylistListennotesUrlField' })

export type PlaylistListennotesUrlField = z.infer<typeof PlaylistListennotesUrlFieldSchema>

export const PlaylistNameFieldSchema = z
  .string()
  .meta({ description: 'Playlist name.', examples: ['My podcast playlist'] })
  .meta({ ref: 'PlaylistNameField' })

export type PlaylistNameField = z.infer<typeof PlaylistNameFieldSchema>

export const PlaylistThumbnailFieldSchema = z
  .string()
  .meta({
    description: 'Low resolution image url of the playlist.',
    examples: [
      'https://d3sv2eduhewoas.cloudfront.net/playlist/image/48477deae02649d7ab9d3f1b3966af38.JPEG',
    ],
  })
  .meta({ ref: 'PlaylistThumbnailField' })

export type PlaylistThumbnailField = z.infer<typeof PlaylistThumbnailFieldSchema>

export const PlaylistVisibilityFieldSchema = z
  .enum(['public', 'unlisted', 'private'])
  .meta({ description: 'Visibility of this playlist.', examples: ['public'] })
  .meta({ ref: 'PlaylistVisibilityField' })

export type PlaylistVisibilityField = z.infer<typeof PlaylistVisibilityFieldSchema>

export const PlaylistResponseSchema = z
  .object({
    description: PlaylistDescriptionFieldSchema.exactOptional(),
    id: PlaylistIdFieldSchema.exactOptional(),
    image: PlaylistImageFieldSchema.exactOptional(),
    items: z
      .array(PlaylistItemSchema)
      .meta({ description: 'A list of playlist items.' })
      .exactOptional(),
    last_timestamp_ms: PlaylistLastTimestampMsFieldSchema.exactOptional(),
    listennotes_url: PlaylistListennotesUrlFieldSchema.exactOptional(),
    name: PlaylistNameFieldSchema.exactOptional(),
    thumbnail: PlaylistThumbnailFieldSchema.exactOptional(),
    total: z
      .int()
      .meta({ description: 'Total number of items in this playlist.', examples: [325] })
      .exactOptional(),
    total_audio_length_sec: z
      .int()
      .meta({
        description:
          'Total audio length of all episodes in this playlist, in seconds. It will have a valid value only when type is **episode_list**. In other words, it will be 0 if type is **podcast_list**.',
        examples: [234567],
      })
      .exactOptional(),
    type: z
      .enum(['episode_list', 'podcast_list'])
      .meta({
        description:
          'The type of this playlist, which should be either **episode_list** or **podcast_list**.\n',
        examples: ['episode_list'],
      })
      .exactOptional(),
    visibility: PlaylistVisibilityFieldSchema.exactOptional(),
  })
  .meta({ ref: 'PlaylistResponse' })

export type PlaylistResponse = z.infer<typeof PlaylistResponseSchema>

export const PlaylistsResponseSchema = z
  .object({
    has_next: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    has_previous: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    next_page_number: z
      .int()
      .meta({ examples: [3] })
      .exactOptional(),
    page_number: z
      .int()
      .meta({ examples: [2] })
      .exactOptional(),
    playlists: z
      .array(
        z
          .object({
            description: PlaylistDescriptionFieldSchema.exactOptional(),
            episode_count: z
              .int()
              .meta({
                description: 'The number of episodes (including custom audio) in this playlist.',
                examples: [23],
              })
              .exactOptional(),
            id: PlaylistIdFieldSchema.exactOptional(),
            image: PlaylistImageFieldSchema.exactOptional(),
            last_timestamp_ms: PlaylistLastTimestampMsFieldSchema.exactOptional(),
            listennotes_url: PlaylistListennotesUrlFieldSchema.exactOptional(),
            name: PlaylistNameFieldSchema.exactOptional(),
            podcast_count: z
              .int()
              .meta({ description: 'The number of podcasts in this playlist.', examples: [10] })
              .exactOptional(),
            thumbnail: PlaylistThumbnailFieldSchema.exactOptional(),
            total_audio_length_sec: z
              .int()
              .meta({
                description: 'Total audio length of all episodes in this playlist, in seconds.',
                examples: [234567],
              })
              .exactOptional(),
            visibility: PlaylistVisibilityFieldSchema.exactOptional(),
          })
          .meta({ description: 'A playlist' }),
      )
      .exactOptional(),
    previous_page_number: z
      .int()
      .meta({ examples: [1] })
      .exactOptional(),
    total: z
      .int()
      .meta({ examples: [325] })
      .exactOptional(),
  })
  .meta({ ref: 'PlaylistsResponse' })

export type PlaylistsResponse = z.infer<typeof PlaylistsResponseSchema>

export const PodcastAudienceResponseSchema = z
  .object({
    by_regions: z
      .array(
        z.object({
          ratio: z
            .string()
            .meta({
              description: 'percentage of audience from this specific region',
              examples: ['20.22%'],
            })
            .exactOptional(),
          region: z
            .string()
            .meta({ description: '2-letter country code of a region.', examples: ['us'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PodcastAudienceResponse' })

export type PodcastAudienceResponse = z.infer<typeof PodcastAudienceResponseSchema>

export const PodcastFullSchema = z
  .object({
    audio_length_sec: AvgAudioLengthSecFieldSchema.exactOptional(),
    country: CountryFieldSchema.exactOptional(),
    description: PodcastDescriptionFieldSchema.exactOptional(),
    earliest_pub_date_ms: EarliestPubDateMsFieldSchema.exactOptional(),
    email: EmailFieldSchema.exactOptional(),
    episodes: z.array(EpisodeMinimumSchema).exactOptional(),
    explicit_content: ExplicitFieldSchema.exactOptional(),
    extra: PodcastExtraFieldSchema.exactOptional(),
    genre_ids: GenreIdsFieldSchema.exactOptional(),
    id: PodcastIdFieldSchema.exactOptional(),
    image: ImageFieldSchema.exactOptional(),
    is_claimed: IsClaimedFieldSchema.exactOptional(),
    itunes_id: ITunesIdFieldSchema.exactOptional(),
    language: LanguageFieldSchema.exactOptional(),
    latest_episode_id: LatestEpisodeIdFieldSchema.exactOptional(),
    latest_pub_date_ms: LatestPubDateMsFieldSchema.exactOptional(),
    listen_score: ListenScoreFieldSchema.exactOptional(),
    listen_score_global_rank: ListenScoreGlobalRankFieldSchema.exactOptional(),
    listennotes_url: PodcastLNUrlFieldSchema.exactOptional(),
    looking_for: PodcastLookingForFieldSchema.exactOptional(),
    next_episode_pub_date: NextEpisodePubDateFieldSchema.exactOptional(),
    publisher: PublisherFieldSchema.exactOptional(),
    rss: RssFieldSchema.exactOptional(),
    thumbnail: ThumbnailFieldSchema.exactOptional(),
    title: PodcastNameFieldSchema.exactOptional(),
    total_episodes: TotalEpisodesFieldSchema.exactOptional(),
    type: PodcastTypeFieldSchema.exactOptional(),
    update_frequency_hours: UpdateFrequencyHoursFieldSchema.exactOptional(),
    website: WebsiteFieldSchema.exactOptional(),
  })
  .meta({ ref: 'PodcastFull' })

export type PodcastFull = z.infer<typeof PodcastFullSchema>

export const PodcastMinimumRssSchema = z
  .object({
    id: PodcastIdFieldSchema.exactOptional(),
    image: ImageFieldSchema.exactOptional(),
    listennotes_url: PodcastLNUrlFieldSchema.exactOptional(),
    publisher: PublisherFieldSchema.exactOptional(),
    rss: RssFieldSchema.exactOptional(),
    thumbnail: ThumbnailFieldSchema.exactOptional(),
    title: PodcastNameFieldSchema.exactOptional(),
  })
  .meta({ ref: 'PodcastMinimumRss' })

export type PodcastMinimumRss = z.infer<typeof PodcastMinimumRssSchema>

export const PodcastSearchResultSchema = z
  .object({
    audio_length_sec: AvgAudioLengthSecFieldSchema.exactOptional(),
    description_highlighted: z
      .string()
      .meta({
        description: 'Highlighted segment of podcast description',
        examples: [
          '...Join host Allen Voivod for <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> news, history, interviews, trivia, and deep dives into the <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> story as told in movies, books, comics, games, cartoons, and more.\n',
        ],
      })
      .exactOptional(),
    description_original: z
      .string()
      .meta({
        description: 'Plain text of podcast description',
        examples: [
          "The Star Wars 7x7 Podcast is Rebel-rousing fun for everyday Jedi, between 7 and 14 minutes a day, 7 days a week. Join host Allen Voivod for Star Wars news, history, interviews, trivia, and deep dives into the Star Wars story as told in movies, books, comics, games, cartoons, and more. Subscribe now for your daily dose of Star Wars joy. It's destiny unleashed! #SW7x7\n",
        ],
      })
      .exactOptional(),
    earliest_pub_date_ms: EarliestPubDateMsFieldSchema.exactOptional(),
    email: EmailFieldSchema.exactOptional(),
    explicit_content: ExplicitFieldSchema.exactOptional(),
    genre_ids: GenreIdsFieldSchema.exactOptional(),
    id: PodcastIdFieldSchema.exactOptional(),
    image: ImageFieldSchema.exactOptional(),
    itunes_id: ITunesIdFieldSchema.exactOptional(),
    latest_episode_id: LatestEpisodeIdFieldSchema.exactOptional(),
    latest_pub_date_ms: LatestPubDateMsFieldSchema.exactOptional(),
    listen_score: ListenScoreFieldSchema.exactOptional(),
    listen_score_global_rank: ListenScoreGlobalRankFieldSchema.exactOptional(),
    listennotes_url: PodcastLNUrlFieldSchema.exactOptional(),
    publisher_highlighted: PublisherHighlightedFieldSchema.exactOptional(),
    publisher_original: PublisherOriginalFieldSchema.exactOptional(),
    rss: RssFieldSchema.exactOptional(),
    thumbnail: ThumbnailFieldSchema.exactOptional(),
    title_highlighted: PodcastTitleHighlightedFieldSchema.exactOptional(),
    title_original: PodcastTitleOriginalFieldSchema.exactOptional(),
    total_episodes: TotalEpisodesFieldSchema.exactOptional(),
    update_frequency_hours: UpdateFrequencyHoursFieldSchema.exactOptional(),
    website: WebsiteFieldSchema.exactOptional(),
  })
  .meta({ description: 'When **type** is *podcast*.' })
  .meta({ ref: 'PodcastSearchResult' })

export type PodcastSearchResult = z.infer<typeof PodcastSearchResultSchema>

export const PodcastTypeaheadResultSchema = z
  .object({
    explicit_content: ExplicitFieldSchema.exactOptional(),
    id: PodcastIdFieldSchema.exactOptional(),
    image: ImageFieldSchema.exactOptional(),
    publisher_highlighted: PublisherHighlightedFieldSchema.exactOptional(),
    publisher_original: PublisherOriginalFieldSchema.exactOptional(),
    thumbnail: ThumbnailFieldSchema.exactOptional(),
    title_highlighted: PodcastTitleHighlightedFieldSchema.exactOptional(),
    title_original: PodcastTitleOriginalFieldSchema.exactOptional(),
  })
  .meta({ ref: 'PodcastTypeaheadResult' })

export type PodcastTypeaheadResult = z.infer<typeof PodcastTypeaheadResultSchema>

export const RelatedSearchesResponseSchema = z
  .object({
    terms: z
      .array(z.string())
      .meta({
        description: 'Related search terms',
        examples: [['evergrande stock', 'evergrande china', 'evergrande group', 'evergrande news']],
      }),
  })
  .meta({ ref: 'RelatedSearchesResponse' })

export type RelatedSearchesResponse = z.infer<typeof RelatedSearchesResponseSchema>

export const SearchResponseSchema = z
  .object({
    count: z
      .int()
      .meta({ description: 'The number of search results in this page.', examples: [10] })
      .exactOptional(),
    next_offset: z
      .int()
      .meta({
        description:
          'Pass this value to the **offset** parameter to do pagination of search results.',
        examples: [10],
      })
      .exactOptional(),
    results: z
      .array(
        z.xor([
          EpisodeSearchResultSchema,
          PodcastSearchResultSchema,
          CuratedListSearchResultSchema,
        ]),
      )
      .meta({ description: 'A list of search results.' })
      .exactOptional(),
    took: z
      .number()
      .meta({
        description: 'The time it took to fetch these search results. In seconds.',
        examples: [0.093],
      })
      .exactOptional(),
    total: z
      .int()
      .meta({ description: 'The total number of search results.', examples: [1989] })
      .exactOptional(),
  })
  .meta({ ref: 'SearchResponse' })

export type SearchResponse = z.infer<typeof SearchResponseSchema>

export const SpellCheckResponseSchema = z
  .object({
    corrected_text_html: z
      .string()
      .meta({
        description:
          'The corrected text for the entire search term (multiple words/tokens), where misspelled tokens are replaced with the correct texts and html tags <b><i>',
        examples: ['<b><i>evergrande</i></b> stock'],
      }),
    tokens: z
      .array(
        z.object({
          offset: z
            .int()
            .meta({
              description:
                'The zero-based offset from the beginning of the text query string to the word that is misspelled',
              examples: [5],
            })
            .exactOptional(),
          suggestion: z
            .string()
            .meta({
              description: 'A word that corrects the spelling error',
              examples: ['evergrande'],
            })
            .exactOptional(),
          token: z
            .string()
            .meta({ description: 'The misspelled word', examples: ['evergrand'] })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The word in the text query string that is not spelled correctly' }),
  })
  .meta({ ref: 'SpellCheckResponse' })

export type SpellCheckResponse = z.infer<typeof SpellCheckResponseSchema>

export const SubmitPodcastFormSchema = z
  .object({
    email: z
      .string()
      .meta({
        description:
          "A valid email address. If **email** is specified, then we'll notify this email address once the podcast is accepted.",
        examples: ['hello@example.com'],
      })
      .exactOptional(),
    rss: z
      .string()
      .meta({
        description: 'A valid podcast rss url.',
        examples: ['https://feeds.megaphone.fm/committed'],
      }),
  })
  .meta({ ref: 'SubmitPodcastForm' })

export type SubmitPodcastForm = z.infer<typeof SubmitPodcastFormSchema>

export const SubmitPodcastResponseSchema = z
  .object({
    podcast: PodcastMinimumSchema,
    status: z
      .enum(['found', 'in review', 'rejected'])
      .meta({ description: 'The status of this submission.', examples: ['found'] }),
  })
  .meta({ ref: 'SubmitPodcastResponse' })

export type SubmitPodcastResponse = z.infer<typeof SubmitPodcastResponseSchema>

export const TrendingSearchesResponseSchema = z
  .object({
    terms: z
      .array(z.string())
      .meta({
        description: 'Trending search terms',
        examples: [['Taliban', 'Andrew Cuomo', 'john McAfee']],
      }),
  })
  .meta({ ref: 'TrendingSearchesResponse' })

export type TrendingSearchesResponse = z.infer<typeof TrendingSearchesResponseSchema>

export const TypeaheadResponseSchema = z
  .object({
    genres: z
      .array(GenreSchema)
      .meta({
        description: "Genre suggestions. It'll show up when the **show_genres** parameter is *1*.",
      })
      .exactOptional(),
    podcasts: z
      .array(PodcastTypeaheadResultSchema)
      .meta({
        description:
          "Podcast suggestions. It'll show up when the **show_podcasts** parameter is 1.",
      })
      .exactOptional(),
    terms: z
      .array(z.string())
      .meta({
        description: 'Search term suggestions.',
        examples: [['startup sales', 'startup', 'startups', 'star wars']],
      }),
  })
  .meta({ ref: 'TypeaheadResponse' })

export type TypeaheadResponse = z.infer<typeof TypeaheadResponseSchema>

export const ApiKeyParamParamsSchema = resolver(z.string())
export const GenreIdParamParamsSchema = resolver(z.string().meta({ examples: [93] }))
export const QueryParamParamsSchema = resolver(z.string().meta({ examples: ['star wars'] }))
export const SafeModeParamParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.union([z.literal(0), z.literal(1)]),
    )
    .default(0)
    .meta({ examples: [0] }),
)

export const XListenAPIFreeQuotaHeaderSchema = resolver(z.int().meta({ examples: [25000] }))
export const XListenAPINextBillingDateHeaderSchema = resolver(
  z.iso.datetime({ offset: true }).meta({ examples: ['2020-04-26T17:27:33.110641+00:00'] }),
)
export const XListenAPIUsageHeaderSchema = resolver(z.int().meta({ examples: [19231] }))
export const XListenAPILatencySecondsHeaderSchema = resolver(z.number().meta({ examples: [0.056] }))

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
