import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const AuthorIdSchema = Type.String({
  ref: 'authorId',
  format: 'uuid',
  description: 'The ID of the author.',
  examples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'],
})

export type AuthorId = Static<typeof AuthorIdSchema>

export const AuthorAsinSchema = Type.Union([
  Type.String({
    ref: 'authorAsin',
    description:
      'The Audible identifier (ASIN) of the author. Will be null if unknown. Not the Amazon identifier.',
    examples: ['B000APZOQA'],
  }),
  Type.Null(),
])

export type AuthorAsin = Static<typeof AuthorAsinSchema>

export const AuthorNameSchema = Type.String({
  ref: 'authorName',
  description: 'The name of the author.',
  examples: ['Terry Goodkind'],
})

export type AuthorName = Static<typeof AuthorNameSchema>

export const AuthorDescriptionSchema = Type.Union([
  Type.String({
    ref: 'authorDescription',
    description: 'The new description of the author.',
    examples: ['Terry Goodkind is a'],
  }),
  Type.Null(),
])

export type AuthorDescription = Static<typeof AuthorDescriptionSchema>

export const AuthorImagePathSchema = Type.Union([
  Type.String({
    ref: 'authorImagePath',
    description:
      'The absolute path for the author image. This will be in the `metadata/` directory. Will be null if there is no image.',
    examples: ['/metadata/authors/aut_z3leimgybl7uf3y4ab.jpg'],
  }),
  Type.Null(),
])

export type AuthorImagePath = Static<typeof AuthorImagePathSchema>

export const AddedAtSchema = Type.Integer({
  ref: 'addedAt',
  description: 'The time (in ms since POSIX epoch) when added to the server.',
  examples: [1633522963509],
})

export type AddedAt = Static<typeof AddedAtSchema>

export const UpdatedAtSchema = Type.Integer({
  ref: 'updatedAt',
  description: 'The time (in ms since POSIX epoch) when last updated.',
  examples: [1633522963509],
})

export type UpdatedAt = Static<typeof UpdatedAtSchema>

export const LibraryItemIdSchema = Type.String({
  ref: 'libraryItemId',
  format: 'uuid',
  description: 'The ID of library items after 2.3.0.',
  examples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'],
})

export type LibraryItemId = Static<typeof LibraryItemIdSchema>

export const OldLibraryItemIdSchema = Type.Union([
  Type.String({
    ref: 'oldLibraryItemId',
    description: 'The ID of library items on server version 2.2.23 and before.',
    examples: ['li_o78uaoeuh78h6aoeif'],
  }),
  Type.Null(),
])

export type OldLibraryItemId = Static<typeof OldLibraryItemIdSchema>

export const InodeSchema = Type.String({
  ref: 'inode',
  description: 'The inode of the item in the file system.',
  examples: ['649644248522215260'],
})

export type Inode = Static<typeof InodeSchema>

export const LibraryIdSchema = Type.String({
  ref: 'libraryId',
  format: 'uuid',
  description: 'The ID of the library.',
  examples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'],
})

export type LibraryId = Static<typeof LibraryIdSchema>

export const FolderIdSchema = Type.String({
  ref: 'folderId',
  format: 'uuid',
  description: 'The ID of the folder.',
  examples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'],
})

export type FolderId = Static<typeof FolderIdSchema>

export const MediaTypeSchema = Type.Union([Type.Literal('book'), Type.Literal('podcast')], {
  ref: 'mediaType',
  description: 'The type of media, will be book or podcast.',
})

export type MediaType = Static<typeof MediaTypeSchema>

export const LibraryItemBaseSchema = Type.Object(
  {
    id: Type.Optional(LibraryItemIdSchema),
    oldLibraryItemId: Type.Optional(OldLibraryItemIdSchema),
    ino: Type.Optional(InodeSchema),
    libraryId: Type.Optional(LibraryIdSchema),
    folderId: Type.Optional(FolderIdSchema),
    path: Type.Optional(
      Type.String({ description: 'The path of the library item on the server.' }),
    ),
    relPath: Type.Optional(
      Type.String({
        description: 'The path, relative to the library folder, of the library item.',
      }),
    ),
    isFile: Type.Optional(
      Type.Boolean({
        description: 'Whether the library item is a single file in the root of the library folder.',
      }),
    ),
    mtimeMs: Type.Optional(
      Type.Integer({
        description:
          'The time (in ms since POSIX epoch) when the library item was last modified on disk.',
      }),
    ),
    ctimeMs: Type.Optional(
      Type.Integer({
        description:
          'The time (in ms since POSIX epoch) when the library item status was changed on disk.',
      }),
    ),
    birthtimeMs: Type.Optional(
      Type.Integer({
        description:
          'The time (in ms since POSIX epoch) when the library item was created on disk. Will be 0 if unknown.',
      }),
    ),
    addedAt: Type.Optional(AddedAtSchema),
    updatedAt: Type.Optional(UpdatedAtSchema),
    isMissing: Type.Optional(
      Type.Boolean({ description: 'Whether the library item was scanned and no longer exists.' }),
    ),
    isInvalid: Type.Optional(
      Type.Boolean({
        description: 'Whether the library item was scanned and no longer has media files.',
      }),
    ),
    mediaType: Type.Optional(MediaTypeSchema),
  },
  { ref: 'libraryItemBase', description: 'Base library item schema' },
)

export type LibraryItemBase = Static<typeof LibraryItemBaseSchema>

export const BookMetadataBaseSchema = Type.Object(
  {
    title: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The title of the book. Will be null if unknown.',
          examples: ['Wizards First Rule'],
        }),
        Type.Null(),
      ]),
    ),
    subtitle: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The subtitle of the book. Will be null if there is no subtitle.',
        }),
        Type.Null(),
      ]),
    ),
    genres: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The genres of the book.',
        examples: [['Fantasy', 'Sci-Fi', 'Nonfiction: History']],
      }),
    ),
    publishedYear: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The year the book was published. Will be null if unknown.',
          examples: ['2008'],
        }),
        Type.Null(),
      ]),
    ),
    publishedDate: Type.Optional(
      Type.Union([
        Type.String({ description: 'The date the book was published. Will be null if unknown.' }),
        Type.Null(),
      ]),
    ),
    publisher: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The publisher of the book. Will be null if unknown.',
          examples: ['Brilliance Audio'],
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A description for the book. Will be null if empty.',
          examples: [
            "The masterpiece that started Terry Goodkind's New York Times bestselling epic Sword of Truth In the aftermath of the brutal murder of his father, a mysterious woman, Kahlan Amnell, appears in Richard Cypher's forest sanctuary seeking help...and more. His world, his very beliefs, are shattered when ancient debts come due with thundering violence. In a dark age it takes courage to live, and more than mere courage to challenge those who hold dominion, Richard and Kahlan must take up that challenge or become the next victims. Beyond awaits a bewitching land where even the best of their hearts could betray them. Yet, Richard fears nothing so much as what secrets his sword might reveal about his own soul. Falling in love would destroy them - for reasons Richard can't imagine and Kahlan dare not say. In their darkest hour, hunted relentlessly, tormented by treachery and loss, Kahlan calls upon Richard to reach beyond his sword - to invoke within himself something more noble. Neither knows that the rules of battle have just changed...or that their time has run out. Wizard's First Rule is the beginning. One book. One Rule. Witness the birth of a legend.",
          ],
        }),
        Type.Null(),
      ]),
    ),
    isbn: Type.Optional(
      Type.Union([
        Type.String({ description: 'The ISBN of the book. Will be null if unknown.' }),
        Type.Null(),
      ]),
    ),
    asin: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The ASIN of the book. Will be null if unknown.',
          examples: ['B002V0QK4C'],
        }),
        Type.Null(),
      ]),
    ),
    language: Type.Optional(
      Type.Union([
        Type.String({ description: 'The language of the book. Will be null if unknown.' }),
        Type.Null(),
      ]),
    ),
    explicit: Type.Optional(
      Type.Boolean({
        description: 'Whether the book has been marked as explicit.',
        examples: [false],
      }),
    ),
  },
  {
    ref: 'bookMetadataBase',
    description:
      'The base book metadata object for minified, normal, and extended schemas to inherit from.',
  },
)

export type BookMetadataBase = Static<typeof BookMetadataBaseSchema>

export const BookMetadataMinifiedSchema = Type.Intersect(
  [
    BookMetadataBaseSchema,
    Type.Object({
      titleIgnorePrefix: Type.Optional(
        Type.String({ description: 'The title of the book with any prefix moved to the end.' }),
      ),
      authorName: Type.Optional(
        Type.String({
          description: "The name of the book's author(s).",
          examples: ['Terry Goodkind'],
        }),
      ),
      authorNameLF: Type.Optional(
        Type.String({
          description: "The name of the book's author(s) with last names first.",
          examples: ['Goodkind, Terry'],
        }),
      ),
      narratorName: Type.Optional(
        Type.String({
          description: "The name of the audiobook's narrator(s).",
          examples: ['Sam Tsoutsouvas'],
        }),
      ),
      seriesName: Type.Optional(
        Type.String({
          description: "The name of the book's series.",
          examples: ['Sword of Truth'],
        }),
      ),
    }),
  ],
  { ref: 'bookMetadataMinified', description: 'The minified metadata for a book in the database.' },
)

export type BookMetadataMinified = Static<typeof BookMetadataMinifiedSchema>

export const BookCoverPathSchema = Type.Union([
  Type.String({
    ref: 'bookCoverPath',
    description:
      'The absolute path on the server of the cover file. Will be null if there is no cover.',
    examples: ['/audiobooks/Terry Goodkind/Sword of Truth/Wizards First Rule/cover.jpg'],
  }),
  Type.Null(),
])

export type BookCoverPath = Static<typeof BookCoverPathSchema>

export const TagsSchema = Type.Array(Type.String(), {
  ref: 'tags',
  description: 'Tags applied to items.',
  examples: [['To Be Read', 'Genre: Nonfiction']],
})

export type Tags = Static<typeof TagsSchema>

export const DurationSecSchema = Type.Number({
  ref: 'durationSec',
  description: 'The total length (in seconds) of the item or file.',
  examples: [33854.905],
})

export type DurationSec = Static<typeof DurationSecSchema>

export const SizeSchema = Type.Integer({
  ref: 'size',
  description: 'The total size (in bytes) of the item or file.',
  examples: [268824228],
})

export type Size = Static<typeof SizeSchema>

export const BookMinifiedSchema = Type.Object(
  {
    metadata: Type.Optional(BookMetadataMinifiedSchema),
    coverPath: Type.Optional(BookCoverPathSchema),
    tags: Type.Optional(TagsSchema),
    numTracks: Type.Optional(
      Type.Integer({
        description: "The number of tracks the book's audio files have.",
        examples: [1],
      }),
    ),
    numAudioFiles: Type.Optional(
      Type.Integer({ description: 'The number of audio files the book has.', examples: [1] }),
    ),
    numChapters: Type.Optional(
      Type.Integer({ description: 'The number of chapters the book has.', examples: [1] }),
    ),
    numMissingParts: Type.Optional(
      Type.Integer({
        description: 'The total number of missing parts the book has.',
        examples: [0],
      }),
    ),
    numInvalidAudioFiles: Type.Optional(
      Type.Integer({
        description: 'The number of invalid audio files the book has.',
        examples: [0],
      }),
    ),
    duration: Type.Optional(DurationSecSchema),
    size: Type.Optional(SizeSchema),
    ebookFormat: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The format of ebook of the book. Will be null if the book is an audiobook.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'bookMinified',
    description:
      "Minified book schema. Does not depend on `bookBase` because there's pretty much no overlap.",
  },
)

export type BookMinified = Static<typeof BookMinifiedSchema>

export const MediaMinifiedSchema = Type.Union([BookMinifiedSchema], {
  ref: 'mediaMinified',
  description: 'The minified media of the library item.',
})

export type MediaMinified = Static<typeof MediaMinifiedSchema>

export const LibraryItemMinifiedSchema = Type.Intersect(
  [LibraryItemBaseSchema, Type.Object({ media: Type.Optional(MediaMinifiedSchema) })],
  {
    ref: 'libraryItemMinified',
    description: 'A single item on the server, like a book or podcast. Minified media format.',
  },
)

export type LibraryItemMinified = Static<typeof LibraryItemMinifiedSchema>

export const SeriesIdSchema = Type.String({
  ref: 'seriesId',
  format: 'uuid',
  description: 'The ID of the series.',
  examples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'],
})

export type SeriesId = Static<typeof SeriesIdSchema>

export const SeriesNameSchema = Type.String({
  ref: 'seriesName',
  description: 'The name of the series.',
  examples: ['Sword of Truth'],
})

export type SeriesName = Static<typeof SeriesNameSchema>

export const AuthorSeriesSchema = Type.Object(
  {
    id: Type.Optional(SeriesIdSchema),
    name: Type.Optional(SeriesNameSchema),
    items: Type.Optional(
      Type.Array(LibraryItemMinifiedSchema, {
        description:
          "The items in the series. Each library item's media's metadata will have a `series` attribute, a `Series Sequence`, which is the matching series.",
      }),
    ),
  },
  {
    ref: 'authorSeries',
    description: 'Series and the included library items that an author has written.',
  },
)

export type AuthorSeries = Static<typeof AuthorSeriesSchema>

export const AuthorSchema = Type.Object(
  {
    id: Type.Optional(AuthorIdSchema),
    asin: Type.Optional(AuthorAsinSchema),
    name: Type.Optional(AuthorNameSchema),
    description: Type.Optional(AuthorDescriptionSchema),
    imagePath: Type.Optional(AuthorImagePathSchema),
    addedAt: Type.Optional(AddedAtSchema),
    updatedAt: Type.Optional(UpdatedAtSchema),
    libraryItems: Type.Optional(
      Type.Array(LibraryItemMinifiedSchema, {
        description: 'The items associated with the author',
      }),
    ),
    series: Type.Optional(
      Type.Array(AuthorSeriesSchema, { description: 'The series associated with the author' }),
    ),
  },
  {
    ref: 'author',
    description:
      'An author object which includes a description and image path. The library items and series associated with the author are optionally included.',
  },
)

export type Author = Static<typeof AuthorSchema>

export const AuthorUpdatedSchema = Type.Union([
  Type.Boolean({
    ref: 'authorUpdated',
    description:
      'Whether the author was updated without errors. Will not exist if author was merged.',
  }),
  Type.Null(),
])

export type AuthorUpdated = Static<typeof AuthorUpdatedSchema>

export const AuthorMergedSchema = Type.Union([
  Type.Boolean({
    ref: 'authorMerged',
    description:
      'Whether the author was merged with another author. Will not exist if author was updated.',
  }),
  Type.Null(),
])

export type AuthorMerged = Static<typeof AuthorMergedSchema>

export const ImageWidthSchema = Type.Optional(
  Type.Integer({
    ref: 'imageWidth',
    description: 'The requested width of image in pixels.',
    examples: [400],
    default: 400,
  }),
)

export type ImageWidth = Static<typeof ImageWidthSchema>

export const ImageHeightSchema = Type.Optional(
  Type.Union([
    Type.Integer({
      ref: 'imageHeight',
      description:
        'The requested height of image in pixels. If `null`, the height is scaled to maintain aspect ratio based on the requested width.',
      examples: [600],
      default: null,
    }),
    Type.Null(),
  ]),
)

export type ImageHeight = Static<typeof ImageHeightSchema>

export const ImageFormatSchema = Type.Optional(
  Type.String({
    ref: 'imageFormat',
    description: 'The requested output format.',
    examples: ['webp'],
    default: 'jpeg',
  }),
)

export type ImageFormat = Static<typeof ImageFormatSchema>

export const ImageRawSchema = Type.Optional(
  Type.Boolean({
    ref: 'imageRaw',
    description: 'Return the raw image without scaling if true.',
    default: false,
  }),
)

export type ImageRaw = Static<typeof ImageRawSchema>

export const ImageUrlSchema = Type.String({
  ref: 'imageUrl',
  format: 'uri',
  description: 'The URL of the image to add to the server',
  examples: [
    'https://images-na.ssl-images-amazon.com/images/I/51NoQTm33OL.__01_SX120_CR0,0,120,120__.jpg',
  ],
})

export type ImageUrl = Static<typeof ImageUrlSchema>

export const AuthorSearchNameSchema = Type.String({
  ref: 'authorSearchName',
  description: 'The name of the author to use for searching.',
  examples: ['Terry Goodkind'],
})

export type AuthorSearchName = Static<typeof AuthorSearchNameSchema>

export const RegionSchema = Type.Optional(
  Type.String({
    ref: 'region',
    description: 'The region used to search.',
    examples: ['us'],
    default: 'us',
  }),
)

export type Region = Static<typeof RegionSchema>

export const EreaderNameSchema = Type.String({
  ref: 'ereaderName',
  description: 'The name of the e-reader device.',
})

export type EreaderName = Static<typeof EreaderNameSchema>

export const EreaderDeviceObjectSchema = Type.Object(
  {
    name: EreaderNameSchema,
    email: Type.String({ description: 'The email address associated with the e-reader device.' }),
    availabilityOption: Type.Union(
      [
        Type.Literal('adminOrUp'),
        Type.Literal('userOrUp'),
        Type.Literal('guestOrUp'),
        Type.Literal('specificUsers'),
      ],
      { description: 'The availability option for the device.' },
    ),
    users: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of specific users allowed to access the device.',
      }),
    ),
  },
  {
    ref: 'EreaderDeviceObject',
    description: 'An e-reader device configured to receive EPUB through e-mail.',
  },
)

export type EreaderDeviceObject = Static<typeof EreaderDeviceObjectSchema>

export const EmailSettingsSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The unique identifier for the email settings. Currently this is always `email-settings`',
      examples: ['email-settings'],
    }),
    host: Type.Optional(
      Type.Union([Type.String({ description: 'The SMTP host address.' }), Type.Null()]),
    ),
    port: Type.Integer({ description: 'The port number for the SMTP server.', examples: [465] }),
    secure: Type.Boolean({
      description: 'Indicates if the connection should use SSL/TLS.',
      examples: [true],
    }),
    rejectUnauthorized: Type.Optional(
      Type.Boolean({
        description: 'Indicates if unauthorized SSL/TLS certificates should be rejected.',
        examples: [true],
      }),
    ),
    user: Type.Optional(
      Type.Union([
        Type.String({ description: 'The username for SMTP authentication.' }),
        Type.Null(),
      ]),
    ),
    pass: Type.Optional(
      Type.Union([
        Type.String({ description: 'The password for SMTP authentication.' }),
        Type.Null(),
      ]),
    ),
    testAddress: Type.Optional(
      Type.Union([
        Type.String({ description: 'The test email address used for sending test emails.' }),
        Type.Null(),
      ]),
    ),
    fromAddress: Type.Optional(
      Type.Union([
        Type.String({ description: 'The default "from" email address for outgoing emails.' }),
        Type.Null(),
      ]),
    ),
    ereaderDevices: Type.Array(EreaderDeviceObjectSchema, {
      description: 'List of configured e-reader devices.',
    }),
  },
  {
    ref: 'EmailSettings',
    description:
      'The email settings configuration for the server. This includes the credentials to send e-books and an array of e-reader devices.',
  },
)

export type EmailSettings = Static<typeof EmailSettingsSchema>

export const LibraryNameSchema = Type.String({
  ref: 'libraryName',
  description: 'The name of the library.',
  examples: ['My Audiobooks'],
})

export type LibraryName = Static<typeof LibraryNameSchema>

export const FolderSchema = Type.Object(
  {
    id: Type.Optional(FolderIdSchema),
    fullPath: Type.Optional(
      Type.String({
        description: 'The path on the server for the folder. (Read Only)',
        examples: ['/podcasts'],
      }),
    ),
    libraryId: Type.Optional(LibraryIdSchema),
    addedAt: Type.Optional(AddedAtSchema),
  },
  { ref: 'folder', description: 'Folder used in library' },
)

export type Folder = Static<typeof FolderSchema>

export const LibrarySettingsSchema = Type.Object(
  {
    coverAspectRatio: Type.Optional(
      Type.Integer({
        description:
          'Whether the library should use square book covers. Must be 0 (for false) or 1 (for true).',
        examples: [1],
      }),
    ),
    disableWatcher: Type.Optional(
      Type.Boolean({
        description: 'Whether to disable the folder watcher for the library.',
        examples: [false],
      }),
    ),
    skipMatchingMediaWithAsin: Type.Optional(
      Type.Boolean({
        description: 'Whether to skip matching books that already have an ASIN.',
        examples: [false],
      }),
    ),
    skipMatchingMediaWithIsbn: Type.Optional(
      Type.Boolean({
        description: 'Whether to skip matching books that already have an ISBN.',
        examples: [false],
      }),
    ),
    autoScanCronExpression: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The cron expression for when to automatically scan the library folders. If null, automatic scanning will be disabled.',
          examples: ['0 0 0 * * *'],
        }),
        Type.Null(),
      ]),
    ),
    audiobooksOnly: Type.Optional(
      Type.Boolean({
        description:
          'Whether the library should ignore ebook files and only allow ebook files to be supplementary.',
        examples: [false],
      }),
    ),
    hideSingleBookSeries: Type.Optional(
      Type.Boolean({
        description: 'Whether to hide series with only one book.',
        examples: [false],
      }),
    ),
    onlyShowLaterBooksInContinueSeries: Type.Optional(
      Type.Boolean({
        description: 'Whether to only show books in a series after the highest series sequence.',
        examples: [false],
      }),
    ),
    metadataPrecedence: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The precedence of metadata sources. See Metadata Providers for a list of possible providers.',
        examples: [
          ['folderStructure', 'audioMetatags', 'nfoFile', 'txtFiles', 'opfFile', 'absMetadata'],
        ],
      }),
    ),
    podcastSearchRegion: Type.Optional(
      Type.String({
        description: 'The region to use when searching for podcasts.',
        examples: ['us'],
      }),
    ),
  },
  { ref: 'librarySettings', description: 'The settings for the library.' },
)

export type LibrarySettings = Static<typeof LibrarySettingsSchema>

export const CreatedAtSchema = Type.Integer({
  ref: 'createdAt',
  description: 'The time (in ms since POSIX epoch) when was created.',
  examples: [1633522963509],
})

export type CreatedAt = Static<typeof CreatedAtSchema>

export const LibrarySchema = Type.Object(
  {
    id: Type.Optional(LibraryIdSchema),
    name: Type.Optional(LibraryNameSchema),
    folders: Type.Optional(
      Type.Array(FolderSchema, { description: 'The folders that belong to the library.' }),
    ),
    displayOrder: Type.Optional(
      Type.Integer({
        description: 'Display position of the library in the list of libraries. Must be >= 1.',
        examples: [1],
      }),
    ),
    icon: Type.Optional(
      Type.String({
        description:
          'The selected icon for the library. See Library Icons for a list of possible icons.',
        examples: ['audiobookshelf'],
      }),
    ),
    mediaType: Type.Optional(
      Type.String({
        description:
          'The type of media that the library contains. Will be `book` or `podcast`. (Read Only)',
        examples: ['book'],
      }),
    ),
    provider: Type.Optional(
      Type.String({
        description:
          'Preferred metadata provider for the library. See Metadata Providers for a list of possible providers.',
        examples: ['audible'],
      }),
    ),
    settings: Type.Optional(LibrarySettingsSchema),
    createdAt: Type.Optional(CreatedAtSchema),
    lastUpdate: Type.Optional(UpdatedAtSchema),
  },
  { ref: 'library', description: 'A library object which includes either books or podcasts.' },
)

export type Library = Static<typeof LibrarySchema>

export const LibraryFoldersSchema = Type.Array(FolderSchema, {
  ref: 'libraryFolders',
  description: 'The folders of the library. Only specify the fullPath.',
})

export type LibraryFolders = Static<typeof LibraryFoldersSchema>

export const LibraryDisplayOrderSchema = Type.Integer({
  ref: 'libraryDisplayOrder',
  minimum: 1,
  description: 'The display order of the library. Must be >= 1.',
  examples: [1],
})

export type LibraryDisplayOrder = Static<typeof LibraryDisplayOrderSchema>

export const LibraryIconSchema = Type.String({
  ref: 'libraryIcon',
  description: 'The icon of the library. See Library Icons for a list of possible icons.',
  examples: ['audiobookshelf'],
})

export type LibraryIcon = Static<typeof LibraryIconSchema>

export const LibraryMediaTypeSchema = Type.String({
  ref: 'libraryMediaType',
  description: 'The type of media that the library contains. Must be `book` or `podcast`.',
  examples: ['book'],
})

export type LibraryMediaType = Static<typeof LibraryMediaTypeSchema>

export const LibraryProviderSchema = Type.String({
  ref: 'libraryProvider',
  description:
    'Preferred metadata provider for the library. See Metadata Providers for a list of possible providers.',
  examples: ['audible'],
})

export type LibraryProvider = Static<typeof LibraryProviderSchema>

export const AuthorExpandedSchema = Type.Intersect(
  [
    AuthorSchema,
    Type.Object({
      numBooks: Type.Optional(
        Type.Integer({
          description: 'The number of books associated with the author in the library.',
          examples: [1],
        }),
      ),
    }),
  ],
  {
    ref: 'authorExpanded',
    description: 'The author schema with the total number of books in the library.',
  },
)

export type AuthorExpanded = Static<typeof AuthorExpandedSchema>

export const TotalSchema = Type.Integer({
  ref: 'total',
  description: 'The total number of items in the response.',
  examples: [100],
})

export type Total = Static<typeof TotalSchema>

export const LimitSchema = Type.Optional(
  Type.Integer({
    ref: 'limit',
    description: 'The number of items to return. If 0, no items are returned.',
    examples: [10],
    default: 0,
  }),
)

export type Limit = Static<typeof LimitSchema>

export const PageSchema = Type.Optional(
  Type.Integer({
    ref: 'page',
    description:
      'The page number (zero indexed) to return. If no limit is specified, then page will have no effect.',
    examples: [1],
    default: 0,
  }),
)

export type Page = Static<typeof PageSchema>

export const SortBySchema = Type.String({
  ref: 'sortBy',
  description: 'The field to sort by from the request.',
  examples: ['media.metadata.title'],
})

export type SortBy = Static<typeof SortBySchema>

export const SortDescSchema = Type.Boolean({
  ref: 'sortDesc',
  description: 'Whether to sort in descending order.',
  examples: [true],
})

export type SortDesc = Static<typeof SortDescSchema>

export const FilterBySchema = Type.String({
  ref: 'filterBy',
  description: 'The field to filter by from the request. TODO',
  examples: ['media.metadata.title'],
})

export type FilterBy = Static<typeof FilterBySchema>

export const MinifiedSchema = Type.Optional(
  Type.Boolean({
    ref: 'minified',
    description: 'Return minified items if true.',
    examples: [true],
    default: false,
  }),
)

export type Minified = Static<typeof MinifiedSchema>

export const CollapseSeriesSchema = Type.Boolean({
  ref: 'collapseSeries',
  description: 'Whether collapse series was set in the request.',
  examples: [true],
})

export type CollapseSeries = Static<typeof CollapseSeriesSchema>

export const LibraryIncludeSchema = Type.String({
  ref: 'libraryInclude',
  description: 'The fields to include in the response. The only current option is `rssfeed`.',
  examples: ['rssfeed'],
})

export type LibraryInclude = Static<typeof LibraryIncludeSchema>

export const SequenceSchema = Type.Union([
  Type.String({ ref: 'sequence', description: 'The position in the series the book is.' }),
  Type.Null(),
])

export type Sequence = Static<typeof SequenceSchema>

export const LibraryItemSequenceSchema = Type.Intersect(
  [LibraryItemBaseSchema, Type.Object({ sequence: Type.Optional(SequenceSchema) })],
  {
    ref: 'libraryItemSequence',
    description:
      'A single item on the server, like a book or podcast. Includes series sequence information.',
  },
)

export type LibraryItemSequence = Static<typeof LibraryItemSequenceSchema>

export const SeriesBooksSchema = Type.Object(
  {
    id: Type.Optional(SeriesIdSchema),
    name: Type.Optional(SeriesNameSchema),
    addedAt: Type.Optional(AddedAtSchema),
    nameIgnorePrefix: Type.Optional(
      Type.String({ description: 'The name of the series with any prefix moved to the end.' }),
    ),
    nameIgnorePrefixSort: Type.Optional(
      Type.String({ description: 'The name of the series with any prefix removed.' }),
    ),
    type: Type.Optional(Type.String({ description: 'Will always be `series`.' })),
    books: Type.Optional(
      Type.Array(LibraryItemSequenceSchema, {
        description:
          'The library items that contain the books in the series. A sequence attribute that denotes the position in the series the book is in, is tacked on.',
      }),
    ),
    totalDuration: Type.Optional(
      Type.Number({
        description: 'The combined duration (in seconds) of all books in the series.',
      }),
    ),
  },
  {
    ref: 'seriesBooks',
    description: 'A series object which includes the name and books in the series.',
  },
)

export type SeriesBooks = Static<typeof SeriesBooksSchema>

export const SeriesDescriptionSchema = Type.Union([
  Type.String({
    ref: 'seriesDescription',
    description: 'A description for the series. Will be null if there is none.',
    examples: [
      'The Sword of Truth is a series of twenty one epic fantasy novels written by Terry Goodkind.',
    ],
  }),
  Type.Null(),
])

export type SeriesDescription = Static<typeof SeriesDescriptionSchema>

export const SeriesSchema = Type.Object(
  {
    id: Type.Optional(SeriesIdSchema),
    name: Type.Optional(SeriesNameSchema),
    description: Type.Optional(SeriesDescriptionSchema),
    addedAt: Type.Optional(AddedAtSchema),
    updatedAt: Type.Optional(UpdatedAtSchema),
  },
  {
    ref: 'series',
    description: 'A series object which includes the name and description of the series.',
  },
)

export type Series = Static<typeof SeriesSchema>

export const SeriesProgressSchema = Type.Object(
  {
    libraryItemIds: Type.Optional(
      Type.Array(LibraryItemIdSchema, {
        description: 'The IDs of the library items in the series.',
      }),
    ),
    libraryItemIdsFinished: Type.Optional(
      Type.Array(LibraryItemIdSchema, {
        description: 'The IDs of the library items in the series that are finished.',
      }),
    ),
    isFinished: Type.Optional(Type.Boolean({ description: 'Whether the series is finished.' })),
  },
  { ref: 'seriesProgress', description: "The user's progress of a series." },
)

export type SeriesProgress = Static<typeof SeriesProgressSchema>

export const SeriesWithProgressAndRSSSchema = Type.Union(
  [
    SeriesSchema,
    Type.Object({
      progress: Type.Optional(SeriesProgressSchema),
      rssFeed: Type.Optional(
        Type.String({ description: 'The RSS feed for the series.', examples: ['TBD'] }),
      ),
    }),
  ],
  {
    ref: 'seriesWithProgressAndRSS',
    description: 'A series object which includes the name and progress of the series.',
  },
)

export type SeriesWithProgressAndRSS = Static<typeof SeriesWithProgressAndRSSSchema>

export const NotificationEventSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the notification event. The names and allowable values are defined at https://github.com/advplyr/audiobookshelf/blob/master/server/utils/notifications.js',
      }),
    ),
    requiresLibrary: Type.Optional(
      Type.Boolean({
        description: 'Whether the notification event depends on a library existing.',
      }),
    ),
    libraryMediaType: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The type of media of the library the notification depends on existing. Will not exist if requiresLibrary is false.',
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description of the notification event.' }),
    ),
    variables: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The variables of the notification event that can be used in the notification templates.',
      }),
    ),
    defaults: Type.Optional(
      Type.Object({
        title: Type.Optional(
          Type.String({
            description:
              'The default title template for notifications using the notification event.',
          }),
        ),
        body: Type.Optional(
          Type.String({
            description:
              'The default body template for notifications using the notification event.',
          }),
        ),
      }),
    ),
    testData: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The keys of the testData object will match the list of variables. The values will be the data used when sending a test notification.',
      }),
    ),
  },
  { ref: 'NotificationEvent' },
)

export type NotificationEvent = Static<typeof NotificationEventSchema>

export const NotificationIdSchema = Type.String({
  ref: 'notificationId',
  description: 'The ID of the notification.',
  examples: ['notification-settings'],
})

export type NotificationId = Static<typeof NotificationIdSchema>

export const AppriseApiUrlSchema = Type.Union([
  Type.String({
    ref: 'appriseApiUrl',
    description: 'The full URL where the Apprise API to use is located.',
  }),
  Type.Null(),
])

export type AppriseApiUrl = Static<typeof AppriseApiUrlSchema>

export const LibraryIdNullableSchema = Type.Union([
  Type.String({
    ref: 'libraryIdNullable',
    format: 'uuid',
    description: 'The ID of the library. Applies to all libraries if `null`.',
    examples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'],
  }),
  Type.Null(),
])

export type LibraryIdNullable = Static<typeof LibraryIdNullableSchema>

export const NotificationEventNameSchema = Type.Union(
  [
    Type.Literal('onPodcastEpisodeDownloaded'),
    Type.Literal('onBackupCompleted'),
    Type.Literal('onBackupFailed'),
    Type.Literal('onTest'),
  ],
  {
    ref: 'notificationEventName',
    description: 'The name of the event the notification will fire on.',
  },
)

export type NotificationEventName = Static<typeof NotificationEventNameSchema>

export const UrlsSchema = Type.Array(Type.String(), {
  ref: 'urls',
  description: 'The Apprise URLs to use for the notification.',
  examples: ['http://192.168.0.3:8000/notify/my-cool-notification'],
})

export type Urls = Static<typeof UrlsSchema>

export const TitleTemplateSchema = Type.String({
  ref: 'titleTemplate',
  description: 'The template for the notification title.',
  examples: ['New {{podcastTitle}} Episode!'],
})

export type TitleTemplate = Static<typeof TitleTemplateSchema>

export const BodyTemplateSchema = Type.String({
  ref: 'bodyTemplate',
  description: 'The template for the notification body.',
  examples: ['{{episodeTitle}} has been added to {{libraryName}} library.'],
})

export type BodyTemplate = Static<typeof BodyTemplateSchema>

export const EnabledSchema = Type.Optional(
  Type.Boolean({
    ref: 'enabled',
    description: 'Whether the notification is enabled.',
    default: false,
  }),
)

export type Enabled = Static<typeof EnabledSchema>

export const NotificationTypeSchema = Type.Optional(
  Type.Union([
    Type.Union(
      [
        Type.Literal('info'),
        Type.Literal('success'),
        Type.Literal('warning'),
        Type.Literal('failure'),
      ],
      { ref: 'notificationType', description: "The notification's type.", default: 'info' },
    ),
    Type.Null(),
  ]),
)

export type NotificationType = Static<typeof NotificationTypeSchema>

export const NotificationSchema = Type.Object(
  {
    id: Type.Optional(NotificationIdSchema),
    libraryId: Type.Optional(LibraryIdNullableSchema),
    eventName: Type.Optional(NotificationEventNameSchema),
    urls: Type.Optional(UrlsSchema),
    titleTemplate: Type.Optional(TitleTemplateSchema),
    bodyTemplate: Type.Optional(BodyTemplateSchema),
    enabled: Type.Optional(EnabledSchema),
    type: Type.Optional(NotificationTypeSchema),
    lastFiredAt: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The time (in ms since POSIX epoch) when the notification was last fired. Will be null if the notification has not fired.',
        }),
        Type.Null(),
      ]),
    ),
    lastAttemptFailed: Type.Optional(
      Type.Boolean({ description: 'Whether the last notification attempt failed.' }),
    ),
    numConsecutiveFailedAttempts: Type.Optional(
      Type.Integer({
        description: 'The number of consecutive times the notification has failed.',
        default: 0,
      }),
    ),
    numTimesFired: Type.Optional(
      Type.Integer({ description: 'The number of times the notification has fired.', default: 0 }),
    ),
    createdAt: Type.Optional(CreatedAtSchema),
  },
  { ref: 'Notification' },
)

export type Notification = Static<typeof NotificationSchema>

export const MaxFailedAttemptsSchema = Type.Optional(
  Type.Integer({
    ref: 'maxFailedAttempts',
    minimum: 0,
    description: 'The maximum number of times a notification fails before being disabled.',
    default: 5,
  }),
)

export type MaxFailedAttempts = Static<typeof MaxFailedAttemptsSchema>

export const MaxNotificationQueueSchema = Type.Integer({
  ref: 'maxNotificationQueue',
  description:
    'The maximum number of notifications in the notification queue before events are ignored.',
})

export type MaxNotificationQueue = Static<typeof MaxNotificationQueueSchema>

export const NotificationSettingsSchema = Type.Object(
  {
    id: Type.Optional(NotificationIdSchema),
    appriseType: Type.Optional(
      Type.String({
        description: 'The type of Apprise that will be used. At the moment, only api is available.',
      }),
    ),
    appriseApiUrl: Type.Optional(AppriseApiUrlSchema),
    notifications: Type.Optional(
      Type.Array(NotificationSchema, { description: 'The set notifications.' }),
    ),
    maxFailedAttempts: Type.Optional(MaxFailedAttemptsSchema),
    maxNotificationQueue: Type.Optional(MaxNotificationQueueSchema),
    notificationDelay: Type.Optional(
      Type.Integer({ description: 'The time (in ms) between notification pushes.' }),
    ),
  },
  { ref: 'NotificationSettings' },
)

export type NotificationSettings = Static<typeof NotificationSettingsSchema>

export const PodcastIdSchema = Type.String({
  ref: 'podcastId',
  format: 'uuid',
  description: 'The ID of podcasts and podcast episodes after 2.3.0.',
  examples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'],
})

export type PodcastId = Static<typeof PodcastIdSchema>

export const PodcastMetadataSchema = Type.Object(
  {
    title: Type.Optional(
      Type.Union([Type.String({ description: 'The title of the podcast.' }), Type.Null()]),
    ),
    author: Type.Optional(
      Type.Union([Type.String({ description: 'The author of the podcast.' }), Type.Null()]),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'The description of the podcast.' }), Type.Null()]),
    ),
    releaseDate: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'The release date of the podcast.' }),
        Type.Null(),
      ]),
    ),
    genres: Type.Optional(Type.Array(Type.String(), { description: 'The genres of the podcast.' })),
    feedUrl: Type.Optional(
      Type.Union([Type.String({ description: 'The URL of the podcast feed.' }), Type.Null()]),
    ),
    imageUrl: Type.Optional(
      Type.Union([Type.String({ description: "The URL of the podcast's image." }), Type.Null()]),
    ),
    itunesPageUrl: Type.Optional(
      Type.Union([
        Type.String({ description: "The URL of the podcast's iTunes page." }),
        Type.Null(),
      ]),
    ),
    itunesId: Type.Optional(
      Type.Union([Type.String({ description: 'The iTunes ID of the podcast.' }), Type.Null()]),
    ),
    itunesArtistId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The iTunes artist ID of the podcast.' }),
        Type.Null(),
      ]),
    ),
    explicit: Type.Optional(
      Type.Boolean({ description: 'Whether the podcast contains explicit content.' }),
    ),
    language: Type.Optional(
      Type.Union([Type.String({ description: 'The language of the podcast.' }), Type.Null()]),
    ),
    type: Type.Optional(
      Type.Union([
        Type.String({ description: 'The type of podcast (e.g., episodic, serial).' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PodcastMetadata', description: 'Metadata for a podcast.' },
)

export type PodcastMetadata = Static<typeof PodcastMetadataSchema>

export const OldPodcastIdSchema = Type.Union([
  Type.String({
    ref: 'oldPodcastId',
    description: 'The ID of podcasts on server version 2.2.23 and before.',
    examples: ['pod_o78uaoeuh78h6aoeif'],
  }),
  Type.Null(),
])

export type OldPodcastId = Static<typeof OldPodcastIdSchema>

export const FileMetadataSchema = Type.Union([
  Type.Object(
    {
      filename: Type.Optional(
        Type.String({
          description: 'The filename of the file.',
          examples: ['Wizards First Rule 01.mp3'],
        }),
      ),
      ext: Type.Optional(
        Type.String({ description: 'The file extension of the file.', examples: ['.mp3'] }),
      ),
      path: Type.Optional(
        Type.String({
          description: 'The absolute path on the server of the file.',
          examples: [
            '/audiobooks/Terry Goodkind/Sword of Truth/Wizards First Rule/Terry Goodkind - SOT Bk01 - Wizards First Rule 01.mp3',
          ],
        }),
      ),
      relPath: Type.Optional(
        Type.String({
          description: "The path of the file, relative to the book's or podcast's folder.",
          examples: ['Wizards First Rule 01.mp3'],
        }),
      ),
      size: Type.Optional(SizeSchema),
      mtimeMs: Type.Optional(
        Type.Integer({
          description:
            'The time (in ms since POSIX epoch) when the file was last modified on disk.',
          examples: [1632223180278],
        }),
      ),
      ctimeMs: Type.Optional(
        Type.Integer({
          description:
            'The time (in ms since POSIX epoch) when the file status was changed on disk.',
          examples: [1645978261001],
        }),
      ),
      birthtimeMs: Type.Optional(
        Type.Integer({
          description:
            'The time (in ms since POSIX epoch) when the file was created on disk. Will be 0 if unknown.',
          examples: [0],
        }),
      ),
    },
    {
      ref: 'fileMetadata',
      description:
        'The metadata for a file, including the path, size, and unix timestamps of the file.',
    },
  ),
  Type.Null(),
])

export type FileMetadata = Static<typeof FileMetadataSchema>

export const BookChapterSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The ID of the book chapter.', examples: [0] })),
    start: Type.Optional(
      Type.Integer({
        description: 'When in the book (in seconds) the chapter starts.',
        examples: [0],
      }),
    ),
    end: Type.Optional(
      Type.Number({
        description: 'When in the book (in seconds) the chapter ends.',
        examples: [6004.6675],
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'The title of the chapter.',
        examples: ['Wizards First Rule 01 Chapter 1'],
      }),
    ),
  },
  { ref: 'bookChapter', description: 'A book chapter. Includes the title and timestamps.' },
)

export type BookChapter = Static<typeof BookChapterSchema>

export const AudioMetaTagsSchema = Type.Object(
  {
    tagAlbum: Type.Optional(Type.Union([Type.String({ examples: ['SOT Bk01'] }), Type.Null()])),
    tagArtist: Type.Optional(
      Type.Union([Type.String({ examples: ['Terry Goodkind'] }), Type.Null()]),
    ),
    tagGenre: Type.Optional(
      Type.Union([Type.String({ examples: ['Audiobook Fantasy'] }), Type.Null()]),
    ),
    tagTitle: Type.Optional(
      Type.Union([Type.String({ examples: ['Wizards First Rule 01'] }), Type.Null()]),
    ),
    tagSeries: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tagSeriesPart: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tagTrack: Type.Optional(Type.Union([Type.String({ examples: ['01/20'] }), Type.Null()])),
    tagDisc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tagSubtitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tagAlbumArtist: Type.Optional(
      Type.Union([Type.String({ examples: ['Terry Goodkind'] }), Type.Null()]),
    ),
    tagDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tagComposer: Type.Optional(
      Type.Union([Type.String({ examples: ['Terry Goodkind'] }), Type.Null()]),
    ),
    tagPublisher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tagComment: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tagDescription: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tagEncoder: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tagEncodedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tagIsbn: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tagLanguage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tagASIN: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tagOverdriveMediaMarker: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tagOriginalYear: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tagReleaseCountry: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tagReleaseType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tagReleaseStatus: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tagISRC: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tagMusicBrainzTrackId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tagMusicBrainzAlbumId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tagMusicBrainzAlbumArtistId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tagMusicBrainzArtistId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'audioMetaTags',
    description:
      'ID3 metadata tags pulled from the audio file on import. Only non-null tags will be returned in requests.',
  },
)

export type AudioMetaTags = Static<typeof AudioMetaTagsSchema>

export const AudioFileSchema = Type.Object(
  {
    index: Type.Optional(
      Type.Integer({ description: 'The index of the audio file.', examples: [1] }),
    ),
    ino: Type.Optional(InodeSchema),
    metadata: Type.Optional(FileMetadataSchema),
    addedAt: Type.Optional(AddedAtSchema),
    updatedAt: Type.Optional(UpdatedAtSchema),
    trackNumFromMeta: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The track number of the audio file as pulled from the file's metadata. Will be null if unknown.",
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    discNumFromMeta: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The disc number of the audio file as pulled from the file's metadata. Will be null if unknown.",
        }),
        Type.Null(),
      ]),
    ),
    trackNumFromFilename: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "The track number of the audio file as determined from the file's name. Will be null if unknown.",
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    discNumFromFilename: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The disc number of the audio file as determined from the file's name. Will be null if unknown.",
        }),
        Type.Null(),
      ]),
    ),
    manuallyVerified: Type.Optional(
      Type.Boolean({ description: 'Whether the audio file has been manually verified by a user.' }),
    ),
    invalid: Type.Optional(
      Type.Boolean({ description: 'Whether the audio file is missing from the server.' }),
    ),
    exclude: Type.Optional(
      Type.Boolean({ description: 'Whether the audio file has been marked for exclusion.' }),
    ),
    error: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Any error with the audio file. Will be null if there is none.',
        }),
        Type.Null(),
      ]),
    ),
    format: Type.Optional(
      Type.String({
        description: 'The format of the audio file.',
        examples: ['MP2/3 (MPEG audio layer 2/3)'],
      }),
    ),
    duration: Type.Optional(DurationSecSchema),
    bitRate: Type.Optional(
      Type.Integer({
        description: 'The bit rate (in bit/s) of the audio file.',
        examples: [64000],
      }),
    ),
    language: Type.Optional(
      Type.Union([Type.String({ description: 'The language of the audio file.' }), Type.Null()]),
    ),
    codec: Type.Optional(
      Type.String({ description: 'The codec of the audio file.', examples: ['mp3'] }),
    ),
    timeBase: Type.Optional(
      Type.String({ description: 'The time base of the audio file.', examples: ['1/14112000'] }),
    ),
    channels: Type.Optional(
      Type.Integer({ description: 'The number of channels the audio file has.', examples: [2] }),
    ),
    channelLayout: Type.Optional(
      Type.String({
        description: "The layout of the audio file's channels.",
        examples: ['stereo'],
      }),
    ),
    chapters: Type.Optional(
      Type.Array(BookChapterSchema, {
        description: 'If the audio file is part of an audiobook, the chapters the file contains.',
      }),
    ),
    embeddedCoverArt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The type of embedded cover art in the audio file. Will be null if none exists.',
        }),
        Type.Null(),
      ]),
    ),
    metaTags: Type.Optional(AudioMetaTagsSchema),
    mimeType: Type.Optional(
      Type.String({ description: 'The MIME type of the audio file.', examples: ['audio/mpeg'] }),
    ),
  },
  {
    ref: 'audioFile',
    description: 'An audio file for a book. Includes audio metadata and track numbers.',
  },
)

export type AudioFile = Static<typeof AudioFileSchema>

export const AudioTrackSchema = Type.Object(
  {
    index: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The index of the audio track.', examples: [null] }),
        Type.Null(),
      ]),
    ),
    startOffset: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'The start offset of the audio track in seconds.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    duration: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'The duration of the audio track in seconds.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    title: Type.Optional(
      Type.Union([
        Type.String({ description: 'The title of the audio track.', examples: [null] }),
        Type.Null(),
      ]),
    ),
    contentUrl: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The URL where the audio track content is located.',
          examples: ['`/api/items/${itemId}/file/${audioFile.ino}`'],
        }),
        Type.Null(),
      ]),
    ),
    mimeType: Type.Optional(
      Type.Union([
        Type.String({ description: 'The MIME type of the audio track.', examples: [null] }),
        Type.Null(),
      ]),
    ),
    codec: Type.Optional(
      Type.Union([
        Type.String({ description: 'The codec used for the audio track.', examples: ['aac'] }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(FileMetadataSchema),
  },
  { ref: 'AudioTrack', description: 'Represents an audio track with various properties.' },
)

export type AudioTrack = Static<typeof AudioTrackSchema>

export const PodcastEpisodeSchema = Type.Object(
  {
    libraryItemId: Type.Optional(LibraryItemIdSchema),
    podcastId: Type.Optional(PodcastIdSchema),
    id: Type.Optional(PodcastIdSchema),
    oldEpisodeId: Type.Optional(OldPodcastIdSchema),
    index: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The index of the episode within the podcast.' }),
        Type.Null(),
      ]),
    ),
    season: Type.Optional(
      Type.Union([Type.String({ description: 'The season number of the episode.' }), Type.Null()]),
    ),
    episode: Type.Optional(
      Type.Union([
        Type.String({ description: 'The episode number within the season.' }),
        Type.Null(),
      ]),
    ),
    episodeType: Type.Optional(
      Type.Union([
        Type.String({ description: 'The type of episode (e.g., full, trailer).' }),
        Type.Null(),
      ]),
    ),
    title: Type.Optional(
      Type.Union([Type.String({ description: 'The title of the episode.' }), Type.Null()]),
    ),
    subtitle: Type.Optional(
      Type.Union([Type.String({ description: 'The subtitle of the episode.' }), Type.Null()]),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'The description of the episode.' }), Type.Null()]),
    ),
    enclosure: Type.Optional(
      Type.Union([
        Type.Any({ description: 'The enclosure object containing additional episode data.' }),
        Type.Null(),
      ]),
    ),
    guid: Type.Optional(
      Type.Union([
        Type.String({ description: 'The globally unique identifier for the episode.' }),
        Type.Null(),
      ]),
    ),
    pubDate: Type.Optional(
      Type.Union([
        Type.String({ description: 'The publication date of the episode.' }),
        Type.Null(),
      ]),
    ),
    chapters: Type.Optional(
      Type.Array(Type.Object({}), { description: 'The chapters within the episode.' }),
    ),
    audioFile: Type.Optional(AudioFileSchema),
    publishedAt: Type.Optional(CreatedAtSchema),
    addedAt: Type.Optional(AddedAtSchema),
    updatedAt: Type.Optional(UpdatedAtSchema),
    audioTrack: Type.Optional(AudioTrackSchema),
    duration: Type.Optional(DurationSecSchema),
    size: Type.Optional(SizeSchema),
  },
  { ref: 'PodcastEpisode', description: 'A single episode of a podcast.' },
)

export type PodcastEpisode = Static<typeof PodcastEpisodeSchema>

export const AutoDownloadEpisodesSchema = Type.Boolean({
  ref: 'autoDownloadEpisodes',
  description: 'Whether episodes are automatically downloaded.',
})

export type AutoDownloadEpisodes = Static<typeof AutoDownloadEpisodesSchema>

export const PodcastSchema = Type.Object(
  {
    id: Type.Optional(PodcastIdSchema),
    libraryItemId: Type.Optional(LibraryItemIdSchema),
    metadata: Type.Optional(PodcastMetadataSchema),
    coverPath: Type.Optional(
      Type.Union([
        Type.String({ description: "The file path to the podcast's cover image." }),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), { description: 'The tags associated with the podcast.' }),
    ),
    episodes: Type.Optional(
      Type.Array(PodcastEpisodeSchema, { description: 'The episodes of the podcast.' }),
    ),
    autoDownloadEpisodes: Type.Optional(AutoDownloadEpisodesSchema),
    autoDownloadSchedule: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The schedule for automatic episode downloads, in cron format.',
        }),
        Type.Null(),
      ]),
    ),
    lastEpisodeCheck: Type.Optional(
      Type.Integer({ description: 'The timestamp of the last episode check.' }),
    ),
    maxEpisodesToKeep: Type.Optional(
      Type.Integer({ description: 'The maximum number of episodes to keep.' }),
    ),
    maxNewEpisodesToDownload: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of new episodes to download when automatically downloading epsiodes.',
      }),
    ),
    lastCoverSearch: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The timestamp of the last cover search.' }),
        Type.Null(),
      ]),
    ),
    lastCoverSearchQuery: Type.Optional(
      Type.Union([
        Type.String({ description: 'The query used for the last cover search.' }),
        Type.Null(),
      ]),
    ),
    size: Type.Optional(Type.Integer({ description: 'The total size of all episodes in bytes.' })),
    duration: Type.Optional(
      Type.Integer({ description: 'The total duration of all episodes in seconds.' }),
    ),
    numTracks: Type.Optional(
      Type.Integer({ description: 'The number of tracks (episodes) in the podcast.' }),
    ),
    latestEpisodePublished: Type.Optional(
      Type.Integer({ description: 'The timestamp of the most recently published episode.' }),
    ),
  },
  { ref: 'Podcast', description: 'A podcast containing multiple episodes.' },
)

export type Podcast = Static<typeof PodcastSchema>

export const MinifiedParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 0,
        () => 'must be >= 0',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const DescParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)

export const BearerAuthSecurityScheme = {
  description: 'Bearer authentication',
  type: 'http',
  scheme: 'bearer',
}

export const Author404Response = {
  description: 'Author not found.',
  content: {
    'text/html': {
      schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Author not found.'] }))),
    },
  },
}
export const Email200Response = {
  description: 'Successful response - Email',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmailSettingsSchema)) } },
}
export const Ereader200Response = {
  description: 'Successful response - Ereader',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ ereaderDevices: Type.Optional(Type.Array(EreaderDeviceObjectSchema)) }),
        ),
      ),
    },
  },
}
export const Library200Response = {
  description: 'Library found.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(LibrarySchema)) } },
}
export const Library404Response = {
  description: 'Library not found.',
  content: {
    'text/html': {
      schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Library not found.'] }))),
    },
  },
}
export const Notification404Response = {
  description: 'An admin user is required or notification with the given ID not found.',
  content: {
    'text/html': {
      schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Series not found.'] }))),
    },
  },
}
export const Notification200Response = {
  description: 'Notification endpoint success.',
  content: {
    'text/html': { schema: resolver(toStandardSchemaV1(Type.String({ examples: ['OK'] }))) },
  },
}
export const Series404Response = {
  description: 'Series not found.',
  content: {
    'text/html': {
      schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Series not found.'] }))),
    },
  },
}
