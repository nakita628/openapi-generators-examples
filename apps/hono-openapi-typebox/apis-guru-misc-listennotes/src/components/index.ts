import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AudioFieldSchema = Type.String({
  ref: 'AudioField',
  description: 'Audio url of this episode, which can be played directly.',
  examples: ['https://www.listennotes.com/e/p/11b34041e804491b9704d11f283c74de/'],
})

export type AudioField = Static<typeof AudioFieldSchema>

export const AudioLengthSecFieldSchema = Type.Integer({
  ref: 'AudioLengthSecField',
  description: 'Audio length of this episode. In seconds.',
  examples: [567],
})

export type AudioLengthSecField = Static<typeof AudioLengthSecFieldSchema>

export const AvgAudioLengthSecFieldSchema = Type.Integer({
  ref: 'AvgAudioLengthSecField',
  description: 'Average audio length of all episodes of this podcast. In seconds.',
  examples: [1291],
})

export type AvgAudioLengthSecField = Static<typeof AvgAudioLengthSecFieldSchema>

export const BestPodcastsLNUrlFieldSchema = Type.String({
  ref: 'BestPodcastsLNUrlField',
  description:
    'Url of the list of best podcasts on [ListenNotes.com](https://www.ListenNotes.com).',
  examples: ['https://www.listennotes.com/best-business-news-podcasts-95/'],
})

export type BestPodcastsLNUrlField = Static<typeof BestPodcastsLNUrlFieldSchema>

export const CountryFieldSchema = Type.String({
  ref: 'CountryField',
  description: 'The country where this podcast is produced.',
  examples: ['United States'],
})

export type CountryField = Static<typeof CountryFieldSchema>

export const PodcastDescriptionFieldSchema = Type.String({
  ref: 'PodcastDescriptionField',
  description: "Html of this episode's full description",
  examples: [
    "<p>The Star Wars 7x7 Podcast is Rebel-rousing fun for everyday Jedi, between 7 and 14 minutes a day, 7 days a week. Join host Allen Voivod for Star Wars news, history, interviews, trivia, and deep dives into the Star Wars story as told in movies, books, comics, games, cartoons, and more. Subscribe now for your daily dose of Star Wars joy. It's destiny unleashed!</p>",
  ],
})

export type PodcastDescriptionField = Static<typeof PodcastDescriptionFieldSchema>

export const EarliestPubDateMsFieldSchema = Type.Integer({
  ref: 'EarliestPubDateMsField',
  description: 'The published date of the oldest episode of this podcast. In milliseconds',
  examples: [1470667902000],
})

export type EarliestPubDateMsField = Static<typeof EarliestPubDateMsFieldSchema>

export const EmailFieldSchema = Type.String({
  ref: 'EmailField',
  description:
    "The email of this podcast's producer. This field is available only in the PRO/ENTERPRISE plan.",
  examples: ['hello@example.com'],
})

export type EmailField = Static<typeof EmailFieldSchema>

export const ExplicitFieldSchema = Type.Boolean({
  ref: 'ExplicitField',
  description: 'Whether this podcast contains explicit language.',
  examples: [false],
})

export type ExplicitField = Static<typeof ExplicitFieldSchema>

export const PodcastExtraFieldSchema = Type.Object(
  {
    amazon_music_url: Type.Optional(
      Type.String({
        description: 'Amazon Music url for this podcast',
        examples: [
          'https://music.amazon.com/podcasts/6fc6d683-9ef3-4850-9c35-8e8b1a42a147/the-lock-sportscast',
        ],
      }),
    ),
    facebook_handle: Type.Optional(
      Type.String({
        description: 'Facebook username affiliated with this podcast',
        examples: ['sw7x7'],
      }),
    ),
    google_url: Type.Optional(
      Type.String({
        description: 'Google Podcasts url for this podcast',
        examples: [
          'https://podcasts.google.com/feed/aHR0cHM6Ly9yc3MuYXJ0MTkuY29tL2pvaG4tc29sb21vbi1yZXBvcnRz',
        ],
      }),
    ),
    instagram_handle: Type.Optional(
      Type.String({
        description: 'Instagram username affiliated with this podcast',
        examples: ['sw7x7'],
      }),
    ),
    linkedin_url: Type.Optional(
      Type.String({ description: 'LinkedIn url affiliated with this podcast' }),
    ),
    patreon_handle: Type.Optional(
      Type.String({
        description: 'Patreon username affiliated with this podcast',
        examples: ['sw7x7'],
      }),
    ),
    spotify_url: Type.Optional(
      Type.String({
        description: 'Spotify url for this podcast',
        examples: ['https://open.spotify.com/show/2rQJUP9Y3HxemiW3JHt9WV'],
      }),
    ),
    twitter_handle: Type.Optional(
      Type.String({
        description: 'Twitter username affiliated with this podcast',
        examples: ['SW7x7podcast'],
      }),
    ),
    url1: Type.Optional(Type.String({ description: 'Url affiliated with this podcast' })),
    url2: Type.Optional(Type.String({ description: 'Url affiliated with this podcast' })),
    url3: Type.Optional(Type.String({ description: 'Url affiliated with this podcast' })),
    wechat_handle: Type.Optional(
      Type.String({ description: 'WeChat username affiliated with this podcast' }),
    ),
    youtube_url: Type.Optional(
      Type.String({
        description: 'YouTube url affiliated with this podcast',
        examples: ['https://www.youtube.com/sw7x7'],
      }),
    ),
  },
  { ref: 'PodcastExtraField' },
)

export type PodcastExtraField = Static<typeof PodcastExtraFieldSchema>

export const GenreIdsFieldSchema = Type.Array(Type.Integer({ description: 'Genre ids.' }), {
  ref: 'GenreIdsField',
  examples: [[138, 86, 160, 68, 82, 100, 101]],
})

export type GenreIdsField = Static<typeof GenreIdsFieldSchema>

export const PodcastIdFieldSchema = Type.String({
  ref: 'PodcastIdField',
  description:
    'Podcast id, which can be used to further fetch detailed podcast metadata via `GET /podcasts/{id}`.',
  examples: ['4d3fe717742d4963a85562e9f84d8c79'],
})

export type PodcastIdField = Static<typeof PodcastIdFieldSchema>

export const ImageFieldSchema = Type.String({
  ref: 'ImageField',
  description:
    "Image url for this podcast's artwork. If you are using PRO/ENTERPRISE plan, then it's\na high resolution image (1400x1400). If you are using FREE plan, then it's the same as **thumbnail**,\nlow resolution image (300x300).\n",
  examples: [
    'https://cdn-images-1.listennotes.com/podcasts/exponent-ben-thompson-james-allworth-OaJSjb4xQv3.1400x1400.jpg',
  ],
})

export type ImageField = Static<typeof ImageFieldSchema>

export const IsClaimedFieldSchema = Type.Boolean({
  ref: 'IsClaimedField',
  description:
    'Whether this podcast is claimed by its producer on [ListenNotes.com](https://www.ListenNotes.com).',
  examples: [true],
})

export type IsClaimedField = Static<typeof IsClaimedFieldSchema>

export const ITunesIdFieldSchema = Type.Integer({
  ref: 'iTunesIdField',
  description: 'iTunes id for this podcast.',
  examples: [896354638],
})

export type ITunesIdField = Static<typeof ITunesIdFieldSchema>

export const LanguageFieldSchema = Type.String({
  ref: 'LanguageField',
  description:
    'The language of this podcast. You can get all supported languages from `GET /languages`.',
  examples: ['English'],
})

export type LanguageField = Static<typeof LanguageFieldSchema>

export const LatestEpisodeIdFieldSchema = Type.String({
  ref: 'LatestEpisodeIdField',
  description:
    'The id of the most recently published episode of this podcast, which can be used to further fetch detailed episode metadata via `GET /episodes/{id}`.',
  examples: ['d057092e57cc4ced80e0efaa196593d9'],
})

export type LatestEpisodeIdField = Static<typeof LatestEpisodeIdFieldSchema>

export const LatestPubDateMsFieldSchema = Type.Integer({
  ref: 'LatestPubDateMsField',
  description: 'The published date of the latest episode of this podcast. In milliseconds',
  examples: [1557499770000],
})

export type LatestPubDateMsField = Static<typeof LatestPubDateMsFieldSchema>

export const ListenScoreFieldSchema = Type.Integer({
  ref: 'ListenScoreField',
  description:
    "The estimated popularity score of a podcast compared to all other rss-based public podcasts in the world on a scale from 0 to 100.\nIf the score is not available, it'll be null. Learn more at listennotes.com/listen-score\n",
  examples: [81],
})

export type ListenScoreField = Static<typeof ListenScoreFieldSchema>

export const ListenScoreGlobalRankFieldSchema = Type.String({
  ref: 'ListenScoreGlobalRankField',
  description:
    "The estimated popularity ranking of a podcast compared to all other rss-based public podcasts in the world.\nFor example, if the value is 0.5%, then this podcast is one of the top 0.5% most popular shows out of all podcasts globally, ranked by Listen Score.\nIf the ranking is not available, it'll be null. Learn more at listennotes.com/listen-score\n",
  examples: ['0.5%'],
})

export type ListenScoreGlobalRankField = Static<typeof ListenScoreGlobalRankFieldSchema>

export const PodcastLNUrlFieldSchema = Type.String({
  ref: 'PodcastLNUrlField',
  description: 'The url of this podcast on [ListenNotes.com](https://www.ListenNotes.com).',
  examples: ['https://www.listennotes.com/c/4d3fe717742d4963a85562e9f84d8c79/'],
})

export type PodcastLNUrlField = Static<typeof PodcastLNUrlFieldSchema>

export const PodcastLookingForFieldSchema = Type.Object(
  {
    cohosts: Type.Optional(
      Type.Boolean({
        description: 'Whether this podcast is looking for cohosts.',
        examples: [true],
      }),
    ),
    cross_promotion: Type.Optional(
      Type.Boolean({
        description:
          'Whether this podcast is looking for cross promotion opportunities with other podcasts.',
        examples: [true],
      }),
    ),
    guests: Type.Optional(
      Type.Boolean({
        description: 'Whether this podcast is looking for guests.',
        examples: [true],
      }),
    ),
    sponsors: Type.Optional(
      Type.Boolean({
        description: 'Whether this podcast is looking for sponsors.',
        examples: [true],
      }),
    ),
  },
  { ref: 'PodcastLookingForField' },
)

export type PodcastLookingForField = Static<typeof PodcastLookingForFieldSchema>

export const PublisherFieldSchema = Type.String({
  ref: 'PublisherField',
  description: 'Podcast publisher name.',
  examples: ['Planet Broadcasting'],
})

export type PublisherField = Static<typeof PublisherFieldSchema>

export const RssFieldSchema = Type.String({
  ref: 'RssField',
  description: 'RSS url of this podcast. This field is available only in the PRO/ENTERPRISE plan.',
  examples: ['https://sw7x7.libsyn.com/rss'],
})

export type RssField = Static<typeof RssFieldSchema>

export const ThumbnailFieldSchema = Type.String({
  ref: 'ThumbnailField',
  description: "Thumbnail image url for this podcast's artwork (300x300).",
  examples: [
    'https://cdn-images-1.listennotes.com/podcasts/exponent-ben-thompson-james-allworth-OaJSjb4xQv3.300x300.jpg',
  ],
})

export type ThumbnailField = Static<typeof ThumbnailFieldSchema>

export const PodcastNameFieldSchema = Type.String({
  ref: 'PodcastNameField',
  description: 'Podcast name.',
  examples: ['Star Wars 7x7 | Star Wars News, Interviews, and More!'],
})

export type PodcastNameField = Static<typeof PodcastNameFieldSchema>

export const TotalEpisodesFieldSchema = Type.Integer({
  ref: 'TotalEpisodesField',
  description: 'Total number of episodes in this podcast.',
  examples: [324],
})

export type TotalEpisodesField = Static<typeof TotalEpisodesFieldSchema>

export const PodcastTypeFieldSchema = Type.Union(
  [Type.Literal('episodic'), Type.Literal('serial')],
  {
    ref: 'PodcastTypeField',
    description: 'The type of this podcast - episodic or serial.',
    examples: ['episodic'],
  },
)

export type PodcastTypeField = Static<typeof PodcastTypeFieldSchema>

export const UpdateFrequencyHoursFieldSchema = Type.Integer({
  ref: 'UpdateFrequencyHoursField',
  description:
    "How frequently does this podcast release a new episode? In hours. For example, if the value is 166, then it's every 166 hours (or weekly).",
  examples: [168],
})

export type UpdateFrequencyHoursField = Static<typeof UpdateFrequencyHoursFieldSchema>

export const WebsiteFieldSchema = Type.String({
  ref: 'WebsiteField',
  description: 'Website url of this podcast.',
  examples: ['http://sw7x7.com/'],
})

export type WebsiteField = Static<typeof WebsiteFieldSchema>

export const PodcastSimpleSchema = Type.Object(
  {
    audio_length_sec: Type.Optional(AvgAudioLengthSecFieldSchema),
    country: Type.Optional(CountryFieldSchema),
    description: Type.Optional(PodcastDescriptionFieldSchema),
    earliest_pub_date_ms: Type.Optional(EarliestPubDateMsFieldSchema),
    email: Type.Optional(EmailFieldSchema),
    explicit_content: Type.Optional(ExplicitFieldSchema),
    extra: Type.Optional(PodcastExtraFieldSchema),
    genre_ids: Type.Optional(GenreIdsFieldSchema),
    id: Type.Optional(PodcastIdFieldSchema),
    image: Type.Optional(ImageFieldSchema),
    is_claimed: Type.Optional(IsClaimedFieldSchema),
    itunes_id: Type.Optional(ITunesIdFieldSchema),
    language: Type.Optional(LanguageFieldSchema),
    latest_episode_id: Type.Optional(LatestEpisodeIdFieldSchema),
    latest_pub_date_ms: Type.Optional(LatestPubDateMsFieldSchema),
    listen_score: Type.Optional(ListenScoreFieldSchema),
    listen_score_global_rank: Type.Optional(ListenScoreGlobalRankFieldSchema),
    listennotes_url: Type.Optional(PodcastLNUrlFieldSchema),
    looking_for: Type.Optional(PodcastLookingForFieldSchema),
    publisher: Type.Optional(PublisherFieldSchema),
    rss: Type.Optional(RssFieldSchema),
    thumbnail: Type.Optional(ThumbnailFieldSchema),
    title: Type.Optional(PodcastNameFieldSchema),
    total_episodes: Type.Optional(TotalEpisodesFieldSchema),
    type: Type.Optional(PodcastTypeFieldSchema),
    update_frequency_hours: Type.Optional(UpdateFrequencyHoursFieldSchema),
    website: Type.Optional(WebsiteFieldSchema),
  },
  { ref: 'PodcastSimple' },
)

export type PodcastSimple = Static<typeof PodcastSimpleSchema>

export const BestPodcastsResponseSchema = Type.Object(
  {
    has_next: Type.Boolean({ examples: [true] }),
    has_previous: Type.Boolean(),
    id: Type.Integer({ description: 'The id of this genre', examples: [95] }),
    listennotes_url: BestPodcastsLNUrlFieldSchema,
    name: Type.String({ description: "This genre's name.", examples: ['Business News'] }),
    next_page_number: Type.Integer({ examples: [3] }),
    page_number: Type.Integer({ examples: [2] }),
    parent_id: Type.Integer({ description: 'The id of parent genre.', examples: [93] }),
    podcasts: Type.Array(PodcastSimpleSchema),
    previous_page_number: Type.Integer({ examples: [1] }),
    total: Type.Integer({ examples: [325] }),
  },
  { ref: 'BestPodcastsResponse' },
)

export type BestPodcastsResponse = Static<typeof BestPodcastsResponseSchema>

export const CuratedDescriptionFieldSchema = Type.String({
  ref: 'CuratedDescriptionField',
  description: "This curated list's description.",
  examples: [
    'Commuting to work is always better when you have a great new podcast to listen to, and this year, we have discovered some of our favorite podcasts yet for readers and book-lovers. These podcasts for readers entertain us and provide no shortage of new book recommendations too.',
  ],
})

export type CuratedDescriptionField = Static<typeof CuratedDescriptionFieldSchema>

export const CuratedIdFieldSchema = Type.String({
  ref: 'CuratedIdField',
  description:
    'Curated list id, which can be used to further fetch detailed curated list metadata via `GET /curated_podcasts/{id}`.',
  examples: ['Vb017Sx3l8F'],
})

export type CuratedIdField = Static<typeof CuratedIdFieldSchema>

export const CuratedLNUrlFieldSchema = Type.String({
  ref: 'CuratedLNUrlField',
  description: 'The url of this curated list on [ListenNotes.com](https://www.ListenNotes.com).',
  examples: [
    'https://www.listennotes.com/curated-podcasts/7-bookish-podcasts-for-avid-readers-on-H2r-TCWai8K/',
  ],
})

export type CuratedLNUrlField = Static<typeof CuratedLNUrlFieldSchema>

export const CuratedPubDateMsFieldSchema = Type.Integer({
  ref: 'CuratedPubDateMsField',
  description: 'Published date of this curated list. In milliseconds.',
  examples: [1556843484301],
})

export type CuratedPubDateMsField = Static<typeof CuratedPubDateMsFieldSchema>

export const CuratedSourceDomainFieldSchema = Type.String({
  ref: 'CuratedSourceDomainField',
  description: 'The domain name of the source of this curated list.',
  examples: ['parade.com'],
})

export type CuratedSourceDomainField = Static<typeof CuratedSourceDomainFieldSchema>

export const CuratedSourceUrlFieldSchema = Type.String({
  ref: 'CuratedSourceUrlField',
  description: 'Url of the source of this curated list.',
  examples: [
    'https://parade.com/718913/ashley_johnson/7-bookish-podcasts-for-avid-readers-on-the-go/',
  ],
})

export type CuratedSourceUrlField = Static<typeof CuratedSourceUrlFieldSchema>

export const CuratedNameFieldSchema = Type.String({
  ref: 'CuratedNameField',
  description: 'Curated list name.',
  examples: ['7 Bookish Podcasts for Avid Readers On the Go'],
})

export type CuratedNameField = Static<typeof CuratedNameFieldSchema>

export const CuratedTotalPodcastsFieldSchema = Type.Integer({
  ref: 'CuratedTotalPodcastsField',
  description: 'The total number of podcasts in this curated list.',
  examples: [25],
})

export type CuratedTotalPodcastsField = Static<typeof CuratedTotalPodcastsFieldSchema>

export const CuratedListFullSchema = Type.Object(
  {
    description: Type.Optional(CuratedDescriptionFieldSchema),
    id: Type.Optional(CuratedIdFieldSchema),
    listennotes_url: Type.Optional(CuratedLNUrlFieldSchema),
    podcasts: Type.Optional(
      Type.Array(PodcastSimpleSchema, {
        description: 'Complete meta data of all podcasts in this curated list.',
      }),
    ),
    pub_date_ms: Type.Optional(CuratedPubDateMsFieldSchema),
    source_domain: Type.Optional(CuratedSourceDomainFieldSchema),
    source_url: Type.Optional(CuratedSourceUrlFieldSchema),
    title: Type.Optional(CuratedNameFieldSchema),
    total: Type.Optional(CuratedTotalPodcastsFieldSchema),
  },
  { ref: 'CuratedListFull' },
)

export type CuratedListFull = Static<typeof CuratedListFullSchema>

export const PodcastMinimumSchema = Type.Object(
  {
    id: Type.Optional(PodcastIdFieldSchema),
    image: Type.Optional(ImageFieldSchema),
    listen_score: Type.Optional(ListenScoreFieldSchema),
    listen_score_global_rank: Type.Optional(ListenScoreGlobalRankFieldSchema),
    listennotes_url: Type.Optional(PodcastLNUrlFieldSchema),
    publisher: Type.Optional(PublisherFieldSchema),
    thumbnail: Type.Optional(ThumbnailFieldSchema),
    title: Type.Optional(PodcastNameFieldSchema),
  },
  { ref: 'PodcastMinimum' },
)

export type PodcastMinimum = Static<typeof PodcastMinimumSchema>

export const CuratedListSearchResultSchema = Type.Object(
  {
    description_highlighted: Type.Optional(
      Type.String({
        description: "Highlighted segment of this curated list's description",
        examples: [
          '...<span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> fans in Reddit shared their favorite podcasts.',
        ],
      }),
    ),
    description_original: Type.Optional(
      Type.String({
        description: "Plain text of this curated list's description",
        examples: ['Star Wars fans in Reddit shared their favorite podcasts.'],
      }),
    ),
    id: Type.Optional(CuratedIdFieldSchema),
    listennotes_url: Type.Optional(CuratedLNUrlFieldSchema),
    podcasts: Type.Optional(
      Type.Array(PodcastMinimumSchema, { description: 'Up to 5 podcasts in this curated list.' }),
    ),
    pub_date_ms: Type.Optional(CuratedPubDateMsFieldSchema),
    source_domain: Type.Optional(CuratedSourceDomainFieldSchema),
    source_url: Type.Optional(CuratedSourceUrlFieldSchema),
    title_highlighted: Type.Optional(
      Type.String({
        description: "Highlighted segment of this curated list's title",
        examples: [
          'What are some good <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> Podcast to listen to?\n',
        ],
      }),
    ),
    title_original: Type.Optional(
      Type.String({
        description: "Plain text of this curated list's title",
        examples: ['What are some good Star Wars Podcast to listen to?'],
      }),
    ),
    total: Type.Optional(CuratedTotalPodcastsFieldSchema),
  },
  { ref: 'CuratedListSearchResult', description: 'When **type** is *curated*.' },
)

export type CuratedListSearchResult = Static<typeof CuratedListSearchResultSchema>

export const CuratedListSimpleSchema = Type.Object(
  {
    description: Type.Optional(CuratedDescriptionFieldSchema),
    id: Type.Optional(CuratedIdFieldSchema),
    listennotes_url: Type.Optional(CuratedLNUrlFieldSchema),
    podcasts: Type.Optional(
      Type.Array(PodcastMinimumSchema, {
        description: 'Minimum meta data of up to 5 podcasts in this curated list.',
      }),
    ),
    pub_date_ms: Type.Optional(CuratedPubDateMsFieldSchema),
    source_domain: Type.Optional(CuratedSourceDomainFieldSchema),
    source_url: Type.Optional(CuratedSourceUrlFieldSchema),
    title: Type.Optional(CuratedNameFieldSchema),
    total: Type.Optional(CuratedTotalPodcastsFieldSchema),
  },
  { ref: 'CuratedListSimple' },
)

export type CuratedListSimple = Static<typeof CuratedListSimpleSchema>

export const CustomAudioSchema = Type.Object(
  {
    audio: Type.Optional(
      Type.String({
        description: 'Audio url, which can be played directly.',
        examples: ['https://example.com/audio.mp3'],
      }),
    ),
    audio_length_sec: Type.Optional(
      Type.Integer({ description: 'Audio length in seconds.', examples: [253] }),
    ),
    image: Type.Optional(
      Type.String({
        description: 'High resolution image url of this custom audio.',
        examples: [
          'https://cdn-images-1.listennotes.com/playlist/image/6907e8ff6b6c45df94cc059753f369cc.JPEG',
        ],
      }),
    ),
    pub_date_ms: Type.Optional(
      Type.Integer({
        description:
          "Published date (in milliseconds) of this custom audio.\nFor now, it's the same as **added_at_ms** of this playlist item.\n",
        examples: [1595567028133],
      }),
    ),
    thumbnail: Type.Optional(
      Type.String({
        description: 'Low resolution image url of this custom audio.',
        examples: [
          'https://d3sv2eduhewoas.cloudfront.net/playlist/image/48477deae02649d7ab9d3f1b3966af38.JPEG',
        ],
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'Custom audio title.',
        examples: ['An awesome audio to listen.'],
      }),
    ),
  },
  {
    ref: 'CustomAudio',
    description: 'A custom audio in a playlist, which is a type of playlist item.',
  },
)

export type CustomAudio = Static<typeof CustomAudioSchema>

export const DeletePodcastResponseSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('deleted'), Type.Literal('in review')], {
      description: 'The status of this podcast deletion request.',
      examples: ['deleted'],
    }),
  },
  { ref: 'DeletePodcastResponse' },
)

export type DeletePodcastResponse = Static<typeof DeletePodcastResponseSchema>

export const DeletedItemSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({
        description: 'Why this episode or podcast is deleted?',
        examples: ['This episode is deleted from the podcast database, because...'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Episode id or podcast id.',
        examples: ['96fc400171364e32897b25d84a8ed8ec'],
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of this episode or podcast. For now, the only possible value is **deleted**.',
        examples: ['deleted'],
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'Episode title or podcast title.',
        examples: ['This is a test episode'],
      }),
    ),
  },
  {
    ref: 'DeletedItem',
    description:
      'A deleted episode or podcast.\nAn episode or a podcast could be deleted from our podcast database.\nPossible reasons: 1) Podcast producers sometimes delete their old episodes. 2) Copyright issues.\n',
  },
)

export type DeletedItem = Static<typeof DeletedItemSchema>

export const EpisodeDescriptionFieldSchema = Type.String({
  ref: 'EpisodeDescriptionField',
  description: "Html of this episode's full description",
  examples: [
    "<p>Disney chief Bob Iger shared news about Star Wars movies in 2020 and beyond, but some media outlets gave conflicting reports about it. Here's the real scoop. Punch it!</p> <p>***We’re listener supported! Go to http://Patreon.com/sw7x7 to donate to the Star Wars 7x7 podcast, and you’ll get some fabulous rewards for your pledge.*** </p> <p>Check out SW7x7.com for full Star Wars 7x7 show notes and links, and to comment on any of the content of this episode! If you like what you've heard, please leave us a rating or review on iTunes or Stitcher, which will also help more people discover this Star Wars podcast.</p> <p>Don't forget to join the Star Wars 7x7 fun on Facebook at Facebook.com/SW7x7, and follow the breaking news Twitter feed at Twitter.com/SW7x7Podcast. We're also on Pinterest and Instagram as \"SW7x7\" too, and we'd love to connect with you there!</p>\n",
  ],
})

export type EpisodeDescriptionField = Static<typeof EpisodeDescriptionFieldSchema>

export const EpisodeIdFieldSchema = Type.String({
  ref: 'EpisodeIdField',
  description:
    'Episode id, which can be used to further fetch detailed episode metadata via `GET /episodes/{id}`.',
  examples: ['4d82e50314174754a3b603912448e812'],
})

export type EpisodeIdField = Static<typeof EpisodeIdFieldSchema>

export const EpisodeImageFieldSchema = Type.String({
  ref: 'EpisodeImageField',
  description:
    "Image url for this episode.\nIf an episode doesn't have its own image, then this field would be the url of the podcast artwork image.\nIf you are using PRO/ENTERPRISE plan, then it's\na high resolution image (1400x1400). If you are using FREE plan, then it's the same as **thumbnail**,\nlow resolution image (300x300).\n",
  examples: [
    'https://cdn-images-1.listennotes.com/podcasts/exponent-ben-thompson-james-allworth-OaJSjb4xQv3.1400x1400.jpg',
  ],
})

export type EpisodeImageField = Static<typeof EpisodeImageFieldSchema>

export const LinkFieldSchema = Type.String({
  ref: 'LinkField',
  description: 'Web link of this episode.',
  examples: ['https://www.npr.org/2020/01/22/798532179/soleimanis-iran'],
})

export type LinkField = Static<typeof LinkFieldSchema>

export const EpisodeLNEditUrlFieldSchema = Type.String({
  ref: 'EpisodeLNEditUrlField',
  description:
    'Edit url of this episode where you can update the audio url if you find the audio is broken.',
  examples: ['https://www.listennotes.com/e/11b34041e804491b9704d11f283c74de/#edit'],
})

export type EpisodeLNEditUrlField = Static<typeof EpisodeLNEditUrlFieldSchema>

export const EpisodeLNUrlFieldSchema = Type.String({
  ref: 'EpisodeLNUrlField',
  description: 'The url of this episode on [ListenNotes.com](https://www.ListenNotes.com).',
  examples: ['https://www.listennotes.com/e/4d82e50314174754a3b603912448e812/'],
})

export type EpisodeLNUrlField = Static<typeof EpisodeLNUrlFieldSchema>

export const MaybeAudioInvalidFieldSchema = Type.Boolean({
  ref: 'MaybeAudioInvalidField',
  description:
    "Whether or not this episode's audio is invalid. Podcasters may delete the original audio.",
  examples: [false],
})

export type MaybeAudioInvalidField = Static<typeof MaybeAudioInvalidFieldSchema>

export const EpisodePubDateMsFieldSchema = Type.Integer({
  ref: 'EpisodePubDateMsField',
  description: 'Published date for this episode. In millisecond.',
  examples: [1474873200000],
})

export type EpisodePubDateMsField = Static<typeof EpisodePubDateMsFieldSchema>

export const EpisodeThumbnailFieldSchema = Type.String({
  ref: 'EpisodeThumbnailField',
  description:
    "Thumbnail image (300x300) url for this episode.\nIf an episode doesn't have its own image, then this field would be the url of the podcast artwork thumbnail image.\n",
  examples: [
    'https://cdn-images-1.listennotes.com/podcasts/exponent-ben-thompson-james-allworth-OaJSjb4xQv3.300x300.jpg',
  ],
})

export type EpisodeThumbnailField = Static<typeof EpisodeThumbnailFieldSchema>

export const EpisodeNameFieldSchema = Type.String({
  ref: 'EpisodeNameField',
  description: 'Episode name.',
  examples: ['Celebration Recap, Jason Fry and Christian Blauvelt Interviews – SWBW #101'],
})

export type EpisodeNameField = Static<typeof EpisodeNameFieldSchema>

export const TranscriptFieldSchema = Type.String({
  ref: 'TranscriptField',
  description:
    "The transcript of this episode, in plain text (with the newline character \\n). If there's not transcript, it is null. This field is available only in the PRO/ENTERPRISE plan.",
  examples: ['00:00:07 Welcome to this podcast...\n'],
})

export type TranscriptField = Static<typeof TranscriptFieldSchema>

export const EpisodeFullSchema = Type.Object(
  {
    audio: Type.Optional(AudioFieldSchema),
    audio_length_sec: Type.Optional(AudioLengthSecFieldSchema),
    description: Type.Optional(EpisodeDescriptionFieldSchema),
    explicit_content: Type.Optional(ExplicitFieldSchema),
    id: Type.Optional(EpisodeIdFieldSchema),
    image: Type.Optional(EpisodeImageFieldSchema),
    link: Type.Optional(LinkFieldSchema),
    listennotes_edit_url: Type.Optional(EpisodeLNEditUrlFieldSchema),
    listennotes_url: Type.Optional(EpisodeLNUrlFieldSchema),
    maybe_audio_invalid: Type.Optional(MaybeAudioInvalidFieldSchema),
    podcast: Type.Optional(PodcastSimpleSchema),
    pub_date_ms: Type.Optional(EpisodePubDateMsFieldSchema),
    thumbnail: Type.Optional(EpisodeThumbnailFieldSchema),
    title: Type.Optional(EpisodeNameFieldSchema),
    transcript: Type.Optional(TranscriptFieldSchema),
  },
  { ref: 'EpisodeFull' },
)

export type EpisodeFull = Static<typeof EpisodeFullSchema>

export const EpisodeMinimumSchema = Type.Object(
  {
    audio: Type.Optional(AudioFieldSchema),
    audio_length_sec: Type.Optional(AudioLengthSecFieldSchema),
    description: Type.Optional(EpisodeDescriptionFieldSchema),
    explicit_content: Type.Optional(ExplicitFieldSchema),
    id: Type.Optional(EpisodeIdFieldSchema),
    image: Type.Optional(ImageFieldSchema),
    link: Type.Optional(LinkFieldSchema),
    listennotes_edit_url: Type.Optional(EpisodeLNEditUrlFieldSchema),
    listennotes_url: Type.Optional(EpisodeLNUrlFieldSchema),
    maybe_audio_invalid: Type.Optional(MaybeAudioInvalidFieldSchema),
    pub_date_ms: Type.Optional(EpisodePubDateMsFieldSchema),
    thumbnail: Type.Optional(ThumbnailFieldSchema),
    title: Type.Optional(EpisodeNameFieldSchema),
  },
  { ref: 'EpisodeMinimum' },
)

export type EpisodeMinimum = Static<typeof EpisodeMinimumSchema>

export const PublisherHighlightedFieldSchema = Type.String({
  ref: 'PublisherHighlightedField',
  description: "Highlighted segment of this podcast's publisher name.",
  examples: [
    '<span class=\\"ln-search-highlight\\">Star</span> <span class=\\"ln-search-highlight\\">Wars</span> Daily, by Allen Voivod',
  ],
})

export type PublisherHighlightedField = Static<typeof PublisherHighlightedFieldSchema>

export const PublisherOriginalFieldSchema = Type.String({
  ref: 'PublisherOriginalField',
  description: "Plain text of this podcast's publisher name.",
  examples: ['Star Wars Daily, by Allen Voivod'],
})

export type PublisherOriginalField = Static<typeof PublisherOriginalFieldSchema>

export const PodcastTitleHighlightedFieldSchema = Type.String({
  ref: 'PodcastTitleHighlightedField',
  description: 'Highlighted segment of podcast name.',
  examples: [
    '<span class=\\"ln-search-highlight\\">Star</span> <span class=\\"ln-search-highlight\\">Wars</span> 7x7 | <span class=\\"ln-search-highlight\\">Star</span> <span class=\\"ln-search-highlight\\">Wars</span> News, Interviews, and More!',
  ],
})

export type PodcastTitleHighlightedField = Static<typeof PodcastTitleHighlightedFieldSchema>

export const PodcastTitleOriginalFieldSchema = Type.String({
  ref: 'PodcastTitleOriginalField',
  description: 'Plain text of podcast name.',
  examples: ['Star Wars 7x7 | Star Wars News, Interviews, and More!'],
})

export type PodcastTitleOriginalField = Static<typeof PodcastTitleOriginalFieldSchema>

export const EpisodeSearchResultSchema = Type.Object(
  {
    audio: Type.Optional(AudioFieldSchema),
    audio_length_sec: Type.Optional(AudioLengthSecFieldSchema),
    description_highlighted: Type.Optional(
      Type.String({
        description: "Highlighted segment of this episode's description",
        examples: [
          '...Go to http://Patreon.com/sw7x7 to donate to the <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> 7x7 podcast, and you\'ll get some fabulous rewards for your pledge.***  Check out SW7x7.com for full <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> 7x7 show notes and links, and to\n',
        ],
      }),
    ),
    description_original: Type.Optional(
      Type.String({
        description: "Plain text of this episode's description",
        examples: [
          "Yeah, Star Wars Celebration Orlando is 32 days away, but what's the scoop on Celebration 2018? Plus, Rebels Day is Saturday, and much more in our update. Punch it! ***We're listener supported! Go to http://Patreon.com/sw7x7 to donate to the Star Wars 7x7 podcast, and youâ€™ll get some fabulous rewards for your pledge.***  Check out SW7x7.com for full Star Wars 7x7 show notes and links, and to comment on any of the content of this episode! If you like what you've heard, please leave us a rating or review on iTunes or Stitcher, which will also help more people discover this Star Wars podcast. Don't forget to join the Star Wars 7x7 fun on Facebook at Facebook.com/SW7x7, and follow the breaking news Twitter feed at Twitter.com/SW7x7Podcast. We're also on Pinterest and Instagram as \"SW7x7\" too, and we'd love to connect with you there!\n",
        ],
      }),
    ),
    explicit_content: Type.Optional(ExplicitFieldSchema),
    id: Type.Optional(EpisodeIdFieldSchema),
    image: Type.Optional(EpisodeImageFieldSchema),
    itunes_id: Type.Optional(ITunesIdFieldSchema),
    link: Type.Optional(LinkFieldSchema),
    listennotes_url: Type.Optional(EpisodeLNUrlFieldSchema),
    podcast: Type.Optional(
      Type.Object(
        {
          genre_ids: Type.Optional(GenreIdsFieldSchema),
          id: Type.Optional(PodcastIdFieldSchema),
          image: Type.Optional(ImageFieldSchema),
          listen_score: Type.Optional(ListenScoreFieldSchema),
          listen_score_global_rank: Type.Optional(ListenScoreGlobalRankFieldSchema),
          listennotes_url: Type.Optional(PodcastLNUrlFieldSchema),
          publisher_highlighted: Type.Optional(PublisherHighlightedFieldSchema),
          publisher_original: Type.Optional(PublisherOriginalFieldSchema),
          thumbnail: Type.Optional(ThumbnailFieldSchema),
          title_highlighted: Type.Optional(PodcastTitleHighlightedFieldSchema),
          title_original: Type.Optional(PodcastTitleOriginalFieldSchema),
        },
        { description: 'The podcast that this episode belongs to.' },
      ),
    ),
    pub_date_ms: Type.Optional(EpisodePubDateMsFieldSchema),
    rss: Type.Optional(RssFieldSchema),
    thumbnail: Type.Optional(EpisodeThumbnailFieldSchema),
    title_highlighted: Type.Optional(
      Type.String({
        description: "Highlighted segment of this episode's title",
        examples: [
          '815: <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> 2020 Movie and Beyond!',
        ],
      }),
    ),
    title_original: Type.Optional(
      Type.String({
        description: "Plain text of this episode' title",
        examples: ['815: Star Wars 2020 Movie and Beyond!'],
      }),
    ),
    transcripts_highlighted: Type.Optional(
      Type.Array(
        Type.String({
          examples: [
            '00:21:27  when Disney bought the <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> franchise from George Lucas they had a plan lots of <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> movies new <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> movies every month another one was just released while I was talking\n',
          ],
        }),
        { description: 'Up to 2 highlighted segments of the audio transcript of this episode.' },
      ),
    ),
  },
  { ref: 'EpisodeSearchResult', description: 'When **type** is *episode*.' },
)

export type EpisodeSearchResult = Static<typeof EpisodeSearchResultSchema>

export const EpisodeSimpleSchema = Type.Object(
  {
    audio: Type.Optional(AudioFieldSchema),
    audio_length_sec: Type.Optional(AudioLengthSecFieldSchema),
    description: Type.Optional(EpisodeDescriptionFieldSchema),
    explicit_content: Type.Optional(ExplicitFieldSchema),
    id: Type.Optional(EpisodeIdFieldSchema),
    image: Type.Optional(EpisodeImageFieldSchema),
    link: Type.Optional(LinkFieldSchema),
    listennotes_edit_url: Type.Optional(EpisodeLNEditUrlFieldSchema),
    listennotes_url: Type.Optional(EpisodeLNUrlFieldSchema),
    maybe_audio_invalid: Type.Optional(MaybeAudioInvalidFieldSchema),
    podcast: Type.Optional(PodcastMinimumSchema),
    pub_date_ms: Type.Optional(EpisodePubDateMsFieldSchema),
    thumbnail: Type.Optional(EpisodeThumbnailFieldSchema),
    title: Type.Optional(EpisodeNameFieldSchema),
  },
  { ref: 'EpisodeSimple' },
)

export type EpisodeSimple = Static<typeof EpisodeSimpleSchema>

export const GenreSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Genre id', examples: [93] })),
    name: Type.Optional(Type.String({ description: 'Genre name.', examples: ['Business'] })),
    parent_id: Type.Optional(Type.Integer({ description: 'Parent genre id.', examples: [95] })),
  },
  { ref: 'Genre', examples: [{ id: 140, name: 'Web Design', parent_id: 127 }] },
)

export type Genre = Static<typeof GenreSchema>

export const GetCuratedPodcastsResponseSchema = Type.Object(
  {
    curated_lists: Type.Array(CuratedListSimpleSchema),
    has_next: Type.Boolean({ examples: [true] }),
    has_previous: Type.Boolean({ examples: [true] }),
    next_page_number: Type.Integer({ examples: [3] }),
    page_number: Type.Integer({ examples: [2] }),
    previous_page_number: Type.Integer({ examples: [1] }),
    total: Type.Integer({ examples: [25] }),
  },
  { ref: 'GetCuratedPodcastsResponse' },
)

export type GetCuratedPodcastsResponse = Static<typeof GetCuratedPodcastsResponseSchema>

export const GetEpisodeRecommendationsResponseSchema = Type.Object(
  { recommendations: Type.Array(EpisodeSimpleSchema) },
  { ref: 'GetEpisodeRecommendationsResponse' },
)

export type GetEpisodeRecommendationsResponse = Static<
  typeof GetEpisodeRecommendationsResponseSchema
>

export const GetEpisodesInBatchFormSchema = Type.Object(
  {
    ids: Type.String({
      description: 'Comma-separated list of episode ids.',
      examples: ['c577d55b2b2b483c969fae3ceb58e362,0f34a9099579490993eec9e8c8cebb82'],
    }),
  },
  { ref: 'GetEpisodesInBatchForm' },
)

export type GetEpisodesInBatchForm = Static<typeof GetEpisodesInBatchFormSchema>

export const GetEpisodesInBatchResponseSchema = Type.Object(
  { episodes: Type.Array(EpisodeSimpleSchema) },
  { ref: 'GetEpisodesInBatchResponse' },
)

export type GetEpisodesInBatchResponse = Static<typeof GetEpisodesInBatchResponseSchema>

export const GetGenresResponseSchema = Type.Object(
  { genres: Type.Array(GenreSchema) },
  { ref: 'GetGenresResponse' },
)

export type GetGenresResponse = Static<typeof GetGenresResponseSchema>

export const GetLanguagesResponseSchema = Type.Object(
  {
    languages: Type.Array(Type.String(), {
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
  },
  { ref: 'GetLanguagesResponse' },
)

export type GetLanguagesResponse = Static<typeof GetLanguagesResponseSchema>

export const GetPodcastRecommendationsResponseSchema = Type.Object(
  { recommendations: Type.Array(PodcastSimpleSchema) },
  { ref: 'GetPodcastRecommendationsResponse' },
)

export type GetPodcastRecommendationsResponse = Static<
  typeof GetPodcastRecommendationsResponseSchema
>

export const GetPodcastsInBatchFormSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.String({
        description: 'Comma-separated list of podcast ids.',
        examples: [
          '3302bc71139541baa46ecb27dbf6071a,68faf62be97149c280ebcc25178aa731,37589a3e121e40debe4cef3d9638932a,9cf19c590ff0484d97b18b329fed0c6a',
        ],
      }),
    ),
    itunes_ids: Type.Optional(
      Type.String({
        description: 'Comma-separated Apple Podcasts (iTunes) ids, e.g., 659155419',
        examples: ['1457514703,1386234384,659155419'],
      }),
    ),
    next_episode_pub_date: Type.Optional(
      Type.Integer({
        description:
          "For latest episodes pagination. It's the value of **next_episode_pub_date** from the response of last request. If not specified, just return latest 15 episodes.\n",
        examples: [1557394247000],
      }),
    ),
    rsses: Type.Optional(
      Type.String({
        description: 'Comma-separated rss urls.',
        examples: [
          'https://rss.art19.com/recode-decode,https://rss.art19.com/the-daily,https://www.npr.org/rss/podcast.php?id=510331,https://www.npr.org/rss/podcast.php?id=510331',
        ],
      }),
    ),
    show_latest_episodes: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Whether or not to fetch up to 15 latest episodes from these podcasts, sorted by pub_date. 1 is yes, and 0 is no.\n',
        examples: [1],
        default: 0,
      }),
    ),
    spotify_ids: Type.Optional(
      Type.String({
        description: 'Comma-separated Spotify ids, e.g., 3DDfEsKDIDrTlnPOiG4ZF4',
        examples: ['3DDfEsKDIDrTlnPOiG4ZF4,4qDNe5Gvl1XxdLinUGEXrC,23NZCM4ik6o3UYkM473Itz'],
      }),
    ),
  },
  { ref: 'GetPodcastsInBatchForm' },
)

export type GetPodcastsInBatchForm = Static<typeof GetPodcastsInBatchFormSchema>

export const GetPodcastsInBatchResponseSchema = Type.Object(
  {
    latest_episodes: Type.Optional(
      Type.Array(EpisodeSimpleSchema, {
        description:
          'Up to 10 latest episodes from these podcasts, sorted by **pub_date**. This field shows up only when **show_latest_episodes** is 1.\n',
      }),
    ),
    podcasts: Type.Array(PodcastSimpleSchema),
  },
  { ref: 'GetPodcastsInBatchResponse' },
)

export type GetPodcastsInBatchResponse = Static<typeof GetPodcastsInBatchResponseSchema>

export const GetRegionsResponseSchema = Type.Object(
  {
    regions: Type.Object(
      {},
      { examples: [{ au: 'Australia', de: 'Germany', ua: 'Ukraine', us: 'United States' }] },
    ),
  },
  { ref: 'GetRegionsResponse' },
)

export type GetRegionsResponse = Static<typeof GetRegionsResponseSchema>

export const NextEpisodePubDateFieldSchema = Type.Integer({
  ref: 'NextEpisodePubDateField',
  description:
    'Passed to the **next_episode_pub_date** parameter of `GET /podcasts/{id}` to paginate through episodes of that podcast.',
  examples: [1470667902000],
})

export type NextEpisodePubDateField = Static<typeof NextEpisodePubDateFieldSchema>

export const PlaylistDescriptionFieldSchema = Type.String({
  ref: 'PlaylistDescriptionField',
  description: 'Playlist description.',
  examples: ['A curated playlist of podcasts about podcasting.'],
})

export type PlaylistDescriptionField = Static<typeof PlaylistDescriptionFieldSchema>

export const PlaylistIdFieldSchema = Type.String({
  ref: 'PlaylistIdField',
  description:
    'A 11-character playlist id, which can be used to further fetch detailed playlist metadata via `GET /playlists/{id}`.',
  examples: ['m1pe7z60bsw'],
})

export type PlaylistIdField = Static<typeof PlaylistIdFieldSchema>

export const PlaylistImageFieldSchema = Type.String({
  ref: 'PlaylistImageField',
  description: 'High resolution image url of the playlist.',
  examples: [
    'https://cdn-images-1.listennotes.com/playlist/image/6907e8ff6b6c45df94cc059753f369cc.JPEG',
  ],
})

export type PlaylistImageField = Static<typeof PlaylistImageFieldSchema>

export const PlaylistItemSchema = Type.Object(
  {
    added_at_ms: Type.Optional(
      Type.Integer({
        description: 'Timestamp (in milliseconds) when this item is added.',
        examples: [1595567004958],
      }),
    ),
    data: Type.Optional(
      Type.Union([EpisodeSimpleSchema, PodcastSimpleSchema, CustomAudioSchema, DeletedItemSchema]),
    ),
    id: Type.Optional(Type.Integer({ description: 'Playlist item id.', examples: [23] })),
    notes: Type.Optional(
      Type.String({ description: 'Notes for this item.', examples: ['This is a good episode.'] }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('episode'), Type.Literal('custom_audio'), Type.Literal('podcast')], {
        description:
          "The type of this playlist item.\nIf a playlist is **episode_list**, then an item could be either **episode** or **custom_audio**.\nIf it's **podcast_list**, then an item can only be **podcast**.\n",
        examples: ['episode'],
      }),
    ),
  },
  { ref: 'PlaylistItem', description: 'An item in a playlist' },
)

export type PlaylistItem = Static<typeof PlaylistItemSchema>

export const PlaylistLastTimestampMsFieldSchema = Type.Integer({
  ref: 'PlaylistLastTimestampMsField',
  description:
    'Passed to the **last_timestamp_ms** parameter of `GET /playlists/{id}` to paginate through items of that playlist.\n',
  examples: [1595641092907],
})

export type PlaylistLastTimestampMsField = Static<typeof PlaylistLastTimestampMsFieldSchema>

export const PlaylistListennotesUrlFieldSchema = Type.String({
  ref: 'PlaylistListennotesUrlField',
  description: 'The url of this playlist on ListenNotes.com.',
  examples: [
    'https://www.listennotes.com/listen/podcasts-about-podcasting-m1pe7z60bsw/?display=episode',
  ],
})

export type PlaylistListennotesUrlField = Static<typeof PlaylistListennotesUrlFieldSchema>

export const PlaylistNameFieldSchema = Type.String({
  ref: 'PlaylistNameField',
  description: 'Playlist name.',
  examples: ['My podcast playlist'],
})

export type PlaylistNameField = Static<typeof PlaylistNameFieldSchema>

export const PlaylistThumbnailFieldSchema = Type.String({
  ref: 'PlaylistThumbnailField',
  description: 'Low resolution image url of the playlist.',
  examples: [
    'https://d3sv2eduhewoas.cloudfront.net/playlist/image/48477deae02649d7ab9d3f1b3966af38.JPEG',
  ],
})

export type PlaylistThumbnailField = Static<typeof PlaylistThumbnailFieldSchema>

export const PlaylistVisibilityFieldSchema = Type.Union(
  [Type.Literal('public'), Type.Literal('unlisted'), Type.Literal('private')],
  {
    ref: 'PlaylistVisibilityField',
    description: 'Visibility of this playlist.',
    examples: ['public'],
  },
)

export type PlaylistVisibilityField = Static<typeof PlaylistVisibilityFieldSchema>

export const PlaylistResponseSchema = Type.Object(
  {
    description: Type.Optional(PlaylistDescriptionFieldSchema),
    id: Type.Optional(PlaylistIdFieldSchema),
    image: Type.Optional(PlaylistImageFieldSchema),
    items: Type.Optional(
      Type.Array(PlaylistItemSchema, { description: 'A list of playlist items.' }),
    ),
    last_timestamp_ms: Type.Optional(PlaylistLastTimestampMsFieldSchema),
    listennotes_url: Type.Optional(PlaylistListennotesUrlFieldSchema),
    name: Type.Optional(PlaylistNameFieldSchema),
    thumbnail: Type.Optional(PlaylistThumbnailFieldSchema),
    total: Type.Optional(
      Type.Integer({ description: 'Total number of items in this playlist.', examples: [325] }),
    ),
    total_audio_length_sec: Type.Optional(
      Type.Integer({
        description:
          'Total audio length of all episodes in this playlist, in seconds. It will have a valid value only when type is **episode_list**. In other words, it will be 0 if type is **podcast_list**.',
        examples: [234567],
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('episode_list'), Type.Literal('podcast_list')], {
        description:
          'The type of this playlist, which should be either **episode_list** or **podcast_list**.\n',
        examples: ['episode_list'],
      }),
    ),
    visibility: Type.Optional(PlaylistVisibilityFieldSchema),
  },
  { ref: 'PlaylistResponse' },
)

export type PlaylistResponse = Static<typeof PlaylistResponseSchema>

export const PlaylistsResponseSchema = Type.Object(
  {
    has_next: Type.Optional(Type.Boolean({ examples: [true] })),
    has_previous: Type.Optional(Type.Boolean({ examples: [true] })),
    next_page_number: Type.Optional(Type.Integer({ examples: [3] })),
    page_number: Type.Optional(Type.Integer({ examples: [2] })),
    playlists: Type.Optional(
      Type.Array(
        Type.Object(
          {
            description: Type.Optional(PlaylistDescriptionFieldSchema),
            episode_count: Type.Optional(
              Type.Integer({
                description: 'The number of episodes (including custom audio) in this playlist.',
                examples: [23],
              }),
            ),
            id: Type.Optional(PlaylistIdFieldSchema),
            image: Type.Optional(PlaylistImageFieldSchema),
            last_timestamp_ms: Type.Optional(PlaylistLastTimestampMsFieldSchema),
            listennotes_url: Type.Optional(PlaylistListennotesUrlFieldSchema),
            name: Type.Optional(PlaylistNameFieldSchema),
            podcast_count: Type.Optional(
              Type.Integer({
                description: 'The number of podcasts in this playlist.',
                examples: [10],
              }),
            ),
            thumbnail: Type.Optional(PlaylistThumbnailFieldSchema),
            total_audio_length_sec: Type.Optional(
              Type.Integer({
                description: 'Total audio length of all episodes in this playlist, in seconds.',
                examples: [234567],
              }),
            ),
            visibility: Type.Optional(PlaylistVisibilityFieldSchema),
          },
          { description: 'A playlist' },
        ),
      ),
    ),
    previous_page_number: Type.Optional(Type.Integer({ examples: [1] })),
    total: Type.Optional(Type.Integer({ examples: [325] })),
  },
  { ref: 'PlaylistsResponse' },
)

export type PlaylistsResponse = Static<typeof PlaylistsResponseSchema>

export const PodcastAudienceResponseSchema = Type.Object(
  {
    by_regions: Type.Optional(
      Type.Array(
        Type.Object({
          ratio: Type.Optional(
            Type.String({
              description: 'percentage of audience from this specific region',
              examples: ['20.22%'],
            }),
          ),
          region: Type.Optional(
            Type.String({ description: '2-letter country code of a region.', examples: ['us'] }),
          ),
        }),
      ),
    ),
  },
  { ref: 'PodcastAudienceResponse' },
)

export type PodcastAudienceResponse = Static<typeof PodcastAudienceResponseSchema>

export const PodcastFullSchema = Type.Object(
  {
    audio_length_sec: Type.Optional(AvgAudioLengthSecFieldSchema),
    country: Type.Optional(CountryFieldSchema),
    description: Type.Optional(PodcastDescriptionFieldSchema),
    earliest_pub_date_ms: Type.Optional(EarliestPubDateMsFieldSchema),
    email: Type.Optional(EmailFieldSchema),
    episodes: Type.Optional(Type.Array(EpisodeMinimumSchema)),
    explicit_content: Type.Optional(ExplicitFieldSchema),
    extra: Type.Optional(PodcastExtraFieldSchema),
    genre_ids: Type.Optional(GenreIdsFieldSchema),
    id: Type.Optional(PodcastIdFieldSchema),
    image: Type.Optional(ImageFieldSchema),
    is_claimed: Type.Optional(IsClaimedFieldSchema),
    itunes_id: Type.Optional(ITunesIdFieldSchema),
    language: Type.Optional(LanguageFieldSchema),
    latest_episode_id: Type.Optional(LatestEpisodeIdFieldSchema),
    latest_pub_date_ms: Type.Optional(LatestPubDateMsFieldSchema),
    listen_score: Type.Optional(ListenScoreFieldSchema),
    listen_score_global_rank: Type.Optional(ListenScoreGlobalRankFieldSchema),
    listennotes_url: Type.Optional(PodcastLNUrlFieldSchema),
    looking_for: Type.Optional(PodcastLookingForFieldSchema),
    next_episode_pub_date: Type.Optional(NextEpisodePubDateFieldSchema),
    publisher: Type.Optional(PublisherFieldSchema),
    rss: Type.Optional(RssFieldSchema),
    thumbnail: Type.Optional(ThumbnailFieldSchema),
    title: Type.Optional(PodcastNameFieldSchema),
    total_episodes: Type.Optional(TotalEpisodesFieldSchema),
    type: Type.Optional(PodcastTypeFieldSchema),
    update_frequency_hours: Type.Optional(UpdateFrequencyHoursFieldSchema),
    website: Type.Optional(WebsiteFieldSchema),
  },
  { ref: 'PodcastFull' },
)

export type PodcastFull = Static<typeof PodcastFullSchema>

export const PodcastMinimumRssSchema = Type.Object(
  {
    id: Type.Optional(PodcastIdFieldSchema),
    image: Type.Optional(ImageFieldSchema),
    listennotes_url: Type.Optional(PodcastLNUrlFieldSchema),
    publisher: Type.Optional(PublisherFieldSchema),
    rss: Type.Optional(RssFieldSchema),
    thumbnail: Type.Optional(ThumbnailFieldSchema),
    title: Type.Optional(PodcastNameFieldSchema),
  },
  { ref: 'PodcastMinimumRss' },
)

export type PodcastMinimumRss = Static<typeof PodcastMinimumRssSchema>

export const PodcastSearchResultSchema = Type.Object(
  {
    audio_length_sec: Type.Optional(AvgAudioLengthSecFieldSchema),
    description_highlighted: Type.Optional(
      Type.String({
        description: 'Highlighted segment of podcast description',
        examples: [
          '...Join host Allen Voivod for <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> news, history, interviews, trivia, and deep dives into the <span class="ln-search-highlight">Star</span> <span class="ln-search-highlight">Wars</span> story as told in movies, books, comics, games, cartoons, and more.\n',
        ],
      }),
    ),
    description_original: Type.Optional(
      Type.String({
        description: 'Plain text of podcast description',
        examples: [
          "The Star Wars 7x7 Podcast is Rebel-rousing fun for everyday Jedi, between 7 and 14 minutes a day, 7 days a week. Join host Allen Voivod for Star Wars news, history, interviews, trivia, and deep dives into the Star Wars story as told in movies, books, comics, games, cartoons, and more. Subscribe now for your daily dose of Star Wars joy. It's destiny unleashed! #SW7x7\n",
        ],
      }),
    ),
    earliest_pub_date_ms: Type.Optional(EarliestPubDateMsFieldSchema),
    email: Type.Optional(EmailFieldSchema),
    explicit_content: Type.Optional(ExplicitFieldSchema),
    genre_ids: Type.Optional(GenreIdsFieldSchema),
    id: Type.Optional(PodcastIdFieldSchema),
    image: Type.Optional(ImageFieldSchema),
    itunes_id: Type.Optional(ITunesIdFieldSchema),
    latest_episode_id: Type.Optional(LatestEpisodeIdFieldSchema),
    latest_pub_date_ms: Type.Optional(LatestPubDateMsFieldSchema),
    listen_score: Type.Optional(ListenScoreFieldSchema),
    listen_score_global_rank: Type.Optional(ListenScoreGlobalRankFieldSchema),
    listennotes_url: Type.Optional(PodcastLNUrlFieldSchema),
    publisher_highlighted: Type.Optional(PublisherHighlightedFieldSchema),
    publisher_original: Type.Optional(PublisherOriginalFieldSchema),
    rss: Type.Optional(RssFieldSchema),
    thumbnail: Type.Optional(ThumbnailFieldSchema),
    title_highlighted: Type.Optional(PodcastTitleHighlightedFieldSchema),
    title_original: Type.Optional(PodcastTitleOriginalFieldSchema),
    total_episodes: Type.Optional(TotalEpisodesFieldSchema),
    update_frequency_hours: Type.Optional(UpdateFrequencyHoursFieldSchema),
    website: Type.Optional(WebsiteFieldSchema),
  },
  { ref: 'PodcastSearchResult', description: 'When **type** is *podcast*.' },
)

export type PodcastSearchResult = Static<typeof PodcastSearchResultSchema>

export const PodcastTypeaheadResultSchema = Type.Object(
  {
    explicit_content: Type.Optional(ExplicitFieldSchema),
    id: Type.Optional(PodcastIdFieldSchema),
    image: Type.Optional(ImageFieldSchema),
    publisher_highlighted: Type.Optional(PublisherHighlightedFieldSchema),
    publisher_original: Type.Optional(PublisherOriginalFieldSchema),
    thumbnail: Type.Optional(ThumbnailFieldSchema),
    title_highlighted: Type.Optional(PodcastTitleHighlightedFieldSchema),
    title_original: Type.Optional(PodcastTitleOriginalFieldSchema),
  },
  { ref: 'PodcastTypeaheadResult' },
)

export type PodcastTypeaheadResult = Static<typeof PodcastTypeaheadResultSchema>

export const RelatedSearchesResponseSchema = Type.Object(
  {
    terms: Type.Array(Type.String(), {
      description: 'Related search terms',
      examples: [['evergrande stock', 'evergrande china', 'evergrande group', 'evergrande news']],
    }),
  },
  { ref: 'RelatedSearchesResponse' },
)

export type RelatedSearchesResponse = Static<typeof RelatedSearchesResponseSchema>

export const SearchResponseSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({ description: 'The number of search results in this page.', examples: [10] }),
    ),
    next_offset: Type.Optional(
      Type.Integer({
        description:
          'Pass this value to the **offset** parameter to do pagination of search results.',
        examples: [10],
      }),
    ),
    results: Type.Optional(
      Type.Array(
        Type.Union([
          EpisodeSearchResultSchema,
          PodcastSearchResultSchema,
          CuratedListSearchResultSchema,
        ]),
        { description: 'A list of search results.' },
      ),
    ),
    took: Type.Optional(
      Type.Number({
        description: 'The time it took to fetch these search results. In seconds.',
        examples: [0.093],
      }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The total number of search results.', examples: [1989] }),
    ),
  },
  { ref: 'SearchResponse' },
)

export type SearchResponse = Static<typeof SearchResponseSchema>

export const SpellCheckResponseSchema = Type.Object(
  {
    corrected_text_html: Type.String({
      description:
        'The corrected text for the entire search term (multiple words/tokens), where misspelled tokens are replaced with the correct texts and html tags <b><i>',
      examples: ['<b><i>evergrande</i></b> stock'],
    }),
    tokens: Type.Array(
      Type.Object({
        offset: Type.Optional(
          Type.Integer({
            description:
              'The zero-based offset from the beginning of the text query string to the word that is misspelled',
            examples: [5],
          }),
        ),
        suggestion: Type.Optional(
          Type.String({
            description: 'A word that corrects the spelling error',
            examples: ['evergrande'],
          }),
        ),
        token: Type.Optional(
          Type.String({ description: 'The misspelled word', examples: ['evergrand'] }),
        ),
      }),
      { description: 'The word in the text query string that is not spelled correctly' },
    ),
  },
  { ref: 'SpellCheckResponse' },
)

export type SpellCheckResponse = Static<typeof SpellCheckResponseSchema>

export const SubmitPodcastFormSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description:
          "A valid email address. If **email** is specified, then we'll notify this email address once the podcast is accepted.",
        examples: ['hello@example.com'],
      }),
    ),
    rss: Type.String({
      description: 'A valid podcast rss url.',
      examples: ['https://feeds.megaphone.fm/committed'],
    }),
  },
  { ref: 'SubmitPodcastForm' },
)

export type SubmitPodcastForm = Static<typeof SubmitPodcastFormSchema>

export const SubmitPodcastResponseSchema = Type.Object(
  {
    podcast: PodcastMinimumSchema,
    status: Type.Union(
      [Type.Literal('found'), Type.Literal('in review'), Type.Literal('rejected')],
      { description: 'The status of this submission.', examples: ['found'] },
    ),
  },
  { ref: 'SubmitPodcastResponse' },
)

export type SubmitPodcastResponse = Static<typeof SubmitPodcastResponseSchema>

export const TrendingSearchesResponseSchema = Type.Object(
  {
    terms: Type.Array(Type.String(), {
      description: 'Trending search terms',
      examples: [['Taliban', 'Andrew Cuomo', 'john McAfee']],
    }),
  },
  { ref: 'TrendingSearchesResponse' },
)

export type TrendingSearchesResponse = Static<typeof TrendingSearchesResponseSchema>

export const TypeaheadResponseSchema = Type.Object(
  {
    genres: Type.Optional(
      Type.Array(GenreSchema, {
        description: "Genre suggestions. It'll show up when the **show_genres** parameter is *1*.",
      }),
    ),
    podcasts: Type.Optional(
      Type.Array(PodcastTypeaheadResultSchema, {
        description:
          "Podcast suggestions. It'll show up when the **show_podcasts** parameter is 1.",
      }),
    ),
    terms: Type.Array(Type.String(), {
      description: 'Search term suggestions.',
      examples: [['startup sales', 'startup', 'startups', 'star wars']],
    }),
  },
  { ref: 'TypeaheadResponse' },
)

export type TypeaheadResponse = Static<typeof TypeaheadResponseSchema>

export const ApiKeyParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const GenreIdParamParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: [93] })),
)
export const QueryParamParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['star wars'] })),
)
export const SafeModeParamParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [0], default: 0 })),
  ),
)

export const XListenAPIFreeQuotaHeaderSchema = resolver(
  toStandardSchemaV1(Type.Integer({ examples: [25000] })),
)
export const XListenAPINextBillingDateHeaderSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'date-time', examples: ['2020-04-26T17:27:33.110641+00:00'] }),
  ),
)
export const XListenAPIUsageHeaderSchema = resolver(
  toStandardSchemaV1(Type.Integer({ examples: [19231] })),
)
export const XListenAPILatencySecondsHeaderSchema = resolver(
  toStandardSchemaV1(Type.Number({ examples: [0.056] })),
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
