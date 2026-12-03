import { t } from 'elysia'

export const AuthorIdSchema = t.String({
  format: 'uuid',
  example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
  description: 'The ID of the author.',
})

export const AuthorAsinSchema = t.Union([
  t.String({
    example: 'B000APZOQA',
    description:
      'The Audible identifier (ASIN) of the author. Will be null if unknown. Not the Amazon identifier.',
  }),
  t.Null(),
])

export const AuthorNameSchema = t.String({
  example: 'Terry Goodkind',
  description: 'The name of the author.',
})

export const AuthorDescriptionSchema = t.Union([
  t.String({ example: 'Terry Goodkind is a', description: 'The new description of the author.' }),
  t.Null(),
])

export const AuthorImagePathSchema = t.Union([
  t.String({
    example: '/metadata/authors/aut_z3leimgybl7uf3y4ab.jpg',
    description:
      'The absolute path for the author image. This will be in the `metadata/` directory. Will be null if there is no image.',
  }),
  t.Null(),
])

export const AddedAtSchema = t.Integer({
  maximum: 9007199254740991,
  example: 1633522963509,
  description: 'The time (in ms since POSIX epoch) when added to the server.',
})

export const UpdatedAtSchema = t.Integer({
  maximum: 9007199254740991,
  example: 1633522963509,
  description: 'The time (in ms since POSIX epoch) when last updated.',
})

export const LibraryItemIdSchema = t.String({
  format: 'uuid',
  example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
  description: 'The ID of library items after 2.3.0.',
})

export const OldLibraryItemIdSchema = t.Union([
  t.String({
    example: 'li_o78uaoeuh78h6aoeif',
    description: 'The ID of library items on server version 2.2.23 and before.',
  }),
  t.Null(),
])

export const InodeSchema = t.String({
  example: '649644248522215260',
  description: 'The inode of the item in the file system.',
})

export const LibraryIdSchema = t.String({
  format: 'uuid',
  example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
  description: 'The ID of the library.',
})

export const FolderIdSchema = t.String({
  format: 'uuid',
  example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
  description: 'The ID of the folder.',
})

export const MediaTypeSchema = t.UnionEnum(['book', 'podcast'], {
  description: 'The type of media, will be book or podcast.',
  default: undefined,
})

export const LibraryItemBaseSchema = t.Object(
  {
    id: t.Optional(LibraryItemIdSchema),
    oldLibraryItemId: t.Optional(OldLibraryItemIdSchema),
    ino: t.Optional(InodeSchema),
    libraryId: t.Optional(LibraryIdSchema),
    folderId: t.Optional(FolderIdSchema),
    path: t.Optional(t.String({ description: 'The path of the library item on the server.' })),
    relPath: t.Optional(
      t.String({ description: 'The path, relative to the library folder, of the library item.' }),
    ),
    isFile: t.Optional(
      t.Boolean({
        description: 'Whether the library item is a single file in the root of the library folder.',
      }),
    ),
    mtimeMs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The time (in ms since POSIX epoch) when the library item was last modified on disk.',
      }),
    ),
    ctimeMs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The time (in ms since POSIX epoch) when the library item status was changed on disk.',
      }),
    ),
    birthtimeMs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The time (in ms since POSIX epoch) when the library item was created on disk. Will be 0 if unknown.',
      }),
    ),
    addedAt: t.Optional(AddedAtSchema),
    updatedAt: t.Optional(UpdatedAtSchema),
    isMissing: t.Optional(
      t.Boolean({ description: 'Whether the library item was scanned and no longer exists.' }),
    ),
    isInvalid: t.Optional(
      t.Boolean({
        description: 'Whether the library item was scanned and no longer has media files.',
      }),
    ),
    mediaType: t.Optional(MediaTypeSchema),
  },
  { description: 'Base library item schema' },
)

export const BookMetadataBaseSchema = t.Object(
  {
    title: t.Optional(
      t.Union([
        t.String({
          example: 'Wizards First Rule',
          description: 'The title of the book. Will be null if unknown.',
        }),
        t.Null(),
      ]),
    ),
    subtitle: t.Optional(
      t.Union([
        t.String({
          description: 'The subtitle of the book. Will be null if there is no subtitle.',
        }),
        t.Null(),
      ]),
    ),
    genres: t.Optional(
      t.Array(t.String(), {
        example: ['Fantasy', 'Sci-Fi', 'Nonfiction: History'],
        description: 'The genres of the book.',
      }),
    ),
    publishedYear: t.Optional(
      t.Union([
        t.String({
          example: '2008',
          description: 'The year the book was published. Will be null if unknown.',
        }),
        t.Null(),
      ]),
    ),
    publishedDate: t.Optional(
      t.Union([
        t.String({ description: 'The date the book was published. Will be null if unknown.' }),
        t.Null(),
      ]),
    ),
    publisher: t.Optional(
      t.Union([
        t.String({
          example: 'Brilliance Audio',
          description: 'The publisher of the book. Will be null if unknown.',
        }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example:
            "The masterpiece that started Terry Goodkind's New York Times bestselling epic Sword of Truth In the aftermath of the brutal murder of his father, a mysterious woman, Kahlan Amnell, appears in Richard Cypher's forest sanctuary seeking help...and more. His world, his very beliefs, are shattered when ancient debts come due with thundering violence. In a dark age it takes courage to live, and more than mere courage to challenge those who hold dominion, Richard and Kahlan must take up that challenge or become the next victims. Beyond awaits a bewitching land where even the best of their hearts could betray them. Yet, Richard fears nothing so much as what secrets his sword might reveal about his own soul. Falling in love would destroy them - for reasons Richard can't imagine and Kahlan dare not say. In their darkest hour, hunted relentlessly, tormented by treachery and loss, Kahlan calls upon Richard to reach beyond his sword - to invoke within himself something more noble. Neither knows that the rules of battle have just changed...or that their time has run out. Wizard's First Rule is the beginning. One book. One Rule. Witness the birth of a legend.",
          description: 'A description for the book. Will be null if empty.',
        }),
        t.Null(),
      ]),
    ),
    isbn: t.Optional(
      t.Union([
        t.String({ description: 'The ISBN of the book. Will be null if unknown.' }),
        t.Null(),
      ]),
    ),
    asin: t.Optional(
      t.Union([
        t.String({
          example: 'B002V0QK4C',
          description: 'The ASIN of the book. Will be null if unknown.',
        }),
        t.Null(),
      ]),
    ),
    language: t.Optional(
      t.Union([
        t.String({ description: 'The language of the book. Will be null if unknown.' }),
        t.Null(),
      ]),
    ),
    explicit: t.Optional(
      t.Boolean({ example: false, description: 'Whether the book has been marked as explicit.' }),
    ),
  },
  {
    description:
      'The base book metadata object for minified, normal, and extended schemas to inherit from.',
  },
)

export const BookMetadataMinifiedSchema = t.Intersect(
  [
    BookMetadataBaseSchema,
    t.Object({
      titleIgnorePrefix: t.Optional(
        t.String({ description: 'The title of the book with any prefix moved to the end.' }),
      ),
      authorName: t.Optional(
        t.String({ example: 'Terry Goodkind', description: "The name of the book's author(s)." }),
      ),
      authorNameLF: t.Optional(
        t.String({
          example: 'Goodkind, Terry',
          description: "The name of the book's author(s) with last names first.",
        }),
      ),
      narratorName: t.Optional(
        t.String({
          example: 'Sam Tsoutsouvas',
          description: "The name of the audiobook's narrator(s).",
        }),
      ),
      seriesName: t.Optional(
        t.String({ example: 'Sword of Truth', description: "The name of the book's series." }),
      ),
    }),
  ],
  { description: 'The minified metadata for a book in the database.' },
)

export const BookCoverPathSchema = t.Union([
  t.String({
    example: '/audiobooks/Terry Goodkind/Sword of Truth/Wizards First Rule/cover.jpg',
    description:
      'The absolute path on the server of the cover file. Will be null if there is no cover.',
  }),
  t.Null(),
])

export const TagsSchema = t.Array(t.String(), {
  example: ['To Be Read', 'Genre: Nonfiction'],
  description: 'Tags applied to items.',
})

export const DurationSecSchema = t.Number({
  example: 33854.905,
  description: 'The total length (in seconds) of the item or file.',
})

export const SizeSchema = t.Integer({
  maximum: 9007199254740991,
  example: 268824228,
  description: 'The total size (in bytes) of the item or file.',
})

export const BookMinifiedSchema = t.Object(
  {
    metadata: t.Optional(BookMetadataMinifiedSchema),
    coverPath: t.Optional(BookCoverPathSchema),
    tags: t.Optional(TagsSchema),
    numTracks: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: "The number of tracks the book's audio files have.",
      }),
    ),
    numAudioFiles: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The number of audio files the book has.',
      }),
    ),
    numChapters: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The number of chapters the book has.',
      }),
    ),
    numMissingParts: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'The total number of missing parts the book has.',
      }),
    ),
    numInvalidAudioFiles: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'The number of invalid audio files the book has.',
      }),
    ),
    duration: t.Optional(DurationSecSchema),
    size: t.Optional(SizeSchema),
    ebookFormat: t.Optional(
      t.Union([
        t.String({
          description: 'The format of ebook of the book. Will be null if the book is an audiobook.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      "Minified book schema. Does not depend on `bookBase` because there's pretty much no overlap.",
  },
)

export const MediaMinifiedSchema = BookMinifiedSchema

export const LibraryItemMinifiedSchema = t.Intersect(
  [LibraryItemBaseSchema, t.Object({ media: t.Optional(MediaMinifiedSchema) })],
  { description: 'A single item on the server, like a book or podcast. Minified media format.' },
)

export const SeriesIdSchema = t.String({
  format: 'uuid',
  example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
  description: 'The ID of the series.',
})

export const SeriesNameSchema = t.String({
  example: 'Sword of Truth',
  description: 'The name of the series.',
})

export const AuthorSeriesSchema = t.Object(
  {
    id: t.Optional(SeriesIdSchema),
    name: t.Optional(SeriesNameSchema),
    items: t.Optional(
      t.Array(LibraryItemMinifiedSchema, {
        description:
          "The items in the series. Each library item's media's metadata will have a `series` attribute, a `Series Sequence`, which is the matching series.",
      }),
    ),
  },
  { description: 'Series and the included library items that an author has written.' },
)

export const AuthorSchema = t.Object(
  {
    id: t.Optional(AuthorIdSchema),
    asin: t.Optional(AuthorAsinSchema),
    name: t.Optional(AuthorNameSchema),
    description: t.Optional(AuthorDescriptionSchema),
    imagePath: t.Optional(AuthorImagePathSchema),
    addedAt: t.Optional(AddedAtSchema),
    updatedAt: t.Optional(UpdatedAtSchema),
    libraryItems: t.Optional(
      t.Array(LibraryItemMinifiedSchema, { description: 'The items associated with the author' }),
    ),
    series: t.Optional(
      t.Array(AuthorSeriesSchema, { description: 'The series associated with the author' }),
    ),
  },
  {
    description:
      'An author object which includes a description and image path. The library items and series associated with the author are optionally included.',
  },
)

export const AuthorUpdatedSchema = t.Union([
  t.Boolean({
    description:
      'Whether the author was updated without errors. Will not exist if author was merged.',
  }),
  t.Null(),
])

export const AuthorMergedSchema = t.Union([
  t.Boolean({
    description:
      'Whether the author was merged with another author. Will not exist if author was updated.',
  }),
  t.Null(),
])

export const ImageWidthSchema = t.Integer({
  maximum: 9007199254740991,
  example: 400,
  description: 'The requested width of image in pixels.',
  default: 400,
})

export const ImageHeightSchema = t.Union([
  t.Integer({
    maximum: 9007199254740991,
    example: 600,
    description:
      'The requested height of image in pixels. If `null`, the height is scaled to maintain aspect ratio based on the requested width.',
    default: null,
  }),
  t.Null(),
])

export const ImageFormatSchema = t.String({
  example: 'webp',
  description: 'The requested output format.',
  default: 'jpeg',
})

export const ImageRawSchema = t.Boolean({
  description: 'Return the raw image without scaling if true.',
  default: false,
})

export const ImageUrlSchema = t.String({
  format: 'uri',
  example:
    'https://images-na.ssl-images-amazon.com/images/I/51NoQTm33OL.__01_SX120_CR0,0,120,120__.jpg',
  description: 'The URL of the image to add to the server',
})

export const AuthorSearchNameSchema = t.String({
  example: 'Terry Goodkind',
  description: 'The name of the author to use for searching.',
})

export const RegionSchema = t.String({
  example: 'us',
  description: 'The region used to search.',
  default: 'us',
})

export const EreaderNameSchema = t.String({ description: 'The name of the e-reader device.' })

export const EreaderDeviceObjectSchema = t.Object(
  {
    name: EreaderNameSchema,
    email: t.String({ description: 'The email address associated with the e-reader device.' }),
    availabilityOption: t.UnionEnum(['adminOrUp', 'userOrUp', 'guestOrUp', 'specificUsers'], {
      description: 'The availability option for the device.',
      default: undefined,
    }),
    users: t.Optional(
      t.Array(t.String(), { description: 'List of specific users allowed to access the device.' }),
    ),
  },
  { description: 'An e-reader device configured to receive EPUB through e-mail.' },
)

export const EmailSettingsSchema = t.Object(
  {
    id: t.String({
      example: 'email-settings',
      description:
        'The unique identifier for the email settings. Currently this is always `email-settings`',
    }),
    host: t.Optional(t.Union([t.String({ description: 'The SMTP host address.' }), t.Null()])),
    port: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 465,
      description: 'The port number for the SMTP server.',
    }),
    secure: t.Boolean({
      example: true,
      description: 'Indicates if the connection should use SSL/TLS.',
    }),
    rejectUnauthorized: t.Optional(
      t.Boolean({
        example: true,
        description: 'Indicates if unauthorized SSL/TLS certificates should be rejected.',
      }),
    ),
    user: t.Optional(
      t.Union([t.String({ description: 'The username for SMTP authentication.' }), t.Null()]),
    ),
    pass: t.Optional(
      t.Union([t.String({ description: 'The password for SMTP authentication.' }), t.Null()]),
    ),
    testAddress: t.Optional(
      t.Union([
        t.String({ description: 'The test email address used for sending test emails.' }),
        t.Null(),
      ]),
    ),
    fromAddress: t.Optional(
      t.Union([
        t.String({ description: 'The default "from" email address for outgoing emails.' }),
        t.Null(),
      ]),
    ),
    ereaderDevices: t.Array(EreaderDeviceObjectSchema, {
      description: 'List of configured e-reader devices.',
    }),
  },
  {
    description:
      'The email settings configuration for the server. This includes the credentials to send e-books and an array of e-reader devices.',
  },
)

export const LibraryNameSchema = t.String({
  example: 'My Audiobooks',
  description: 'The name of the library.',
})

export const FolderSchema = t.Object(
  {
    id: t.Optional(FolderIdSchema),
    fullPath: t.Optional(
      t.String({
        example: '/podcasts',
        description: 'The path on the server for the folder. (Read Only)',
      }),
    ),
    libraryId: t.Optional(LibraryIdSchema),
    addedAt: t.Optional(AddedAtSchema),
  },
  { description: 'Folder used in library' },
)

export const LibrarySettingsSchema = t.Object(
  {
    coverAspectRatio: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'Whether the library should use square book covers. Must be 0 (for false) or 1 (for true).',
      }),
    ),
    disableWatcher: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether to disable the folder watcher for the library.',
      }),
    ),
    skipMatchingMediaWithAsin: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether to skip matching books that already have an ASIN.',
      }),
    ),
    skipMatchingMediaWithIsbn: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether to skip matching books that already have an ISBN.',
      }),
    ),
    autoScanCronExpression: t.Optional(
      t.Union([
        t.String({
          example: '0 0 0 * * *',
          description:
            'The cron expression for when to automatically scan the library folders. If null, automatic scanning will be disabled.',
        }),
        t.Null(),
      ]),
    ),
    audiobooksOnly: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the library should ignore ebook files and only allow ebook files to be supplementary.',
      }),
    ),
    hideSingleBookSeries: t.Optional(
      t.Boolean({ example: false, description: 'Whether to hide series with only one book.' }),
    ),
    onlyShowLaterBooksInContinueSeries: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether to only show books in a series after the highest series sequence.',
      }),
    ),
    metadataPrecedence: t.Optional(
      t.Array(t.String(), {
        example: [
          'folderStructure',
          'audioMetatags',
          'nfoFile',
          'txtFiles',
          'opfFile',
          'absMetadata',
        ],
        description:
          'The precedence of metadata sources. See Metadata Providers for a list of possible providers.',
      }),
    ),
    podcastSearchRegion: t.Optional(
      t.String({ example: 'us', description: 'The region to use when searching for podcasts.' }),
    ),
  },
  { description: 'The settings for the library.' },
)

export const CreatedAtSchema = t.Integer({
  maximum: 9007199254740991,
  example: 1633522963509,
  description: 'The time (in ms since POSIX epoch) when was created.',
})

export const LibrarySchema = t.Object(
  {
    id: t.Optional(LibraryIdSchema),
    name: t.Optional(LibraryNameSchema),
    folders: t.Optional(
      t.Array(FolderSchema, { description: 'The folders that belong to the library.' }),
    ),
    displayOrder: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'Display position of the library in the list of libraries. Must be >= 1.',
      }),
    ),
    icon: t.Optional(
      t.String({
        example: 'audiobookshelf',
        description:
          'The selected icon for the library. See Library Icons for a list of possible icons.',
      }),
    ),
    mediaType: t.Optional(
      t.String({
        example: 'book',
        description:
          'The type of media that the library contains. Will be `book` or `podcast`. (Read Only)',
      }),
    ),
    provider: t.Optional(
      t.String({
        example: 'audible',
        description:
          'Preferred metadata provider for the library. See Metadata Providers for a list of possible providers.',
      }),
    ),
    settings: t.Optional(LibrarySettingsSchema),
    createdAt: t.Optional(CreatedAtSchema),
    lastUpdate: t.Optional(UpdatedAtSchema),
  },
  { description: 'A library object which includes either books or podcasts.' },
)

export const LibraryFoldersSchema = t.Array(FolderSchema, {
  description: 'The folders of the library. Only specify the fullPath.',
})

export const LibraryDisplayOrderSchema = t.Integer({
  minimum: 1,
  maximum: 9007199254740991,
  example: 1,
  description: 'The display order of the library. Must be >= 1.',
})

export const LibraryIconSchema = t.String({
  example: 'audiobookshelf',
  description: 'The icon of the library. See Library Icons for a list of possible icons.',
})

export const LibraryMediaTypeSchema = t.String({
  example: 'book',
  description: 'The type of media that the library contains. Must be `book` or `podcast`.',
})

export const LibraryProviderSchema = t.String({
  example: 'audible',
  description:
    'Preferred metadata provider for the library. See Metadata Providers for a list of possible providers.',
})

export const AuthorExpandedSchema = t.Intersect(
  [
    AuthorSchema,
    t.Object({
      numBooks: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'The number of books associated with the author in the library.',
        }),
      ),
    }),
  ],
  { description: 'The author schema with the total number of books in the library.' },
)

export const TotalSchema = t.Integer({
  maximum: 9007199254740991,
  example: 100,
  description: 'The total number of items in the response.',
})

export const LimitSchema = t.Integer({
  maximum: 9007199254740991,
  example: 10,
  description: 'The number of items to return. If 0, no items are returned.',
  default: 0,
})

export const PageSchema = t.Integer({
  maximum: 9007199254740991,
  example: 1,
  description:
    'The page number (zero indexed) to return. If no limit is specified, then page will have no effect.',
  default: 0,
})

export const SortBySchema = t.String({
  example: 'media.metadata.title',
  description: 'The field to sort by from the request.',
})

export const SortDescSchema = t.Boolean({
  example: true,
  description: 'Whether to sort in descending order.',
})

export const FilterBySchema = t.String({
  example: 'media.metadata.title',
  description: 'The field to filter by from the request. TODO',
})

export const MinifiedSchema = t.Boolean({
  example: true,
  description: 'Return minified items if true.',
  default: false,
})

export const CollapseSeriesSchema = t.Boolean({
  example: true,
  description: 'Whether collapse series was set in the request.',
})

export const LibraryIncludeSchema = t.String({
  example: 'rssfeed',
  description: 'The fields to include in the response. The only current option is `rssfeed`.',
})

export const SequenceSchema = t.Union([
  t.String({ description: 'The position in the series the book is.' }),
  t.Null(),
])

export const LibraryItemSequenceSchema = t.Intersect(
  [LibraryItemBaseSchema, t.Object({ sequence: t.Optional(SequenceSchema) })],
  {
    description:
      'A single item on the server, like a book or podcast. Includes series sequence information.',
  },
)

export const SeriesBooksSchema = t.Object(
  {
    id: t.Optional(SeriesIdSchema),
    name: t.Optional(SeriesNameSchema),
    addedAt: t.Optional(AddedAtSchema),
    nameIgnorePrefix: t.Optional(
      t.String({ description: 'The name of the series with any prefix moved to the end.' }),
    ),
    nameIgnorePrefixSort: t.Optional(
      t.String({ description: 'The name of the series with any prefix removed.' }),
    ),
    type: t.Optional(t.String({ description: 'Will always be `series`.' })),
    books: t.Optional(
      t.Array(LibraryItemSequenceSchema, {
        description:
          'The library items that contain the books in the series. A sequence attribute that denotes the position in the series the book is in, is tacked on.',
      }),
    ),
    totalDuration: t.Optional(
      t.Number({ description: 'The combined duration (in seconds) of all books in the series.' }),
    ),
  },
  { description: 'A series object which includes the name and books in the series.' },
)

export const SeriesDescriptionSchema = t.Union([
  t.String({
    example:
      'The Sword of Truth is a series of twenty one epic fantasy novels written by Terry Goodkind.',
    description: 'A description for the series. Will be null if there is none.',
  }),
  t.Null(),
])

export const SeriesSchema = t.Object(
  {
    id: t.Optional(SeriesIdSchema),
    name: t.Optional(SeriesNameSchema),
    description: t.Optional(SeriesDescriptionSchema),
    addedAt: t.Optional(AddedAtSchema),
    updatedAt: t.Optional(UpdatedAtSchema),
  },
  { description: 'A series object which includes the name and description of the series.' },
)

export const SeriesProgressSchema = t.Object(
  {
    libraryItemIds: t.Optional(
      t.Array(LibraryItemIdSchema, { description: 'The IDs of the library items in the series.' }),
    ),
    libraryItemIdsFinished: t.Optional(
      t.Array(LibraryItemIdSchema, {
        description: 'The IDs of the library items in the series that are finished.',
      }),
    ),
    isFinished: t.Optional(t.Boolean({ description: 'Whether the series is finished.' })),
  },
  { description: "The user's progress of a series." },
)

export const SeriesWithProgressAndRSSSchema = t.Union(
  [
    SeriesSchema,
    t.Object({
      progress: t.Optional(SeriesProgressSchema),
      rssFeed: t.Optional(
        t.String({ example: 'TBD', description: 'The RSS feed for the series.' }),
      ),
    }),
  ],
  { description: 'A series object which includes the name and progress of the series.' },
)

export const NotificationEventSchema = t.Object({
  name: t.Optional(
    t.String({
      description:
        'The name of the notification event. The names and allowable values are defined at https://github.com/advplyr/audiobookshelf/blob/master/server/utils/notifications.js',
    }),
  ),
  requiresLibrary: t.Optional(
    t.Boolean({ description: 'Whether the notification event depends on a library existing.' }),
  ),
  libraryMediaType: t.Optional(
    t.Union([
      t.String({
        description:
          'The type of media of the library the notification depends on existing. Will not exist if requiresLibrary is false.',
      }),
      t.Null(),
    ]),
  ),
  description: t.Optional(t.String({ description: 'The description of the notification event.' })),
  variables: t.Optional(
    t.Array(t.String(), {
      description:
        'The variables of the notification event that can be used in the notification templates.',
    }),
  ),
  defaults: t.Optional(
    t.Object({
      title: t.Optional(
        t.String({
          description: 'The default title template for notifications using the notification event.',
        }),
      ),
      body: t.Optional(
        t.String({
          description: 'The default body template for notifications using the notification event.',
        }),
      ),
    }),
  ),
  testData: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'The keys of the testData object will match the list of variables. The values will be the data used when sending a test notification.',
    }),
  ),
})

export const NotificationIdSchema = t.String({
  example: 'notification-settings',
  description: 'The ID of the notification.',
})

export const AppriseApiUrlSchema = t.Union([
  t.String({ description: 'The full URL where the Apprise API to use is located.' }),
  t.Null(),
])

export const LibraryIdNullableSchema = t.Union([
  t.String({
    format: 'uuid',
    example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
    description: 'The ID of the library. Applies to all libraries if `null`.',
  }),
  t.Null(),
])

export const NotificationEventNameSchema = t.UnionEnum(
  ['onPodcastEpisodeDownloaded', 'onBackupCompleted', 'onBackupFailed', 'onTest'],
  { description: 'The name of the event the notification will fire on.', default: undefined },
)

export const UrlsSchema = t.Array(t.String(), {
  example: 'http://192.168.0.3:8000/notify/my-cool-notification',
  description: 'The Apprise URLs to use for the notification.',
})

export const TitleTemplateSchema = t.String({
  example: 'New {{podcastTitle}} Episode!',
  description: 'The template for the notification title.',
})

export const BodyTemplateSchema = t.String({
  example: '{{episodeTitle}} has been added to {{libraryName}} library.',
  description: 'The template for the notification body.',
})

export const EnabledSchema = t.Boolean({
  description: 'Whether the notification is enabled.',
  default: false,
})

export const NotificationTypeSchema = t.Union([
  t.UnionEnum(['info', 'success', 'warning', 'failure'], {
    description: "The notification's type.",
    default: 'info',
  }),
  t.Null(),
])

export const NotificationSchema = t.Object({
  id: t.Optional(NotificationIdSchema),
  libraryId: t.Optional(LibraryIdNullableSchema),
  eventName: t.Optional(NotificationEventNameSchema),
  urls: t.Optional(UrlsSchema),
  titleTemplate: t.Optional(TitleTemplateSchema),
  bodyTemplate: t.Optional(BodyTemplateSchema),
  enabled: t.Optional(EnabledSchema),
  type: t.Optional(NotificationTypeSchema),
  lastFiredAt: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The time (in ms since POSIX epoch) when the notification was last fired. Will be null if the notification has not fired.',
      }),
      t.Null(),
    ]),
  ),
  lastAttemptFailed: t.Optional(
    t.Boolean({ description: 'Whether the last notification attempt failed.' }),
  ),
  numConsecutiveFailedAttempts: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of consecutive times the notification has failed.',
      default: 0,
    }),
  ),
  numTimesFired: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of times the notification has fired.',
      default: 0,
    }),
  ),
  createdAt: t.Optional(CreatedAtSchema),
})

export const MaxFailedAttemptsSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  description: 'The maximum number of times a notification fails before being disabled.',
  default: 5,
})

export const MaxNotificationQueueSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    'The maximum number of notifications in the notification queue before events are ignored.',
})

export const NotificationSettingsSchema = t.Object({
  id: t.Optional(NotificationIdSchema),
  appriseType: t.Optional(
    t.String({
      description: 'The type of Apprise that will be used. At the moment, only api is available.',
    }),
  ),
  appriseApiUrl: t.Optional(AppriseApiUrlSchema),
  notifications: t.Optional(t.Array(NotificationSchema, { description: 'The set notifications.' })),
  maxFailedAttempts: t.Optional(MaxFailedAttemptsSchema),
  maxNotificationQueue: t.Optional(MaxNotificationQueueSchema),
  notificationDelay: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The time (in ms) between notification pushes.',
    }),
  ),
})

export const PodcastIdSchema = t.String({
  format: 'uuid',
  example: 'e4bb1afb-4a4f-4dd6-8be0-e615d233185b',
  description: 'The ID of podcasts and podcast episodes after 2.3.0.',
})

export const PodcastMetadataSchema = t.Object(
  {
    title: t.Optional(t.Union([t.String({ description: 'The title of the podcast.' }), t.Null()])),
    author: t.Optional(
      t.Union([t.String({ description: 'The author of the podcast.' }), t.Null()]),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'The description of the podcast.' }), t.Null()]),
    ),
    releaseDate: t.Optional(
      t.Union([t.Date({ description: 'The release date of the podcast.' }), t.Null()]),
    ),
    genres: t.Optional(t.Array(t.String(), { description: 'The genres of the podcast.' })),
    feedUrl: t.Optional(
      t.Union([t.String({ description: 'The URL of the podcast feed.' }), t.Null()]),
    ),
    imageUrl: t.Optional(
      t.Union([t.String({ description: "The URL of the podcast's image." }), t.Null()]),
    ),
    itunesPageUrl: t.Optional(
      t.Union([t.String({ description: "The URL of the podcast's iTunes page." }), t.Null()]),
    ),
    itunesId: t.Optional(
      t.Union([t.String({ description: 'The iTunes ID of the podcast.' }), t.Null()]),
    ),
    itunesArtistId: t.Optional(
      t.Union([t.String({ description: 'The iTunes artist ID of the podcast.' }), t.Null()]),
    ),
    explicit: t.Optional(
      t.Boolean({ description: 'Whether the podcast contains explicit content.' }),
    ),
    language: t.Optional(
      t.Union([t.String({ description: 'The language of the podcast.' }), t.Null()]),
    ),
    type: t.Optional(
      t.Union([
        t.String({ description: 'The type of podcast (e.g., episodic, serial).' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Metadata for a podcast.' },
)

export const OldPodcastIdSchema = t.Union([
  t.String({
    example: 'pod_o78uaoeuh78h6aoeif',
    description: 'The ID of podcasts on server version 2.2.23 and before.',
  }),
  t.Null(),
])

export const FileMetadataSchema = t.Union([
  t.Object(
    {
      filename: t.Optional(
        t.String({
          example: 'Wizards First Rule 01.mp3',
          description: 'The filename of the file.',
        }),
      ),
      ext: t.Optional(
        t.String({ example: '.mp3', description: 'The file extension of the file.' }),
      ),
      path: t.Optional(
        t.String({
          example:
            '/audiobooks/Terry Goodkind/Sword of Truth/Wizards First Rule/Terry Goodkind - SOT Bk01 - Wizards First Rule 01.mp3',
          description: 'The absolute path on the server of the file.',
        }),
      ),
      relPath: t.Optional(
        t.String({
          example: 'Wizards First Rule 01.mp3',
          description: "The path of the file, relative to the book's or podcast's folder.",
        }),
      ),
      size: t.Optional(SizeSchema),
      mtimeMs: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1632223180278,
          description:
            'The time (in ms since POSIX epoch) when the file was last modified on disk.',
        }),
      ),
      ctimeMs: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1645978261001,
          description:
            'The time (in ms since POSIX epoch) when the file status was changed on disk.',
        }),
      ),
      birthtimeMs: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 0,
          description:
            'The time (in ms since POSIX epoch) when the file was created on disk. Will be 0 if unknown.',
        }),
      ),
    },
    {
      description:
        'The metadata for a file, including the path, size, and unix timestamps of the file.',
    },
  ),
  t.Null(),
])

export const BookChapterSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'The ID of the book chapter.',
      }),
    ),
    start: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'When in the book (in seconds) the chapter starts.',
      }),
    ),
    end: t.Optional(
      t.Number({
        example: 6004.6675,
        description: 'When in the book (in seconds) the chapter ends.',
      }),
    ),
    title: t.Optional(
      t.String({
        example: 'Wizards First Rule 01 Chapter 1',
        description: 'The title of the chapter.',
      }),
    ),
  },
  { description: 'A book chapter. Includes the title and timestamps.' },
)

export const AudioMetaTagsSchema = t.Object(
  {
    tagAlbum: t.Optional(t.Union([t.String({ example: 'SOT Bk01' }), t.Null()])),
    tagArtist: t.Optional(t.Union([t.String({ example: 'Terry Goodkind' }), t.Null()])),
    tagGenre: t.Optional(t.Union([t.String({ example: 'Audiobook Fantasy' }), t.Null()])),
    tagTitle: t.Optional(t.Union([t.String({ example: 'Wizards First Rule 01' }), t.Null()])),
    tagSeries: t.Optional(t.Union([t.String(), t.Null()])),
    tagSeriesPart: t.Optional(t.Union([t.String(), t.Null()])),
    tagTrack: t.Optional(t.Union([t.String({ example: '01/20' }), t.Null()])),
    tagDisc: t.Optional(t.Union([t.String(), t.Null()])),
    tagSubtitle: t.Optional(t.Union([t.String(), t.Null()])),
    tagAlbumArtist: t.Optional(t.Union([t.String({ example: 'Terry Goodkind' }), t.Null()])),
    tagDate: t.Optional(t.Union([t.String(), t.Null()])),
    tagComposer: t.Optional(t.Union([t.String({ example: 'Terry Goodkind' }), t.Null()])),
    tagPublisher: t.Optional(t.Union([t.String(), t.Null()])),
    tagComment: t.Optional(t.Union([t.String(), t.Null()])),
    tagDescription: t.Optional(t.Union([t.String(), t.Null()])),
    tagEncoder: t.Optional(t.Union([t.String(), t.Null()])),
    tagEncodedBy: t.Optional(t.Union([t.String(), t.Null()])),
    tagIsbn: t.Optional(t.Union([t.String(), t.Null()])),
    tagLanguage: t.Optional(t.Union([t.String(), t.Null()])),
    tagASIN: t.Optional(t.Union([t.String(), t.Null()])),
    tagOverdriveMediaMarker: t.Optional(t.Union([t.String(), t.Null()])),
    tagOriginalYear: t.Optional(t.Union([t.String(), t.Null()])),
    tagReleaseCountry: t.Optional(t.Union([t.String(), t.Null()])),
    tagReleaseType: t.Optional(t.Union([t.String(), t.Null()])),
    tagReleaseStatus: t.Optional(t.Union([t.String(), t.Null()])),
    tagISRC: t.Optional(t.Union([t.String(), t.Null()])),
    tagMusicBrainzTrackId: t.Optional(t.Union([t.String(), t.Null()])),
    tagMusicBrainzAlbumId: t.Optional(t.Union([t.String(), t.Null()])),
    tagMusicBrainzAlbumArtistId: t.Optional(t.Union([t.String(), t.Null()])),
    tagMusicBrainzArtistId: t.Optional(t.Union([t.String(), t.Null()])),
  },
  {
    description:
      'ID3 metadata tags pulled from the audio file on import. Only non-null tags will be returned in requests.',
  },
)

export const AudioFileSchema = t.Object(
  {
    index: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The index of the audio file.',
      }),
    ),
    ino: t.Optional(InodeSchema),
    metadata: t.Optional(FileMetadataSchema),
    addedAt: t.Optional(AddedAtSchema),
    updatedAt: t.Optional(UpdatedAtSchema),
    trackNumFromMeta: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description:
            "The track number of the audio file as pulled from the file's metadata. Will be null if unknown.",
        }),
        t.Null(),
      ]),
    ),
    discNumFromMeta: t.Optional(
      t.Union([
        t.String({
          description:
            "The disc number of the audio file as pulled from the file's metadata. Will be null if unknown.",
        }),
        t.Null(),
      ]),
    ),
    trackNumFromFilename: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description:
            "The track number of the audio file as determined from the file's name. Will be null if unknown.",
        }),
        t.Null(),
      ]),
    ),
    discNumFromFilename: t.Optional(
      t.Union([
        t.String({
          description:
            "The disc number of the audio file as determined from the file's name. Will be null if unknown.",
        }),
        t.Null(),
      ]),
    ),
    manuallyVerified: t.Optional(
      t.Boolean({ description: 'Whether the audio file has been manually verified by a user.' }),
    ),
    invalid: t.Optional(
      t.Boolean({ description: 'Whether the audio file is missing from the server.' }),
    ),
    exclude: t.Optional(
      t.Boolean({ description: 'Whether the audio file has been marked for exclusion.' }),
    ),
    error: t.Optional(
      t.Union([
        t.String({ description: 'Any error with the audio file. Will be null if there is none.' }),
        t.Null(),
      ]),
    ),
    format: t.Optional(
      t.String({
        example: 'MP2/3 (MPEG audio layer 2/3)',
        description: 'The format of the audio file.',
      }),
    ),
    duration: t.Optional(DurationSecSchema),
    bitRate: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 64000,
        description: 'The bit rate (in bit/s) of the audio file.',
      }),
    ),
    language: t.Optional(
      t.Union([t.String({ description: 'The language of the audio file.' }), t.Null()]),
    ),
    codec: t.Optional(t.String({ example: 'mp3', description: 'The codec of the audio file.' })),
    timeBase: t.Optional(
      t.String({ example: '1/14112000', description: 'The time base of the audio file.' }),
    ),
    channels: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'The number of channels the audio file has.',
      }),
    ),
    channelLayout: t.Optional(
      t.String({ example: 'stereo', description: "The layout of the audio file's channels." }),
    ),
    chapters: t.Optional(
      t.Array(BookChapterSchema, {
        description: 'If the audio file is part of an audiobook, the chapters the file contains.',
      }),
    ),
    embeddedCoverArt: t.Optional(
      t.Union([
        t.String({
          description:
            'The type of embedded cover art in the audio file. Will be null if none exists.',
        }),
        t.Null(),
      ]),
    ),
    metaTags: t.Optional(AudioMetaTagsSchema),
    mimeType: t.Optional(
      t.String({ example: 'audio/mpeg', description: 'The MIME type of the audio file.' }),
    ),
  },
  { description: 'An audio file for a book. Includes audio metadata and track numbers.' },
)

export const AudioTrackSchema = t.Object(
  {
    index: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: null,
          description: 'The index of the audio track.',
        }),
        t.Null(),
      ]),
    ),
    startOffset: t.Optional(
      t.Union([
        t.Number({
          format: 'float',
          example: null,
          description: 'The start offset of the audio track in seconds.',
        }),
        t.Null(),
      ]),
    ),
    duration: t.Optional(
      t.Union([
        t.Number({
          format: 'float',
          example: null,
          description: 'The duration of the audio track in seconds.',
        }),
        t.Null(),
      ]),
    ),
    title: t.Optional(
      t.Union([
        t.String({ example: null, description: 'The title of the audio track.' }),
        t.Null(),
      ]),
    ),
    contentUrl: t.Optional(
      t.Union([
        t.String({
          example: '`/api/items/${itemId}/file/${audioFile.ino}`',
          description: 'The URL where the audio track content is located.',
        }),
        t.Null(),
      ]),
    ),
    mimeType: t.Optional(
      t.Union([
        t.String({ example: null, description: 'The MIME type of the audio track.' }),
        t.Null(),
      ]),
    ),
    codec: t.Optional(
      t.Union([
        t.String({ example: 'aac', description: 'The codec used for the audio track.' }),
        t.Null(),
      ]),
    ),
    metadata: t.Optional(FileMetadataSchema),
  },
  { description: 'Represents an audio track with various properties.' },
)

export const PodcastEpisodeSchema = t.Object(
  {
    libraryItemId: t.Optional(LibraryItemIdSchema),
    podcastId: t.Optional(PodcastIdSchema),
    id: t.Optional(PodcastIdSchema),
    oldEpisodeId: t.Optional(OldPodcastIdSchema),
    index: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'The index of the episode within the podcast.',
        }),
        t.Null(),
      ]),
    ),
    season: t.Optional(
      t.Union([t.String({ description: 'The season number of the episode.' }), t.Null()]),
    ),
    episode: t.Optional(
      t.Union([t.String({ description: 'The episode number within the season.' }), t.Null()]),
    ),
    episodeType: t.Optional(
      t.Union([t.String({ description: 'The type of episode (e.g., full, trailer).' }), t.Null()]),
    ),
    title: t.Optional(t.Union([t.String({ description: 'The title of the episode.' }), t.Null()])),
    subtitle: t.Optional(
      t.Union([t.String({ description: 'The subtitle of the episode.' }), t.Null()]),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'The description of the episode.' }), t.Null()]),
    ),
    enclosure: t.Optional(
      t.Union([
        t.Object({}, { description: 'The enclosure object containing additional episode data.' }),
        t.Null(),
      ]),
    ),
    guid: t.Optional(
      t.Union([
        t.String({ description: 'The globally unique identifier for the episode.' }),
        t.Null(),
      ]),
    ),
    pubDate: t.Optional(
      t.Union([t.String({ description: 'The publication date of the episode.' }), t.Null()]),
    ),
    chapters: t.Optional(
      t.Array(t.Object({}), { description: 'The chapters within the episode.' }),
    ),
    audioFile: t.Optional(AudioFileSchema),
    publishedAt: t.Optional(CreatedAtSchema),
    addedAt: t.Optional(AddedAtSchema),
    updatedAt: t.Optional(UpdatedAtSchema),
    audioTrack: t.Optional(AudioTrackSchema),
    duration: t.Optional(DurationSecSchema),
    size: t.Optional(SizeSchema),
  },
  { description: 'A single episode of a podcast.' },
)

export const AutoDownloadEpisodesSchema = t.Boolean({
  description: 'Whether episodes are automatically downloaded.',
})

export const PodcastSchema = t.Object(
  {
    id: t.Optional(PodcastIdSchema),
    libraryItemId: t.Optional(LibraryItemIdSchema),
    metadata: t.Optional(PodcastMetadataSchema),
    coverPath: t.Optional(
      t.Union([t.String({ description: "The file path to the podcast's cover image." }), t.Null()]),
    ),
    tags: t.Optional(t.Array(t.String(), { description: 'The tags associated with the podcast.' })),
    episodes: t.Optional(
      t.Array(PodcastEpisodeSchema, { description: 'The episodes of the podcast.' }),
    ),
    autoDownloadEpisodes: t.Optional(AutoDownloadEpisodesSchema),
    autoDownloadSchedule: t.Optional(
      t.Union([
        t.String({ description: 'The schedule for automatic episode downloads, in cron format.' }),
        t.Null(),
      ]),
    ),
    lastEpisodeCheck: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The timestamp of the last episode check.',
      }),
    ),
    maxEpisodesToKeep: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The maximum number of episodes to keep.',
      }),
    ),
    maxNewEpisodesToDownload: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The maximum number of new episodes to download when automatically downloading epsiodes.',
      }),
    ),
    lastCoverSearch: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'The timestamp of the last cover search.',
        }),
        t.Null(),
      ]),
    ),
    lastCoverSearchQuery: t.Optional(
      t.Union([t.String({ description: 'The query used for the last cover search.' }), t.Null()]),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total size of all episodes in bytes.',
      }),
    ),
    duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total duration of all episodes in seconds.',
      }),
    ),
    numTracks: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of tracks (episodes) in the podcast.',
      }),
    ),
    latestEpisodePublished: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The timestamp of the most recently published episode.',
      }),
    ),
  },
  { description: 'A podcast containing multiple episodes.' },
)
