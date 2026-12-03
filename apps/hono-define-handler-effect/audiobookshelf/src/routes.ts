import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AuthorIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'The ID of the author.',
  jsonSchemaExamples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'],
})

export type AuthorId = Schema.Schema.Type<typeof AuthorIdSchema>

export const AuthorAsinSchema = Schema.NullOr(Schema.String).annotate({
  description:
    'The Audible identifier (ASIN) of the author. Will be null if unknown. Not the Amazon identifier.',
  jsonSchemaExamples: ['B000APZOQA'],
})

export type AuthorAsin = Schema.Schema.Type<typeof AuthorAsinSchema>

export const AuthorNameSchema = Schema.String.annotate({
  description: 'The name of the author.',
  jsonSchemaExamples: ['Terry Goodkind'],
})

export type AuthorName = Schema.Schema.Type<typeof AuthorNameSchema>

export const AuthorDescriptionSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The new description of the author.',
  jsonSchemaExamples: ['Terry Goodkind is a'],
})

export type AuthorDescription = Schema.Schema.Type<typeof AuthorDescriptionSchema>

export const AuthorImagePathSchema = Schema.NullOr(Schema.String).annotate({
  description:
    'The absolute path for the author image. This will be in the `metadata/` directory. Will be null if there is no image.',
  jsonSchemaExamples: ['/metadata/authors/aut_z3leimgybl7uf3y4ab.jpg'],
})

export type AuthorImagePath = Schema.Schema.Type<typeof AuthorImagePathSchema>

export const AddedAtSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'The time (in ms since POSIX epoch) when added to the server.',
  jsonSchemaExamples: [1633522963509],
})

export type AddedAt = Schema.Schema.Type<typeof AddedAtSchema>

export const UpdatedAtSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'The time (in ms since POSIX epoch) when last updated.',
  jsonSchemaExamples: [1633522963509],
})

export type UpdatedAt = Schema.Schema.Type<typeof UpdatedAtSchema>

export const LibraryItemIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'The ID of library items after 2.3.0.',
  jsonSchemaExamples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'],
})

export type LibraryItemId = Schema.Schema.Type<typeof LibraryItemIdSchema>

export const OldLibraryItemIdSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The ID of library items on server version 2.2.23 and before.',
  jsonSchemaExamples: ['li_o78uaoeuh78h6aoeif'],
})

export type OldLibraryItemId = Schema.Schema.Type<typeof OldLibraryItemIdSchema>

export const InodeSchema = Schema.String.annotate({
  description: 'The inode of the item in the file system.',
  jsonSchemaExamples: ['649644248522215260'],
})

export type Inode = Schema.Schema.Type<typeof InodeSchema>

export const LibraryIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'The ID of the library.',
  jsonSchemaExamples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'],
})

export type LibraryId = Schema.Schema.Type<typeof LibraryIdSchema>

export const FolderIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'The ID of the folder.',
  jsonSchemaExamples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'],
})

export type FolderId = Schema.Schema.Type<typeof FolderIdSchema>

export const MediaTypeSchema = Schema.Literals(['book', 'podcast']).annotate({
  description: 'The type of media, will be book or podcast.',
})

export type MediaType = Schema.Schema.Type<typeof MediaTypeSchema>

export const LibraryItemBaseSchema = Schema.Struct({
  id: Schema.optionalKey(LibraryItemIdSchema),
  oldLibraryItemId: Schema.optionalKey(OldLibraryItemIdSchema),
  ino: Schema.optionalKey(InodeSchema),
  libraryId: Schema.optionalKey(LibraryIdSchema),
  folderId: Schema.optionalKey(FolderIdSchema),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'The path of the library item on the server.' }),
  ),
  relPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The path, relative to the library folder, of the library item.',
    }),
  ),
  isFile: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the library item is a single file in the root of the library folder.',
    }),
  ),
  mtimeMs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The time (in ms since POSIX epoch) when the library item was last modified on disk.',
    }),
  ),
  ctimeMs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The time (in ms since POSIX epoch) when the library item status was changed on disk.',
    }),
  ),
  birthtimeMs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The time (in ms since POSIX epoch) when the library item was created on disk. Will be 0 if unknown.',
    }),
  ),
  addedAt: Schema.optionalKey(AddedAtSchema),
  updatedAt: Schema.optionalKey(UpdatedAtSchema),
  isMissing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the library item was scanned and no longer exists.',
    }),
  ),
  isInvalid: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the library item was scanned and no longer has media files.',
    }),
  ),
  mediaType: Schema.optionalKey(MediaTypeSchema),
}).annotate({ description: 'Base library item schema' })

export type LibraryItemBase = Schema.Schema.Type<typeof LibraryItemBaseSchema>

export const BookMetadataBaseSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The title of the book. Will be null if unknown.',
      jsonSchemaExamples: ['Wizards First Rule'],
    }),
  ),
  subtitle: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The subtitle of the book. Will be null if there is no subtitle.',
    }),
  ),
  genres: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The genres of the book.',
      jsonSchemaExamples: [['Fantasy', 'Sci-Fi', 'Nonfiction: History']],
    }),
  ),
  publishedYear: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The year the book was published. Will be null if unknown.',
      jsonSchemaExamples: ['2008'],
    }),
  ),
  publishedDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The date the book was published. Will be null if unknown.',
    }),
  ),
  publisher: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The publisher of the book. Will be null if unknown.',
      jsonSchemaExamples: ['Brilliance Audio'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A description for the book. Will be null if empty.',
      jsonSchemaExamples: [
        "The masterpiece that started Terry Goodkind's New York Times bestselling epic Sword of Truth In the aftermath of the brutal murder of his father, a mysterious woman, Kahlan Amnell, appears in Richard Cypher's forest sanctuary seeking help...and more. His world, his very beliefs, are shattered when ancient debts come due with thundering violence. In a dark age it takes courage to live, and more than mere courage to challenge those who hold dominion, Richard and Kahlan must take up that challenge or become the next victims. Beyond awaits a bewitching land where even the best of their hearts could betray them. Yet, Richard fears nothing so much as what secrets his sword might reveal about his own soul. Falling in love would destroy them - for reasons Richard can't imagine and Kahlan dare not say. In their darkest hour, hunted relentlessly, tormented by treachery and loss, Kahlan calls upon Richard to reach beyond his sword - to invoke within himself something more noble. Neither knows that the rules of battle have just changed...or that their time has run out. Wizard's First Rule is the beginning. One book. One Rule. Witness the birth of a legend.",
      ],
    }),
  ),
  isbn: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The ISBN of the book. Will be null if unknown.',
    }),
  ),
  asin: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The ASIN of the book. Will be null if unknown.',
      jsonSchemaExamples: ['B002V0QK4C'],
    }),
  ),
  language: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The language of the book. Will be null if unknown.',
    }),
  ),
  explicit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the book has been marked as explicit.',
      jsonSchemaExamples: [false],
    }),
  ),
}).annotate({
  description:
    'The base book metadata object for minified, normal, and extended schemas to inherit from.',
})

export type BookMetadataBase = Schema.Schema.Type<typeof BookMetadataBaseSchema>

export const BookMetadataMinifiedSchema = (() => {
  const M0 = BookMetadataBaseSchema
  const M1 = Schema.Struct({
    titleIgnorePrefix: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The title of the book with any prefix moved to the end.',
      }),
    ),
    authorName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the book's author(s).",
        jsonSchemaExamples: ['Terry Goodkind'],
      }),
    ),
    authorNameLF: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the book's author(s) with last names first.",
        jsonSchemaExamples: ['Goodkind, Terry'],
      }),
    ),
    narratorName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the audiobook's narrator(s).",
        jsonSchemaExamples: ['Sam Tsoutsouvas'],
      }),
    ),
    seriesName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the book's series.",
        jsonSchemaExamples: ['Sword of Truth'],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'The minified metadata for a book in the database.' })

export type BookMetadataMinified = Schema.Schema.Type<typeof BookMetadataMinifiedSchema>

export const BookCoverPathSchema = Schema.NullOr(Schema.String).annotate({
  description:
    'The absolute path on the server of the cover file. Will be null if there is no cover.',
  jsonSchemaExamples: ['/audiobooks/Terry Goodkind/Sword of Truth/Wizards First Rule/cover.jpg'],
})

export type BookCoverPath = Schema.Schema.Type<typeof BookCoverPathSchema>

export const TagsSchema = Schema.Array(Schema.String).annotate({
  description: 'Tags applied to items.',
  jsonSchemaExamples: [['To Be Read', 'Genre: Nonfiction']],
})

export type Tags = Schema.Schema.Type<typeof TagsSchema>

export const DurationSecSchema = Schema.Number.annotate({
  description: 'The total length (in seconds) of the item or file.',
  jsonSchemaExamples: [33854.905],
})

export type DurationSec = Schema.Schema.Type<typeof DurationSecSchema>

export const SizeSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'The total size (in bytes) of the item or file.',
  jsonSchemaExamples: [268824228],
})

export type Size = Schema.Schema.Type<typeof SizeSchema>

export const BookMinifiedSchema = Schema.Struct({
  metadata: Schema.optionalKey(BookMetadataMinifiedSchema),
  coverPath: Schema.optionalKey(BookCoverPathSchema),
  tags: Schema.optionalKey(TagsSchema),
  numTracks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The number of tracks the book's audio files have.",
      jsonSchemaExamples: [1],
    }),
  ),
  numAudioFiles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of audio files the book has.',
      jsonSchemaExamples: [1],
    }),
  ),
  numChapters: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of chapters the book has.',
      jsonSchemaExamples: [1],
    }),
  ),
  numMissingParts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of missing parts the book has.',
      jsonSchemaExamples: [0],
    }),
  ),
  numInvalidAudioFiles: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of invalid audio files the book has.',
      jsonSchemaExamples: [0],
    }),
  ),
  duration: Schema.optionalKey(DurationSecSchema),
  size: Schema.optionalKey(SizeSchema),
  ebookFormat: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The format of ebook of the book. Will be null if the book is an audiobook.',
    }),
  ),
}).annotate({
  description:
    "Minified book schema. Does not depend on `bookBase` because there's pretty much no overlap.",
})

export type BookMinified = Schema.Schema.Type<typeof BookMinifiedSchema>

export const MediaMinifiedSchema = Schema.Union([BookMinifiedSchema]).annotate({
  description: 'The minified media of the library item.',
})

export type MediaMinified = Schema.Schema.Type<typeof MediaMinifiedSchema>

export const LibraryItemMinifiedSchema = (() => {
  const M0 = LibraryItemBaseSchema
  const M1 = Schema.Struct({ media: Schema.optionalKey(MediaMinifiedSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description: 'A single item on the server, like a book or podcast. Minified media format.',
})

export type LibraryItemMinified = Schema.Schema.Type<typeof LibraryItemMinifiedSchema>

export const SeriesIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'The ID of the series.',
  jsonSchemaExamples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'],
})

export type SeriesId = Schema.Schema.Type<typeof SeriesIdSchema>

export const SeriesNameSchema = Schema.String.annotate({
  description: 'The name of the series.',
  jsonSchemaExamples: ['Sword of Truth'],
})

export type SeriesName = Schema.Schema.Type<typeof SeriesNameSchema>

export const AuthorSeriesSchema = Schema.Struct({
  id: Schema.optionalKey(SeriesIdSchema),
  name: Schema.optionalKey(SeriesNameSchema),
  items: Schema.optionalKey(
    Schema.Array(LibraryItemMinifiedSchema).annotate({
      description:
        "The items in the series. Each library item's media's metadata will have a `series` attribute, a `Series Sequence`, which is the matching series.",
    }),
  ),
}).annotate({ description: 'Series and the included library items that an author has written.' })

export type AuthorSeries = Schema.Schema.Type<typeof AuthorSeriesSchema>

export const AuthorSchema = Schema.Struct({
  id: Schema.optionalKey(AuthorIdSchema),
  asin: Schema.optionalKey(AuthorAsinSchema),
  name: Schema.optionalKey(AuthorNameSchema),
  description: Schema.optionalKey(AuthorDescriptionSchema),
  imagePath: Schema.optionalKey(AuthorImagePathSchema),
  addedAt: Schema.optionalKey(AddedAtSchema),
  updatedAt: Schema.optionalKey(UpdatedAtSchema),
  libraryItems: Schema.optionalKey(
    Schema.Array(LibraryItemMinifiedSchema).annotate({
      description: 'The items associated with the author',
    }),
  ),
  series: Schema.optionalKey(
    Schema.Array(AuthorSeriesSchema).annotate({
      description: 'The series associated with the author',
    }),
  ),
}).annotate({
  description:
    'An author object which includes a description and image path. The library items and series associated with the author are optionally included.',
})

export type Author = Schema.Schema.Type<typeof AuthorSchema>

export const AuthorUpdatedSchema = Schema.NullOr(Schema.Boolean).annotate({
  description:
    'Whether the author was updated without errors. Will not exist if author was merged.',
})

export type AuthorUpdated = Schema.Schema.Type<typeof AuthorUpdatedSchema>

export const AuthorMergedSchema = Schema.NullOr(Schema.Boolean).annotate({
  description:
    'Whether the author was merged with another author. Will not exist if author was updated.',
})

export type AuthorMerged = Schema.Schema.Type<typeof AuthorMergedSchema>

export const ImageWidthSchema = Schema.Number.check(Schema.isInt())
  .pipe(Schema.withDecodingDefault(Effect.succeed(400)))
  .annotate({ description: 'The requested width of image in pixels.', jsonSchemaExamples: [400] })

export type ImageWidth = Schema.Schema.Type<typeof ImageWidthSchema>

export const ImageHeightSchema = Schema.NullOr(Schema.Number.check(Schema.isInt()))
  .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
  .annotate({
    description:
      'The requested height of image in pixels. If `null`, the height is scaled to maintain aspect ratio based on the requested width.',
    jsonSchemaExamples: [600],
  })

export type ImageHeight = Schema.Schema.Type<typeof ImageHeightSchema>

export const ImageFormatSchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('jpeg')),
).annotate({ description: 'The requested output format.', jsonSchemaExamples: ['webp'] })

export type ImageFormat = Schema.Schema.Type<typeof ImageFormatSchema>

export const ImageRawSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Return the raw image without scaling if true.' })

export type ImageRaw = Schema.Schema.Type<typeof ImageRawSchema>

export const ImageUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({
  description: 'The URL of the image to add to the server',
  jsonSchemaExamples: [
    'https://images-na.ssl-images-amazon.com/images/I/51NoQTm33OL.__01_SX120_CR0,0,120,120__.jpg',
  ],
})

export type ImageUrl = Schema.Schema.Type<typeof ImageUrlSchema>

export const AuthorSearchNameSchema = Schema.String.annotate({
  description: 'The name of the author to use for searching.',
  jsonSchemaExamples: ['Terry Goodkind'],
})

export type AuthorSearchName = Schema.Schema.Type<typeof AuthorSearchNameSchema>

export const RegionSchema = Schema.String.pipe(
  Schema.withDecodingDefault(Effect.succeed('us')),
).annotate({ description: 'The region used to search.', jsonSchemaExamples: ['us'] })

export type Region = Schema.Schema.Type<typeof RegionSchema>

export const EreaderNameSchema = Schema.String.annotate({
  description: 'The name of the e-reader device.',
})

export type EreaderName = Schema.Schema.Type<typeof EreaderNameSchema>

export const EreaderDeviceObjectSchema = Schema.Struct({
  name: EreaderNameSchema,
  email: Schema.String.annotate({
    description: 'The email address associated with the e-reader device.',
  }),
  availabilityOption: Schema.Literals([
    'adminOrUp',
    'userOrUp',
    'guestOrUp',
    'specificUsers',
  ]).annotate({ description: 'The availability option for the device.' }),
  users: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of specific users allowed to access the device.',
    }),
  ),
}).annotate({ description: 'An e-reader device configured to receive EPUB through e-mail.' })

export type EreaderDeviceObject = Schema.Schema.Type<typeof EreaderDeviceObjectSchema>

export const EmailSettingsSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The unique identifier for the email settings. Currently this is always `email-settings`',
    jsonSchemaExamples: ['email-settings'],
  }),
  host: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The SMTP host address.' }),
  ),
  port: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The port number for the SMTP server.',
    jsonSchemaExamples: [465],
  }),
  secure: Schema.Boolean.annotate({
    description: 'Indicates if the connection should use SSL/TLS.',
    jsonSchemaExamples: [true],
  }),
  rejectUnauthorized: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if unauthorized SSL/TLS certificates should be rejected.',
      jsonSchemaExamples: [true],
    }),
  ),
  user: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The username for SMTP authentication.' }),
  ),
  pass: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The password for SMTP authentication.' }),
  ),
  testAddress: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The test email address used for sending test emails.',
    }),
  ),
  fromAddress: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The default "from" email address for outgoing emails.',
    }),
  ),
  ereaderDevices: Schema.Array(EreaderDeviceObjectSchema).annotate({
    description: 'List of configured e-reader devices.',
  }),
}).annotate({
  description:
    'The email settings configuration for the server. This includes the credentials to send e-books and an array of e-reader devices.',
})

export type EmailSettings = Schema.Schema.Type<typeof EmailSettingsSchema>

export const LibraryNameSchema = Schema.String.annotate({
  description: 'The name of the library.',
  jsonSchemaExamples: ['My Audiobooks'],
})

export type LibraryName = Schema.Schema.Type<typeof LibraryNameSchema>

export const FolderSchema = Schema.Struct({
  id: Schema.optionalKey(FolderIdSchema),
  fullPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The path on the server for the folder. (Read Only)',
      jsonSchemaExamples: ['/podcasts'],
    }),
  ),
  libraryId: Schema.optionalKey(LibraryIdSchema),
  addedAt: Schema.optionalKey(AddedAtSchema),
}).annotate({ description: 'Folder used in library' })

export type Folder = Schema.Schema.Type<typeof FolderSchema>

export const LibrarySettingsSchema = Schema.Struct({
  coverAspectRatio: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Whether the library should use square book covers. Must be 0 (for false) or 1 (for true).',
      jsonSchemaExamples: [1],
    }),
  ),
  disableWatcher: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to disable the folder watcher for the library.',
      jsonSchemaExamples: [false],
    }),
  ),
  skipMatchingMediaWithAsin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to skip matching books that already have an ASIN.',
      jsonSchemaExamples: [false],
    }),
  ),
  skipMatchingMediaWithIsbn: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to skip matching books that already have an ISBN.',
      jsonSchemaExamples: [false],
    }),
  ),
  autoScanCronExpression: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The cron expression for when to automatically scan the library folders. If null, automatic scanning will be disabled.',
      jsonSchemaExamples: ['0 0 0 * * *'],
    }),
  ),
  audiobooksOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the library should ignore ebook files and only allow ebook files to be supplementary.',
      jsonSchemaExamples: [false],
    }),
  ),
  hideSingleBookSeries: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to hide series with only one book.',
      jsonSchemaExamples: [false],
    }),
  ),
  onlyShowLaterBooksInContinueSeries: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to only show books in a series after the highest series sequence.',
      jsonSchemaExamples: [false],
    }),
  ),
  metadataPrecedence: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The precedence of metadata sources. See Metadata Providers for a list of possible providers.',
      jsonSchemaExamples: [
        ['folderStructure', 'audioMetatags', 'nfoFile', 'txtFiles', 'opfFile', 'absMetadata'],
      ],
    }),
  ),
  podcastSearchRegion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The region to use when searching for podcasts.',
      jsonSchemaExamples: ['us'],
    }),
  ),
}).annotate({ description: 'The settings for the library.' })

export type LibrarySettings = Schema.Schema.Type<typeof LibrarySettingsSchema>

export const CreatedAtSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'The time (in ms since POSIX epoch) when was created.',
  jsonSchemaExamples: [1633522963509],
})

export type CreatedAt = Schema.Schema.Type<typeof CreatedAtSchema>

export const LibrarySchema = Schema.Struct({
  id: Schema.optionalKey(LibraryIdSchema),
  name: Schema.optionalKey(LibraryNameSchema),
  folders: Schema.optionalKey(
    Schema.Array(FolderSchema).annotate({ description: 'The folders that belong to the library.' }),
  ),
  displayOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Display position of the library in the list of libraries. Must be >= 1.',
      jsonSchemaExamples: [1],
    }),
  ),
  icon: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The selected icon for the library. See Library Icons for a list of possible icons.',
      jsonSchemaExamples: ['audiobookshelf'],
    }),
  ),
  mediaType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of media that the library contains. Will be `book` or `podcast`. (Read Only)',
      jsonSchemaExamples: ['book'],
    }),
  ),
  provider: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Preferred metadata provider for the library. See Metadata Providers for a list of possible providers.',
      jsonSchemaExamples: ['audible'],
    }),
  ),
  settings: Schema.optionalKey(LibrarySettingsSchema),
  createdAt: Schema.optionalKey(CreatedAtSchema),
  lastUpdate: Schema.optionalKey(UpdatedAtSchema),
}).annotate({ description: 'A library object which includes either books or podcasts.' })

export type Library = Schema.Schema.Type<typeof LibrarySchema>

export const LibraryFoldersSchema = Schema.Array(FolderSchema).annotate({
  description: 'The folders of the library. Only specify the fullPath.',
})

export type LibraryFolders = Schema.Schema.Type<typeof LibraryFoldersSchema>

export const LibraryDisplayOrderSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
).annotate({
  description: 'The display order of the library. Must be >= 1.',
  jsonSchemaExamples: [1],
})

export type LibraryDisplayOrder = Schema.Schema.Type<typeof LibraryDisplayOrderSchema>

export const LibraryIconSchema = Schema.String.annotate({
  description: 'The icon of the library. See Library Icons for a list of possible icons.',
  jsonSchemaExamples: ['audiobookshelf'],
})

export type LibraryIcon = Schema.Schema.Type<typeof LibraryIconSchema>

export const LibraryMediaTypeSchema = Schema.String.annotate({
  description: 'The type of media that the library contains. Must be `book` or `podcast`.',
  jsonSchemaExamples: ['book'],
})

export type LibraryMediaType = Schema.Schema.Type<typeof LibraryMediaTypeSchema>

export const LibraryProviderSchema = Schema.String.annotate({
  description:
    'Preferred metadata provider for the library. See Metadata Providers for a list of possible providers.',
  jsonSchemaExamples: ['audible'],
})

export type LibraryProvider = Schema.Schema.Type<typeof LibraryProviderSchema>

export const AuthorExpandedSchema = (() => {
  const M0 = AuthorSchema
  const M1 = Schema.Struct({
    numBooks: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of books associated with the author in the library.',
        jsonSchemaExamples: [1],
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'The author schema with the total number of books in the library.' })

export type AuthorExpanded = Schema.Schema.Type<typeof AuthorExpandedSchema>

export const TotalSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'The total number of items in the response.',
  jsonSchemaExamples: [100],
})

export type Total = Schema.Schema.Type<typeof TotalSchema>

export const LimitSchema = Schema.Number.check(Schema.isInt())
  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
  .annotate({
    description: 'The number of items to return. If 0, no items are returned.',
    jsonSchemaExamples: [10],
  })

export type Limit = Schema.Schema.Type<typeof LimitSchema>

export const PageSchema = Schema.Number.check(Schema.isInt())
  .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
  .annotate({
    description:
      'The page number (zero indexed) to return. If no limit is specified, then page will have no effect.',
    jsonSchemaExamples: [1],
  })

export type Page = Schema.Schema.Type<typeof PageSchema>

export const SortBySchema = Schema.String.annotate({
  description: 'The field to sort by from the request.',
  jsonSchemaExamples: ['media.metadata.title'],
})

export type SortBy = Schema.Schema.Type<typeof SortBySchema>

export const SortDescSchema = Schema.Boolean.annotate({
  description: 'Whether to sort in descending order.',
  jsonSchemaExamples: [true],
})

export type SortDesc = Schema.Schema.Type<typeof SortDescSchema>

export const FilterBySchema = Schema.String.annotate({
  description: 'The field to filter by from the request. TODO',
  jsonSchemaExamples: ['media.metadata.title'],
})

export type FilterBy = Schema.Schema.Type<typeof FilterBySchema>

export const MinifiedSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Return minified items if true.', jsonSchemaExamples: [true] })

export type Minified = Schema.Schema.Type<typeof MinifiedSchema>

export const CollapseSeriesSchema = Schema.Boolean.annotate({
  description: 'Whether collapse series was set in the request.',
  jsonSchemaExamples: [true],
})

export type CollapseSeries = Schema.Schema.Type<typeof CollapseSeriesSchema>

export const LibraryIncludeSchema = Schema.String.annotate({
  description: 'The fields to include in the response. The only current option is `rssfeed`.',
  jsonSchemaExamples: ['rssfeed'],
})

export type LibraryInclude = Schema.Schema.Type<typeof LibraryIncludeSchema>

export const SequenceSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The position in the series the book is.',
})

export type Sequence = Schema.Schema.Type<typeof SequenceSchema>

export const LibraryItemSequenceSchema = (() => {
  const M0 = LibraryItemBaseSchema
  const M1 = Schema.Struct({ sequence: Schema.optionalKey(SequenceSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'A single item on the server, like a book or podcast. Includes series sequence information.',
})

export type LibraryItemSequence = Schema.Schema.Type<typeof LibraryItemSequenceSchema>

export const SeriesBooksSchema = Schema.Struct({
  id: Schema.optionalKey(SeriesIdSchema),
  name: Schema.optionalKey(SeriesNameSchema),
  addedAt: Schema.optionalKey(AddedAtSchema),
  nameIgnorePrefix: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the series with any prefix moved to the end.',
    }),
  ),
  nameIgnorePrefixSort: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the series with any prefix removed.' }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Will always be `series`.' })),
  books: Schema.optionalKey(
    Schema.Array(LibraryItemSequenceSchema).annotate({
      description:
        'The library items that contain the books in the series. A sequence attribute that denotes the position in the series the book is in, is tacked on.',
    }),
  ),
  totalDuration: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The combined duration (in seconds) of all books in the series.',
    }),
  ),
}).annotate({ description: 'A series object which includes the name and books in the series.' })

export type SeriesBooks = Schema.Schema.Type<typeof SeriesBooksSchema>

export const SeriesDescriptionSchema = Schema.NullOr(Schema.String).annotate({
  description: 'A description for the series. Will be null if there is none.',
  jsonSchemaExamples: [
    'The Sword of Truth is a series of twenty one epic fantasy novels written by Terry Goodkind.',
  ],
})

export type SeriesDescription = Schema.Schema.Type<typeof SeriesDescriptionSchema>

export const SeriesSchema = Schema.Struct({
  id: Schema.optionalKey(SeriesIdSchema),
  name: Schema.optionalKey(SeriesNameSchema),
  description: Schema.optionalKey(SeriesDescriptionSchema),
  addedAt: Schema.optionalKey(AddedAtSchema),
  updatedAt: Schema.optionalKey(UpdatedAtSchema),
}).annotate({
  description: 'A series object which includes the name and description of the series.',
})

export type Series = Schema.Schema.Type<typeof SeriesSchema>

export const SeriesProgressSchema = Schema.Struct({
  libraryItemIds: Schema.optionalKey(
    Schema.Array(LibraryItemIdSchema).annotate({
      description: 'The IDs of the library items in the series.',
    }),
  ),
  libraryItemIdsFinished: Schema.optionalKey(
    Schema.Array(LibraryItemIdSchema).annotate({
      description: 'The IDs of the library items in the series that are finished.',
    }),
  ),
  isFinished: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the series is finished.' }),
  ),
}).annotate({ description: "The user's progress of a series." })

export type SeriesProgress = Schema.Schema.Type<typeof SeriesProgressSchema>

export const SeriesWithProgressAndRSSSchema = Schema.Union([
  SeriesSchema,
  Schema.Struct({
    progress: Schema.optionalKey(SeriesProgressSchema),
    rssFeed: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The RSS feed for the series.',
        jsonSchemaExamples: ['TBD'],
      }),
    ),
  }),
]).annotate({ description: 'A series object which includes the name and progress of the series.' })

export type SeriesWithProgressAndRSS = Schema.Schema.Type<typeof SeriesWithProgressAndRSSSchema>

export const NotificationEventSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the notification event. The names and allowable values are defined at https://github.com/advplyr/audiobookshelf/blob/master/server/utils/notifications.js',
    }),
  ),
  requiresLibrary: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the notification event depends on a library existing.',
    }),
  ),
  libraryMediaType: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The type of media of the library the notification depends on existing. Will not exist if requiresLibrary is false.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the notification event.' }),
  ),
  variables: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The variables of the notification event that can be used in the notification templates.',
    }),
  ),
  defaults: Schema.optionalKey(
    Schema.Struct({
      title: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The default title template for notifications using the notification event.',
        }),
      ),
      body: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The default body template for notifications using the notification event.',
        }),
      ),
    }),
  ),
  testData: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The keys of the testData object will match the list of variables. The values will be the data used when sending a test notification.',
    }),
  ),
})

export type NotificationEvent = Schema.Schema.Type<typeof NotificationEventSchema>

export const NotificationIdSchema = Schema.String.annotate({
  description: 'The ID of the notification.',
  jsonSchemaExamples: ['notification-settings'],
})

export type NotificationId = Schema.Schema.Type<typeof NotificationIdSchema>

export const AppriseApiUrlSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The full URL where the Apprise API to use is located.',
})

export type AppriseApiUrl = Schema.Schema.Type<typeof AppriseApiUrlSchema>

export const LibraryIdNullableSchema = Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate(
  {
    description: 'The ID of the library. Applies to all libraries if `null`.',
    jsonSchemaExamples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'],
  },
)

export type LibraryIdNullable = Schema.Schema.Type<typeof LibraryIdNullableSchema>

export const NotificationEventNameSchema = Schema.Literals([
  'onPodcastEpisodeDownloaded',
  'onBackupCompleted',
  'onBackupFailed',
  'onTest',
]).annotate({ description: 'The name of the event the notification will fire on.' })

export type NotificationEventName = Schema.Schema.Type<typeof NotificationEventNameSchema>

export const UrlsSchema = Schema.Array(Schema.String).annotate({
  description: 'The Apprise URLs to use for the notification.',
  jsonSchemaExamples: ['http://192.168.0.3:8000/notify/my-cool-notification'],
})

export type Urls = Schema.Schema.Type<typeof UrlsSchema>

export const TitleTemplateSchema = Schema.String.annotate({
  description: 'The template for the notification title.',
  jsonSchemaExamples: ['New {{podcastTitle}} Episode!'],
})

export type TitleTemplate = Schema.Schema.Type<typeof TitleTemplateSchema>

export const BodyTemplateSchema = Schema.String.annotate({
  description: 'The template for the notification body.',
  jsonSchemaExamples: ['{{episodeTitle}} has been added to {{libraryName}} library.'],
})

export type BodyTemplate = Schema.Schema.Type<typeof BodyTemplateSchema>

export const EnabledSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Whether the notification is enabled.' })

export type Enabled = Schema.Schema.Type<typeof EnabledSchema>

export const NotificationTypeSchema = Schema.NullOr(
  Schema.Literals(['info', 'success', 'warning', 'failure']),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed('info')))
  .annotate({ description: "The notification's type." })

export type NotificationType = Schema.Schema.Type<typeof NotificationTypeSchema>

export const NotificationSchema = Schema.Struct({
  id: Schema.optionalKey(NotificationIdSchema),
  libraryId: Schema.optionalKey(LibraryIdNullableSchema),
  eventName: Schema.optionalKey(NotificationEventNameSchema),
  urls: Schema.optionalKey(UrlsSchema),
  titleTemplate: Schema.optionalKey(TitleTemplateSchema),
  bodyTemplate: Schema.optionalKey(BodyTemplateSchema),
  enabled: Schema.optionalKey(EnabledSchema),
  type: Schema.optionalKey(NotificationTypeSchema),
  lastFiredAt: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The time (in ms since POSIX epoch) when the notification was last fired. Will be null if the notification has not fired.',
    }),
  ),
  lastAttemptFailed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the last notification attempt failed.' }),
  ),
  numConsecutiveFailedAttempts: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'The number of consecutive times the notification has failed.' }),
  numTimesFired: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'The number of times the notification has fired.' }),
  createdAt: Schema.optionalKey(CreatedAtSchema),
})

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const MaxFailedAttemptsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
  .annotate({
    description: 'The maximum number of times a notification fails before being disabled.',
  })

export type MaxFailedAttempts = Schema.Schema.Type<typeof MaxFailedAttemptsSchema>

export const MaxNotificationQueueSchema = Schema.Number.check(Schema.isInt()).annotate({
  description:
    'The maximum number of notifications in the notification queue before events are ignored.',
})

export type MaxNotificationQueue = Schema.Schema.Type<typeof MaxNotificationQueueSchema>

export const NotificationSettingsSchema = Schema.Struct({
  id: Schema.optionalKey(NotificationIdSchema),
  appriseType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of Apprise that will be used. At the moment, only api is available.',
    }),
  ),
  appriseApiUrl: Schema.optionalKey(AppriseApiUrlSchema),
  notifications: Schema.optionalKey(
    Schema.Array(NotificationSchema).annotate({ description: 'The set notifications.' }),
  ),
  maxFailedAttempts: Schema.optionalKey(MaxFailedAttemptsSchema),
  maxNotificationQueue: Schema.optionalKey(MaxNotificationQueueSchema),
  notificationDelay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time (in ms) between notification pushes.',
    }),
  ),
})

export type NotificationSettings = Schema.Schema.Type<typeof NotificationSettingsSchema>

export const PodcastIdSchema = Schema.String.check(Schema.isUUID()).annotate({
  description: 'The ID of podcasts and podcast episodes after 2.3.0.',
  jsonSchemaExamples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'],
})

export type PodcastId = Schema.Schema.Type<typeof PodcastIdSchema>

export const PodcastMetadataSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The title of the podcast.' }),
  ),
  author: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The author of the podcast.' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The description of the podcast.' }),
  ),
  releaseDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The release date of the podcast.' }),
  ),
  genres: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The genres of the podcast.' }),
  ),
  feedUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The URL of the podcast feed.' }),
  ),
  imageUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "The URL of the podcast's image." }),
  ),
  itunesPageUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "The URL of the podcast's iTunes page." }),
  ),
  itunesId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The iTunes ID of the podcast.' }),
  ),
  itunesArtistId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The iTunes artist ID of the podcast.' }),
  ),
  explicit: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the podcast contains explicit content.' }),
  ),
  language: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The language of the podcast.' }),
  ),
  type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The type of podcast (e.g., episodic, serial).',
    }),
  ),
}).annotate({ description: 'Metadata for a podcast.' })

export type PodcastMetadata = Schema.Schema.Type<typeof PodcastMetadataSchema>

export const OldPodcastIdSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The ID of podcasts on server version 2.2.23 and before.',
  jsonSchemaExamples: ['pod_o78uaoeuh78h6aoeif'],
})

export type OldPodcastId = Schema.Schema.Type<typeof OldPodcastIdSchema>

export const FileMetadataSchema = Schema.NullOr(
  Schema.Struct({
    filename: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The filename of the file.',
        jsonSchemaExamples: ['Wizards First Rule 01.mp3'],
      }),
    ),
    ext: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The file extension of the file.',
        jsonSchemaExamples: ['.mp3'],
      }),
    ),
    path: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The absolute path on the server of the file.',
        jsonSchemaExamples: [
          '/audiobooks/Terry Goodkind/Sword of Truth/Wizards First Rule/Terry Goodkind - SOT Bk01 - Wizards First Rule 01.mp3',
        ],
      }),
    ),
    relPath: Schema.optionalKey(
      Schema.String.annotate({
        description: "The path of the file, relative to the book's or podcast's folder.",
        jsonSchemaExamples: ['Wizards First Rule 01.mp3'],
      }),
    ),
    size: Schema.optionalKey(SizeSchema),
    mtimeMs: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The time (in ms since POSIX epoch) when the file was last modified on disk.',
        jsonSchemaExamples: [1632223180278],
      }),
    ),
    ctimeMs: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The time (in ms since POSIX epoch) when the file status was changed on disk.',
        jsonSchemaExamples: [1645978261001],
      }),
    ),
    birthtimeMs: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The time (in ms since POSIX epoch) when the file was created on disk. Will be 0 if unknown.',
        jsonSchemaExamples: [0],
      }),
    ),
  }),
).annotate({
  description:
    'The metadata for a file, including the path, size, and unix timestamps of the file.',
})

export type FileMetadata = Schema.Schema.Type<typeof FileMetadataSchema>

export const BookChapterSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the book chapter.',
      jsonSchemaExamples: [0],
    }),
  ),
  start: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'When in the book (in seconds) the chapter starts.',
      jsonSchemaExamples: [0],
    }),
  ),
  end: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'When in the book (in seconds) the chapter ends.',
      jsonSchemaExamples: [6004.6675],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the chapter.',
      jsonSchemaExamples: ['Wizards First Rule 01 Chapter 1'],
    }),
  ),
}).annotate({ description: 'A book chapter. Includes the title and timestamps.' })

export type BookChapter = Schema.Schema.Type<typeof BookChapterSchema>

export const AudioMetaTagsSchema = Schema.Struct({
  tagAlbum: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['SOT Bk01'] }),
  ),
  tagArtist: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Terry Goodkind'] }),
  ),
  tagGenre: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Audiobook Fantasy'] }),
  ),
  tagTitle: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Wizards First Rule 01'] }),
  ),
  tagSeries: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tagSeriesPart: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tagTrack: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['01/20'] }),
  ),
  tagDisc: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tagSubtitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tagAlbumArtist: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Terry Goodkind'] }),
  ),
  tagDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tagComposer: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Terry Goodkind'] }),
  ),
  tagPublisher: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tagComment: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tagDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tagEncoder: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tagEncodedBy: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tagIsbn: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tagLanguage: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tagASIN: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tagOverdriveMediaMarker: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tagOriginalYear: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tagReleaseCountry: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tagReleaseType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tagReleaseStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tagISRC: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tagMusicBrainzTrackId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tagMusicBrainzAlbumId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tagMusicBrainzAlbumArtistId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tagMusicBrainzArtistId: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({
  description:
    'ID3 metadata tags pulled from the audio file on import. Only non-null tags will be returned in requests.',
})

export type AudioMetaTags = Schema.Schema.Type<typeof AudioMetaTagsSchema>

export const AudioFileSchema = Schema.Struct({
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The index of the audio file.',
      jsonSchemaExamples: [1],
    }),
  ),
  ino: Schema.optionalKey(InodeSchema),
  metadata: Schema.optionalKey(FileMetadataSchema),
  addedAt: Schema.optionalKey(AddedAtSchema),
  updatedAt: Schema.optionalKey(UpdatedAtSchema),
  trackNumFromMeta: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "The track number of the audio file as pulled from the file's metadata. Will be null if unknown.",
      jsonSchemaExamples: [1],
    }),
  ),
  discNumFromMeta: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The disc number of the audio file as pulled from the file's metadata. Will be null if unknown.",
    }),
  ),
  trackNumFromFilename: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        "The track number of the audio file as determined from the file's name. Will be null if unknown.",
      jsonSchemaExamples: [1],
    }),
  ),
  discNumFromFilename: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        "The disc number of the audio file as determined from the file's name. Will be null if unknown.",
    }),
  ),
  manuallyVerified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the audio file has been manually verified by a user.',
    }),
  ),
  invalid: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the audio file is missing from the server.' }),
  ),
  exclude: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the audio file has been marked for exclusion.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Any error with the audio file. Will be null if there is none.',
    }),
  ),
  format: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The format of the audio file.',
      jsonSchemaExamples: ['MP2/3 (MPEG audio layer 2/3)'],
    }),
  ),
  duration: Schema.optionalKey(DurationSecSchema),
  bitRate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The bit rate (in bit/s) of the audio file.',
      jsonSchemaExamples: [64000],
    }),
  ),
  language: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The language of the audio file.' }),
  ),
  codec: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The codec of the audio file.',
      jsonSchemaExamples: ['mp3'],
    }),
  ),
  timeBase: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time base of the audio file.',
      jsonSchemaExamples: ['1/14112000'],
    }),
  ),
  channels: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of channels the audio file has.',
      jsonSchemaExamples: [2],
    }),
  ),
  channelLayout: Schema.optionalKey(
    Schema.String.annotate({
      description: "The layout of the audio file's channels.",
      jsonSchemaExamples: ['stereo'],
    }),
  ),
  chapters: Schema.optionalKey(
    Schema.Array(BookChapterSchema).annotate({
      description: 'If the audio file is part of an audiobook, the chapters the file contains.',
    }),
  ),
  embeddedCoverArt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The type of embedded cover art in the audio file. Will be null if none exists.',
    }),
  ),
  metaTags: Schema.optionalKey(AudioMetaTagsSchema),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The MIME type of the audio file.',
      jsonSchemaExamples: ['audio/mpeg'],
    }),
  ),
}).annotate({ description: 'An audio file for a book. Includes audio metadata and track numbers.' })

export type AudioFile = Schema.Schema.Type<typeof AudioFileSchema>

export const AudioTrackSchema = Schema.Struct({
  index: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The index of the audio track.',
      jsonSchemaExamples: [null],
    }),
  ),
  startOffset: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description: 'The start offset of the audio track in seconds.',
      jsonSchemaExamples: [null],
    }),
  ),
  duration: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description: 'The duration of the audio track in seconds.',
      jsonSchemaExamples: [null],
    }),
  ),
  title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The title of the audio track.',
      jsonSchemaExamples: [null],
    }),
  ),
  contentUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The URL where the audio track content is located.',
      jsonSchemaExamples: ['`/api/items/${itemId}/file/${audioFile.ino}`'],
    }),
  ),
  mimeType: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The MIME type of the audio track.',
      jsonSchemaExamples: [null],
    }),
  ),
  codec: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The codec used for the audio track.',
      jsonSchemaExamples: ['aac'],
    }),
  ),
  metadata: Schema.optionalKey(FileMetadataSchema),
}).annotate({ description: 'Represents an audio track with various properties.' })

export type AudioTrack = Schema.Schema.Type<typeof AudioTrackSchema>

export const PodcastEpisodeSchema = Schema.Struct({
  libraryItemId: Schema.optionalKey(LibraryItemIdSchema),
  podcastId: Schema.optionalKey(PodcastIdSchema),
  id: Schema.optionalKey(PodcastIdSchema),
  oldEpisodeId: Schema.optionalKey(OldPodcastIdSchema),
  index: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The index of the episode within the podcast.',
    }),
  ),
  season: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The season number of the episode.' }),
  ),
  episode: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The episode number within the season.' }),
  ),
  episodeType: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The type of episode (e.g., full, trailer).',
    }),
  ),
  title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The title of the episode.' }),
  ),
  subtitle: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The subtitle of the episode.' }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The description of the episode.' }),
  ),
  enclosure: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'The enclosure object containing additional episode data.',
    }),
  ),
  guid: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The globally unique identifier for the episode.',
    }),
  ),
  pubDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The publication date of the episode.' }),
  ),
  chapters: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: 'The chapters within the episode.' }),
  ),
  audioFile: Schema.optionalKey(AudioFileSchema),
  publishedAt: Schema.optionalKey(CreatedAtSchema),
  addedAt: Schema.optionalKey(AddedAtSchema),
  updatedAt: Schema.optionalKey(UpdatedAtSchema),
  audioTrack: Schema.optionalKey(AudioTrackSchema),
  duration: Schema.optionalKey(DurationSecSchema),
  size: Schema.optionalKey(SizeSchema),
}).annotate({ description: 'A single episode of a podcast.' })

export type PodcastEpisode = Schema.Schema.Type<typeof PodcastEpisodeSchema>

export const AutoDownloadEpisodesSchema = Schema.Boolean.annotate({
  description: 'Whether episodes are automatically downloaded.',
})

export type AutoDownloadEpisodes = Schema.Schema.Type<typeof AutoDownloadEpisodesSchema>

export const PodcastSchema = Schema.Struct({
  id: Schema.optionalKey(PodcastIdSchema),
  libraryItemId: Schema.optionalKey(LibraryItemIdSchema),
  metadata: Schema.optionalKey(PodcastMetadataSchema),
  coverPath: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The file path to the podcast's cover image.",
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The tags associated with the podcast.' }),
  ),
  episodes: Schema.optionalKey(
    Schema.Array(PodcastEpisodeSchema).annotate({ description: 'The episodes of the podcast.' }),
  ),
  autoDownloadEpisodes: Schema.optionalKey(AutoDownloadEpisodesSchema),
  autoDownloadSchedule: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The schedule for automatic episode downloads, in cron format.',
    }),
  ),
  lastEpisodeCheck: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The timestamp of the last episode check.',
    }),
  ),
  maxEpisodesToKeep: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum number of episodes to keep.',
    }),
  ),
  maxNewEpisodesToDownload: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The maximum number of new episodes to download when automatically downloading epsiodes.',
    }),
  ),
  lastCoverSearch: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The timestamp of the last cover search.',
    }),
  ),
  lastCoverSearchQuery: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The query used for the last cover search.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total size of all episodes in bytes.',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total duration of all episodes in seconds.',
    }),
  ),
  numTracks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of tracks (episodes) in the podcast.',
    }),
  ),
  latestEpisodePublished: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The timestamp of the most recently published episode.',
    }),
  ),
}).annotate({ description: 'A podcast containing multiple episodes.' })

export type Podcast = Schema.Schema.Type<typeof PodcastSchema>

export const MinifiedParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
  .annotate({ jsonSchemaExamples: [1] })
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
export const PageParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
export const DescParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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

export const BearerAuthSecurityScheme = {
  description: 'Bearer authentication',
  type: 'http',
  scheme: 'bearer',
}

export const Author404Response = {
  description: 'Author not found.',
  content: {
    'text/html': { schema: Schema.String.annotate({ jsonSchemaExamples: ['Author not found.'] }) },
  },
}
export const Email200Response = {
  description: 'Successful response - Email',
  content: { 'application/json': { schema: EmailSettingsSchema } },
}
export const Ereader200Response = {
  description: 'Successful response - Ereader',
  content: {
    'application/json': {
      schema: Schema.Struct({
        ereaderDevices: Schema.optionalKey(Schema.Array(EreaderDeviceObjectSchema)),
      }),
    },
  },
}
export const Library200Response = {
  description: 'Library found.',
  content: { 'application/json': { schema: LibrarySchema } },
}
export const Library404Response = {
  description: 'Library not found.',
  content: {
    'text/html': { schema: Schema.String.annotate({ jsonSchemaExamples: ['Library not found.'] }) },
  },
}
export const Notification404Response = {
  description: 'An admin user is required or notification with the given ID not found.',
  content: {
    'text/html': { schema: Schema.String.annotate({ jsonSchemaExamples: ['Series not found.'] }) },
  },
}
export const Notification200Response = {
  description: 'Notification endpoint success.',
  content: { 'text/html': { schema: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }) } },
}
export const Series404Response = {
  description: 'Series not found.',
  content: {
    'text/html': { schema: Schema.String.annotate({ jsonSchemaExamples: ['Series not found.'] }) },
  },
}

export const getApiAuthorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(AuthorSchema),
})

export const deleteApiAuthorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema })),
})

export const patchApiAuthorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(AuthorNameSchema),
      description: Schema.optionalKey(AuthorDescriptionSchema),
      imagePath: Schema.optionalKey(AuthorImagePathSchema),
      asin: Schema.optionalKey(AuthorAsinSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([AuthorSchema, AuthorUpdatedSchema, AuthorMergedSchema]),
  ),
})

export const getApiAuthorsIdImageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      ts: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      width: Schema.optionalKey(ImageWidthSchema),
      height: Schema.optionalKey(ImageHeightSchema),
      format: Schema.optionalKey(ImageFormatSchema),
      raw: Schema.optionalKey(ImageRawSchema),
    }),
  ),
})

export const postApiAuthorsIdImageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      ts: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(ImageUrlSchema),
})

export const deleteApiAuthorsIdImageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      ts: Schema.optionalKey(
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
    }),
  ),
})

export const patchApiAuthorsIdImageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      ts: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      width: Schema.optionalKey(ImageWidthSchema),
      height: Schema.optionalKey(ImageHeightSchema),
      format: Schema.optionalKey(ImageFormatSchema),
      raw: Schema.optionalKey(ImageRawSchema),
    }),
  ),
})

export const postApiAuthorsIdMatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.optionalKey(AuthorSearchNameSchema),
      asin: Schema.optionalKey(AuthorAsinSchema),
      region: Schema.optionalKey(RegionSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([AuthorSchema, AuthorUpdatedSchema])),
})

export const getApiEmailsSettingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EmailSettingsSchema),
})

export const patchApiEmailsSettingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EmailSettingsSchema),
  response: Schema.toStandardSchemaV1(EmailSettingsSchema),
})

export const postApiEmailsTestHandler = defineHandler({})

export const postApiEmailsEreaderDevicesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ ereaderDevices: Schema.optionalKey(Schema.Array(EreaderDeviceObjectSchema)) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ereaderDevices: Schema.optionalKey(Schema.Array(EreaderDeviceObjectSchema)) }),
  ),
})

export const postApiEmailsSendEbookToDeviceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryItemId: Schema.optionalKey(LibraryItemIdSchema),
      deviceName: Schema.optionalKey(EreaderNameSchema),
    }),
  ),
})

export const getApiLibrariesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ libraries: Schema.optionalKey(Schema.Array(LibrarySchema)) }),
  ),
})

export const postApiLibrariesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: LibraryNameSchema,
      folders: LibraryFoldersSchema,
      displayOrder: Schema.optionalKey(LibraryDisplayOrderSchema),
      icon: Schema.optionalKey(LibraryIconSchema),
      mediaType: Schema.optionalKey(LibraryMediaTypeSchema),
      provider: Schema.optionalKey(LibraryProviderSchema),
      settings: Schema.optionalKey(LibrarySettingsSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(LibrarySchema),
})

export const getApiLibrariesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String),
      minified: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({ jsonSchemaExamples: [1] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LibrarySchema),
})

export const deleteApiLibrariesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema })),
  response: Schema.toStandardSchemaV1(LibrarySchema),
})

export const patchApiLibrariesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(LibraryNameSchema),
      folders: Schema.optionalKey(LibraryFoldersSchema),
      displayOrder: Schema.optionalKey(LibraryDisplayOrderSchema),
      icon: Schema.optionalKey(LibraryIconSchema),
      mediaType: Schema.optionalKey(LibraryMediaTypeSchema),
      provider: Schema.optionalKey(LibraryProviderSchema),
      settings: Schema.optionalKey(LibrarySettingsSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(LibrarySchema),
})

export const getApiLibrariesIdAuthorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ authors: Schema.optionalKey(Schema.Array(AuthorExpandedSchema)) }),
  ),
})

export const getApiLibrariesIdItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
      desc: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.String),
      include: Schema.optionalKey(Schema.String),
      minified: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      collapseSeries: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      results: Schema.optionalKey(Schema.Array(LibraryItemBaseSchema)),
      total: Schema.optionalKey(TotalSchema),
      limit: Schema.optionalKey(LimitSchema),
      page: Schema.optionalKey(PageSchema),
      sortBy: Schema.optionalKey(SortBySchema),
      sortDesc: Schema.optionalKey(SortDescSchema),
      filterBy: Schema.optionalKey(FilterBySchema),
      mediaType: Schema.optionalKey(MediaTypeSchema),
      minified: Schema.optionalKey(MinifiedSchema),
      collapseSeries: Schema.optionalKey(CollapseSeriesSchema),
      include: Schema.optionalKey(LibraryIncludeSchema),
    }),
  ),
})

export const deleteApiLibrariesIdIssuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['Issues deleted.'] }),
  ),
})

export const getApiLibrariesIdSeriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      sort: Schema.Literals([
        'name',
        'numBooks',
        'totalDuration',
        'addedAt',
        'lastBookAdded',
        'lastBookUpdated',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
      desc: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.String),
      include: Schema.optionalKey(Schema.String),
      minified: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({ jsonSchemaExamples: [1] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      results: Schema.optionalKey(Schema.Array(SeriesBooksSchema)),
      total: Schema.optionalKey(TotalSchema),
      limit: Schema.optionalKey(LimitSchema),
      page: Schema.optionalKey(PageSchema),
      sortBy: Schema.optionalKey(SortBySchema),
      sortDesc: Schema.optionalKey(SortDescSchema),
      filterBy: Schema.optionalKey(FilterBySchema),
      minified: Schema.optionalKey(MinifiedSchema),
      include: Schema.optionalKey(LibraryIncludeSchema),
    }),
  ),
})

export const getApiLibrariesIdSeriesSeriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: LibraryIdSchema, seriesId: SeriesIdSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      sort: Schema.Literals([
        'name',
        'numBooks',
        'totalDuration',
        'addedAt',
        'lastBookAdded',
        'lastBookUpdated',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
      desc: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.String),
      minified: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .annotate({ jsonSchemaExamples: [1] }),
      ),
      include: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SeriesWithProgressAndRSSSchema),
})

export const getApiNotificationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({ events: Schema.optionalKey(Schema.Array(NotificationEventSchema)) }),
      ),
      settings: Schema.optionalKey(NotificationSettingsSchema),
    }),
  ),
})

export const postApiNotificationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryId: Schema.optionalKey(LibraryIdNullableSchema),
      eventName: NotificationEventNameSchema,
      urls: UrlsSchema,
      titleTemplate: TitleTemplateSchema,
      bodyTemplate: BodyTemplateSchema,
      enabled: Schema.optionalKey(EnabledSchema),
      type: Schema.optionalKey(NotificationTypeSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ settings: Schema.optionalKey(NotificationSettingsSchema) }),
  ),
})

export const patchApiNotificationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      appriseApiUrl: Schema.optionalKey(AppriseApiUrlSchema),
      maxFailedAttempts: Schema.optionalKey(MaxFailedAttemptsSchema),
      maxNotificationQueue: Schema.optionalKey(MaxNotificationQueueSchema),
    }),
  ),
})

export const getApiNotificationdataHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ events: Schema.optionalKey(Schema.Array(NotificationEventSchema)) }),
  ),
})

export const getApiNotificationsTestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fail: Schema.optionalKey(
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
    }),
  ),
})

export const deleteApiNotificationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: NotificationIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ settings: Schema.optionalKey(NotificationSettingsSchema) }),
  ),
})

export const patchApiNotificationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: NotificationIdSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      libraryId: Schema.optionalKey(LibraryIdSchema),
      eventName: Schema.optionalKey(NotificationEventNameSchema),
      urls: Schema.optionalKey(UrlsSchema),
      titleTemplate: Schema.optionalKey(TitleTemplateSchema),
      bodyTemplate: Schema.optionalKey(BodyTemplateSchema),
      enabled: Schema.optionalKey(EnabledSchema),
      type: Schema.optionalKey(NotificationTypeSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ settings: Schema.optionalKey(NotificationSettingsSchema) }),
  ),
})

export const getApiNotificationsIdTestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: NotificationIdSchema })),
})

export const postApiPodcastsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PodcastSchema),
  response: Schema.toStandardSchemaV1(PodcastSchema),
})

export const postApiPodcastsFeedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      rssFeed: Schema.optionalKey(
        Schema.String.annotate({ description: 'The RSS feed URL of the podcast' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ podcast: Schema.optionalKey(PodcastSchema) }),
  ),
})

export const postApiPodcastsOpmlParseHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ opmlText: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      feeds: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            title: Schema.optionalKey(Schema.String),
            feedUrl: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
})

export const postApiPodcastsOpmlCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      feeds: Schema.optionalKey(Schema.Array(Schema.String)),
      libraryId: Schema.optionalKey(LibraryIdSchema),
      folderId: Schema.optionalKey(FolderIdSchema),
      autoDownloadEpisodes: Schema.optionalKey(AutoDownloadEpisodesSchema),
    }),
  ),
})

export const getApiPodcastsIdChecknewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ episodes: Schema.optionalKey(Schema.Array(PodcastEpisodeSchema)) }),
  ),
})

export const getApiPodcastsIdClearQueueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema })),
})

export const getApiPodcastsIdDownloadsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ downloads: Schema.optionalKey(Schema.Array(PodcastEpisodeSchema)) }),
  ),
})

export const getApiPodcastsIdSearchEpisodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ title: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ episodes: Schema.optionalKey(Schema.Array(PodcastEpisodeSchema)) }),
  ),
})

export const postApiPodcastsIdDownloadEpisodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema })),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const postApiPodcastsIdMatchEpisodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ override: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ numEpisodesUpdated: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
  ),
})

export const getApiPodcastsIdEpisodeEpisodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: PodcastIdSchema, episodeId: PodcastIdSchema }),
  ),
  response: Schema.toStandardSchemaV1(PodcastEpisodeSchema),
})

export const deleteApiPodcastsIdEpisodeEpisodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: PodcastIdSchema, episodeId: PodcastIdSchema }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ hard: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(PodcastSchema),
})

export const patchApiPodcastsIdEpisodeEpisodeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: PodcastIdSchema, episodeId: PodcastIdSchema }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(PodcastSchema),
})

export const getApiSeriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: SeriesIdSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Literals(['progress', 'rssfeed', 'progress,rssfeed', 'rssfeed,progress']).annotate({
          description: 'A comma separated list of what to include with the series.',
          jsonSchemaExamples: ['progress,rssfeed'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SeriesWithProgressAndRSSSchema),
})

export const patchApiSeriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: SeriesIdSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(SeriesNameSchema),
      description: Schema.optionalKey(SeriesDescriptionSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(SeriesSchema),
})
