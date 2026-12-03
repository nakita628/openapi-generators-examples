import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AuthorIdSchema = z
  .uuid()
  .meta({
    description: 'The ID of the author.',
    examples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'],
  })

export type AuthorId = z.infer<typeof AuthorIdSchema>

export const AuthorAsinSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'The Audible identifier (ASIN) of the author. Will be null if unknown. Not the Amazon identifier.',
    examples: ['B000APZOQA'],
  })

export type AuthorAsin = z.infer<typeof AuthorAsinSchema>

export const AuthorNameSchema = z
  .string()
  .meta({ description: 'The name of the author.', examples: ['Terry Goodkind'] })

export type AuthorName = z.infer<typeof AuthorNameSchema>

export const AuthorDescriptionSchema = z
  .string()
  .nullable()
  .meta({ description: 'The new description of the author.', examples: ['Terry Goodkind is a'] })

export type AuthorDescription = z.infer<typeof AuthorDescriptionSchema>

export const AuthorImagePathSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'The absolute path for the author image. This will be in the `metadata/` directory. Will be null if there is no image.',
    examples: ['/metadata/authors/aut_z3leimgybl7uf3y4ab.jpg'],
  })

export type AuthorImagePath = z.infer<typeof AuthorImagePathSchema>

export const AddedAtSchema = z
  .int()
  .meta({
    description: 'The time (in ms since POSIX epoch) when added to the server.',
    examples: [1633522963509],
  })

export type AddedAt = z.infer<typeof AddedAtSchema>

export const UpdatedAtSchema = z
  .int()
  .meta({
    description: 'The time (in ms since POSIX epoch) when last updated.',
    examples: [1633522963509],
  })

export type UpdatedAt = z.infer<typeof UpdatedAtSchema>

export const LibraryItemIdSchema = z
  .uuid()
  .meta({
    description: 'The ID of library items after 2.3.0.',
    examples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'],
  })

export type LibraryItemId = z.infer<typeof LibraryItemIdSchema>

export const OldLibraryItemIdSchema = z
  .string()
  .nullable()
  .meta({
    description: 'The ID of library items on server version 2.2.23 and before.',
    examples: ['li_o78uaoeuh78h6aoeif'],
  })

export type OldLibraryItemId = z.infer<typeof OldLibraryItemIdSchema>

export const InodeSchema = z
  .string()
  .meta({
    description: 'The inode of the item in the file system.',
    examples: ['649644248522215260'],
  })

export type Inode = z.infer<typeof InodeSchema>

export const LibraryIdSchema = z
  .uuid()
  .meta({
    description: 'The ID of the library.',
    examples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'],
  })

export type LibraryId = z.infer<typeof LibraryIdSchema>

export const FolderIdSchema = z
  .uuid()
  .meta({
    description: 'The ID of the folder.',
    examples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'],
  })

export type FolderId = z.infer<typeof FolderIdSchema>

export const MediaTypeSchema = z
  .enum(['book', 'podcast'])
  .meta({ description: 'The type of media, will be book or podcast.' })

export type MediaType = z.infer<typeof MediaTypeSchema>

export const LibraryItemBaseSchema = z
  .object({
    id: LibraryItemIdSchema.exactOptional(),
    oldLibraryItemId: OldLibraryItemIdSchema.exactOptional(),
    ino: InodeSchema.exactOptional(),
    libraryId: LibraryIdSchema.exactOptional(),
    folderId: FolderIdSchema.exactOptional(),
    path: z
      .string()
      .meta({ description: 'The path of the library item on the server.' })
      .exactOptional(),
    relPath: z
      .string()
      .meta({ description: 'The path, relative to the library folder, of the library item.' })
      .exactOptional(),
    isFile: z
      .boolean()
      .meta({
        description: 'Whether the library item is a single file in the root of the library folder.',
      })
      .exactOptional(),
    mtimeMs: z
      .int()
      .meta({
        description:
          'The time (in ms since POSIX epoch) when the library item was last modified on disk.',
      })
      .exactOptional(),
    ctimeMs: z
      .int()
      .meta({
        description:
          'The time (in ms since POSIX epoch) when the library item status was changed on disk.',
      })
      .exactOptional(),
    birthtimeMs: z
      .int()
      .meta({
        description:
          'The time (in ms since POSIX epoch) when the library item was created on disk. Will be 0 if unknown.',
      })
      .exactOptional(),
    addedAt: AddedAtSchema.exactOptional(),
    updatedAt: UpdatedAtSchema.exactOptional(),
    isMissing: z
      .boolean()
      .meta({ description: 'Whether the library item was scanned and no longer exists.' })
      .exactOptional(),
    isInvalid: z
      .boolean()
      .meta({ description: 'Whether the library item was scanned and no longer has media files.' })
      .exactOptional(),
    mediaType: MediaTypeSchema.exactOptional(),
  })
  .meta({ description: 'Base library item schema' })

export type LibraryItemBase = z.infer<typeof LibraryItemBaseSchema>

export const BookMetadataBaseSchema = z
  .object({
    title: z
      .string()
      .nullable()
      .meta({
        description: 'The title of the book. Will be null if unknown.',
        examples: ['Wizards First Rule'],
      })
      .exactOptional(),
    subtitle: z
      .string()
      .nullable()
      .meta({ description: 'The subtitle of the book. Will be null if there is no subtitle.' })
      .exactOptional(),
    genres: z
      .array(z.string())
      .meta({
        description: 'The genres of the book.',
        examples: [['Fantasy', 'Sci-Fi', 'Nonfiction: History']],
      })
      .exactOptional(),
    publishedYear: z
      .string()
      .nullable()
      .meta({
        description: 'The year the book was published. Will be null if unknown.',
        examples: ['2008'],
      })
      .exactOptional(),
    publishedDate: z
      .string()
      .nullable()
      .meta({ description: 'The date the book was published. Will be null if unknown.' })
      .exactOptional(),
    publisher: z
      .string()
      .nullable()
      .meta({
        description: 'The publisher of the book. Will be null if unknown.',
        examples: ['Brilliance Audio'],
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'A description for the book. Will be null if empty.',
        examples: [
          "The masterpiece that started Terry Goodkind's New York Times bestselling epic Sword of Truth In the aftermath of the brutal murder of his father, a mysterious woman, Kahlan Amnell, appears in Richard Cypher's forest sanctuary seeking help...and more. His world, his very beliefs, are shattered when ancient debts come due with thundering violence. In a dark age it takes courage to live, and more than mere courage to challenge those who hold dominion, Richard and Kahlan must take up that challenge or become the next victims. Beyond awaits a bewitching land where even the best of their hearts could betray them. Yet, Richard fears nothing so much as what secrets his sword might reveal about his own soul. Falling in love would destroy them - for reasons Richard can't imagine and Kahlan dare not say. In their darkest hour, hunted relentlessly, tormented by treachery and loss, Kahlan calls upon Richard to reach beyond his sword - to invoke within himself something more noble. Neither knows that the rules of battle have just changed...or that their time has run out. Wizard's First Rule is the beginning. One book. One Rule. Witness the birth of a legend.",
        ],
      })
      .exactOptional(),
    isbn: z
      .string()
      .nullable()
      .meta({ description: 'The ISBN of the book. Will be null if unknown.' })
      .exactOptional(),
    asin: z
      .string()
      .nullable()
      .meta({
        description: 'The ASIN of the book. Will be null if unknown.',
        examples: ['B002V0QK4C'],
      })
      .exactOptional(),
    language: z
      .string()
      .nullable()
      .meta({ description: 'The language of the book. Will be null if unknown.' })
      .exactOptional(),
    explicit: z
      .boolean()
      .meta({ description: 'Whether the book has been marked as explicit.', examples: [false] })
      .exactOptional(),
  })
  .meta({
    description:
      'The base book metadata object for minified, normal, and extended schemas to inherit from.',
  })

export type BookMetadataBase = z.infer<typeof BookMetadataBaseSchema>

export const BookMetadataMinifiedSchema = z
  .intersection(
    BookMetadataBaseSchema,
    z.object({
      titleIgnorePrefix: z
        .string()
        .meta({ description: 'The title of the book with any prefix moved to the end.' })
        .exactOptional(),
      authorName: z
        .string()
        .meta({ description: "The name of the book's author(s).", examples: ['Terry Goodkind'] })
        .exactOptional(),
      authorNameLF: z
        .string()
        .meta({
          description: "The name of the book's author(s) with last names first.",
          examples: ['Goodkind, Terry'],
        })
        .exactOptional(),
      narratorName: z
        .string()
        .meta({
          description: "The name of the audiobook's narrator(s).",
          examples: ['Sam Tsoutsouvas'],
        })
        .exactOptional(),
      seriesName: z
        .string()
        .meta({ description: "The name of the book's series.", examples: ['Sword of Truth'] })
        .exactOptional(),
    }),
  )
  .meta({ description: 'The minified metadata for a book in the database.' })

export type BookMetadataMinified = z.infer<typeof BookMetadataMinifiedSchema>

export const BookCoverPathSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'The absolute path on the server of the cover file. Will be null if there is no cover.',
    examples: ['/audiobooks/Terry Goodkind/Sword of Truth/Wizards First Rule/cover.jpg'],
  })

export type BookCoverPath = z.infer<typeof BookCoverPathSchema>

export const TagsSchema = z
  .array(z.string())
  .meta({ description: 'Tags applied to items.', examples: [['To Be Read', 'Genre: Nonfiction']] })

export type Tags = z.infer<typeof TagsSchema>

export const DurationSecSchema = z
  .number()
  .meta({
    description: 'The total length (in seconds) of the item or file.',
    examples: [33854.905],
  })

export type DurationSec = z.infer<typeof DurationSecSchema>

export const SizeSchema = z
  .int()
  .meta({ description: 'The total size (in bytes) of the item or file.', examples: [268824228] })

export type Size = z.infer<typeof SizeSchema>

export const BookMinifiedSchema = z
  .object({
    metadata: BookMetadataMinifiedSchema.exactOptional(),
    coverPath: BookCoverPathSchema.exactOptional(),
    tags: TagsSchema.exactOptional(),
    numTracks: z
      .int()
      .meta({ description: "The number of tracks the book's audio files have.", examples: [1] })
      .exactOptional(),
    numAudioFiles: z
      .int()
      .meta({ description: 'The number of audio files the book has.', examples: [1] })
      .exactOptional(),
    numChapters: z
      .int()
      .meta({ description: 'The number of chapters the book has.', examples: [1] })
      .exactOptional(),
    numMissingParts: z
      .int()
      .meta({ description: 'The total number of missing parts the book has.', examples: [0] })
      .exactOptional(),
    numInvalidAudioFiles: z
      .int()
      .meta({ description: 'The number of invalid audio files the book has.', examples: [0] })
      .exactOptional(),
    duration: DurationSecSchema.exactOptional(),
    size: SizeSchema.exactOptional(),
    ebookFormat: z
      .string()
      .nullable()
      .meta({
        description: 'The format of ebook of the book. Will be null if the book is an audiobook.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Minified book schema. Does not depend on `bookBase` because there's pretty much no overlap.",
  })

export type BookMinified = z.infer<typeof BookMinifiedSchema>

export const MediaMinifiedSchema = z
  .xor([BookMinifiedSchema])
  .meta({ description: 'The minified media of the library item.' })

export type MediaMinified = z.infer<typeof MediaMinifiedSchema>

export const LibraryItemMinifiedSchema = z
  .intersection(LibraryItemBaseSchema, z.object({ media: MediaMinifiedSchema.exactOptional() }))
  .meta({
    description: 'A single item on the server, like a book or podcast. Minified media format.',
  })

export type LibraryItemMinified = z.infer<typeof LibraryItemMinifiedSchema>

export const SeriesIdSchema = z
  .uuid()
  .meta({
    description: 'The ID of the series.',
    examples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'],
  })

export type SeriesId = z.infer<typeof SeriesIdSchema>

export const SeriesNameSchema = z
  .string()
  .meta({ description: 'The name of the series.', examples: ['Sword of Truth'] })

export type SeriesName = z.infer<typeof SeriesNameSchema>

export const AuthorSeriesSchema = z
  .object({
    id: SeriesIdSchema.exactOptional(),
    name: SeriesNameSchema.exactOptional(),
    items: z
      .array(LibraryItemMinifiedSchema)
      .meta({
        description:
          "The items in the series. Each library item's media's metadata will have a `series` attribute, a `Series Sequence`, which is the matching series.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Series and the included library items that an author has written.' })

export type AuthorSeries = z.infer<typeof AuthorSeriesSchema>

export const AuthorSchema = z
  .object({
    id: AuthorIdSchema.exactOptional(),
    asin: AuthorAsinSchema.exactOptional(),
    name: AuthorNameSchema.exactOptional(),
    description: AuthorDescriptionSchema.exactOptional(),
    imagePath: AuthorImagePathSchema.exactOptional(),
    addedAt: AddedAtSchema.exactOptional(),
    updatedAt: UpdatedAtSchema.exactOptional(),
    libraryItems: z
      .array(LibraryItemMinifiedSchema)
      .meta({ description: 'The items associated with the author' })
      .exactOptional(),
    series: z
      .array(AuthorSeriesSchema)
      .meta({ description: 'The series associated with the author' })
      .exactOptional(),
  })
  .meta({
    description:
      'An author object which includes a description and image path. The library items and series associated with the author are optionally included.',
  })

export type Author = z.infer<typeof AuthorSchema>

export const AuthorUpdatedSchema = z
  .boolean()
  .nullable()
  .meta({
    description:
      'Whether the author was updated without errors. Will not exist if author was merged.',
  })

export type AuthorUpdated = z.infer<typeof AuthorUpdatedSchema>

export const AuthorMergedSchema = z
  .boolean()
  .nullable()
  .meta({
    description:
      'Whether the author was merged with another author. Will not exist if author was updated.',
  })

export type AuthorMerged = z.infer<typeof AuthorMergedSchema>

export const ImageWidthSchema = z
  .int()
  .default(400)
  .meta({ description: 'The requested width of image in pixels.', examples: [400] })

export type ImageWidth = z.infer<typeof ImageWidthSchema>

export const ImageHeightSchema = z
  .int()
  .nullable()
  .default(null)
  .meta({
    description:
      'The requested height of image in pixels. If `null`, the height is scaled to maintain aspect ratio based on the requested width.',
    examples: [600],
  })

export type ImageHeight = z.infer<typeof ImageHeightSchema>

export const ImageFormatSchema = z
  .string()
  .default('jpeg')
  .meta({ description: 'The requested output format.', examples: ['webp'] })

export type ImageFormat = z.infer<typeof ImageFormatSchema>

export const ImageRawSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Return the raw image without scaling if true.' })

export type ImageRaw = z.infer<typeof ImageRawSchema>

export const ImageUrlSchema = z
  .url()
  .meta({
    description: 'The URL of the image to add to the server',
    examples: [
      'https://images-na.ssl-images-amazon.com/images/I/51NoQTm33OL.__01_SX120_CR0,0,120,120__.jpg',
    ],
  })

export type ImageUrl = z.infer<typeof ImageUrlSchema>

export const AuthorSearchNameSchema = z
  .string()
  .meta({
    description: 'The name of the author to use for searching.',
    examples: ['Terry Goodkind'],
  })

export type AuthorSearchName = z.infer<typeof AuthorSearchNameSchema>

export const RegionSchema = z
  .string()
  .default('us')
  .meta({ description: 'The region used to search.', examples: ['us'] })

export type Region = z.infer<typeof RegionSchema>

export const EreaderNameSchema = z
  .string()
  .meta({ description: 'The name of the e-reader device.' })

export type EreaderName = z.infer<typeof EreaderNameSchema>

export const EreaderDeviceObjectSchema = z
  .object({
    name: EreaderNameSchema,
    email: z
      .string()
      .meta({ description: 'The email address associated with the e-reader device.' }),
    availabilityOption: z
      .enum(['adminOrUp', 'userOrUp', 'guestOrUp', 'specificUsers'])
      .meta({ description: 'The availability option for the device.' }),
    users: z
      .array(z.string())
      .meta({ description: 'List of specific users allowed to access the device.' })
      .exactOptional(),
  })
  .meta({ description: 'An e-reader device configured to receive EPUB through e-mail.' })

export type EreaderDeviceObject = z.infer<typeof EreaderDeviceObjectSchema>

export const EmailSettingsSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The unique identifier for the email settings. Currently this is always `email-settings`',
        examples: ['email-settings'],
      }),
    host: z.string().nullable().meta({ description: 'The SMTP host address.' }).exactOptional(),
    port: z.int32().meta({ description: 'The port number for the SMTP server.', examples: [465] }),
    secure: z
      .boolean()
      .meta({ description: 'Indicates if the connection should use SSL/TLS.', examples: [true] }),
    rejectUnauthorized: z
      .boolean()
      .meta({
        description: 'Indicates if unauthorized SSL/TLS certificates should be rejected.',
        examples: [true],
      })
      .exactOptional(),
    user: z
      .string()
      .nullable()
      .meta({ description: 'The username for SMTP authentication.' })
      .exactOptional(),
    pass: z
      .string()
      .nullable()
      .meta({ description: 'The password for SMTP authentication.' })
      .exactOptional(),
    testAddress: z
      .string()
      .nullable()
      .meta({ description: 'The test email address used for sending test emails.' })
      .exactOptional(),
    fromAddress: z
      .string()
      .nullable()
      .meta({ description: 'The default "from" email address for outgoing emails.' })
      .exactOptional(),
    ereaderDevices: z
      .array(EreaderDeviceObjectSchema)
      .meta({ description: 'List of configured e-reader devices.' }),
  })
  .meta({
    description:
      'The email settings configuration for the server. This includes the credentials to send e-books and an array of e-reader devices.',
  })

export type EmailSettings = z.infer<typeof EmailSettingsSchema>

export const LibraryNameSchema = z
  .string()
  .meta({ description: 'The name of the library.', examples: ['My Audiobooks'] })

export type LibraryName = z.infer<typeof LibraryNameSchema>

export const FolderSchema = z
  .object({
    id: FolderIdSchema.exactOptional(),
    fullPath: z
      .string()
      .meta({
        description: 'The path on the server for the folder. (Read Only)',
        examples: ['/podcasts'],
      })
      .exactOptional(),
    libraryId: LibraryIdSchema.exactOptional(),
    addedAt: AddedAtSchema.exactOptional(),
  })
  .meta({ description: 'Folder used in library' })

export type Folder = z.infer<typeof FolderSchema>

export const LibrarySettingsSchema = z
  .object({
    coverAspectRatio: z
      .int()
      .meta({
        description:
          'Whether the library should use square book covers. Must be 0 (for false) or 1 (for true).',
        examples: [1],
      })
      .exactOptional(),
    disableWatcher: z
      .boolean()
      .meta({
        description: 'Whether to disable the folder watcher for the library.',
        examples: [false],
      })
      .exactOptional(),
    skipMatchingMediaWithAsin: z
      .boolean()
      .meta({
        description: 'Whether to skip matching books that already have an ASIN.',
        examples: [false],
      })
      .exactOptional(),
    skipMatchingMediaWithIsbn: z
      .boolean()
      .meta({
        description: 'Whether to skip matching books that already have an ISBN.',
        examples: [false],
      })
      .exactOptional(),
    autoScanCronExpression: z
      .string()
      .nullable()
      .meta({
        description:
          'The cron expression for when to automatically scan the library folders. If null, automatic scanning will be disabled.',
        examples: ['0 0 0 * * *'],
      })
      .exactOptional(),
    audiobooksOnly: z
      .boolean()
      .meta({
        description:
          'Whether the library should ignore ebook files and only allow ebook files to be supplementary.',
        examples: [false],
      })
      .exactOptional(),
    hideSingleBookSeries: z
      .boolean()
      .meta({ description: 'Whether to hide series with only one book.', examples: [false] })
      .exactOptional(),
    onlyShowLaterBooksInContinueSeries: z
      .boolean()
      .meta({
        description: 'Whether to only show books in a series after the highest series sequence.',
        examples: [false],
      })
      .exactOptional(),
    metadataPrecedence: z
      .array(z.string())
      .meta({
        description:
          'The precedence of metadata sources. See Metadata Providers for a list of possible providers.',
        examples: [
          ['folderStructure', 'audioMetatags', 'nfoFile', 'txtFiles', 'opfFile', 'absMetadata'],
        ],
      })
      .exactOptional(),
    podcastSearchRegion: z
      .string()
      .meta({ description: 'The region to use when searching for podcasts.', examples: ['us'] })
      .exactOptional(),
  })
  .meta({ description: 'The settings for the library.' })

export type LibrarySettings = z.infer<typeof LibrarySettingsSchema>

export const CreatedAtSchema = z
  .int()
  .meta({
    description: 'The time (in ms since POSIX epoch) when was created.',
    examples: [1633522963509],
  })

export type CreatedAt = z.infer<typeof CreatedAtSchema>

export const LibrarySchema = z
  .object({
    id: LibraryIdSchema.exactOptional(),
    name: LibraryNameSchema.exactOptional(),
    folders: z
      .array(FolderSchema)
      .meta({ description: 'The folders that belong to the library.' })
      .exactOptional(),
    displayOrder: z
      .int()
      .meta({
        description: 'Display position of the library in the list of libraries. Must be >= 1.',
        examples: [1],
      })
      .exactOptional(),
    icon: z
      .string()
      .meta({
        description:
          'The selected icon for the library. See Library Icons for a list of possible icons.',
        examples: ['audiobookshelf'],
      })
      .exactOptional(),
    mediaType: z
      .string()
      .meta({
        description:
          'The type of media that the library contains. Will be `book` or `podcast`. (Read Only)',
        examples: ['book'],
      })
      .exactOptional(),
    provider: z
      .string()
      .meta({
        description:
          'Preferred metadata provider for the library. See Metadata Providers for a list of possible providers.',
        examples: ['audible'],
      })
      .exactOptional(),
    settings: LibrarySettingsSchema.exactOptional(),
    createdAt: CreatedAtSchema.exactOptional(),
    lastUpdate: UpdatedAtSchema.exactOptional(),
  })
  .meta({ description: 'A library object which includes either books or podcasts.' })

export type Library = z.infer<typeof LibrarySchema>

export const LibraryFoldersSchema = z
  .array(FolderSchema)
  .meta({ description: 'The folders of the library. Only specify the fullPath.' })

export type LibraryFolders = z.infer<typeof LibraryFoldersSchema>

export const LibraryDisplayOrderSchema = z
  .int()
  .min(1)
  .meta({ description: 'The display order of the library. Must be >= 1.', examples: [1] })

export type LibraryDisplayOrder = z.infer<typeof LibraryDisplayOrderSchema>

export const LibraryIconSchema = z
  .string()
  .meta({
    description: 'The icon of the library. See Library Icons for a list of possible icons.',
    examples: ['audiobookshelf'],
  })

export type LibraryIcon = z.infer<typeof LibraryIconSchema>

export const LibraryMediaTypeSchema = z
  .string()
  .meta({
    description: 'The type of media that the library contains. Must be `book` or `podcast`.',
    examples: ['book'],
  })

export type LibraryMediaType = z.infer<typeof LibraryMediaTypeSchema>

export const LibraryProviderSchema = z
  .string()
  .meta({
    description:
      'Preferred metadata provider for the library. See Metadata Providers for a list of possible providers.',
    examples: ['audible'],
  })

export type LibraryProvider = z.infer<typeof LibraryProviderSchema>

export const AuthorExpandedSchema = z
  .intersection(
    AuthorSchema,
    z.object({
      numBooks: z
        .int()
        .meta({
          description: 'The number of books associated with the author in the library.',
          examples: [1],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'The author schema with the total number of books in the library.' })

export type AuthorExpanded = z.infer<typeof AuthorExpandedSchema>

export const TotalSchema = z
  .int()
  .meta({ description: 'The total number of items in the response.', examples: [100] })

export type Total = z.infer<typeof TotalSchema>

export const LimitSchema = z
  .int()
  .default(0)
  .meta({
    description: 'The number of items to return. If 0, no items are returned.',
    examples: [10],
  })

export type Limit = z.infer<typeof LimitSchema>

export const PageSchema = z
  .int()
  .default(0)
  .meta({
    description:
      'The page number (zero indexed) to return. If no limit is specified, then page will have no effect.',
    examples: [1],
  })

export type Page = z.infer<typeof PageSchema>

export const SortBySchema = z
  .string()
  .meta({
    description: 'The field to sort by from the request.',
    examples: ['media.metadata.title'],
  })

export type SortBy = z.infer<typeof SortBySchema>

export const SortDescSchema = z
  .boolean()
  .meta({ description: 'Whether to sort in descending order.', examples: [true] })

export type SortDesc = z.infer<typeof SortDescSchema>

export const FilterBySchema = z
  .string()
  .meta({
    description: 'The field to filter by from the request. TODO',
    examples: ['media.metadata.title'],
  })

export type FilterBy = z.infer<typeof FilterBySchema>

export const MinifiedSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Return minified items if true.', examples: [true] })

export type Minified = z.infer<typeof MinifiedSchema>

export const CollapseSeriesSchema = z
  .boolean()
  .meta({ description: 'Whether collapse series was set in the request.', examples: [true] })

export type CollapseSeries = z.infer<typeof CollapseSeriesSchema>

export const LibraryIncludeSchema = z
  .string()
  .meta({
    description: 'The fields to include in the response. The only current option is `rssfeed`.',
    examples: ['rssfeed'],
  })

export type LibraryInclude = z.infer<typeof LibraryIncludeSchema>

export const SequenceSchema = z
  .string()
  .nullable()
  .meta({ description: 'The position in the series the book is.' })

export type Sequence = z.infer<typeof SequenceSchema>

export const LibraryItemSequenceSchema = z
  .intersection(LibraryItemBaseSchema, z.object({ sequence: SequenceSchema.exactOptional() }))
  .meta({
    description:
      'A single item on the server, like a book or podcast. Includes series sequence information.',
  })

export type LibraryItemSequence = z.infer<typeof LibraryItemSequenceSchema>

export const SeriesBooksSchema = z
  .object({
    id: SeriesIdSchema.exactOptional(),
    name: SeriesNameSchema.exactOptional(),
    addedAt: AddedAtSchema.exactOptional(),
    nameIgnorePrefix: z
      .string()
      .meta({ description: 'The name of the series with any prefix moved to the end.' })
      .exactOptional(),
    nameIgnorePrefixSort: z
      .string()
      .meta({ description: 'The name of the series with any prefix removed.' })
      .exactOptional(),
    type: z.string().meta({ description: 'Will always be `series`.' }).exactOptional(),
    books: z
      .array(LibraryItemSequenceSchema)
      .meta({
        description:
          'The library items that contain the books in the series. A sequence attribute that denotes the position in the series the book is in, is tacked on.',
      })
      .exactOptional(),
    totalDuration: z
      .number()
      .meta({ description: 'The combined duration (in seconds) of all books in the series.' })
      .exactOptional(),
  })
  .meta({ description: 'A series object which includes the name and books in the series.' })

export type SeriesBooks = z.infer<typeof SeriesBooksSchema>

export const SeriesDescriptionSchema = z
  .string()
  .nullable()
  .meta({
    description: 'A description for the series. Will be null if there is none.',
    examples: [
      'The Sword of Truth is a series of twenty one epic fantasy novels written by Terry Goodkind.',
    ],
  })

export type SeriesDescription = z.infer<typeof SeriesDescriptionSchema>

export const SeriesSchema = z
  .object({
    id: SeriesIdSchema.exactOptional(),
    name: SeriesNameSchema.exactOptional(),
    description: SeriesDescriptionSchema.exactOptional(),
    addedAt: AddedAtSchema.exactOptional(),
    updatedAt: UpdatedAtSchema.exactOptional(),
  })
  .meta({ description: 'A series object which includes the name and description of the series.' })

export type Series = z.infer<typeof SeriesSchema>

export const SeriesProgressSchema = z
  .object({
    libraryItemIds: z
      .array(LibraryItemIdSchema)
      .meta({ description: 'The IDs of the library items in the series.' })
      .exactOptional(),
    libraryItemIdsFinished: z
      .array(LibraryItemIdSchema)
      .meta({ description: 'The IDs of the library items in the series that are finished.' })
      .exactOptional(),
    isFinished: z
      .boolean()
      .meta({ description: 'Whether the series is finished.' })
      .exactOptional(),
  })
  .meta({ description: "The user's progress of a series." })

export type SeriesProgress = z.infer<typeof SeriesProgressSchema>

export const SeriesWithProgressAndRSSSchema = z
  .xor([
    SeriesSchema,
    z.object({
      progress: SeriesProgressSchema.exactOptional(),
      rssFeed: z
        .string()
        .meta({ description: 'The RSS feed for the series.', examples: ['TBD'] })
        .exactOptional(),
    }),
  ])
  .meta({ description: 'A series object which includes the name and progress of the series.' })

export type SeriesWithProgressAndRSS = z.infer<typeof SeriesWithProgressAndRSSSchema>

export const NotificationEventSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'The name of the notification event. The names and allowable values are defined at https://github.com/advplyr/audiobookshelf/blob/master/server/utils/notifications.js',
    })
    .exactOptional(),
  requiresLibrary: z
    .boolean()
    .meta({ description: 'Whether the notification event depends on a library existing.' })
    .exactOptional(),
  libraryMediaType: z
    .string()
    .nullable()
    .meta({
      description:
        'The type of media of the library the notification depends on existing. Will not exist if requiresLibrary is false.',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'The description of the notification event.' })
    .exactOptional(),
  variables: z
    .array(z.string())
    .meta({
      description:
        'The variables of the notification event that can be used in the notification templates.',
    })
    .exactOptional(),
  defaults: z
    .object({
      title: z
        .string()
        .meta({
          description: 'The default title template for notifications using the notification event.',
        })
        .exactOptional(),
      body: z
        .string()
        .meta({
          description: 'The default body template for notifications using the notification event.',
        })
        .exactOptional(),
    })
    .exactOptional(),
  testData: z
    .record(z.string(), z.string())
    .meta({
      description:
        'The keys of the testData object will match the list of variables. The values will be the data used when sending a test notification.',
    })
    .exactOptional(),
})

export type NotificationEvent = z.infer<typeof NotificationEventSchema>

export const NotificationIdSchema = z
  .string()
  .meta({ description: 'The ID of the notification.', examples: ['notification-settings'] })

export type NotificationId = z.infer<typeof NotificationIdSchema>

export const AppriseApiUrlSchema = z
  .string()
  .nullable()
  .meta({ description: 'The full URL where the Apprise API to use is located.' })

export type AppriseApiUrl = z.infer<typeof AppriseApiUrlSchema>

export const LibraryIdNullableSchema = z
  .uuid()
  .nullable()
  .meta({
    description: 'The ID of the library. Applies to all libraries if `null`.',
    examples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'],
  })

export type LibraryIdNullable = z.infer<typeof LibraryIdNullableSchema>

export const NotificationEventNameSchema = z
  .enum(['onPodcastEpisodeDownloaded', 'onBackupCompleted', 'onBackupFailed', 'onTest'])
  .meta({ description: 'The name of the event the notification will fire on.' })

export type NotificationEventName = z.infer<typeof NotificationEventNameSchema>

export const UrlsSchema = z
  .array(z.string())
  .meta({
    description: 'The Apprise URLs to use for the notification.',
    examples: ['http://192.168.0.3:8000/notify/my-cool-notification'],
  })

export type Urls = z.infer<typeof UrlsSchema>

export const TitleTemplateSchema = z
  .string()
  .meta({
    description: 'The template for the notification title.',
    examples: ['New {{podcastTitle}} Episode!'],
  })

export type TitleTemplate = z.infer<typeof TitleTemplateSchema>

export const BodyTemplateSchema = z
  .string()
  .meta({
    description: 'The template for the notification body.',
    examples: ['{{episodeTitle}} has been added to {{libraryName}} library.'],
  })

export type BodyTemplate = z.infer<typeof BodyTemplateSchema>

export const EnabledSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Whether the notification is enabled.' })

export type Enabled = z.infer<typeof EnabledSchema>

export const NotificationTypeSchema = z
  .enum(['info', 'success', 'warning', 'failure'])
  .nullable()
  .default('info')
  .meta({ description: "The notification's type." })

export type NotificationType = z.infer<typeof NotificationTypeSchema>

export const NotificationSchema = z.object({
  id: NotificationIdSchema.exactOptional(),
  libraryId: LibraryIdNullableSchema.exactOptional(),
  eventName: NotificationEventNameSchema.exactOptional(),
  urls: UrlsSchema.exactOptional(),
  titleTemplate: TitleTemplateSchema.exactOptional(),
  bodyTemplate: BodyTemplateSchema.exactOptional(),
  enabled: EnabledSchema.exactOptional(),
  type: NotificationTypeSchema.exactOptional(),
  lastFiredAt: z
    .int()
    .nullable()
    .meta({
      description:
        'The time (in ms since POSIX epoch) when the notification was last fired. Will be null if the notification has not fired.',
    })
    .exactOptional(),
  lastAttemptFailed: z
    .boolean()
    .meta({ description: 'Whether the last notification attempt failed.' })
    .exactOptional(),
  numConsecutiveFailedAttempts: z
    .int()
    .default(0)
    .meta({ description: 'The number of consecutive times the notification has failed.' })
    .exactOptional(),
  numTimesFired: z
    .int()
    .default(0)
    .meta({ description: 'The number of times the notification has fired.' })
    .exactOptional(),
  createdAt: CreatedAtSchema.exactOptional(),
})

export type Notification = z.infer<typeof NotificationSchema>

export const MaxFailedAttemptsSchema = z
  .int()
  .min(0)
  .default(5)
  .meta({ description: 'The maximum number of times a notification fails before being disabled.' })

export type MaxFailedAttempts = z.infer<typeof MaxFailedAttemptsSchema>

export const MaxNotificationQueueSchema = z
  .int()
  .meta({
    description:
      'The maximum number of notifications in the notification queue before events are ignored.',
  })

export type MaxNotificationQueue = z.infer<typeof MaxNotificationQueueSchema>

export const NotificationSettingsSchema = z.object({
  id: NotificationIdSchema.exactOptional(),
  appriseType: z
    .string()
    .meta({
      description: 'The type of Apprise that will be used. At the moment, only api is available.',
    })
    .exactOptional(),
  appriseApiUrl: AppriseApiUrlSchema.exactOptional(),
  notifications: z
    .array(NotificationSchema)
    .meta({ description: 'The set notifications.' })
    .exactOptional(),
  maxFailedAttempts: MaxFailedAttemptsSchema.exactOptional(),
  maxNotificationQueue: MaxNotificationQueueSchema.exactOptional(),
  notificationDelay: z
    .int()
    .meta({ description: 'The time (in ms) between notification pushes.' })
    .exactOptional(),
})

export type NotificationSettings = z.infer<typeof NotificationSettingsSchema>

export const PodcastIdSchema = z
  .uuid()
  .meta({
    description: 'The ID of podcasts and podcast episodes after 2.3.0.',
    examples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'],
  })

export type PodcastId = z.infer<typeof PodcastIdSchema>

export const PodcastMetadataSchema = z
  .object({
    title: z.string().nullable().meta({ description: 'The title of the podcast.' }).exactOptional(),
    author: z
      .string()
      .nullable()
      .meta({ description: 'The author of the podcast.' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'The description of the podcast.' })
      .exactOptional(),
    releaseDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The release date of the podcast.' })
      .exactOptional(),
    genres: z.array(z.string()).meta({ description: 'The genres of the podcast.' }).exactOptional(),
    feedUrl: z
      .string()
      .nullable()
      .meta({ description: 'The URL of the podcast feed.' })
      .exactOptional(),
    imageUrl: z
      .string()
      .nullable()
      .meta({ description: "The URL of the podcast's image." })
      .exactOptional(),
    itunesPageUrl: z
      .string()
      .nullable()
      .meta({ description: "The URL of the podcast's iTunes page." })
      .exactOptional(),
    itunesId: z
      .string()
      .nullable()
      .meta({ description: 'The iTunes ID of the podcast.' })
      .exactOptional(),
    itunesArtistId: z
      .string()
      .nullable()
      .meta({ description: 'The iTunes artist ID of the podcast.' })
      .exactOptional(),
    explicit: z
      .boolean()
      .meta({ description: 'Whether the podcast contains explicit content.' })
      .exactOptional(),
    language: z
      .string()
      .nullable()
      .meta({ description: 'The language of the podcast.' })
      .exactOptional(),
    type: z
      .string()
      .nullable()
      .meta({ description: 'The type of podcast (e.g., episodic, serial).' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for a podcast.' })

export type PodcastMetadata = z.infer<typeof PodcastMetadataSchema>

export const OldPodcastIdSchema = z
  .string()
  .nullable()
  .meta({
    description: 'The ID of podcasts on server version 2.2.23 and before.',
    examples: ['pod_o78uaoeuh78h6aoeif'],
  })

export type OldPodcastId = z.infer<typeof OldPodcastIdSchema>

export const FileMetadataSchema = z
  .object({
    filename: z
      .string()
      .meta({ description: 'The filename of the file.', examples: ['Wizards First Rule 01.mp3'] })
      .exactOptional(),
    ext: z
      .string()
      .meta({ description: 'The file extension of the file.', examples: ['.mp3'] })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description: 'The absolute path on the server of the file.',
        examples: [
          '/audiobooks/Terry Goodkind/Sword of Truth/Wizards First Rule/Terry Goodkind - SOT Bk01 - Wizards First Rule 01.mp3',
        ],
      })
      .exactOptional(),
    relPath: z
      .string()
      .meta({
        description: "The path of the file, relative to the book's or podcast's folder.",
        examples: ['Wizards First Rule 01.mp3'],
      })
      .exactOptional(),
    size: SizeSchema.exactOptional(),
    mtimeMs: z
      .int()
      .meta({
        description: 'The time (in ms since POSIX epoch) when the file was last modified on disk.',
        examples: [1632223180278],
      })
      .exactOptional(),
    ctimeMs: z
      .int()
      .meta({
        description: 'The time (in ms since POSIX epoch) when the file status was changed on disk.',
        examples: [1645978261001],
      })
      .exactOptional(),
    birthtimeMs: z
      .int()
      .meta({
        description:
          'The time (in ms since POSIX epoch) when the file was created on disk. Will be 0 if unknown.',
        examples: [0],
      })
      .exactOptional(),
  })
  .nullable()
  .meta({
    description:
      'The metadata for a file, including the path, size, and unix timestamps of the file.',
  })

export type FileMetadata = z.infer<typeof FileMetadataSchema>

export const BookChapterSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The ID of the book chapter.', examples: [0] })
      .exactOptional(),
    start: z
      .int()
      .meta({ description: 'When in the book (in seconds) the chapter starts.', examples: [0] })
      .exactOptional(),
    end: z
      .number()
      .meta({
        description: 'When in the book (in seconds) the chapter ends.',
        examples: [6004.6675],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'The title of the chapter.',
        examples: ['Wizards First Rule 01 Chapter 1'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A book chapter. Includes the title and timestamps.' })

export type BookChapter = z.infer<typeof BookChapterSchema>

export const AudioMetaTagsSchema = z
  .object({
    tagAlbum: z
      .string()
      .nullable()
      .meta({ examples: ['SOT Bk01'] })
      .exactOptional(),
    tagArtist: z
      .string()
      .nullable()
      .meta({ examples: ['Terry Goodkind'] })
      .exactOptional(),
    tagGenre: z
      .string()
      .nullable()
      .meta({ examples: ['Audiobook Fantasy'] })
      .exactOptional(),
    tagTitle: z
      .string()
      .nullable()
      .meta({ examples: ['Wizards First Rule 01'] })
      .exactOptional(),
    tagSeries: z.string().nullable().exactOptional(),
    tagSeriesPart: z.string().nullable().exactOptional(),
    tagTrack: z
      .string()
      .nullable()
      .meta({ examples: ['01/20'] })
      .exactOptional(),
    tagDisc: z.string().nullable().exactOptional(),
    tagSubtitle: z.string().nullable().exactOptional(),
    tagAlbumArtist: z
      .string()
      .nullable()
      .meta({ examples: ['Terry Goodkind'] })
      .exactOptional(),
    tagDate: z.string().nullable().exactOptional(),
    tagComposer: z
      .string()
      .nullable()
      .meta({ examples: ['Terry Goodkind'] })
      .exactOptional(),
    tagPublisher: z.string().nullable().exactOptional(),
    tagComment: z.string().nullable().exactOptional(),
    tagDescription: z.string().nullable().exactOptional(),
    tagEncoder: z.string().nullable().exactOptional(),
    tagEncodedBy: z.string().nullable().exactOptional(),
    tagIsbn: z.string().nullable().exactOptional(),
    tagLanguage: z.string().nullable().exactOptional(),
    tagASIN: z.string().nullable().exactOptional(),
    tagOverdriveMediaMarker: z.string().nullable().exactOptional(),
    tagOriginalYear: z.string().nullable().exactOptional(),
    tagReleaseCountry: z.string().nullable().exactOptional(),
    tagReleaseType: z.string().nullable().exactOptional(),
    tagReleaseStatus: z.string().nullable().exactOptional(),
    tagISRC: z.string().nullable().exactOptional(),
    tagMusicBrainzTrackId: z.string().nullable().exactOptional(),
    tagMusicBrainzAlbumId: z.string().nullable().exactOptional(),
    tagMusicBrainzAlbumArtistId: z.string().nullable().exactOptional(),
    tagMusicBrainzArtistId: z.string().nullable().exactOptional(),
  })
  .meta({
    description:
      'ID3 metadata tags pulled from the audio file on import. Only non-null tags will be returned in requests.',
  })

export type AudioMetaTags = z.infer<typeof AudioMetaTagsSchema>

export const AudioFileSchema = z
  .object({
    index: z
      .int()
      .meta({ description: 'The index of the audio file.', examples: [1] })
      .exactOptional(),
    ino: InodeSchema.exactOptional(),
    metadata: FileMetadataSchema.exactOptional(),
    addedAt: AddedAtSchema.exactOptional(),
    updatedAt: UpdatedAtSchema.exactOptional(),
    trackNumFromMeta: z
      .int()
      .nullable()
      .meta({
        description:
          "The track number of the audio file as pulled from the file's metadata. Will be null if unknown.",
        examples: [1],
      })
      .exactOptional(),
    discNumFromMeta: z
      .string()
      .nullable()
      .meta({
        description:
          "The disc number of the audio file as pulled from the file's metadata. Will be null if unknown.",
      })
      .exactOptional(),
    trackNumFromFilename: z
      .int()
      .nullable()
      .meta({
        description:
          "The track number of the audio file as determined from the file's name. Will be null if unknown.",
        examples: [1],
      })
      .exactOptional(),
    discNumFromFilename: z
      .string()
      .nullable()
      .meta({
        description:
          "The disc number of the audio file as determined from the file's name. Will be null if unknown.",
      })
      .exactOptional(),
    manuallyVerified: z
      .boolean()
      .meta({ description: 'Whether the audio file has been manually verified by a user.' })
      .exactOptional(),
    invalid: z
      .boolean()
      .meta({ description: 'Whether the audio file is missing from the server.' })
      .exactOptional(),
    exclude: z
      .boolean()
      .meta({ description: 'Whether the audio file has been marked for exclusion.' })
      .exactOptional(),
    error: z
      .string()
      .nullable()
      .meta({ description: 'Any error with the audio file. Will be null if there is none.' })
      .exactOptional(),
    format: z
      .string()
      .meta({
        description: 'The format of the audio file.',
        examples: ['MP2/3 (MPEG audio layer 2/3)'],
      })
      .exactOptional(),
    duration: DurationSecSchema.exactOptional(),
    bitRate: z
      .int()
      .meta({ description: 'The bit rate (in bit/s) of the audio file.', examples: [64000] })
      .exactOptional(),
    language: z
      .string()
      .nullable()
      .meta({ description: 'The language of the audio file.' })
      .exactOptional(),
    codec: z
      .string()
      .meta({ description: 'The codec of the audio file.', examples: ['mp3'] })
      .exactOptional(),
    timeBase: z
      .string()
      .meta({ description: 'The time base of the audio file.', examples: ['1/14112000'] })
      .exactOptional(),
    channels: z
      .int()
      .meta({ description: 'The number of channels the audio file has.', examples: [2] })
      .exactOptional(),
    channelLayout: z
      .string()
      .meta({ description: "The layout of the audio file's channels.", examples: ['stereo'] })
      .exactOptional(),
    chapters: z
      .array(BookChapterSchema)
      .meta({
        description: 'If the audio file is part of an audiobook, the chapters the file contains.',
      })
      .exactOptional(),
    embeddedCoverArt: z
      .string()
      .nullable()
      .meta({
        description:
          'The type of embedded cover art in the audio file. Will be null if none exists.',
      })
      .exactOptional(),
    metaTags: AudioMetaTagsSchema.exactOptional(),
    mimeType: z
      .string()
      .meta({ description: 'The MIME type of the audio file.', examples: ['audio/mpeg'] })
      .exactOptional(),
  })
  .meta({ description: 'An audio file for a book. Includes audio metadata and track numbers.' })

export type AudioFile = z.infer<typeof AudioFileSchema>

export const AudioTrackSchema = z
  .object({
    index: z
      .int()
      .nullable()
      .meta({ description: 'The index of the audio track.', examples: [null] })
      .exactOptional(),
    startOffset: z
      .float32()
      .nullable()
      .meta({ description: 'The start offset of the audio track in seconds.', examples: [null] })
      .exactOptional(),
    duration: z
      .float32()
      .nullable()
      .meta({ description: 'The duration of the audio track in seconds.', examples: [null] })
      .exactOptional(),
    title: z
      .string()
      .nullable()
      .meta({ description: 'The title of the audio track.', examples: [null] })
      .exactOptional(),
    contentUrl: z
      .string()
      .nullable()
      .meta({
        description: 'The URL where the audio track content is located.',
        examples: ['`/api/items/${itemId}/file/${audioFile.ino}`'],
      })
      .exactOptional(),
    mimeType: z
      .string()
      .nullable()
      .meta({ description: 'The MIME type of the audio track.', examples: [null] })
      .exactOptional(),
    codec: z
      .string()
      .nullable()
      .meta({ description: 'The codec used for the audio track.', examples: ['aac'] })
      .exactOptional(),
    metadata: FileMetadataSchema.exactOptional(),
  })
  .meta({ description: 'Represents an audio track with various properties.' })

export type AudioTrack = z.infer<typeof AudioTrackSchema>

export const PodcastEpisodeSchema = z
  .object({
    libraryItemId: LibraryItemIdSchema.exactOptional(),
    podcastId: PodcastIdSchema.exactOptional(),
    id: PodcastIdSchema.exactOptional(),
    oldEpisodeId: OldPodcastIdSchema.exactOptional(),
    index: z
      .int()
      .nullable()
      .meta({ description: 'The index of the episode within the podcast.' })
      .exactOptional(),
    season: z
      .string()
      .nullable()
      .meta({ description: 'The season number of the episode.' })
      .exactOptional(),
    episode: z
      .string()
      .nullable()
      .meta({ description: 'The episode number within the season.' })
      .exactOptional(),
    episodeType: z
      .string()
      .nullable()
      .meta({ description: 'The type of episode (e.g., full, trailer).' })
      .exactOptional(),
    title: z.string().nullable().meta({ description: 'The title of the episode.' }).exactOptional(),
    subtitle: z
      .string()
      .nullable()
      .meta({ description: 'The subtitle of the episode.' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'The description of the episode.' })
      .exactOptional(),
    enclosure: z
      .any()
      .nullable()
      .meta({ description: 'The enclosure object containing additional episode data.' })
      .exactOptional(),
    guid: z
      .string()
      .nullable()
      .meta({ description: 'The globally unique identifier for the episode.' })
      .exactOptional(),
    pubDate: z
      .string()
      .nullable()
      .meta({ description: 'The publication date of the episode.' })
      .exactOptional(),
    chapters: z
      .array(z.object({}))
      .meta({ description: 'The chapters within the episode.' })
      .exactOptional(),
    audioFile: AudioFileSchema.exactOptional(),
    publishedAt: CreatedAtSchema.exactOptional(),
    addedAt: AddedAtSchema.exactOptional(),
    updatedAt: UpdatedAtSchema.exactOptional(),
    audioTrack: AudioTrackSchema.exactOptional(),
    duration: DurationSecSchema.exactOptional(),
    size: SizeSchema.exactOptional(),
  })
  .meta({ description: 'A single episode of a podcast.' })

export type PodcastEpisode = z.infer<typeof PodcastEpisodeSchema>

export const AutoDownloadEpisodesSchema = z
  .boolean()
  .meta({ description: 'Whether episodes are automatically downloaded.' })

export type AutoDownloadEpisodes = z.infer<typeof AutoDownloadEpisodesSchema>

export const PodcastSchema = z
  .object({
    id: PodcastIdSchema.exactOptional(),
    libraryItemId: LibraryItemIdSchema.exactOptional(),
    metadata: PodcastMetadataSchema.exactOptional(),
    coverPath: z
      .string()
      .nullable()
      .meta({ description: "The file path to the podcast's cover image." })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({ description: 'The tags associated with the podcast.' })
      .exactOptional(),
    episodes: z
      .array(PodcastEpisodeSchema)
      .meta({ description: 'The episodes of the podcast.' })
      .exactOptional(),
    autoDownloadEpisodes: AutoDownloadEpisodesSchema.exactOptional(),
    autoDownloadSchedule: z
      .string()
      .nullable()
      .meta({ description: 'The schedule for automatic episode downloads, in cron format.' })
      .exactOptional(),
    lastEpisodeCheck: z
      .int()
      .meta({ description: 'The timestamp of the last episode check.' })
      .exactOptional(),
    maxEpisodesToKeep: z
      .int()
      .meta({ description: 'The maximum number of episodes to keep.' })
      .exactOptional(),
    maxNewEpisodesToDownload: z
      .int()
      .meta({
        description:
          'The maximum number of new episodes to download when automatically downloading epsiodes.',
      })
      .exactOptional(),
    lastCoverSearch: z
      .int()
      .nullable()
      .meta({ description: 'The timestamp of the last cover search.' })
      .exactOptional(),
    lastCoverSearchQuery: z
      .string()
      .nullable()
      .meta({ description: 'The query used for the last cover search.' })
      .exactOptional(),
    size: z.int().meta({ description: 'The total size of all episodes in bytes.' }).exactOptional(),
    duration: z
      .int()
      .meta({ description: 'The total duration of all episodes in seconds.' })
      .exactOptional(),
    numTracks: z
      .int()
      .meta({ description: 'The number of tracks (episodes) in the podcast.' })
      .exactOptional(),
    latestEpisodePublished: z
      .int()
      .meta({ description: 'The timestamp of the most recently published episode.' })
      .exactOptional(),
  })
  .meta({ description: 'A podcast containing multiple episodes.' })

export type Podcast = z.infer<typeof PodcastSchema>

export const MinifiedParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(0),
  )
  .meta({ examples: [1] })
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(0)
export const PageParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(0)
export const DescParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(0)

export const BearerAuthSecurityScheme = {
  description: 'Bearer authentication',
  type: 'http',
  scheme: 'bearer',
}

export const Author404Response = {
  description: 'Author not found.',
  content: { 'text/html': { schema: z.string().meta({ examples: ['Author not found.'] }) } },
}
export const Email200Response = {
  description: 'Successful response - Email',
  content: { 'application/json': { schema: EmailSettingsSchema } },
}
export const Ereader200Response = {
  description: 'Successful response - Ereader',
  content: {
    'application/json': {
      schema: z.object({ ereaderDevices: z.array(EreaderDeviceObjectSchema).exactOptional() }),
    },
  },
}
export const Library200Response = {
  description: 'Library found.',
  content: { 'application/json': { schema: LibrarySchema } },
}
export const Library404Response = {
  description: 'Library not found.',
  content: { 'text/html': { schema: z.string().meta({ examples: ['Library not found.'] }) } },
}
export const Notification404Response = {
  description: 'An admin user is required or notification with the given ID not found.',
  content: { 'text/html': { schema: z.string().meta({ examples: ['Series not found.'] }) } },
}
export const Notification200Response = {
  description: 'Notification endpoint success.',
  content: { 'text/html': { schema: z.string().meta({ examples: ['OK'] }) } },
}
export const Series404Response = {
  description: 'Series not found.',
  content: { 'text/html': { schema: z.string().meta({ examples: ['Series not found.'] }) } },
}

export const getApiAuthorsIdHandler = defineHandler({
  param: z.object({ id: AuthorIdSchema }),
  query: z.object({ include: z.string().exactOptional() }),
  response: AuthorSchema,
})

export const deleteApiAuthorsIdHandler = defineHandler({ param: z.object({ id: AuthorIdSchema }) })

export const patchApiAuthorsIdHandler = defineHandler({
  param: z.object({ id: AuthorIdSchema }),
  json: z.object({
    name: AuthorNameSchema.exactOptional(),
    description: AuthorDescriptionSchema.exactOptional(),
    imagePath: AuthorImagePathSchema.exactOptional(),
    asin: AuthorAsinSchema.exactOptional(),
  }),
  response: z.xor([AuthorSchema, AuthorUpdatedSchema, AuthorMergedSchema]),
})

export const getApiAuthorsIdImageHandler = defineHandler({
  param: z.object({ id: AuthorIdSchema }),
  query: z.object({
    token: z.string().exactOptional(),
    ts: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  json: z.object({
    width: ImageWidthSchema.exactOptional(),
    height: ImageHeightSchema.exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    raw: ImageRawSchema.exactOptional(),
  }),
})

export const postApiAuthorsIdImageHandler = defineHandler({
  param: z.object({ id: AuthorIdSchema }),
  query: z.object({
    token: z.string().exactOptional(),
    ts: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  json: ImageUrlSchema,
})

export const deleteApiAuthorsIdImageHandler = defineHandler({
  param: z.object({ id: AuthorIdSchema }),
  query: z.object({
    token: z.string().exactOptional(),
    ts: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const patchApiAuthorsIdImageHandler = defineHandler({
  param: z.object({ id: AuthorIdSchema }),
  query: z.object({
    token: z.string().exactOptional(),
    ts: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  json: z.object({
    width: ImageWidthSchema.exactOptional(),
    height: ImageHeightSchema.exactOptional(),
    format: ImageFormatSchema.exactOptional(),
    raw: ImageRawSchema.exactOptional(),
  }),
})

export const postApiAuthorsIdMatchHandler = defineHandler({
  param: z.object({ id: AuthorIdSchema }),
  json: z.object({
    q: AuthorSearchNameSchema.exactOptional(),
    asin: AuthorAsinSchema.exactOptional(),
    region: RegionSchema.exactOptional(),
  }),
  response: z.xor([AuthorSchema, AuthorUpdatedSchema]),
})

export const getApiEmailsSettingsHandler = defineHandler({ response: EmailSettingsSchema })

export const patchApiEmailsSettingsHandler = defineHandler({
  json: EmailSettingsSchema,
  response: EmailSettingsSchema,
})

export const postApiEmailsTestHandler = defineHandler({})

export const postApiEmailsEreaderDevicesHandler = defineHandler({
  json: z.object({ ereaderDevices: z.array(EreaderDeviceObjectSchema).exactOptional() }),
  response: z.object({ ereaderDevices: z.array(EreaderDeviceObjectSchema).exactOptional() }),
})

export const postApiEmailsSendEbookToDeviceHandler = defineHandler({
  json: z.object({
    libraryItemId: LibraryItemIdSchema.exactOptional(),
    deviceName: EreaderNameSchema.exactOptional(),
  }),
})

export const getApiLibrariesHandler = defineHandler({
  response: z.object({ libraries: z.array(LibrarySchema).exactOptional() }),
})

export const postApiLibrariesHandler = defineHandler({
  json: z.object({
    name: LibraryNameSchema,
    folders: LibraryFoldersSchema,
    displayOrder: LibraryDisplayOrderSchema.exactOptional(),
    icon: LibraryIconSchema.exactOptional(),
    mediaType: LibraryMediaTypeSchema.exactOptional(),
    provider: LibraryProviderSchema.exactOptional(),
    settings: LibrarySettingsSchema.exactOptional(),
  }),
  response: LibrarySchema,
})

export const getApiLibrariesIdHandler = defineHandler({
  param: z.object({ id: LibraryIdSchema }),
  query: z.object({
    include: z.string().exactOptional(),
    minified: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  response: LibrarySchema,
})

export const deleteApiLibrariesIdHandler = defineHandler({
  param: z.object({ id: LibraryIdSchema }),
  response: LibrarySchema,
})

export const patchApiLibrariesIdHandler = defineHandler({
  param: z.object({ id: LibraryIdSchema }),
  json: z.object({
    name: LibraryNameSchema.exactOptional(),
    folders: LibraryFoldersSchema.exactOptional(),
    displayOrder: LibraryDisplayOrderSchema.exactOptional(),
    icon: LibraryIconSchema.exactOptional(),
    mediaType: LibraryMediaTypeSchema.exactOptional(),
    provider: LibraryProviderSchema.exactOptional(),
    settings: LibrarySettingsSchema.exactOptional(),
  }),
  response: LibrarySchema,
})

export const getApiLibrariesIdAuthorsHandler = defineHandler({
  param: z.object({ id: LibraryIdSchema }),
  response: z.object({ authors: z.array(AuthorExpandedSchema).exactOptional() }),
})

export const getApiLibrariesIdItemsHandler = defineHandler({
  param: z.object({ id: LibraryIdSchema }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    sort: z.string().default('name').exactOptional(),
    desc: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    filter: z.string().exactOptional(),
    include: z.string().exactOptional(),
    minified: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    collapseSeries: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.object({
    results: z.array(LibraryItemBaseSchema).exactOptional(),
    total: TotalSchema.exactOptional(),
    limit: LimitSchema.exactOptional(),
    page: PageSchema.exactOptional(),
    sortBy: SortBySchema.exactOptional(),
    sortDesc: SortDescSchema.exactOptional(),
    filterBy: FilterBySchema.exactOptional(),
    mediaType: MediaTypeSchema.exactOptional(),
    minified: MinifiedSchema.exactOptional(),
    collapseSeries: CollapseSeriesSchema.exactOptional(),
    include: LibraryIncludeSchema.exactOptional(),
  }),
})

export const deleteApiLibrariesIdIssuesHandler = defineHandler({
  param: z.object({ id: LibraryIdSchema }),
  response: z.string().meta({ examples: ['Issues deleted.'] }),
})

export const getApiLibrariesIdSeriesHandler = defineHandler({
  param: z.object({ id: LibraryIdSchema }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    sort: z
      .enum(['name', 'numBooks', 'totalDuration', 'addedAt', 'lastBookAdded', 'lastBookUpdated'])
      .default('name')
      .exactOptional(),
    desc: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    filter: z.string().exactOptional(),
    include: z.string().exactOptional(),
    minified: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({ examples: [1] })
      .exactOptional(),
  }),
  response: z.object({
    results: z.array(SeriesBooksSchema).exactOptional(),
    total: TotalSchema.exactOptional(),
    limit: LimitSchema.exactOptional(),
    page: PageSchema.exactOptional(),
    sortBy: SortBySchema.exactOptional(),
    sortDesc: SortDescSchema.exactOptional(),
    filterBy: FilterBySchema.exactOptional(),
    minified: MinifiedSchema.exactOptional(),
    include: LibraryIncludeSchema.exactOptional(),
  }),
})

export const getApiLibrariesIdSeriesSeriesIdHandler = defineHandler({
  param: z.object({ id: LibraryIdSchema, seriesId: SeriesIdSchema }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    sort: z
      .enum(['name', 'numBooks', 'totalDuration', 'addedAt', 'lastBookAdded', 'lastBookUpdated'])
      .default('name')
      .exactOptional(),
    desc: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    filter: z.string().exactOptional(),
    minified: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    include: z.string().exactOptional(),
  }),
  response: SeriesWithProgressAndRSSSchema,
})

export const getApiNotificationsHandler = defineHandler({
  response: z.object({
    data: z.object({ events: z.array(NotificationEventSchema).exactOptional() }).exactOptional(),
    settings: NotificationSettingsSchema.exactOptional(),
  }),
})

export const postApiNotificationsHandler = defineHandler({
  json: z.object({
    libraryId: LibraryIdNullableSchema.exactOptional(),
    eventName: NotificationEventNameSchema,
    urls: UrlsSchema,
    titleTemplate: TitleTemplateSchema,
    bodyTemplate: BodyTemplateSchema,
    enabled: EnabledSchema.exactOptional(),
    type: NotificationTypeSchema.exactOptional(),
  }),
  response: z.object({ settings: NotificationSettingsSchema.exactOptional() }),
})

export const patchApiNotificationsHandler = defineHandler({
  json: z.object({
    appriseApiUrl: AppriseApiUrlSchema.exactOptional(),
    maxFailedAttempts: MaxFailedAttemptsSchema.exactOptional(),
    maxNotificationQueue: MaxNotificationQueueSchema.exactOptional(),
  }),
})

export const getApiNotificationdataHandler = defineHandler({
  response: z.object({ events: z.array(NotificationEventSchema).exactOptional() }),
})

export const getApiNotificationsTestHandler = defineHandler({
  query: z.object({
    fail: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const deleteApiNotificationsIdHandler = defineHandler({
  param: z.object({ id: NotificationIdSchema }),
  response: z.object({ settings: NotificationSettingsSchema.exactOptional() }),
})

export const patchApiNotificationsIdHandler = defineHandler({
  param: z.object({ id: NotificationIdSchema }),
  json: z.object({
    libraryId: LibraryIdSchema.exactOptional(),
    eventName: NotificationEventNameSchema.exactOptional(),
    urls: UrlsSchema.exactOptional(),
    titleTemplate: TitleTemplateSchema.exactOptional(),
    bodyTemplate: BodyTemplateSchema.exactOptional(),
    enabled: EnabledSchema.exactOptional(),
    type: NotificationTypeSchema.exactOptional(),
  }),
  response: z.object({ settings: NotificationSettingsSchema.exactOptional() }),
})

export const getApiNotificationsIdTestHandler = defineHandler({
  param: z.object({ id: NotificationIdSchema }),
})

export const postApiPodcastsHandler = defineHandler({
  json: PodcastSchema,
  response: PodcastSchema,
})

export const postApiPodcastsFeedHandler = defineHandler({
  json: z.object({
    rssFeed: z.string().meta({ description: 'The RSS feed URL of the podcast' }).exactOptional(),
  }),
  response: z.object({ podcast: PodcastSchema.exactOptional() }),
})

export const postApiPodcastsOpmlParseHandler = defineHandler({
  json: z.object({ opmlText: z.string().exactOptional() }),
  response: z.object({
    feeds: z
      .array(z.object({ title: z.string().exactOptional(), feedUrl: z.string().exactOptional() }))
      .exactOptional(),
  }),
})

export const postApiPodcastsOpmlCreateHandler = defineHandler({
  json: z.object({
    feeds: z.array(z.string()).exactOptional(),
    libraryId: LibraryIdSchema.exactOptional(),
    folderId: FolderIdSchema.exactOptional(),
    autoDownloadEpisodes: AutoDownloadEpisodesSchema.exactOptional(),
  }),
})

export const getApiPodcastsIdChecknewHandler = defineHandler({
  param: z.object({ id: PodcastIdSchema }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({ episodes: z.array(PodcastEpisodeSchema).exactOptional() }),
})

export const getApiPodcastsIdClearQueueHandler = defineHandler({
  param: z.object({ id: PodcastIdSchema }),
})

export const getApiPodcastsIdDownloadsHandler = defineHandler({
  param: z.object({ id: PodcastIdSchema }),
  response: z.object({ downloads: z.array(PodcastEpisodeSchema).exactOptional() }),
})

export const getApiPodcastsIdSearchEpisodeHandler = defineHandler({
  param: z.object({ id: PodcastIdSchema }),
  query: z.object({ title: z.string() }),
  response: z.object({ episodes: z.array(PodcastEpisodeSchema).exactOptional() }),
})

export const postApiPodcastsIdDownloadEpisodesHandler = defineHandler({
  param: z.object({ id: PodcastIdSchema }),
  json: z.array(z.string()),
})

export const postApiPodcastsIdMatchEpisodesHandler = defineHandler({
  param: z.object({ id: PodcastIdSchema }),
  query: z.object({ override: z.string().exactOptional() }),
  response: z.object({ numEpisodesUpdated: z.int().exactOptional() }),
})

export const getApiPodcastsIdEpisodeEpisodeIdHandler = defineHandler({
  param: z.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema }),
  response: PodcastEpisodeSchema,
})

export const deleteApiPodcastsIdEpisodeEpisodeIdHandler = defineHandler({
  param: z.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema }),
  query: z.object({ hard: z.string().exactOptional() }),
  response: PodcastSchema,
})

export const patchApiPodcastsIdEpisodeEpisodeIdHandler = defineHandler({
  param: z.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema }),
  json: z.object({}),
  response: PodcastSchema,
})

export const getApiSeriesIdHandler = defineHandler({
  param: z.object({ id: SeriesIdSchema }),
  json: z.object({
    include: z
      .enum(['progress', 'rssfeed', 'progress,rssfeed', 'rssfeed,progress'])
      .meta({
        description: 'A comma separated list of what to include with the series.',
        examples: ['progress,rssfeed'],
      })
      .exactOptional(),
  }),
  response: SeriesWithProgressAndRSSSchema,
})

export const patchApiSeriesIdHandler = defineHandler({
  param: z.object({ id: SeriesIdSchema }),
  json: z.object({
    name: SeriesNameSchema.exactOptional(),
    description: SeriesDescriptionSchema.exactOptional(),
  }),
  response: SeriesSchema,
})
