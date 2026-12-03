import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AuthorIdSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the author.'),
    v.metadata({ examples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'] }),
  ),
  v.metadata({ ref: 'authorId' }),
)

export type AuthorId = v.InferOutput<typeof AuthorIdSchema>

export const AuthorAsinSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description(
      'The Audible identifier (ASIN) of the author. Will be null if unknown. Not the Amazon identifier.',
    ),
    v.metadata({ examples: ['B000APZOQA'] }),
  ),
  v.metadata({ ref: 'authorAsin' }),
)

export type AuthorAsin = v.InferOutput<typeof AuthorAsinSchema>

export const AuthorNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The name of the author.'),
    v.metadata({ examples: ['Terry Goodkind'] }),
  ),
  v.metadata({ ref: 'authorName' }),
)

export type AuthorName = v.InferOutput<typeof AuthorNameSchema>

export const AuthorDescriptionSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('The new description of the author.'),
    v.metadata({ examples: ['Terry Goodkind is a'] }),
  ),
  v.metadata({ ref: 'authorDescription' }),
)

export type AuthorDescription = v.InferOutput<typeof AuthorDescriptionSchema>

export const AuthorImagePathSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description(
      'The absolute path for the author image. This will be in the `metadata/` directory. Will be null if there is no image.',
    ),
    v.metadata({ examples: ['/metadata/authors/aut_z3leimgybl7uf3y4ab.jpg'] }),
  ),
  v.metadata({ ref: 'authorImagePath' }),
)

export type AuthorImagePath = v.InferOutput<typeof AuthorImagePathSchema>

export const AddedAtSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The time (in ms since POSIX epoch) when added to the server.'),
    v.metadata({ examples: [1633522963509] }),
  ),
  v.metadata({ ref: 'addedAt' }),
)

export type AddedAt = v.InferOutput<typeof AddedAtSchema>

export const UpdatedAtSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The time (in ms since POSIX epoch) when last updated.'),
    v.metadata({ examples: [1633522963509] }),
  ),
  v.metadata({ ref: 'updatedAt' }),
)

export type UpdatedAt = v.InferOutput<typeof UpdatedAtSchema>

export const LibraryItemIdSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of library items after 2.3.0.'),
    v.metadata({ examples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'] }),
  ),
  v.metadata({ ref: 'libraryItemId' }),
)

export type LibraryItemId = v.InferOutput<typeof LibraryItemIdSchema>

export const OldLibraryItemIdSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('The ID of library items on server version 2.2.23 and before.'),
    v.metadata({ examples: ['li_o78uaoeuh78h6aoeif'] }),
  ),
  v.metadata({ ref: 'oldLibraryItemId' }),
)

export type OldLibraryItemId = v.InferOutput<typeof OldLibraryItemIdSchema>

export const InodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The inode of the item in the file system.'),
    v.metadata({ examples: ['649644248522215260'] }),
  ),
  v.metadata({ ref: 'inode' }),
)

export type Inode = v.InferOutput<typeof InodeSchema>

export const LibraryIdSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the library.'),
    v.metadata({ examples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'] }),
  ),
  v.metadata({ ref: 'libraryId' }),
)

export type LibraryId = v.InferOutput<typeof LibraryIdSchema>

export const FolderIdSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the folder.'),
    v.metadata({ examples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'] }),
  ),
  v.metadata({ ref: 'folderId' }),
)

export type FolderId = v.InferOutput<typeof FolderIdSchema>

export const MediaTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['book', 'podcast']),
    v.description('The type of media, will be book or podcast.'),
  ),
  v.metadata({ ref: 'mediaType' }),
)

export type MediaType = v.InferOutput<typeof MediaTypeSchema>

export const LibraryItemBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: LibraryItemIdSchema,
        oldLibraryItemId: OldLibraryItemIdSchema,
        ino: InodeSchema,
        libraryId: LibraryIdSchema,
        folderId: FolderIdSchema,
        path: v.pipe(v.string(), v.description('The path of the library item on the server.')),
        relPath: v.pipe(
          v.string(),
          v.description('The path, relative to the library folder, of the library item.'),
        ),
        isFile: v.pipe(
          v.boolean(),
          v.description(
            'Whether the library item is a single file in the root of the library folder.',
          ),
        ),
        mtimeMs: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The time (in ms since POSIX epoch) when the library item was last modified on disk.',
          ),
        ),
        ctimeMs: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The time (in ms since POSIX epoch) when the library item status was changed on disk.',
          ),
        ),
        birthtimeMs: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The time (in ms since POSIX epoch) when the library item was created on disk. Will be 0 if unknown.',
          ),
        ),
        addedAt: AddedAtSchema,
        updatedAt: UpdatedAtSchema,
        isMissing: v.pipe(
          v.boolean(),
          v.description('Whether the library item was scanned and no longer exists.'),
        ),
        isInvalid: v.pipe(
          v.boolean(),
          v.description('Whether the library item was scanned and no longer has media files.'),
        ),
        mediaType: MediaTypeSchema,
      }),
    ),
    v.description('Base library item schema'),
  ),
  v.metadata({ ref: 'libraryItemBase' }),
)

export type LibraryItemBase = v.InferOutput<typeof LibraryItemBaseSchema>

export const BookMetadataBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        title: v.pipe(
          v.nullable(v.string()),
          v.description('The title of the book. Will be null if unknown.'),
          v.metadata({ examples: ['Wizards First Rule'] }),
        ),
        subtitle: v.pipe(
          v.nullable(v.string()),
          v.description('The subtitle of the book. Will be null if there is no subtitle.'),
        ),
        genres: v.pipe(
          v.array(v.string()),
          v.description('The genres of the book.'),
          v.metadata({ examples: [['Fantasy', 'Sci-Fi', 'Nonfiction: History']] }),
        ),
        publishedYear: v.pipe(
          v.nullable(v.string()),
          v.description('The year the book was published. Will be null if unknown.'),
          v.metadata({ examples: ['2008'] }),
        ),
        publishedDate: v.pipe(
          v.nullable(v.string()),
          v.description('The date the book was published. Will be null if unknown.'),
        ),
        publisher: v.pipe(
          v.nullable(v.string()),
          v.description('The publisher of the book. Will be null if unknown.'),
          v.metadata({ examples: ['Brilliance Audio'] }),
        ),
        description: v.pipe(
          v.nullable(v.string()),
          v.description('A description for the book. Will be null if empty.'),
          v.metadata({
            examples: [
              "The masterpiece that started Terry Goodkind's New York Times bestselling epic Sword of Truth In the aftermath of the brutal murder of his father, a mysterious woman, Kahlan Amnell, appears in Richard Cypher's forest sanctuary seeking help...and more. His world, his very beliefs, are shattered when ancient debts come due with thundering violence. In a dark age it takes courage to live, and more than mere courage to challenge those who hold dominion, Richard and Kahlan must take up that challenge or become the next victims. Beyond awaits a bewitching land where even the best of their hearts could betray them. Yet, Richard fears nothing so much as what secrets his sword might reveal about his own soul. Falling in love would destroy them - for reasons Richard can't imagine and Kahlan dare not say. In their darkest hour, hunted relentlessly, tormented by treachery and loss, Kahlan calls upon Richard to reach beyond his sword - to invoke within himself something more noble. Neither knows that the rules of battle have just changed...or that their time has run out. Wizard's First Rule is the beginning. One book. One Rule. Witness the birth of a legend.",
            ],
          }),
        ),
        isbn: v.pipe(
          v.nullable(v.string()),
          v.description('The ISBN of the book. Will be null if unknown.'),
        ),
        asin: v.pipe(
          v.nullable(v.string()),
          v.description('The ASIN of the book. Will be null if unknown.'),
          v.metadata({ examples: ['B002V0QK4C'] }),
        ),
        language: v.pipe(
          v.nullable(v.string()),
          v.description('The language of the book. Will be null if unknown.'),
        ),
        explicit: v.pipe(
          v.boolean(),
          v.description('Whether the book has been marked as explicit.'),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
    v.description(
      'The base book metadata object for minified, normal, and extended schemas to inherit from.',
    ),
  ),
  v.metadata({ ref: 'bookMetadataBase' }),
)

export type BookMetadataBase = v.InferOutput<typeof BookMetadataBaseSchema>

export const BookMetadataMinifiedSchema = v.pipe(
  v.pipe(
    v.intersect([
      BookMetadataBaseSchema,
      v.partial(
        v.object({
          titleIgnorePrefix: v.pipe(
            v.string(),
            v.description('The title of the book with any prefix moved to the end.'),
          ),
          authorName: v.pipe(
            v.string(),
            v.description("The name of the book's author(s)."),
            v.metadata({ examples: ['Terry Goodkind'] }),
          ),
          authorNameLF: v.pipe(
            v.string(),
            v.description("The name of the book's author(s) with last names first."),
            v.metadata({ examples: ['Goodkind, Terry'] }),
          ),
          narratorName: v.pipe(
            v.string(),
            v.description("The name of the audiobook's narrator(s)."),
            v.metadata({ examples: ['Sam Tsoutsouvas'] }),
          ),
          seriesName: v.pipe(
            v.string(),
            v.description("The name of the book's series."),
            v.metadata({ examples: ['Sword of Truth'] }),
          ),
        }),
      ),
    ]),
    v.description('The minified metadata for a book in the database.'),
  ),
  v.metadata({ ref: 'bookMetadataMinified' }),
)

export type BookMetadataMinified = v.InferOutput<typeof BookMetadataMinifiedSchema>

export const BookCoverPathSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description(
      'The absolute path on the server of the cover file. Will be null if there is no cover.',
    ),
    v.metadata({
      examples: ['/audiobooks/Terry Goodkind/Sword of Truth/Wizards First Rule/cover.jpg'],
    }),
  ),
  v.metadata({ ref: 'bookCoverPath' }),
)

export type BookCoverPath = v.InferOutput<typeof BookCoverPathSchema>

export const TagsSchema = v.pipe(
  v.pipe(
    v.array(v.string()),
    v.description('Tags applied to items.'),
    v.metadata({ examples: [['To Be Read', 'Genre: Nonfiction']] }),
  ),
  v.metadata({ ref: 'tags' }),
)

export type Tags = v.InferOutput<typeof TagsSchema>

export const DurationSecSchema = v.pipe(
  v.pipe(
    v.number(),
    v.description('The total length (in seconds) of the item or file.'),
    v.metadata({ examples: [33854.905] }),
  ),
  v.metadata({ ref: 'durationSec' }),
)

export type DurationSec = v.InferOutput<typeof DurationSecSchema>

export const SizeSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total size (in bytes) of the item or file.'),
    v.metadata({ examples: [268824228] }),
  ),
  v.metadata({ ref: 'size' }),
)

export type Size = v.InferOutput<typeof SizeSchema>

export const BookMinifiedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        metadata: BookMetadataMinifiedSchema,
        coverPath: BookCoverPathSchema,
        tags: TagsSchema,
        numTracks: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("The number of tracks the book's audio files have."),
          v.metadata({ examples: [1] }),
        ),
        numAudioFiles: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of audio files the book has.'),
          v.metadata({ examples: [1] }),
        ),
        numChapters: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of chapters the book has.'),
          v.metadata({ examples: [1] }),
        ),
        numMissingParts: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of missing parts the book has.'),
          v.metadata({ examples: [0] }),
        ),
        numInvalidAudioFiles: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of invalid audio files the book has.'),
          v.metadata({ examples: [0] }),
        ),
        duration: DurationSecSchema,
        size: SizeSchema,
        ebookFormat: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The format of ebook of the book. Will be null if the book is an audiobook.',
          ),
        ),
      }),
    ),
    v.description(
      "Minified book schema. Does not depend on `bookBase` because there's pretty much no overlap.",
    ),
  ),
  v.metadata({ ref: 'bookMinified' }),
)

export type BookMinified = v.InferOutput<typeof BookMinifiedSchema>

export const MediaMinifiedSchema = v.pipe(
  v.pipe(v.union([BookMinifiedSchema]), v.description('The minified media of the library item.')),
  v.metadata({ ref: 'mediaMinified' }),
)

export type MediaMinified = v.InferOutput<typeof MediaMinifiedSchema>

export const LibraryItemMinifiedSchema = v.pipe(
  v.pipe(
    v.intersect([LibraryItemBaseSchema, v.partial(v.object({ media: MediaMinifiedSchema }))]),
    v.description('A single item on the server, like a book or podcast. Minified media format.'),
  ),
  v.metadata({ ref: 'libraryItemMinified' }),
)

export type LibraryItemMinified = v.InferOutput<typeof LibraryItemMinifiedSchema>

export const SeriesIdSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the series.'),
    v.metadata({ examples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'] }),
  ),
  v.metadata({ ref: 'seriesId' }),
)

export type SeriesId = v.InferOutput<typeof SeriesIdSchema>

export const SeriesNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The name of the series.'),
    v.metadata({ examples: ['Sword of Truth'] }),
  ),
  v.metadata({ ref: 'seriesName' }),
)

export type SeriesName = v.InferOutput<typeof SeriesNameSchema>

export const AuthorSeriesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: SeriesIdSchema,
        name: SeriesNameSchema,
        items: v.pipe(
          v.array(LibraryItemMinifiedSchema),
          v.description(
            "The items in the series. Each library item's media's metadata will have a `series` attribute, a `Series Sequence`, which is the matching series.",
          ),
        ),
      }),
    ),
    v.description('Series and the included library items that an author has written.'),
  ),
  v.metadata({ ref: 'authorSeries' }),
)

export type AuthorSeries = v.InferOutput<typeof AuthorSeriesSchema>

export const AuthorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: AuthorIdSchema,
        asin: AuthorAsinSchema,
        name: AuthorNameSchema,
        description: AuthorDescriptionSchema,
        imagePath: AuthorImagePathSchema,
        addedAt: AddedAtSchema,
        updatedAt: UpdatedAtSchema,
        libraryItems: v.pipe(
          v.array(LibraryItemMinifiedSchema),
          v.description('The items associated with the author'),
        ),
        series: v.pipe(
          v.array(AuthorSeriesSchema),
          v.description('The series associated with the author'),
        ),
      }),
    ),
    v.description(
      'An author object which includes a description and image path. The library items and series associated with the author are optionally included.',
    ),
  ),
  v.metadata({ ref: 'author' }),
)

export type Author = v.InferOutput<typeof AuthorSchema>

export const AuthorUpdatedSchema = v.pipe(
  v.pipe(
    v.nullable(v.boolean()),
    v.description(
      'Whether the author was updated without errors. Will not exist if author was merged.',
    ),
  ),
  v.metadata({ ref: 'authorUpdated' }),
)

export type AuthorUpdated = v.InferOutput<typeof AuthorUpdatedSchema>

export const AuthorMergedSchema = v.pipe(
  v.pipe(
    v.nullable(v.boolean()),
    v.description(
      'Whether the author was merged with another author. Will not exist if author was updated.',
    ),
  ),
  v.metadata({ ref: 'authorMerged' }),
)

export type AuthorMerged = v.InferOutput<typeof AuthorMergedSchema>

export const ImageWidthSchema = v.pipe(
  v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 400),
    v.description('The requested width of image in pixels.'),
    v.metadata({ examples: [400] }),
  ),
  v.metadata({ ref: 'imageWidth' }),
)

export type ImageWidth = v.InferOutput<typeof ImageWidthSchema>

export const ImageHeightSchema = v.pipe(
  v.pipe(
    v.optional(v.nullable(v.pipe(v.number(), v.integer())), null),
    v.description(
      'The requested height of image in pixels. If `null`, the height is scaled to maintain aspect ratio based on the requested width.',
    ),
    v.metadata({ examples: [600] }),
  ),
  v.metadata({ ref: 'imageHeight' }),
)

export type ImageHeight = v.InferOutput<typeof ImageHeightSchema>

export const ImageFormatSchema = v.pipe(
  v.pipe(
    v.optional(v.string(), 'jpeg'),
    v.description('The requested output format.'),
    v.metadata({ examples: ['webp'] }),
  ),
  v.metadata({ ref: 'imageFormat' }),
)

export type ImageFormat = v.InferOutput<typeof ImageFormatSchema>

export const ImageRawSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description('Return the raw image without scaling if true.'),
  ),
  v.metadata({ ref: 'imageRaw' }),
)

export type ImageRaw = v.InferOutput<typeof ImageRawSchema>

export const ImageUrlSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the image to add to the server'),
    v.metadata({
      examples: [
        'https://images-na.ssl-images-amazon.com/images/I/51NoQTm33OL.__01_SX120_CR0,0,120,120__.jpg',
      ],
    }),
  ),
  v.metadata({ ref: 'imageUrl' }),
)

export type ImageUrl = v.InferOutput<typeof ImageUrlSchema>

export const AuthorSearchNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The name of the author to use for searching.'),
    v.metadata({ examples: ['Terry Goodkind'] }),
  ),
  v.metadata({ ref: 'authorSearchName' }),
)

export type AuthorSearchName = v.InferOutput<typeof AuthorSearchNameSchema>

export const RegionSchema = v.pipe(
  v.pipe(
    v.optional(v.string(), 'us'),
    v.description('The region used to search.'),
    v.metadata({ examples: ['us'] }),
  ),
  v.metadata({ ref: 'region' }),
)

export type Region = v.InferOutput<typeof RegionSchema>

export const EreaderNameSchema = v.pipe(
  v.pipe(v.string(), v.description('The name of the e-reader device.')),
  v.metadata({ ref: 'ereaderName' }),
)

export type EreaderName = v.InferOutput<typeof EreaderNameSchema>

export const EreaderDeviceObjectSchema = v.pipe(
  v.pipe(
    v.object({
      name: EreaderNameSchema,
      email: v.pipe(
        v.string(),
        v.description('The email address associated with the e-reader device.'),
      ),
      availabilityOption: v.pipe(
        v.picklist(['adminOrUp', 'userOrUp', 'guestOrUp', 'specificUsers']),
        v.description('The availability option for the device.'),
      ),
      users: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('List of specific users allowed to access the device.'),
        ),
      ),
    }),
    v.description('An e-reader device configured to receive EPUB through e-mail.'),
  ),
  v.metadata({ ref: 'EreaderDeviceObject' }),
)

export type EreaderDeviceObject = v.InferOutput<typeof EreaderDeviceObjectSchema>

export const EmailSettingsSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'The unique identifier for the email settings. Currently this is always `email-settings`',
        ),
        v.metadata({ examples: ['email-settings'] }),
      ),
      host: v.optional(v.pipe(v.nullable(v.string()), v.description('The SMTP host address.'))),
      port: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The port number for the SMTP server.'),
        v.metadata({ examples: [465] }),
      ),
      secure: v.pipe(
        v.boolean(),
        v.description('Indicates if the connection should use SSL/TLS.'),
        v.metadata({ examples: [true] }),
      ),
      rejectUnauthorized: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates if unauthorized SSL/TLS certificates should be rejected.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      user: v.optional(
        v.pipe(v.nullable(v.string()), v.description('The username for SMTP authentication.')),
      ),
      pass: v.optional(
        v.pipe(v.nullable(v.string()), v.description('The password for SMTP authentication.')),
      ),
      testAddress: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The test email address used for sending test emails.'),
        ),
      ),
      fromAddress: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The default "from" email address for outgoing emails.'),
        ),
      ),
      ereaderDevices: v.pipe(
        v.array(EreaderDeviceObjectSchema),
        v.description('List of configured e-reader devices.'),
      ),
    }),
    v.description(
      'The email settings configuration for the server. This includes the credentials to send e-books and an array of e-reader devices.',
    ),
  ),
  v.metadata({ ref: 'EmailSettings' }),
)

export type EmailSettings = v.InferOutput<typeof EmailSettingsSchema>

export const LibraryNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The name of the library.'),
    v.metadata({ examples: ['My Audiobooks'] }),
  ),
  v.metadata({ ref: 'libraryName' }),
)

export type LibraryName = v.InferOutput<typeof LibraryNameSchema>

export const FolderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: FolderIdSchema,
        fullPath: v.pipe(
          v.string(),
          v.description('The path on the server for the folder. (Read Only)'),
          v.metadata({ examples: ['/podcasts'] }),
        ),
        libraryId: LibraryIdSchema,
        addedAt: AddedAtSchema,
      }),
    ),
    v.description('Folder used in library'),
  ),
  v.metadata({ ref: 'folder' }),
)

export type Folder = v.InferOutput<typeof FolderSchema>

export const LibrarySettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        coverAspectRatio: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Whether the library should use square book covers. Must be 0 (for false) or 1 (for true).',
          ),
          v.metadata({ examples: [1] }),
        ),
        disableWatcher: v.pipe(
          v.boolean(),
          v.description('Whether to disable the folder watcher for the library.'),
          v.metadata({ examples: [false] }),
        ),
        skipMatchingMediaWithAsin: v.pipe(
          v.boolean(),
          v.description('Whether to skip matching books that already have an ASIN.'),
          v.metadata({ examples: [false] }),
        ),
        skipMatchingMediaWithIsbn: v.pipe(
          v.boolean(),
          v.description('Whether to skip matching books that already have an ISBN.'),
          v.metadata({ examples: [false] }),
        ),
        autoScanCronExpression: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The cron expression for when to automatically scan the library folders. If null, automatic scanning will be disabled.',
          ),
          v.metadata({ examples: ['0 0 0 * * *'] }),
        ),
        audiobooksOnly: v.pipe(
          v.boolean(),
          v.description(
            'Whether the library should ignore ebook files and only allow ebook files to be supplementary.',
          ),
          v.metadata({ examples: [false] }),
        ),
        hideSingleBookSeries: v.pipe(
          v.boolean(),
          v.description('Whether to hide series with only one book.'),
          v.metadata({ examples: [false] }),
        ),
        onlyShowLaterBooksInContinueSeries: v.pipe(
          v.boolean(),
          v.description(
            'Whether to only show books in a series after the highest series sequence.',
          ),
          v.metadata({ examples: [false] }),
        ),
        metadataPrecedence: v.pipe(
          v.array(v.string()),
          v.description(
            'The precedence of metadata sources. See Metadata Providers for a list of possible providers.',
          ),
          v.metadata({
            examples: [
              ['folderStructure', 'audioMetatags', 'nfoFile', 'txtFiles', 'opfFile', 'absMetadata'],
            ],
          }),
        ),
        podcastSearchRegion: v.pipe(
          v.string(),
          v.description('The region to use when searching for podcasts.'),
          v.metadata({ examples: ['us'] }),
        ),
      }),
    ),
    v.description('The settings for the library.'),
  ),
  v.metadata({ ref: 'librarySettings' }),
)

export type LibrarySettings = v.InferOutput<typeof LibrarySettingsSchema>

export const CreatedAtSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The time (in ms since POSIX epoch) when was created.'),
    v.metadata({ examples: [1633522963509] }),
  ),
  v.metadata({ ref: 'createdAt' }),
)

export type CreatedAt = v.InferOutput<typeof CreatedAtSchema>

export const LibrarySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: LibraryIdSchema,
        name: LibraryNameSchema,
        folders: v.pipe(
          v.array(FolderSchema),
          v.description('The folders that belong to the library.'),
        ),
        displayOrder: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Display position of the library in the list of libraries. Must be >= 1.'),
          v.metadata({ examples: [1] }),
        ),
        icon: v.pipe(
          v.string(),
          v.description(
            'The selected icon for the library. See Library Icons for a list of possible icons.',
          ),
          v.metadata({ examples: ['audiobookshelf'] }),
        ),
        mediaType: v.pipe(
          v.string(),
          v.description(
            'The type of media that the library contains. Will be `book` or `podcast`. (Read Only)',
          ),
          v.metadata({ examples: ['book'] }),
        ),
        provider: v.pipe(
          v.string(),
          v.description(
            'Preferred metadata provider for the library. See Metadata Providers for a list of possible providers.',
          ),
          v.metadata({ examples: ['audible'] }),
        ),
        settings: LibrarySettingsSchema,
        createdAt: CreatedAtSchema,
        lastUpdate: UpdatedAtSchema,
      }),
    ),
    v.description('A library object which includes either books or podcasts.'),
  ),
  v.metadata({ ref: 'library' }),
)

export type Library = v.InferOutput<typeof LibrarySchema>

export const LibraryFoldersSchema = v.pipe(
  v.pipe(
    v.array(FolderSchema),
    v.description('The folders of the library. Only specify the fullPath.'),
  ),
  v.metadata({ ref: 'libraryFolders' }),
)

export type LibraryFolders = v.InferOutput<typeof LibraryFoldersSchema>

export const LibraryDisplayOrderSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1)),
    v.description('The display order of the library. Must be >= 1.'),
    v.metadata({ examples: [1] }),
  ),
  v.metadata({ ref: 'libraryDisplayOrder' }),
)

export type LibraryDisplayOrder = v.InferOutput<typeof LibraryDisplayOrderSchema>

export const LibraryIconSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The icon of the library. See Library Icons for a list of possible icons.'),
    v.metadata({ examples: ['audiobookshelf'] }),
  ),
  v.metadata({ ref: 'libraryIcon' }),
)

export type LibraryIcon = v.InferOutput<typeof LibraryIconSchema>

export const LibraryMediaTypeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The type of media that the library contains. Must be `book` or `podcast`.'),
    v.metadata({ examples: ['book'] }),
  ),
  v.metadata({ ref: 'libraryMediaType' }),
)

export type LibraryMediaType = v.InferOutput<typeof LibraryMediaTypeSchema>

export const LibraryProviderSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Preferred metadata provider for the library. See Metadata Providers for a list of possible providers.',
    ),
    v.metadata({ examples: ['audible'] }),
  ),
  v.metadata({ ref: 'libraryProvider' }),
)

export type LibraryProvider = v.InferOutput<typeof LibraryProviderSchema>

export const AuthorExpandedSchema = v.pipe(
  v.pipe(
    v.intersect([
      AuthorSchema,
      v.partial(
        v.object({
          numBooks: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of books associated with the author in the library.'),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ]),
    v.description('The author schema with the total number of books in the library.'),
  ),
  v.metadata({ ref: 'authorExpanded' }),
)

export type AuthorExpanded = v.InferOutput<typeof AuthorExpandedSchema>

export const TotalSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of items in the response.'),
    v.metadata({ examples: [100] }),
  ),
  v.metadata({ ref: 'total' }),
)

export type Total = v.InferOutput<typeof TotalSchema>

export const LimitSchema = v.pipe(
  v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('The number of items to return. If 0, no items are returned.'),
    v.metadata({ examples: [10] }),
  ),
  v.metadata({ ref: 'limit' }),
)

export type Limit = v.InferOutput<typeof LimitSchema>

export const PageSchema = v.pipe(
  v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description(
      'The page number (zero indexed) to return. If no limit is specified, then page will have no effect.',
    ),
    v.metadata({ examples: [1] }),
  ),
  v.metadata({ ref: 'page' }),
)

export type Page = v.InferOutput<typeof PageSchema>

export const SortBySchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The field to sort by from the request.'),
    v.metadata({ examples: ['media.metadata.title'] }),
  ),
  v.metadata({ ref: 'sortBy' }),
)

export type SortBy = v.InferOutput<typeof SortBySchema>

export const SortDescSchema = v.pipe(
  v.pipe(
    v.boolean(),
    v.description('Whether to sort in descending order.'),
    v.metadata({ examples: [true] }),
  ),
  v.metadata({ ref: 'sortDesc' }),
)

export type SortDesc = v.InferOutput<typeof SortDescSchema>

export const FilterBySchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The field to filter by from the request. TODO'),
    v.metadata({ examples: ['media.metadata.title'] }),
  ),
  v.metadata({ ref: 'filterBy' }),
)

export type FilterBy = v.InferOutput<typeof FilterBySchema>

export const MinifiedSchema = v.pipe(
  v.pipe(
    v.optional(v.boolean(), false),
    v.description('Return minified items if true.'),
    v.metadata({ examples: [true] }),
  ),
  v.metadata({ ref: 'minified' }),
)

export type Minified = v.InferOutput<typeof MinifiedSchema>

export const CollapseSeriesSchema = v.pipe(
  v.pipe(
    v.boolean(),
    v.description('Whether collapse series was set in the request.'),
    v.metadata({ examples: [true] }),
  ),
  v.metadata({ ref: 'collapseSeries' }),
)

export type CollapseSeries = v.InferOutput<typeof CollapseSeriesSchema>

export const LibraryIncludeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The fields to include in the response. The only current option is `rssfeed`.'),
    v.metadata({ examples: ['rssfeed'] }),
  ),
  v.metadata({ ref: 'libraryInclude' }),
)

export type LibraryInclude = v.InferOutput<typeof LibraryIncludeSchema>

export const SequenceSchema = v.pipe(
  v.pipe(v.nullable(v.string()), v.description('The position in the series the book is.')),
  v.metadata({ ref: 'sequence' }),
)

export type Sequence = v.InferOutput<typeof SequenceSchema>

export const LibraryItemSequenceSchema = v.pipe(
  v.pipe(
    v.intersect([LibraryItemBaseSchema, v.partial(v.object({ sequence: SequenceSchema }))]),
    v.description(
      'A single item on the server, like a book or podcast. Includes series sequence information.',
    ),
  ),
  v.metadata({ ref: 'libraryItemSequence' }),
)

export type LibraryItemSequence = v.InferOutput<typeof LibraryItemSequenceSchema>

export const SeriesBooksSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: SeriesIdSchema,
        name: SeriesNameSchema,
        addedAt: AddedAtSchema,
        nameIgnorePrefix: v.pipe(
          v.string(),
          v.description('The name of the series with any prefix moved to the end.'),
        ),
        nameIgnorePrefixSort: v.pipe(
          v.string(),
          v.description('The name of the series with any prefix removed.'),
        ),
        type: v.pipe(v.string(), v.description('Will always be `series`.')),
        books: v.pipe(
          v.array(LibraryItemSequenceSchema),
          v.description(
            'The library items that contain the books in the series. A sequence attribute that denotes the position in the series the book is in, is tacked on.',
          ),
        ),
        totalDuration: v.pipe(
          v.number(),
          v.description('The combined duration (in seconds) of all books in the series.'),
        ),
      }),
    ),
    v.description('A series object which includes the name and books in the series.'),
  ),
  v.metadata({ ref: 'seriesBooks' }),
)

export type SeriesBooks = v.InferOutput<typeof SeriesBooksSchema>

export const SeriesDescriptionSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('A description for the series. Will be null if there is none.'),
    v.metadata({
      examples: [
        'The Sword of Truth is a series of twenty one epic fantasy novels written by Terry Goodkind.',
      ],
    }),
  ),
  v.metadata({ ref: 'seriesDescription' }),
)

export type SeriesDescription = v.InferOutput<typeof SeriesDescriptionSchema>

export const SeriesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: SeriesIdSchema,
        name: SeriesNameSchema,
        description: SeriesDescriptionSchema,
        addedAt: AddedAtSchema,
        updatedAt: UpdatedAtSchema,
      }),
    ),
    v.description('A series object which includes the name and description of the series.'),
  ),
  v.metadata({ ref: 'series' }),
)

export type Series = v.InferOutput<typeof SeriesSchema>

export const SeriesProgressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        libraryItemIds: v.pipe(
          v.array(LibraryItemIdSchema),
          v.description('The IDs of the library items in the series.'),
        ),
        libraryItemIdsFinished: v.pipe(
          v.array(LibraryItemIdSchema),
          v.description('The IDs of the library items in the series that are finished.'),
        ),
        isFinished: v.pipe(v.boolean(), v.description('Whether the series is finished.')),
      }),
    ),
    v.description("The user's progress of a series."),
  ),
  v.metadata({ ref: 'seriesProgress' }),
)

export type SeriesProgress = v.InferOutput<typeof SeriesProgressSchema>

export const SeriesWithProgressAndRSSSchema = v.pipe(
  v.pipe(
    v.union([
      SeriesSchema,
      v.partial(
        v.object({
          progress: SeriesProgressSchema,
          rssFeed: v.pipe(
            v.string(),
            v.description('The RSS feed for the series.'),
            v.metadata({ examples: ['TBD'] }),
          ),
        }),
      ),
    ]),
    v.description('A series object which includes the name and progress of the series.'),
  ),
  v.metadata({ ref: 'seriesWithProgressAndRSS' }),
)

export type SeriesWithProgressAndRSS = v.InferOutput<typeof SeriesWithProgressAndRSSSchema>

export const NotificationEventSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the notification event. The names and allowable values are defined at https://github.com/advplyr/audiobookshelf/blob/master/server/utils/notifications.js',
        ),
      ),
      requiresLibrary: v.pipe(
        v.boolean(),
        v.description('Whether the notification event depends on a library existing.'),
      ),
      libraryMediaType: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The type of media of the library the notification depends on existing. Will not exist if requiresLibrary is false.',
        ),
      ),
      description: v.pipe(v.string(), v.description('The description of the notification event.')),
      variables: v.pipe(
        v.array(v.string()),
        v.description(
          'The variables of the notification event that can be used in the notification templates.',
        ),
      ),
      defaults: v.partial(
        v.object({
          title: v.pipe(
            v.string(),
            v.description(
              'The default title template for notifications using the notification event.',
            ),
          ),
          body: v.pipe(
            v.string(),
            v.description(
              'The default body template for notifications using the notification event.',
            ),
          ),
        }),
      ),
      testData: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The keys of the testData object will match the list of variables. The values will be the data used when sending a test notification.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'NotificationEvent' }),
)

export type NotificationEvent = v.InferOutput<typeof NotificationEventSchema>

export const NotificationIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The ID of the notification.'),
    v.metadata({ examples: ['notification-settings'] }),
  ),
  v.metadata({ ref: 'notificationId' }),
)

export type NotificationId = v.InferOutput<typeof NotificationIdSchema>

export const AppriseApiUrlSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('The full URL where the Apprise API to use is located.'),
  ),
  v.metadata({ ref: 'appriseApiUrl' }),
)

export type AppriseApiUrl = v.InferOutput<typeof AppriseApiUrlSchema>

export const LibraryIdNullableSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    v.description('The ID of the library. Applies to all libraries if `null`.'),
    v.metadata({ examples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'] }),
  ),
  v.metadata({ ref: 'libraryIdNullable' }),
)

export type LibraryIdNullable = v.InferOutput<typeof LibraryIdNullableSchema>

export const NotificationEventNameSchema = v.pipe(
  v.pipe(
    v.picklist(['onPodcastEpisodeDownloaded', 'onBackupCompleted', 'onBackupFailed', 'onTest']),
    v.description('The name of the event the notification will fire on.'),
  ),
  v.metadata({ ref: 'notificationEventName' }),
)

export type NotificationEventName = v.InferOutput<typeof NotificationEventNameSchema>

export const UrlsSchema = v.pipe(
  v.pipe(
    v.array(v.string()),
    v.description('The Apprise URLs to use for the notification.'),
    v.metadata({ examples: ['http://192.168.0.3:8000/notify/my-cool-notification'] }),
  ),
  v.metadata({ ref: 'urls' }),
)

export type Urls = v.InferOutput<typeof UrlsSchema>

export const TitleTemplateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The template for the notification title.'),
    v.metadata({ examples: ['New {{podcastTitle}} Episode!'] }),
  ),
  v.metadata({ ref: 'titleTemplate' }),
)

export type TitleTemplate = v.InferOutput<typeof TitleTemplateSchema>

export const BodyTemplateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The template for the notification body.'),
    v.metadata({ examples: ['{{episodeTitle}} has been added to {{libraryName}} library.'] }),
  ),
  v.metadata({ ref: 'bodyTemplate' }),
)

export type BodyTemplate = v.InferOutput<typeof BodyTemplateSchema>

export const EnabledSchema = v.pipe(
  v.pipe(v.optional(v.boolean(), false), v.description('Whether the notification is enabled.')),
  v.metadata({ ref: 'enabled' }),
)

export type Enabled = v.InferOutput<typeof EnabledSchema>

export const NotificationTypeSchema = v.pipe(
  v.pipe(
    v.optional(v.nullable(v.picklist(['info', 'success', 'warning', 'failure'])), 'info'),
    v.description("The notification's type."),
  ),
  v.metadata({ ref: 'notificationType' }),
)

export type NotificationType = v.InferOutput<typeof NotificationTypeSchema>

export const NotificationSchema = v.pipe(
  v.object({
    id: v.optional(NotificationIdSchema),
    libraryId: v.optional(LibraryIdNullableSchema),
    eventName: v.optional(NotificationEventNameSchema),
    urls: v.optional(UrlsSchema),
    titleTemplate: v.optional(TitleTemplateSchema),
    bodyTemplate: v.optional(BodyTemplateSchema),
    enabled: v.optional(EnabledSchema),
    type: v.optional(NotificationTypeSchema),
    lastFiredAt: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The time (in ms since POSIX epoch) when the notification was last fired. Will be null if the notification has not fired.',
        ),
      ),
    ),
    lastAttemptFailed: v.optional(
      v.pipe(v.boolean(), v.description('Whether the last notification attempt failed.')),
    ),
    numConsecutiveFailedAttempts: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 0),
      v.description('The number of consecutive times the notification has failed.'),
    ),
    numTimesFired: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 0),
      v.description('The number of times the notification has fired.'),
    ),
    createdAt: v.optional(CreatedAtSchema),
  }),
  v.metadata({ ref: 'Notification' }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const MaxFailedAttemptsSchema = v.pipe(
  v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 5),
    v.description('The maximum number of times a notification fails before being disabled.'),
  ),
  v.metadata({ ref: 'maxFailedAttempts' }),
)

export type MaxFailedAttempts = v.InferOutput<typeof MaxFailedAttemptsSchema>

export const MaxNotificationQueueSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The maximum number of notifications in the notification queue before events are ignored.',
    ),
  ),
  v.metadata({ ref: 'maxNotificationQueue' }),
)

export type MaxNotificationQueue = v.InferOutput<typeof MaxNotificationQueueSchema>

export const NotificationSettingsSchema = v.pipe(
  v.partial(
    v.object({
      id: NotificationIdSchema,
      appriseType: v.pipe(
        v.string(),
        v.description(
          'The type of Apprise that will be used. At the moment, only api is available.',
        ),
      ),
      appriseApiUrl: AppriseApiUrlSchema,
      notifications: v.pipe(v.array(NotificationSchema), v.description('The set notifications.')),
      maxFailedAttempts: MaxFailedAttemptsSchema,
      maxNotificationQueue: MaxNotificationQueueSchema,
      notificationDelay: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The time (in ms) between notification pushes.'),
      ),
    }),
  ),
  v.metadata({ ref: 'NotificationSettings' }),
)

export type NotificationSettings = v.InferOutput<typeof NotificationSettingsSchema>

export const PodcastIdSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of podcasts and podcast episodes after 2.3.0.'),
    v.metadata({ examples: ['e4bb1afb-4a4f-4dd6-8be0-e615d233185b'] }),
  ),
  v.metadata({ ref: 'podcastId' }),
)

export type PodcastId = v.InferOutput<typeof PodcastIdSchema>

export const PodcastMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        title: v.pipe(v.nullable(v.string()), v.description('The title of the podcast.')),
        author: v.pipe(v.nullable(v.string()), v.description('The author of the podcast.')),
        description: v.pipe(
          v.nullable(v.string()),
          v.description('The description of the podcast.'),
        ),
        releaseDate: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The release date of the podcast.'),
        ),
        genres: v.pipe(v.array(v.string()), v.description('The genres of the podcast.')),
        feedUrl: v.pipe(v.nullable(v.string()), v.description('The URL of the podcast feed.')),
        imageUrl: v.pipe(v.nullable(v.string()), v.description("The URL of the podcast's image.")),
        itunesPageUrl: v.pipe(
          v.nullable(v.string()),
          v.description("The URL of the podcast's iTunes page."),
        ),
        itunesId: v.pipe(v.nullable(v.string()), v.description('The iTunes ID of the podcast.')),
        itunesArtistId: v.pipe(
          v.nullable(v.string()),
          v.description('The iTunes artist ID of the podcast.'),
        ),
        explicit: v.pipe(
          v.boolean(),
          v.description('Whether the podcast contains explicit content.'),
        ),
        language: v.pipe(v.nullable(v.string()), v.description('The language of the podcast.')),
        type: v.pipe(
          v.nullable(v.string()),
          v.description('The type of podcast (e.g., episodic, serial).'),
        ),
      }),
    ),
    v.description('Metadata for a podcast.'),
  ),
  v.metadata({ ref: 'PodcastMetadata' }),
)

export type PodcastMetadata = v.InferOutput<typeof PodcastMetadataSchema>

export const OldPodcastIdSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('The ID of podcasts on server version 2.2.23 and before.'),
    v.metadata({ examples: ['pod_o78uaoeuh78h6aoeif'] }),
  ),
  v.metadata({ ref: 'oldPodcastId' }),
)

export type OldPodcastId = v.InferOutput<typeof OldPodcastIdSchema>

export const FileMetadataSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.partial(
        v.object({
          filename: v.pipe(
            v.string(),
            v.description('The filename of the file.'),
            v.metadata({ examples: ['Wizards First Rule 01.mp3'] }),
          ),
          ext: v.pipe(
            v.string(),
            v.description('The file extension of the file.'),
            v.metadata({ examples: ['.mp3'] }),
          ),
          path: v.pipe(
            v.string(),
            v.description('The absolute path on the server of the file.'),
            v.metadata({
              examples: [
                '/audiobooks/Terry Goodkind/Sword of Truth/Wizards First Rule/Terry Goodkind - SOT Bk01 - Wizards First Rule 01.mp3',
              ],
            }),
          ),
          relPath: v.pipe(
            v.string(),
            v.description("The path of the file, relative to the book's or podcast's folder."),
            v.metadata({ examples: ['Wizards First Rule 01.mp3'] }),
          ),
          size: SizeSchema,
          mtimeMs: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The time (in ms since POSIX epoch) when the file was last modified on disk.',
            ),
            v.metadata({ examples: [1632223180278] }),
          ),
          ctimeMs: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The time (in ms since POSIX epoch) when the file status was changed on disk.',
            ),
            v.metadata({ examples: [1645978261001] }),
          ),
          birthtimeMs: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The time (in ms since POSIX epoch) when the file was created on disk. Will be 0 if unknown.',
            ),
            v.metadata({ examples: [0] }),
          ),
        }),
      ),
    ),
    v.description(
      'The metadata for a file, including the path, size, and unix timestamps of the file.',
    ),
  ),
  v.metadata({ ref: 'fileMetadata' }),
)

export type FileMetadata = v.InferOutput<typeof FileMetadataSchema>

export const BookChapterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the book chapter.'),
          v.metadata({ examples: [0] }),
        ),
        start: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('When in the book (in seconds) the chapter starts.'),
          v.metadata({ examples: [0] }),
        ),
        end: v.pipe(
          v.number(),
          v.description('When in the book (in seconds) the chapter ends.'),
          v.metadata({ examples: [6004.6675] }),
        ),
        title: v.pipe(
          v.string(),
          v.description('The title of the chapter.'),
          v.metadata({ examples: ['Wizards First Rule 01 Chapter 1'] }),
        ),
      }),
    ),
    v.description('A book chapter. Includes the title and timestamps.'),
  ),
  v.metadata({ ref: 'bookChapter' }),
)

export type BookChapter = v.InferOutput<typeof BookChapterSchema>

export const AudioMetaTagsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tagAlbum: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['SOT Bk01'] })),
        tagArtist: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Terry Goodkind'] })),
        tagGenre: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Audiobook Fantasy'] })),
        tagTitle: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['Wizards First Rule 01'] }),
        ),
        tagSeries: v.nullable(v.string()),
        tagSeriesPart: v.nullable(v.string()),
        tagTrack: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['01/20'] })),
        tagDisc: v.nullable(v.string()),
        tagSubtitle: v.nullable(v.string()),
        tagAlbumArtist: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['Terry Goodkind'] }),
        ),
        tagDate: v.nullable(v.string()),
        tagComposer: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Terry Goodkind'] })),
        tagPublisher: v.nullable(v.string()),
        tagComment: v.nullable(v.string()),
        tagDescription: v.nullable(v.string()),
        tagEncoder: v.nullable(v.string()),
        tagEncodedBy: v.nullable(v.string()),
        tagIsbn: v.nullable(v.string()),
        tagLanguage: v.nullable(v.string()),
        tagASIN: v.nullable(v.string()),
        tagOverdriveMediaMarker: v.nullable(v.string()),
        tagOriginalYear: v.nullable(v.string()),
        tagReleaseCountry: v.nullable(v.string()),
        tagReleaseType: v.nullable(v.string()),
        tagReleaseStatus: v.nullable(v.string()),
        tagISRC: v.nullable(v.string()),
        tagMusicBrainzTrackId: v.nullable(v.string()),
        tagMusicBrainzAlbumId: v.nullable(v.string()),
        tagMusicBrainzAlbumArtistId: v.nullable(v.string()),
        tagMusicBrainzArtistId: v.nullable(v.string()),
      }),
    ),
    v.description(
      'ID3 metadata tags pulled from the audio file on import. Only non-null tags will be returned in requests.',
    ),
  ),
  v.metadata({ ref: 'audioMetaTags' }),
)

export type AudioMetaTags = v.InferOutput<typeof AudioMetaTagsSchema>

export const AudioFileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        index: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The index of the audio file.'),
          v.metadata({ examples: [1] }),
        ),
        ino: InodeSchema,
        metadata: FileMetadataSchema,
        addedAt: AddedAtSchema,
        updatedAt: UpdatedAtSchema,
        trackNumFromMeta: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            "The track number of the audio file as pulled from the file's metadata. Will be null if unknown.",
          ),
          v.metadata({ examples: [1] }),
        ),
        discNumFromMeta: v.pipe(
          v.nullable(v.string()),
          v.description(
            "The disc number of the audio file as pulled from the file's metadata. Will be null if unknown.",
          ),
        ),
        trackNumFromFilename: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            "The track number of the audio file as determined from the file's name. Will be null if unknown.",
          ),
          v.metadata({ examples: [1] }),
        ),
        discNumFromFilename: v.pipe(
          v.nullable(v.string()),
          v.description(
            "The disc number of the audio file as determined from the file's name. Will be null if unknown.",
          ),
        ),
        manuallyVerified: v.pipe(
          v.boolean(),
          v.description('Whether the audio file has been manually verified by a user.'),
        ),
        invalid: v.pipe(
          v.boolean(),
          v.description('Whether the audio file is missing from the server.'),
        ),
        exclude: v.pipe(
          v.boolean(),
          v.description('Whether the audio file has been marked for exclusion.'),
        ),
        error: v.pipe(
          v.nullable(v.string()),
          v.description('Any error with the audio file. Will be null if there is none.'),
        ),
        format: v.pipe(
          v.string(),
          v.description('The format of the audio file.'),
          v.metadata({ examples: ['MP2/3 (MPEG audio layer 2/3)'] }),
        ),
        duration: DurationSecSchema,
        bitRate: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The bit rate (in bit/s) of the audio file.'),
          v.metadata({ examples: [64000] }),
        ),
        language: v.pipe(v.nullable(v.string()), v.description('The language of the audio file.')),
        codec: v.pipe(
          v.string(),
          v.description('The codec of the audio file.'),
          v.metadata({ examples: ['mp3'] }),
        ),
        timeBase: v.pipe(
          v.string(),
          v.description('The time base of the audio file.'),
          v.metadata({ examples: ['1/14112000'] }),
        ),
        channels: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of channels the audio file has.'),
          v.metadata({ examples: [2] }),
        ),
        channelLayout: v.pipe(
          v.string(),
          v.description("The layout of the audio file's channels."),
          v.metadata({ examples: ['stereo'] }),
        ),
        chapters: v.pipe(
          v.array(BookChapterSchema),
          v.description(
            'If the audio file is part of an audiobook, the chapters the file contains.',
          ),
        ),
        embeddedCoverArt: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The type of embedded cover art in the audio file. Will be null if none exists.',
          ),
        ),
        metaTags: AudioMetaTagsSchema,
        mimeType: v.pipe(
          v.string(),
          v.description('The MIME type of the audio file.'),
          v.metadata({ examples: ['audio/mpeg'] }),
        ),
      }),
    ),
    v.description('An audio file for a book. Includes audio metadata and track numbers.'),
  ),
  v.metadata({ ref: 'audioFile' }),
)

export type AudioFile = v.InferOutput<typeof AudioFileSchema>

export const AudioTrackSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        index: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The index of the audio track.'),
          v.metadata({ examples: [null] }),
        ),
        startOffset: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('The start offset of the audio track in seconds.'),
          v.metadata({ examples: [null] }),
        ),
        duration: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('The duration of the audio track in seconds.'),
          v.metadata({ examples: [null] }),
        ),
        title: v.pipe(
          v.nullable(v.string()),
          v.description('The title of the audio track.'),
          v.metadata({ examples: [null] }),
        ),
        contentUrl: v.pipe(
          v.nullable(v.string()),
          v.description('The URL where the audio track content is located.'),
          v.metadata({ examples: ['`/api/items/${itemId}/file/${audioFile.ino}`'] }),
        ),
        mimeType: v.pipe(
          v.nullable(v.string()),
          v.description('The MIME type of the audio track.'),
          v.metadata({ examples: [null] }),
        ),
        codec: v.pipe(
          v.nullable(v.string()),
          v.description('The codec used for the audio track.'),
          v.metadata({ examples: ['aac'] }),
        ),
        metadata: FileMetadataSchema,
      }),
    ),
    v.description('Represents an audio track with various properties.'),
  ),
  v.metadata({ ref: 'AudioTrack' }),
)

export type AudioTrack = v.InferOutput<typeof AudioTrackSchema>

export const PodcastEpisodeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        libraryItemId: LibraryItemIdSchema,
        podcastId: PodcastIdSchema,
        id: PodcastIdSchema,
        oldEpisodeId: OldPodcastIdSchema,
        index: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The index of the episode within the podcast.'),
        ),
        season: v.pipe(v.nullable(v.string()), v.description('The season number of the episode.')),
        episode: v.pipe(
          v.nullable(v.string()),
          v.description('The episode number within the season.'),
        ),
        episodeType: v.pipe(
          v.nullable(v.string()),
          v.description('The type of episode (e.g., full, trailer).'),
        ),
        title: v.pipe(v.nullable(v.string()), v.description('The title of the episode.')),
        subtitle: v.pipe(v.nullable(v.string()), v.description('The subtitle of the episode.')),
        description: v.pipe(
          v.nullable(v.string()),
          v.description('The description of the episode.'),
        ),
        enclosure: v.pipe(
          v.nullable(v.any()),
          v.description('The enclosure object containing additional episode data.'),
        ),
        guid: v.pipe(
          v.nullable(v.string()),
          v.description('The globally unique identifier for the episode.'),
        ),
        pubDate: v.pipe(
          v.nullable(v.string()),
          v.description('The publication date of the episode.'),
        ),
        chapters: v.pipe(v.array(v.object({})), v.description('The chapters within the episode.')),
        audioFile: AudioFileSchema,
        publishedAt: CreatedAtSchema,
        addedAt: AddedAtSchema,
        updatedAt: UpdatedAtSchema,
        audioTrack: AudioTrackSchema,
        duration: DurationSecSchema,
        size: SizeSchema,
      }),
    ),
    v.description('A single episode of a podcast.'),
  ),
  v.metadata({ ref: 'PodcastEpisode' }),
)

export type PodcastEpisode = v.InferOutput<typeof PodcastEpisodeSchema>

export const AutoDownloadEpisodesSchema = v.pipe(
  v.pipe(v.boolean(), v.description('Whether episodes are automatically downloaded.')),
  v.metadata({ ref: 'autoDownloadEpisodes' }),
)

export type AutoDownloadEpisodes = v.InferOutput<typeof AutoDownloadEpisodesSchema>

export const PodcastSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: PodcastIdSchema,
        libraryItemId: LibraryItemIdSchema,
        metadata: PodcastMetadataSchema,
        coverPath: v.pipe(
          v.nullable(v.string()),
          v.description("The file path to the podcast's cover image."),
        ),
        tags: v.pipe(v.array(v.string()), v.description('The tags associated with the podcast.')),
        episodes: v.pipe(
          v.array(PodcastEpisodeSchema),
          v.description('The episodes of the podcast.'),
        ),
        autoDownloadEpisodes: AutoDownloadEpisodesSchema,
        autoDownloadSchedule: v.pipe(
          v.nullable(v.string()),
          v.description('The schedule for automatic episode downloads, in cron format.'),
        ),
        lastEpisodeCheck: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The timestamp of the last episode check.'),
        ),
        maxEpisodesToKeep: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The maximum number of episodes to keep.'),
        ),
        maxNewEpisodesToDownload: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The maximum number of new episodes to download when automatically downloading epsiodes.',
          ),
        ),
        lastCoverSearch: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The timestamp of the last cover search.'),
        ),
        lastCoverSearchQuery: v.pipe(
          v.nullable(v.string()),
          v.description('The query used for the last cover search.'),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total size of all episodes in bytes.'),
        ),
        duration: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total duration of all episodes in seconds.'),
        ),
        numTracks: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of tracks (episodes) in the podcast.'),
        ),
        latestEpisodePublished: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The timestamp of the most recently published episode.'),
        ),
      }),
    ),
    v.description('A podcast containing multiple episodes.'),
  ),
  v.metadata({ ref: 'Podcast' }),
)

export type Podcast = v.InferOutput<typeof PodcastSchema>

export const MinifiedParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
    v.metadata({ examples: [1] }),
  ),
)
export const LimitParamsSchema = resolver(
  v.pipe(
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
    v.metadata({ default: 0 }),
  ),
)
export const PageParamsSchema = resolver(
  v.pipe(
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
    v.metadata({ default: 0 }),
  ),
)
export const DescParamsSchema = resolver(
  v.pipe(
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
    v.metadata({ default: 0 }),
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
      schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['Author not found.'] }))),
    },
  },
}
export const Email200Response = {
  description: 'Successful response - Email',
  content: { 'application/json': { schema: resolver(EmailSettingsSchema) } },
}
export const Ereader200Response = {
  description: 'Successful response - Ereader',
  content: {
    'application/json': {
      schema: resolver(v.partial(v.object({ ereaderDevices: v.array(EreaderDeviceObjectSchema) }))),
    },
  },
}
export const Library200Response = {
  description: 'Library found.',
  content: { 'application/json': { schema: resolver(LibrarySchema) } },
}
export const Library404Response = {
  description: 'Library not found.',
  content: {
    'text/html': {
      schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['Library not found.'] }))),
    },
  },
}
export const Notification404Response = {
  description: 'An admin user is required or notification with the given ID not found.',
  content: {
    'text/html': {
      schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['Series not found.'] }))),
    },
  },
}
export const Notification200Response = {
  description: 'Notification endpoint success.',
  content: {
    'text/html': { schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['OK'] }))) },
  },
}
export const Series404Response = {
  description: 'Series not found.',
  content: {
    'text/html': {
      schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['Series not found.'] }))),
    },
  },
}
