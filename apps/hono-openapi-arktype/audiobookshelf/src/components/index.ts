import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AuthorIdSchema = type('string.uuid')
  .describe('The ID of the author.')
  .configure({ ref: 'authorId' })

export type AuthorId = typeof AuthorIdSchema.infer

export const AuthorAsinSchema = type('string | null')
  .describe(
    'The Audible identifier (ASIN) of the author. Will be null if unknown. Not the Amazon identifier.',
  )
  .configure({ ref: 'authorAsin' })

export type AuthorAsin = typeof AuthorAsinSchema.infer

export const AuthorNameSchema = type('string')
  .describe('The name of the author.')
  .configure({ ref: 'authorName' })

export type AuthorName = typeof AuthorNameSchema.infer

export const AuthorDescriptionSchema = type('string | null')
  .describe('The new description of the author.')
  .configure({ ref: 'authorDescription' })

export type AuthorDescription = typeof AuthorDescriptionSchema.infer

export const AuthorImagePathSchema = type('string | null')
  .describe(
    'The absolute path for the author image. This will be in the `metadata/` directory. Will be null if there is no image.',
  )
  .configure({ ref: 'authorImagePath' })

export type AuthorImagePath = typeof AuthorImagePathSchema.infer

export const AddedAtSchema = type('number.integer')
  .describe('The time (in ms since POSIX epoch) when added to the server.')
  .configure({ ref: 'addedAt' })

export type AddedAt = typeof AddedAtSchema.infer

export const UpdatedAtSchema = type('number.integer')
  .describe('The time (in ms since POSIX epoch) when last updated.')
  .configure({ ref: 'updatedAt' })

export type UpdatedAt = typeof UpdatedAtSchema.infer

export const LibraryItemIdSchema = type('string.uuid')
  .describe('The ID of library items after 2.3.0.')
  .configure({ ref: 'libraryItemId' })

export type LibraryItemId = typeof LibraryItemIdSchema.infer

export const OldLibraryItemIdSchema = type('string | null')
  .describe('The ID of library items on server version 2.2.23 and before.')
  .configure({ ref: 'oldLibraryItemId' })

export type OldLibraryItemId = typeof OldLibraryItemIdSchema.infer

export const InodeSchema = type('string')
  .describe('The inode of the item in the file system.')
  .configure({ ref: 'inode' })

export type Inode = typeof InodeSchema.infer

export const LibraryIdSchema = type('string.uuid')
  .describe('The ID of the library.')
  .configure({ ref: 'libraryId' })

export type LibraryId = typeof LibraryIdSchema.infer

export const FolderIdSchema = type('string.uuid')
  .describe('The ID of the folder.')
  .configure({ ref: 'folderId' })

export type FolderId = typeof FolderIdSchema.infer

export const MediaTypeSchema = type("'book' | 'podcast'")
  .describe('The type of media, will be book or podcast.')
  .configure({ ref: 'mediaType' })

export type MediaType = typeof MediaTypeSchema.infer

export const LibraryItemBaseSchema = type({
  'id?': LibraryItemIdSchema,
  'oldLibraryItemId?': OldLibraryItemIdSchema,
  'ino?': InodeSchema,
  'libraryId?': LibraryIdSchema,
  'folderId?': FolderIdSchema,
  'path?': type('string').describe('The path of the library item on the server.'),
  'relPath?': type('string').describe(
    'The path, relative to the library folder, of the library item.',
  ),
  'isFile?': type('boolean').describe(
    'Whether the library item is a single file in the root of the library folder.',
  ),
  'mtimeMs?': type('number.integer').describe(
    'The time (in ms since POSIX epoch) when the library item was last modified on disk.',
  ),
  'ctimeMs?': type('number.integer').describe(
    'The time (in ms since POSIX epoch) when the library item status was changed on disk.',
  ),
  'birthtimeMs?': type('number.integer').describe(
    'The time (in ms since POSIX epoch) when the library item was created on disk. Will be 0 if unknown.',
  ),
  'addedAt?': AddedAtSchema,
  'updatedAt?': UpdatedAtSchema,
  'isMissing?': type('boolean').describe(
    'Whether the library item was scanned and no longer exists.',
  ),
  'isInvalid?': type('boolean').describe(
    'Whether the library item was scanned and no longer has media files.',
  ),
  'mediaType?': MediaTypeSchema,
})
  .describe('Base library item schema')
  .configure({ ref: 'libraryItemBase' })

export type LibraryItemBase = typeof LibraryItemBaseSchema.infer

export const BookMetadataBaseSchema = type({
  'title?': type('string | null').describe('The title of the book. Will be null if unknown.'),
  'subtitle?': type('string | null').describe(
    'The subtitle of the book. Will be null if there is no subtitle.',
  ),
  'genres?': type('string[]').describe('The genres of the book.'),
  'publishedYear?': type('string | null').describe(
    'The year the book was published. Will be null if unknown.',
  ),
  'publishedDate?': type('string | null').describe(
    'The date the book was published. Will be null if unknown.',
  ),
  'publisher?': type('string | null').describe(
    'The publisher of the book. Will be null if unknown.',
  ),
  'description?': type('string | null').describe(
    'A description for the book. Will be null if empty.',
  ),
  'isbn?': type('string | null').describe('The ISBN of the book. Will be null if unknown.'),
  'asin?': type('string | null').describe('The ASIN of the book. Will be null if unknown.'),
  'language?': type('string | null').describe('The language of the book. Will be null if unknown.'),
  'explicit?': type('boolean').describe('Whether the book has been marked as explicit.'),
})
  .describe(
    'The base book metadata object for minified, normal, and extended schemas to inherit from.',
  )
  .configure({ ref: 'bookMetadataBase' })

export type BookMetadataBase = typeof BookMetadataBaseSchema.infer

export const BookMetadataMinifiedSchema = type(BookMetadataBaseSchema)
  .and(
    type({
      'titleIgnorePrefix?': type('string').describe(
        'The title of the book with any prefix moved to the end.',
      ),
      'authorName?': type('string').describe("The name of the book's author(s)."),
      'authorNameLF?': type('string').describe(
        "The name of the book's author(s) with last names first.",
      ),
      'narratorName?': type('string').describe("The name of the audiobook's narrator(s)."),
      'seriesName?': type('string').describe("The name of the book's series."),
    }),
  )
  .describe('The minified metadata for a book in the database.')
  .configure({ ref: 'bookMetadataMinified' })

export type BookMetadataMinified = typeof BookMetadataMinifiedSchema.infer

export const BookCoverPathSchema = type('string | null')
  .describe('The absolute path on the server of the cover file. Will be null if there is no cover.')
  .configure({ ref: 'bookCoverPath' })

export type BookCoverPath = typeof BookCoverPathSchema.infer

export const TagsSchema = type('string[]')
  .describe('Tags applied to items.')
  .configure({ ref: 'tags' })

export type Tags = typeof TagsSchema.infer

export const DurationSecSchema = type('number')
  .describe('The total length (in seconds) of the item or file.')
  .configure({ ref: 'durationSec' })

export type DurationSec = typeof DurationSecSchema.infer

export const SizeSchema = type('number.integer')
  .describe('The total size (in bytes) of the item or file.')
  .configure({ ref: 'size' })

export type Size = typeof SizeSchema.infer

export const BookMinifiedSchema = type({
  'metadata?': BookMetadataMinifiedSchema,
  'coverPath?': BookCoverPathSchema,
  'tags?': TagsSchema,
  'numTracks?': type('number.integer').describe(
    "The number of tracks the book's audio files have.",
  ),
  'numAudioFiles?': type('number.integer').describe('The number of audio files the book has.'),
  'numChapters?': type('number.integer').describe('The number of chapters the book has.'),
  'numMissingParts?': type('number.integer').describe(
    'The total number of missing parts the book has.',
  ),
  'numInvalidAudioFiles?': type('number.integer').describe(
    'The number of invalid audio files the book has.',
  ),
  'duration?': DurationSecSchema,
  'size?': SizeSchema,
  'ebookFormat?': type('string | null').describe(
    'The format of ebook of the book. Will be null if the book is an audiobook.',
  ),
})
  .describe(
    "Minified book schema. Does not depend on `bookBase` because there's pretty much no overlap.",
  )
  .configure({ ref: 'bookMinified' })

export type BookMinified = typeof BookMinifiedSchema.infer

export const MediaMinifiedSchema = BookMinifiedSchema.describe(
  'The minified media of the library item.',
).configure({ ref: 'mediaMinified' })

export type MediaMinified = typeof MediaMinifiedSchema.infer

export const LibraryItemMinifiedSchema = type(LibraryItemBaseSchema)
  .and(type({ 'media?': MediaMinifiedSchema }))
  .describe('A single item on the server, like a book or podcast. Minified media format.')
  .configure({ ref: 'libraryItemMinified' })

export type LibraryItemMinified = typeof LibraryItemMinifiedSchema.infer

export const SeriesIdSchema = type('string.uuid')
  .describe('The ID of the series.')
  .configure({ ref: 'seriesId' })

export type SeriesId = typeof SeriesIdSchema.infer

export const SeriesNameSchema = type('string')
  .describe('The name of the series.')
  .configure({ ref: 'seriesName' })

export type SeriesName = typeof SeriesNameSchema.infer

export const AuthorSeriesSchema = type({
  'id?': SeriesIdSchema,
  'name?': SeriesNameSchema,
  'items?': type(LibraryItemMinifiedSchema)
    .array()
    .describe(
      "The items in the series. Each library item's media's metadata will have a `series` attribute, a `Series Sequence`, which is the matching series.",
    ),
})
  .describe('Series and the included library items that an author has written.')
  .configure({ ref: 'authorSeries' })

export type AuthorSeries = typeof AuthorSeriesSchema.infer

export const AuthorSchema = type({
  'id?': AuthorIdSchema,
  'asin?': AuthorAsinSchema,
  'name?': AuthorNameSchema,
  'description?': AuthorDescriptionSchema,
  'imagePath?': AuthorImagePathSchema,
  'addedAt?': AddedAtSchema,
  'updatedAt?': UpdatedAtSchema,
  'libraryItems?': type(LibraryItemMinifiedSchema)
    .array()
    .describe('The items associated with the author'),
  'series?': type(AuthorSeriesSchema).array().describe('The series associated with the author'),
})
  .describe(
    'An author object which includes a description and image path. The library items and series associated with the author are optionally included.',
  )
  .configure({ ref: 'author' })

export type Author = typeof AuthorSchema.infer

export const AuthorUpdatedSchema = type('boolean | null')
  .describe('Whether the author was updated without errors. Will not exist if author was merged.')
  .configure({ ref: 'authorUpdated' })

export type AuthorUpdated = typeof AuthorUpdatedSchema.infer

export const AuthorMergedSchema = type('boolean | null')
  .describe(
    'Whether the author was merged with another author. Will not exist if author was updated.',
  )
  .configure({ ref: 'authorMerged' })

export type AuthorMerged = typeof AuthorMergedSchema.infer

export const ImageWidthSchema = type('number.integer')
  .describe('The requested width of image in pixels.')
  .configure({ ref: 'imageWidth' })

export type ImageWidth = typeof ImageWidthSchema.infer

export const ImageHeightSchema = type('number.integer | null')
  .describe(
    'The requested height of image in pixels. If `null`, the height is scaled to maintain aspect ratio based on the requested width.',
  )
  .configure({ ref: 'imageHeight' })

export type ImageHeight = typeof ImageHeightSchema.infer

export const ImageFormatSchema = type('string')
  .describe('The requested output format.')
  .configure({ ref: 'imageFormat' })

export type ImageFormat = typeof ImageFormatSchema.infer

export const ImageRawSchema = type('boolean')
  .describe('Return the raw image without scaling if true.')
  .configure({ ref: 'imageRaw' })

export type ImageRaw = typeof ImageRawSchema.infer

export const ImageUrlSchema = type('string.url')
  .describe('The URL of the image to add to the server')
  .configure({ ref: 'imageUrl' })

export type ImageUrl = typeof ImageUrlSchema.infer

export const AuthorSearchNameSchema = type('string')
  .describe('The name of the author to use for searching.')
  .configure({ ref: 'authorSearchName' })

export type AuthorSearchName = typeof AuthorSearchNameSchema.infer

export const RegionSchema = type('string')
  .describe('The region used to search.')
  .configure({ ref: 'region' })

export type Region = typeof RegionSchema.infer

export const EreaderNameSchema = type('string')
  .describe('The name of the e-reader device.')
  .configure({ ref: 'ereaderName' })

export type EreaderName = typeof EreaderNameSchema.infer

export const EreaderDeviceObjectSchema = type({
  name: EreaderNameSchema,
  email: type('string').describe('The email address associated with the e-reader device.'),
  availabilityOption: type("'adminOrUp' | 'userOrUp' | 'guestOrUp' | 'specificUsers'").describe(
    'The availability option for the device.',
  ),
  'users?': type('string[]').describe('List of specific users allowed to access the device.'),
})
  .describe('An e-reader device configured to receive EPUB through e-mail.')
  .configure({ ref: 'EreaderDeviceObject' })

export type EreaderDeviceObject = typeof EreaderDeviceObjectSchema.infer

export const EmailSettingsSchema = type({
  id: type('string').describe(
    'The unique identifier for the email settings. Currently this is always `email-settings`',
  ),
  'host?': type('string | null').describe('The SMTP host address.'),
  port: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The port number for the SMTP server.',
  ),
  secure: type('boolean').describe('Indicates if the connection should use SSL/TLS.'),
  'rejectUnauthorized?': type('boolean').describe(
    'Indicates if unauthorized SSL/TLS certificates should be rejected.',
  ),
  'user?': type('string | null').describe('The username for SMTP authentication.'),
  'pass?': type('string | null').describe('The password for SMTP authentication.'),
  'testAddress?': type('string | null').describe(
    'The test email address used for sending test emails.',
  ),
  'fromAddress?': type('string | null').describe(
    'The default "from" email address for outgoing emails.',
  ),
  ereaderDevices: type(EreaderDeviceObjectSchema)
    .array()
    .describe('List of configured e-reader devices.'),
})
  .describe(
    'The email settings configuration for the server. This includes the credentials to send e-books and an array of e-reader devices.',
  )
  .configure({ ref: 'EmailSettings' })

export type EmailSettings = typeof EmailSettingsSchema.infer

export const LibraryNameSchema = type('string')
  .describe('The name of the library.')
  .configure({ ref: 'libraryName' })

export type LibraryName = typeof LibraryNameSchema.infer

export const FolderSchema = type({
  'id?': FolderIdSchema,
  'fullPath?': type('string').describe('The path on the server for the folder. (Read Only)'),
  'libraryId?': LibraryIdSchema,
  'addedAt?': AddedAtSchema,
})
  .describe('Folder used in library')
  .configure({ ref: 'folder' })

export type Folder = typeof FolderSchema.infer

export const LibrarySettingsSchema = type({
  'coverAspectRatio?': type('number.integer').describe(
    'Whether the library should use square book covers. Must be 0 (for false) or 1 (for true).',
  ),
  'disableWatcher?': type('boolean').describe(
    'Whether to disable the folder watcher for the library.',
  ),
  'skipMatchingMediaWithAsin?': type('boolean').describe(
    'Whether to skip matching books that already have an ASIN.',
  ),
  'skipMatchingMediaWithIsbn?': type('boolean').describe(
    'Whether to skip matching books that already have an ISBN.',
  ),
  'autoScanCronExpression?': type('string | null').describe(
    'The cron expression for when to automatically scan the library folders. If null, automatic scanning will be disabled.',
  ),
  'audiobooksOnly?': type('boolean').describe(
    'Whether the library should ignore ebook files and only allow ebook files to be supplementary.',
  ),
  'hideSingleBookSeries?': type('boolean').describe('Whether to hide series with only one book.'),
  'onlyShowLaterBooksInContinueSeries?': type('boolean').describe(
    'Whether to only show books in a series after the highest series sequence.',
  ),
  'metadataPrecedence?': type('string[]').describe(
    'The precedence of metadata sources. See Metadata Providers for a list of possible providers.',
  ),
  'podcastSearchRegion?': type('string').describe('The region to use when searching for podcasts.'),
})
  .describe('The settings for the library.')
  .configure({ ref: 'librarySettings' })

export type LibrarySettings = typeof LibrarySettingsSchema.infer

export const CreatedAtSchema = type('number.integer')
  .describe('The time (in ms since POSIX epoch) when was created.')
  .configure({ ref: 'createdAt' })

export type CreatedAt = typeof CreatedAtSchema.infer

export const LibrarySchema = type({
  'id?': LibraryIdSchema,
  'name?': LibraryNameSchema,
  'folders?': type(FolderSchema).array().describe('The folders that belong to the library.'),
  'displayOrder?': type('number.integer').describe(
    'Display position of the library in the list of libraries. Must be >= 1.',
  ),
  'icon?': type('string').describe(
    'The selected icon for the library. See Library Icons for a list of possible icons.',
  ),
  'mediaType?': type('string').describe(
    'The type of media that the library contains. Will be `book` or `podcast`. (Read Only)',
  ),
  'provider?': type('string').describe(
    'Preferred metadata provider for the library. See Metadata Providers for a list of possible providers.',
  ),
  'settings?': LibrarySettingsSchema,
  'createdAt?': CreatedAtSchema,
  'lastUpdate?': UpdatedAtSchema,
})
  .describe('A library object which includes either books or podcasts.')
  .configure({ ref: 'library' })

export type Library = typeof LibrarySchema.infer

export const LibraryFoldersSchema = type(FolderSchema)
  .array()
  .describe('The folders of the library. Only specify the fullPath.')
  .configure({ ref: 'libraryFolders' })

export type LibraryFolders = typeof LibraryFoldersSchema.infer

export const LibraryDisplayOrderSchema = type('number.integer >= 1')
  .describe('The display order of the library. Must be >= 1.')
  .configure({ ref: 'libraryDisplayOrder' })

export type LibraryDisplayOrder = typeof LibraryDisplayOrderSchema.infer

export const LibraryIconSchema = type('string')
  .describe('The icon of the library. See Library Icons for a list of possible icons.')
  .configure({ ref: 'libraryIcon' })

export type LibraryIcon = typeof LibraryIconSchema.infer

export const LibraryMediaTypeSchema = type('string')
  .describe('The type of media that the library contains. Must be `book` or `podcast`.')
  .configure({ ref: 'libraryMediaType' })

export type LibraryMediaType = typeof LibraryMediaTypeSchema.infer

export const LibraryProviderSchema = type('string')
  .describe(
    'Preferred metadata provider for the library. See Metadata Providers for a list of possible providers.',
  )
  .configure({ ref: 'libraryProvider' })

export type LibraryProvider = typeof LibraryProviderSchema.infer

export const AuthorExpandedSchema = type(AuthorSchema)
  .and(
    type({
      'numBooks?': type('number.integer').describe(
        'The number of books associated with the author in the library.',
      ),
    }),
  )
  .describe('The author schema with the total number of books in the library.')
  .configure({ ref: 'authorExpanded' })

export type AuthorExpanded = typeof AuthorExpandedSchema.infer

export const TotalSchema = type('number.integer')
  .describe('The total number of items in the response.')
  .configure({ ref: 'total' })

export type Total = typeof TotalSchema.infer

export const LimitSchema = type('number.integer')
  .describe('The number of items to return. If 0, no items are returned.')
  .configure({ ref: 'limit' })

export type Limit = typeof LimitSchema.infer

export const PageSchema = type('number.integer')
  .describe(
    'The page number (zero indexed) to return. If no limit is specified, then page will have no effect.',
  )
  .configure({ ref: 'page' })

export type Page = typeof PageSchema.infer

export const SortBySchema = type('string')
  .describe('The field to sort by from the request.')
  .configure({ ref: 'sortBy' })

export type SortBy = typeof SortBySchema.infer

export const SortDescSchema = type('boolean')
  .describe('Whether to sort in descending order.')
  .configure({ ref: 'sortDesc' })

export type SortDesc = typeof SortDescSchema.infer

export const FilterBySchema = type('string')
  .describe('The field to filter by from the request. TODO')
  .configure({ ref: 'filterBy' })

export type FilterBy = typeof FilterBySchema.infer

export const MinifiedSchema = type('boolean')
  .describe('Return minified items if true.')
  .configure({ ref: 'minified' })

export type Minified = typeof MinifiedSchema.infer

export const CollapseSeriesSchema = type('boolean')
  .describe('Whether collapse series was set in the request.')
  .configure({ ref: 'collapseSeries' })

export type CollapseSeries = typeof CollapseSeriesSchema.infer

export const LibraryIncludeSchema = type('string')
  .describe('The fields to include in the response. The only current option is `rssfeed`.')
  .configure({ ref: 'libraryInclude' })

export type LibraryInclude = typeof LibraryIncludeSchema.infer

export const SequenceSchema = type('string | null')
  .describe('The position in the series the book is.')
  .configure({ ref: 'sequence' })

export type Sequence = typeof SequenceSchema.infer

export const LibraryItemSequenceSchema = type(LibraryItemBaseSchema)
  .and(type({ 'sequence?': SequenceSchema }))
  .describe(
    'A single item on the server, like a book or podcast. Includes series sequence information.',
  )
  .configure({ ref: 'libraryItemSequence' })

export type LibraryItemSequence = typeof LibraryItemSequenceSchema.infer

export const SeriesBooksSchema = type({
  'id?': SeriesIdSchema,
  'name?': SeriesNameSchema,
  'addedAt?': AddedAtSchema,
  'nameIgnorePrefix?': type('string').describe(
    'The name of the series with any prefix moved to the end.',
  ),
  'nameIgnorePrefixSort?': type('string').describe(
    'The name of the series with any prefix removed.',
  ),
  'type?': type('string').describe('Will always be `series`.'),
  'books?': type(LibraryItemSequenceSchema)
    .array()
    .describe(
      'The library items that contain the books in the series. A sequence attribute that denotes the position in the series the book is in, is tacked on.',
    ),
  'totalDuration?': type('number').describe(
    'The combined duration (in seconds) of all books in the series.',
  ),
})
  .describe('A series object which includes the name and books in the series.')
  .configure({ ref: 'seriesBooks' })

export type SeriesBooks = typeof SeriesBooksSchema.infer

export const SeriesDescriptionSchema = type('string | null')
  .describe('A description for the series. Will be null if there is none.')
  .configure({ ref: 'seriesDescription' })

export type SeriesDescription = typeof SeriesDescriptionSchema.infer

export const SeriesSchema = type({
  'id?': SeriesIdSchema,
  'name?': SeriesNameSchema,
  'description?': SeriesDescriptionSchema,
  'addedAt?': AddedAtSchema,
  'updatedAt?': UpdatedAtSchema,
})
  .describe('A series object which includes the name and description of the series.')
  .configure({ ref: 'series' })

export type Series = typeof SeriesSchema.infer

export const SeriesProgressSchema = type({
  'libraryItemIds?': type(LibraryItemIdSchema)
    .array()
    .describe('The IDs of the library items in the series.'),
  'libraryItemIdsFinished?': type(LibraryItemIdSchema)
    .array()
    .describe('The IDs of the library items in the series that are finished.'),
  'isFinished?': type('boolean').describe('Whether the series is finished.'),
})
  .describe("The user's progress of a series.")
  .configure({ ref: 'seriesProgress' })

export type SeriesProgress = typeof SeriesProgressSchema.infer

export const SeriesWithProgressAndRSSSchema = type(SeriesSchema)
  .or(
    type({
      'progress?': SeriesProgressSchema,
      'rssFeed?': type('string').describe('The RSS feed for the series.'),
    }),
  )
  .describe('A series object which includes the name and progress of the series.')
  .configure({ ref: 'seriesWithProgressAndRSS' })

export type SeriesWithProgressAndRSS = typeof SeriesWithProgressAndRSSSchema.infer

export const NotificationEventSchema = type({
  'name?': type('string').describe(
    'The name of the notification event. The names and allowable values are defined at https://github.com/advplyr/audiobookshelf/blob/master/server/utils/notifications.js',
  ),
  'requiresLibrary?': type('boolean').describe(
    'Whether the notification event depends on a library existing.',
  ),
  'libraryMediaType?': type('string | null').describe(
    'The type of media of the library the notification depends on existing. Will not exist if requiresLibrary is false.',
  ),
  'description?': type('string').describe('The description of the notification event.'),
  'variables?': type('string[]').describe(
    'The variables of the notification event that can be used in the notification templates.',
  ),
  'defaults?': type({
    'title?': type('string').describe(
      'The default title template for notifications using the notification event.',
    ),
    'body?': type('string').describe(
      'The default body template for notifications using the notification event.',
    ),
  }),
  'testData?': type({ '[string]': 'string' }).describe(
    'The keys of the testData object will match the list of variables. The values will be the data used when sending a test notification.',
  ),
}).configure({ ref: 'NotificationEvent' })

export type NotificationEvent = typeof NotificationEventSchema.infer

export const NotificationIdSchema = type('string')
  .describe('The ID of the notification.')
  .configure({ ref: 'notificationId' })

export type NotificationId = typeof NotificationIdSchema.infer

export const AppriseApiUrlSchema = type('string | null')
  .describe('The full URL where the Apprise API to use is located.')
  .configure({ ref: 'appriseApiUrl' })

export type AppriseApiUrl = typeof AppriseApiUrlSchema.infer

export const LibraryIdNullableSchema = type('string.uuid | null')
  .describe('The ID of the library. Applies to all libraries if `null`.')
  .configure({ ref: 'libraryIdNullable' })

export type LibraryIdNullable = typeof LibraryIdNullableSchema.infer

export const NotificationEventNameSchema = type(
  "'onPodcastEpisodeDownloaded' | 'onBackupCompleted' | 'onBackupFailed' | 'onTest'",
)
  .describe('The name of the event the notification will fire on.')
  .configure({ ref: 'notificationEventName' })

export type NotificationEventName = typeof NotificationEventNameSchema.infer

export const UrlsSchema = type('string[]')
  .describe('The Apprise URLs to use for the notification.')
  .configure({ ref: 'urls' })

export type Urls = typeof UrlsSchema.infer

export const TitleTemplateSchema = type('string')
  .describe('The template for the notification title.')
  .configure({ ref: 'titleTemplate' })

export type TitleTemplate = typeof TitleTemplateSchema.infer

export const BodyTemplateSchema = type('string')
  .describe('The template for the notification body.')
  .configure({ ref: 'bodyTemplate' })

export type BodyTemplate = typeof BodyTemplateSchema.infer

export const EnabledSchema = type('boolean')
  .describe('Whether the notification is enabled.')
  .configure({ ref: 'enabled' })

export type Enabled = typeof EnabledSchema.infer

export const NotificationTypeSchema = type("'info' | 'success' | 'warning' | 'failure' | null")
  .describe("The notification's type.")
  .configure({ ref: 'notificationType' })

export type NotificationType = typeof NotificationTypeSchema.infer

export const NotificationSchema = type({
  'id?': NotificationIdSchema,
  'libraryId?': LibraryIdNullableSchema,
  'eventName?': NotificationEventNameSchema,
  'urls?': UrlsSchema,
  'titleTemplate?': TitleTemplateSchema,
  'bodyTemplate?': BodyTemplateSchema,
  'enabled?': EnabledSchema,
  'type?': NotificationTypeSchema,
  'lastFiredAt?': type('number.integer | null').describe(
    'The time (in ms since POSIX epoch) when the notification was last fired. Will be null if the notification has not fired.',
  ),
  'lastAttemptFailed?': type('boolean').describe('Whether the last notification attempt failed.'),
  'numConsecutiveFailedAttempts?': type('number.integer').describe(
    'The number of consecutive times the notification has failed.',
  ),
  'numTimesFired?': type('number.integer').describe(
    'The number of times the notification has fired.',
  ),
  'createdAt?': CreatedAtSchema,
}).configure({ ref: 'Notification' })

export type Notification = typeof NotificationSchema.infer

export const MaxFailedAttemptsSchema = type('number.integer >= 0')
  .describe('The maximum number of times a notification fails before being disabled.')
  .configure({ ref: 'maxFailedAttempts' })

export type MaxFailedAttempts = typeof MaxFailedAttemptsSchema.infer

export const MaxNotificationQueueSchema = type('number.integer')
  .describe(
    'The maximum number of notifications in the notification queue before events are ignored.',
  )
  .configure({ ref: 'maxNotificationQueue' })

export type MaxNotificationQueue = typeof MaxNotificationQueueSchema.infer

export const NotificationSettingsSchema = type({
  'id?': NotificationIdSchema,
  'appriseType?': type('string').describe(
    'The type of Apprise that will be used. At the moment, only api is available.',
  ),
  'appriseApiUrl?': AppriseApiUrlSchema,
  'notifications?': type(NotificationSchema).array().describe('The set notifications.'),
  'maxFailedAttempts?': MaxFailedAttemptsSchema,
  'maxNotificationQueue?': MaxNotificationQueueSchema,
  'notificationDelay?': type('number.integer').describe(
    'The time (in ms) between notification pushes.',
  ),
}).configure({ ref: 'NotificationSettings' })

export type NotificationSettings = typeof NotificationSettingsSchema.infer

export const PodcastIdSchema = type('string.uuid')
  .describe('The ID of podcasts and podcast episodes after 2.3.0.')
  .configure({ ref: 'podcastId' })

export type PodcastId = typeof PodcastIdSchema.infer

export const PodcastMetadataSchema = type({
  'title?': type('string | null').describe('The title of the podcast.'),
  'author?': type('string | null').describe('The author of the podcast.'),
  'description?': type('string | null').describe('The description of the podcast.'),
  'releaseDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The release date of the podcast.'),
  'genres?': type('string[]').describe('The genres of the podcast.'),
  'feedUrl?': type('string | null').describe('The URL of the podcast feed.'),
  'imageUrl?': type('string | null').describe("The URL of the podcast's image."),
  'itunesPageUrl?': type('string | null').describe("The URL of the podcast's iTunes page."),
  'itunesId?': type('string | null').describe('The iTunes ID of the podcast.'),
  'itunesArtistId?': type('string | null').describe('The iTunes artist ID of the podcast.'),
  'explicit?': type('boolean').describe('Whether the podcast contains explicit content.'),
  'language?': type('string | null').describe('The language of the podcast.'),
  'type?': type('string | null').describe('The type of podcast (e.g., episodic, serial).'),
})
  .describe('Metadata for a podcast.')
  .configure({ ref: 'PodcastMetadata' })

export type PodcastMetadata = typeof PodcastMetadataSchema.infer

export const OldPodcastIdSchema = type('string | null')
  .describe('The ID of podcasts on server version 2.2.23 and before.')
  .configure({ ref: 'oldPodcastId' })

export type OldPodcastId = typeof OldPodcastIdSchema.infer

export const FileMetadataSchema = type(
  type({
    'filename?': type('string').describe('The filename of the file.'),
    'ext?': type('string').describe('The file extension of the file.'),
    'path?': type('string').describe('The absolute path on the server of the file.'),
    'relPath?': type('string').describe(
      "The path of the file, relative to the book's or podcast's folder.",
    ),
    'size?': SizeSchema,
    'mtimeMs?': type('number.integer').describe(
      'The time (in ms since POSIX epoch) when the file was last modified on disk.',
    ),
    'ctimeMs?': type('number.integer').describe(
      'The time (in ms since POSIX epoch) when the file status was changed on disk.',
    ),
    'birthtimeMs?': type('number.integer').describe(
      'The time (in ms since POSIX epoch) when the file was created on disk. Will be 0 if unknown.',
    ),
  }),
)
  .or('null')
  .describe('The metadata for a file, including the path, size, and unix timestamps of the file.')
  .configure({ ref: 'fileMetadata' })

export type FileMetadata = typeof FileMetadataSchema.infer

export const BookChapterSchema = type({
  'id?': type('number.integer').describe('The ID of the book chapter.'),
  'start?': type('number.integer').describe('When in the book (in seconds) the chapter starts.'),
  'end?': type('number').describe('When in the book (in seconds) the chapter ends.'),
  'title?': type('string').describe('The title of the chapter.'),
})
  .describe('A book chapter. Includes the title and timestamps.')
  .configure({ ref: 'bookChapter' })

export type BookChapter = typeof BookChapterSchema.infer

export const AudioMetaTagsSchema = type({
  'tagAlbum?': 'string | null',
  'tagArtist?': 'string | null',
  'tagGenre?': 'string | null',
  'tagTitle?': 'string | null',
  'tagSeries?': 'string | null',
  'tagSeriesPart?': 'string | null',
  'tagTrack?': 'string | null',
  'tagDisc?': 'string | null',
  'tagSubtitle?': 'string | null',
  'tagAlbumArtist?': 'string | null',
  'tagDate?': 'string | null',
  'tagComposer?': 'string | null',
  'tagPublisher?': 'string | null',
  'tagComment?': 'string | null',
  'tagDescription?': 'string | null',
  'tagEncoder?': 'string | null',
  'tagEncodedBy?': 'string | null',
  'tagIsbn?': 'string | null',
  'tagLanguage?': 'string | null',
  'tagASIN?': 'string | null',
  'tagOverdriveMediaMarker?': 'string | null',
  'tagOriginalYear?': 'string | null',
  'tagReleaseCountry?': 'string | null',
  'tagReleaseType?': 'string | null',
  'tagReleaseStatus?': 'string | null',
  'tagISRC?': 'string | null',
  'tagMusicBrainzTrackId?': 'string | null',
  'tagMusicBrainzAlbumId?': 'string | null',
  'tagMusicBrainzAlbumArtistId?': 'string | null',
  'tagMusicBrainzArtistId?': 'string | null',
})
  .describe(
    'ID3 metadata tags pulled from the audio file on import. Only non-null tags will be returned in requests.',
  )
  .configure({ ref: 'audioMetaTags' })

export type AudioMetaTags = typeof AudioMetaTagsSchema.infer

export const AudioFileSchema = type({
  'index?': type('number.integer').describe('The index of the audio file.'),
  'ino?': InodeSchema,
  'metadata?': FileMetadataSchema,
  'addedAt?': AddedAtSchema,
  'updatedAt?': UpdatedAtSchema,
  'trackNumFromMeta?': type('number.integer | null').describe(
    "The track number of the audio file as pulled from the file's metadata. Will be null if unknown.",
  ),
  'discNumFromMeta?': type('string | null').describe(
    "The disc number of the audio file as pulled from the file's metadata. Will be null if unknown.",
  ),
  'trackNumFromFilename?': type('number.integer | null').describe(
    "The track number of the audio file as determined from the file's name. Will be null if unknown.",
  ),
  'discNumFromFilename?': type('string | null').describe(
    "The disc number of the audio file as determined from the file's name. Will be null if unknown.",
  ),
  'manuallyVerified?': type('boolean').describe(
    'Whether the audio file has been manually verified by a user.',
  ),
  'invalid?': type('boolean').describe('Whether the audio file is missing from the server.'),
  'exclude?': type('boolean').describe('Whether the audio file has been marked for exclusion.'),
  'error?': type('string | null').describe(
    'Any error with the audio file. Will be null if there is none.',
  ),
  'format?': type('string').describe('The format of the audio file.'),
  'duration?': DurationSecSchema,
  'bitRate?': type('number.integer').describe('The bit rate (in bit/s) of the audio file.'),
  'language?': type('string | null').describe('The language of the audio file.'),
  'codec?': type('string').describe('The codec of the audio file.'),
  'timeBase?': type('string').describe('The time base of the audio file.'),
  'channels?': type('number.integer').describe('The number of channels the audio file has.'),
  'channelLayout?': type('string').describe("The layout of the audio file's channels."),
  'chapters?': type(BookChapterSchema)
    .array()
    .describe('If the audio file is part of an audiobook, the chapters the file contains.'),
  'embeddedCoverArt?': type('string | null').describe(
    'The type of embedded cover art in the audio file. Will be null if none exists.',
  ),
  'metaTags?': AudioMetaTagsSchema,
  'mimeType?': type('string').describe('The MIME type of the audio file.'),
})
  .describe('An audio file for a book. Includes audio metadata and track numbers.')
  .configure({ ref: 'audioFile' })

export type AudioFile = typeof AudioFileSchema.infer

export const AudioTrackSchema = type({
  'index?': type('number.integer | null').describe('The index of the audio track.'),
  'startOffset?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .or('null')
    .describe('The start offset of the audio track in seconds.'),
  'duration?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .or('null')
    .describe('The duration of the audio track in seconds.'),
  'title?': type('string | null').describe('The title of the audio track.'),
  'contentUrl?': type('string | null').describe(
    'The URL where the audio track content is located.',
  ),
  'mimeType?': type('string | null').describe('The MIME type of the audio track.'),
  'codec?': type('string | null').describe('The codec used for the audio track.'),
  'metadata?': FileMetadataSchema,
})
  .describe('Represents an audio track with various properties.')
  .configure({ ref: 'AudioTrack' })

export type AudioTrack = typeof AudioTrackSchema.infer

export const PodcastEpisodeSchema = type({
  'libraryItemId?': LibraryItemIdSchema,
  'podcastId?': PodcastIdSchema,
  'id?': PodcastIdSchema,
  'oldEpisodeId?': OldPodcastIdSchema,
  'index?': type('number.integer | null').describe('The index of the episode within the podcast.'),
  'season?': type('string | null').describe('The season number of the episode.'),
  'episode?': type('string | null').describe('The episode number within the season.'),
  'episodeType?': type('string | null').describe('The type of episode (e.g., full, trailer).'),
  'title?': type('string | null').describe('The title of the episode.'),
  'subtitle?': type('string | null').describe('The subtitle of the episode.'),
  'description?': type('string | null').describe('The description of the episode.'),
  'enclosure?': type('unknown | null').describe(
    'The enclosure object containing additional episode data.',
  ),
  'guid?': type('string | null').describe('The globally unique identifier for the episode.'),
  'pubDate?': type('string | null').describe('The publication date of the episode.'),
  'chapters?': type(type({})).array().describe('The chapters within the episode.'),
  'audioFile?': AudioFileSchema,
  'publishedAt?': CreatedAtSchema,
  'addedAt?': AddedAtSchema,
  'updatedAt?': UpdatedAtSchema,
  'audioTrack?': AudioTrackSchema,
  'duration?': DurationSecSchema,
  'size?': SizeSchema,
})
  .describe('A single episode of a podcast.')
  .configure({ ref: 'PodcastEpisode' })

export type PodcastEpisode = typeof PodcastEpisodeSchema.infer

export const AutoDownloadEpisodesSchema = type('boolean')
  .describe('Whether episodes are automatically downloaded.')
  .configure({ ref: 'autoDownloadEpisodes' })

export type AutoDownloadEpisodes = typeof AutoDownloadEpisodesSchema.infer

export const PodcastSchema = type({
  'id?': PodcastIdSchema,
  'libraryItemId?': LibraryItemIdSchema,
  'metadata?': PodcastMetadataSchema,
  'coverPath?': type('string | null').describe("The file path to the podcast's cover image."),
  'tags?': type('string[]').describe('The tags associated with the podcast.'),
  'episodes?': type(PodcastEpisodeSchema).array().describe('The episodes of the podcast.'),
  'autoDownloadEpisodes?': AutoDownloadEpisodesSchema,
  'autoDownloadSchedule?': type('string | null').describe(
    'The schedule for automatic episode downloads, in cron format.',
  ),
  'lastEpisodeCheck?': type('number.integer').describe('The timestamp of the last episode check.'),
  'maxEpisodesToKeep?': type('number.integer').describe('The maximum number of episodes to keep.'),
  'maxNewEpisodesToDownload?': type('number.integer').describe(
    'The maximum number of new episodes to download when automatically downloading epsiodes.',
  ),
  'lastCoverSearch?': type('number.integer | null').describe(
    'The timestamp of the last cover search.',
  ),
  'lastCoverSearchQuery?': type('string | null').describe(
    'The query used for the last cover search.',
  ),
  'size?': type('number.integer').describe('The total size of all episodes in bytes.'),
  'duration?': type('number.integer').describe('The total duration of all episodes in seconds.'),
  'numTracks?': type('number.integer').describe('The number of tracks (episodes) in the podcast.'),
  'latestEpisodePublished?': type('number.integer').describe(
    'The timestamp of the most recently published episode.',
  ),
})
  .describe('A podcast containing multiple episodes.')
  .configure({ ref: 'Podcast' })

export type Podcast = typeof PodcastSchema.infer

export const MinifiedParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0'),
)
export const LimitParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const PageParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const DescParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)

export const BearerAuthSecurityScheme = {
  description: 'Bearer authentication',
  type: 'http',
  scheme: 'bearer',
}

export const Author404Response = {
  description: 'Author not found.',
  content: { 'text/html': { schema: resolver(type('string')) } },
}
export const Email200Response = {
  description: 'Successful response - Email',
  content: { 'application/json': { schema: resolver(EmailSettingsSchema) } },
}
export const Ereader200Response = {
  description: 'Successful response - Ereader',
  content: {
    'application/json': {
      schema: resolver(type({ 'ereaderDevices?': type(EreaderDeviceObjectSchema).array() })),
    },
  },
}
export const Library200Response = {
  description: 'Library found.',
  content: { 'application/json': { schema: resolver(LibrarySchema) } },
}
export const Library404Response = {
  description: 'Library not found.',
  content: { 'text/html': { schema: resolver(type('string')) } },
}
export const Notification404Response = {
  description: 'An admin user is required or notification with the given ID not found.',
  content: { 'text/html': { schema: resolver(type('string')) } },
}
export const Notification200Response = {
  description: 'Notification endpoint success.',
  content: { 'text/html': { schema: resolver(type('string')) } },
}
export const Series404Response = {
  description: 'Series not found.',
  content: { 'text/html': { schema: resolver(type('string')) } },
}
