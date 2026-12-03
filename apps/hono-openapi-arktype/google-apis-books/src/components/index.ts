import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const BooksAnnotationsRangeSchema = type({
  'endOffset?': type('string').describe('The offset from the ending position.'),
  'endPosition?': type('string').describe('The ending position for the range.'),
  'startOffset?': type('string').describe('The offset from the starting position.'),
  'startPosition?': type('string').describe('The starting position for the range.'),
}).configure({ ref: 'BooksAnnotationsRange' })

export type BooksAnnotationsRange = typeof BooksAnnotationsRangeSchema.infer

export const AnnotationSchema = type({
  'afterSelectedText?': type('string').describe(
    'Anchor text after excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
  ),
  'beforeSelectedText?': type('string').describe(
    'Anchor text before excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
  ),
  'clientVersionRanges?': type({
    'cfiRange?': BooksAnnotationsRangeSchema.describe(
      'Range in CFI format for this annotation sent by client.',
    ),
    'contentVersion?': type('string').describe('Content version the client sent in.'),
    'gbImageRange?': BooksAnnotationsRangeSchema.describe(
      'Range in GB image format for this annotation sent by client.',
    ),
    'gbTextRange?': BooksAnnotationsRangeSchema.describe(
      'Range in GB text format for this annotation sent by client.',
    ),
    'imageCfiRange?': BooksAnnotationsRangeSchema.describe(
      'Range in image CFI format for this annotation sent by client.',
    ),
  }).describe('Selection ranges sent from the client.'),
  'created?': type('string').describe('Timestamp for the created time of this annotation.'),
  'currentVersionRanges?': type({
    'cfiRange?': BooksAnnotationsRangeSchema.describe(
      'Range in CFI format for this annotation for version above.',
    ),
    'contentVersion?': type('string').describe('Content version applicable to ranges below.'),
    'gbImageRange?': BooksAnnotationsRangeSchema.describe(
      'Range in GB image format for this annotation for version above.',
    ),
    'gbTextRange?': BooksAnnotationsRangeSchema.describe(
      'Range in GB text format for this annotation for version above.',
    ),
    'imageCfiRange?': BooksAnnotationsRangeSchema.describe(
      'Range in image CFI format for this annotation for version above.',
    ),
  }).describe('Selection ranges for the most recent content version.'),
  'data?': type('string').describe('User-created data for this annotation.'),
  'deleted?': type('boolean').describe('Indicates that this annotation is deleted.'),
  'highlightStyle?': type('string').describe('The highlight style for this annotation.'),
  'id?': type('string').describe('Id of this annotation, in the form of a GUID.'),
  'kind?': type('string').describe('Resource type.'),
  'layerId?': type('string').describe('The layer this annotation is for.'),
  'layerSummary?': type({
    'allowedCharacterCount?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('Maximum allowed characters on this layer, especially for the "copy" layer.'),
    'limitType?': type('string').describe(
      'Type of limitation on this layer. "limited" or "unlimited" for the "copy" layer.',
    ),
    'remainingCharacterCount?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('Remaining allowed characters on this layer, especially for the "copy" layer.'),
  }),
  'pageIds?': type('string[]').describe('Pages that this annotation spans.'),
  'selectedText?': type('string').describe('Excerpt from the volume.'),
  'selfLink?': type('string').describe('URL to this resource.'),
  'updated?': type('string').describe('Timestamp for the last time this annotation was modified.'),
  'volumeId?': type('string').describe('The volume that this annotation belongs to.'),
}).configure({ ref: 'Annotation' })

export type Annotation = typeof AnnotationSchema.infer

export const AnnotationsSchema = type({
  'items?': type(AnnotationSchema).array().describe('A list of annotations.'),
  'kind?': type('string').describe('Resource type.'),
  'nextPageToken?': type('string').describe(
    'Token to pass in for pagination for the next page. This will not be present if this request does not have more results.',
  ),
  'totalItems?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of annotations found. This may be greater than the number of notes returned in this response if results have been paginated.',
  ),
}).configure({ ref: 'Annotations' })

export type Annotations = typeof AnnotationsSchema.infer

export const AnnotationsSummarySchema = type({
  'kind?': 'string',
  'layers?': type(
    type({
      'allowedCharacterCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'layerId?': 'string',
      'limitType?': 'string',
      'remainingCharacterCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'updated?': 'string',
    }),
  ).array(),
}).configure({ ref: 'AnnotationsSummary' })

export type AnnotationsSummary = typeof AnnotationsSummarySchema.infer

export const GeolayerdataSchema = type({
  'common?': type({
    'lang?': type('string').describe('The language of the information url and description.'),
    'previewImageUrl?': type('string').describe('The URL for the preview image information.'),
    'snippet?': type('string').describe('The description for this location.'),
    'snippetUrl?': type('string').describe(
      'The URL for information for this location. Ex: wikipedia link.',
    ),
    'title?': type('string').describe(
      'The display title and localized canonical name to use when searching for this entity on Google search.',
    ),
  }),
  'geo?': type({
    'boundary?': type('string[]').describe(
      'The boundary of the location as a set of loops containing pairs of latitude, longitude coordinates.',
    ),
    'cachePolicy?': type('string').describe(
      'The cache policy active for this data. EX: UNRESTRICTED, RESTRICTED, NEVER',
    ),
    'countryCode?': type('string').describe('The country code of the location.'),
    'latitude?': type('number').describe('The latitude of the location.'),
    'longitude?': type('number').describe('The longitude of the location.'),
    'mapType?': type('string').describe(
      'The type of map that should be used for this location. EX: HYBRID, ROADMAP, SATELLITE, TERRAIN',
    ),
    'viewport?': type({
      'hi?': type({ 'latitude?': 'number', 'longitude?': 'number' }),
      'lo?': type({ 'latitude?': 'number', 'longitude?': 'number' }),
    }).describe('The viewport for showing this location. This is a latitude, longitude rectangle.'),
    'zoom?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The Zoom level to use for the map. Zoom levels between 0 (the lowest zoom level, in which the entire world can be seen on one map) to 21+ (down to individual buildings). See: https: //developers.google.com/maps/documentation/staticmaps/#Zoomlevels',
    ),
  }),
  'kind?': 'string',
}).configure({ ref: 'Geolayerdata' })

export type Geolayerdata = typeof GeolayerdataSchema.infer

export const GeoAnnotationdataSchema = type({
  'annotationType?': type('string').describe('The type of annotation this data is for.'),
  'data?': GeolayerdataSchema.describe(
    "JSON encoded data for this geo annotation data. Emitted with name 'data' in JSON output. Either this or dict_data will be populated.",
  ),
  'encodedData?': type('string').describe('Base64 encoded data for this annotation data.'),
  'id?': type('string').describe('Unique id for this annotation data.'),
  'kind?': type('string').describe('Resource Type'),
  'layerId?': type('string').describe('The Layer id for this data. *'),
  'selfLink?': type('string').describe('URL for this resource. *'),
  'updated?': type('string').describe(
    'Timestamp for the last time this data was updated. (RFC 3339 UTC date-time format).',
  ),
  'volumeId?': type('string').describe('The volume id for this data. *'),
}).configure({ ref: 'GeoAnnotationdata' })

export type GeoAnnotationdata = typeof GeoAnnotationdataSchema.infer

export const AnnotationsdataSchema = type({
  'items?': type(GeoAnnotationdataSchema).array().describe('A list of Annotation Data.'),
  'kind?': type('string').describe('Resource type'),
  'nextPageToken?': type('string').describe(
    'Token to pass in for pagination for the next page. This will not be present if this request does not have more results.',
  ),
  'totalItems?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of volume annotations found.',
  ),
}).configure({ ref: 'Annotationsdata' })

export type Annotationsdata = typeof AnnotationsdataSchema.infer

export const BooksCloudloadingResourceSchema = type({
  'author?': 'string',
  'processingState?': 'string',
  'title?': 'string',
  'volumeId?': 'string',
}).configure({ ref: 'BooksCloudloadingResource' })

export type BooksCloudloadingResource = typeof BooksCloudloadingResourceSchema.infer

export const BooksVolumesRecommendedRateResponseSchema = type({
  'consistency_token?': 'string',
}).configure({ ref: 'BooksVolumesRecommendedRateResponse' })

export type BooksVolumesRecommendedRateResponse =
  typeof BooksVolumesRecommendedRateResponseSchema.infer

export const BookshelfSchema = type({
  'access?': type('string').describe('Whether this bookshelf is PUBLIC or PRIVATE.'),
  'created?': type('string').describe(
    'Created time for this bookshelf (formatted UTC timestamp with millisecond resolution).',
  ),
  'description?': type('string').describe('Description of this bookshelf.'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of this bookshelf, only unique by user.',
  ),
  'kind?': type('string').describe('Resource type for bookshelf metadata.'),
  'selfLink?': type('string').describe('URL to this resource.'),
  'title?': type('string').describe('Title of this bookshelf.'),
  'updated?': type('string').describe(
    'Last modified time of this bookshelf (formatted UTC timestamp with millisecond resolution).',
  ),
  'volumeCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of volumes in this bookshelf.',
  ),
  'volumesLastUpdated?': type('string').describe(
    'Last time a volume was added or removed from this bookshelf (formatted UTC timestamp with millisecond resolution).',
  ),
}).configure({ ref: 'Bookshelf' })

export type Bookshelf = typeof BookshelfSchema.infer

export const BookshelvesSchema = type({
  'items?': type(BookshelfSchema).array().describe('A list of bookshelves.'),
  'kind?': type('string').describe('Resource type.'),
}).configure({ ref: 'Bookshelves' })

export type Bookshelves = typeof BookshelvesSchema.infer

export const CategorySchema = type({
  'items?': type(type({ 'badgeUrl?': 'string', 'categoryId?': 'string', 'name?': 'string' }))
    .array()
    .describe('A list of onboarding categories.'),
  'kind?': type('string').describe('Resource type.'),
}).configure({ ref: 'Category' })

export type Category = typeof CategorySchema.infer

export const ConcurrentAccessRestrictionSchema = type({
  'deviceAllowed?': type('boolean').describe(
    'Whether access is granted for this (user, device, volume).',
  ),
  'kind?': type('string').describe('Resource type.'),
  'maxConcurrentDevices?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The maximum number of concurrent access licenses for this volume.'),
  'message?': type('string').describe('Error/warning message.'),
  'nonce?': type('string').describe(
    'Client nonce for verification. Download access and client-validation only.',
  ),
  'reasonCode?': type('string').describe('Error/warning reason code.'),
  'restricted?': type('boolean').describe(
    'Whether this volume has any concurrent access restrictions.',
  ),
  'signature?': type('string').describe('Response signature.'),
  'source?': type('string').describe(
    'Client app identifier for verification. Download access and client-validation only.',
  ),
  'timeWindowSeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Time in seconds for license auto-expiration.'),
  'volumeId?': type('string').describe('Identifies the volume for which this entry applies.'),
}).configure({ ref: 'ConcurrentAccessRestriction' })

export type ConcurrentAccessRestriction = typeof ConcurrentAccessRestrictionSchema.infer

export const DictlayerdataSchema = type({
  'common?': type({
    'title?': type('string').describe(
      'The display title and localized canonical name to use when searching for this entity on Google search.',
    ),
  }),
  'dict?': type({
    'source?': type({ 'attribution?': 'string', 'url?': 'string' }).describe(
      'The source, url and attribution for this dictionary data.',
    ),
    'words?': type(
      type({
        'derivatives?': type(
          type({
            'source?': type({ 'attribution?': 'string', 'url?': 'string' }),
            'text?': 'string',
          }),
        ).array(),
        'examples?': type(
          type({
            'source?': type({ 'attribution?': 'string', 'url?': 'string' }),
            'text?': 'string',
          }),
        ).array(),
        'senses?': type(
          type({
            'conjugations?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            'definitions?': type(
              type({
                'definition?': 'string',
                'examples?': type(
                  type({
                    'source?': type({ 'attribution?': 'string', 'url?': 'string' }),
                    'text?': 'string',
                  }),
                ).array(),
              }),
            ).array(),
            'partOfSpeech?': 'string',
            'pronunciation?': 'string',
            'pronunciationUrl?': 'string',
            'source?': type({ 'attribution?': 'string', 'url?': 'string' }),
            'syllabification?': 'string',
            'synonyms?': type(
              type({
                'source?': type({ 'attribution?': 'string', 'url?': 'string' }),
                'text?': 'string',
              }),
            ).array(),
          }),
        ).array(),
        'source?': type({ 'attribution?': 'string', 'url?': 'string' }).describe(
          'The words with different meanings but not related words, e.g. "go" (game) and "go" (verb).',
        ),
      }),
    ).array(),
  }),
  'kind?': 'string',
}).configure({ ref: 'Dictlayerdata' })

export type Dictlayerdata = typeof DictlayerdataSchema.infer

export const DictionaryAnnotationdataSchema = type({
  'annotationType?': type('string').describe('The type of annotation this data is for.'),
  'data?': DictlayerdataSchema.describe(
    "JSON encoded data for this dictionary annotation data. Emitted with name 'data' in JSON output. Either this or geo_data will be populated.",
  ),
  'encodedData?': type('string').describe('Base64 encoded data for this annotation data.'),
  'id?': type('string').describe('Unique id for this annotation data.'),
  'kind?': type('string').describe('Resource Type'),
  'layerId?': type('string').describe('The Layer id for this data. *'),
  'selfLink?': type('string').describe('URL for this resource. *'),
  'updated?': type('string').describe(
    'Timestamp for the last time this data was updated. (RFC 3339 UTC date-time format).',
  ),
  'volumeId?': type('string').describe('The volume id for this data. *'),
}).configure({ ref: 'DictionaryAnnotationdata' })

export type DictionaryAnnotationdata = typeof DictionaryAnnotationdataSchema.infer

export const DownloadAccessRestrictionSchema = type({
  'deviceAllowed?': type('boolean').describe(
    'If restricted, whether access is granted for this (user, device, volume).',
  ),
  'downloadsAcquired?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'If restricted, the number of content download licenses already acquired (including the requesting client, if licensed).',
  ),
  'justAcquired?': type('boolean').describe(
    'If deviceAllowed, whether access was just acquired with this request.',
  ),
  'kind?': type('string').describe('Resource type.'),
  'maxDownloadDevices?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('If restricted, the maximum number of content download licenses for this volume.'),
  'message?': type('string').describe('Error/warning message.'),
  'nonce?': type('string').describe(
    'Client nonce for verification. Download access and client-validation only.',
  ),
  'reasonCode?': type('string').describe(
    'Error/warning reason code. Additional codes may be added in the future. 0 OK 100 ACCESS_DENIED_PUBLISHER_LIMIT 101 ACCESS_DENIED_LIMIT 200 WARNING_USED_LAST_ACCESS',
  ),
  'restricted?': type('boolean').describe(
    'Whether this volume has any download access restrictions.',
  ),
  'signature?': type('string').describe('Response signature.'),
  'source?': type('string').describe(
    'Client app identifier for verification. Download access and client-validation only.',
  ),
  'volumeId?': type('string').describe('Identifies the volume for which this entry applies.'),
}).configure({ ref: 'DownloadAccessRestriction' })

export type DownloadAccessRestriction = typeof DownloadAccessRestrictionSchema.infer

export const ReadingPositionSchema = type({
  'epubCfiPosition?': type('string').describe('Position in an EPUB as a CFI.'),
  'gbImagePosition?': type('string').describe('Position in a volume for image-based content.'),
  'gbTextPosition?': type('string').describe('Position in a volume for text-based content.'),
  'kind?': type('string').describe('Resource type for a reading position.'),
  'pdfPosition?': type('string').describe('Position in a PDF file.'),
  'updated?': type('string').describe(
    'Timestamp when this reading position was last updated (formatted UTC timestamp with millisecond resolution).',
  ),
  'volumeId?': type('string').describe('Volume id associated with this reading position.'),
}).configure({ ref: 'ReadingPosition' })

export type ReadingPosition = typeof ReadingPositionSchema.infer

export const ReviewSchema = type({
  'author?': type({ 'displayName?': type('string').describe('Name of this person.') }).describe(
    'Author of this review.',
  ),
  'content?': type('string').describe('Review text.'),
  'date?': type('string').describe('Date of this review.'),
  'fullTextUrl?': type('string').describe(
    'URL for the full review text, for reviews gathered from the web.',
  ),
  'kind?': type('string').describe('Resource type for a review.'),
  'rating?': type('string').describe(
    'Star rating for this review. Possible values are ONE, TWO, THREE, FOUR, FIVE or NOT_RATED.',
  ),
  'source?': type({
    'description?': type('string').describe('Name of the source.'),
    'extraDescription?': type('string').describe('Extra text about the source of the review.'),
    'url?': type('string').describe('URL of the source of the review.'),
  }).describe(
    'Information regarding the source of this review, when the review is not from a Google Books user.',
  ),
  'title?': type('string').describe('Title for this review.'),
  'type?': type('string').describe(
    'Source type for this review. Possible values are EDITORIAL, WEB_USER or GOOGLE_USER.',
  ),
  'volumeId?': type('string').describe('Volume that this review is for.'),
}).configure({ ref: 'Review' })

export type Review = typeof ReviewSchema.infer

export const VolumeseriesinfoSchema = type({
  'bookDisplayNumber?': type('string').describe(
    'The display number string. This should be used only for display purposes and the actual sequence should be inferred from the below orderNumber.',
  ),
  'kind?': type('string').describe('Resource type.'),
  'shortSeriesBookTitle?': type('string').describe(
    'Short book title in the context of the series.',
  ),
  'volumeSeries?': type(
    type({
      'issue?': type(
        type({
          'issueDisplayNumber?': 'string',
          'issueOrderNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
        .array()
        .describe('List of issues. Applicable only for Collection Edition and Omnibus.'),
      'orderNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'The book order number in the series.',
      ),
      'seriesBookType?': type('string').describe(
        'The book type in the context of series. Examples - Single Issue, Collection Edition, etc.',
      ),
      'seriesId?': type('string').describe('The series id.'),
    }),
  ).array(),
}).configure({ ref: 'Volumeseriesinfo' })

export type Volumeseriesinfo = typeof VolumeseriesinfoSchema.infer

export const VolumeSchema = type({
  'accessInfo?': type({
    'accessViewStatus?': type('string').describe(
      'Combines the access and viewability of this volume into a single status field for this user. Values can be FULL_PURCHASED, FULL_PUBLIC_DOMAIN, SAMPLE or NONE. (In LITE projection.)',
    ),
    'country?': type('string').describe(
      'The two-letter ISO_3166-1 country code for which this access information is valid. (In LITE projection.)',
    ),
    'downloadAccess?': DownloadAccessRestrictionSchema.describe(
      "Information about a volume's download license access restrictions.",
    ),
    'driveImportedContentLink?': type('string').describe(
      'URL to the Google Drive viewer if this volume is uploaded by the user by selecting the file from Google Drive.',
    ),
    'embeddable?': type('boolean').describe(
      'Whether this volume can be embedded in a viewport using the Embedded Viewer API.',
    ),
    'epub?': type({
      'acsTokenLink?': type('string').describe(
        'URL to retrieve ACS token for epub download. (In LITE projection.)',
      ),
      'downloadLink?': type('string').describe('URL to download epub. (In LITE projection.)'),
      'isAvailable?': type('boolean').describe(
        'Is a flowing text epub available either as public domain or for purchase. (In LITE projection.)',
      ),
    }).describe('Information about epub content. (In LITE projection.)'),
    'explicitOfflineLicenseManagement?': type('boolean').describe(
      'Whether this volume requires that the client explicitly request offline download license rather than have it done automatically when loading the content, if the client supports it.',
    ),
    'pdf?': type({
      'acsTokenLink?': type('string').describe(
        'URL to retrieve ACS token for pdf download. (In LITE projection.)',
      ),
      'downloadLink?': type('string').describe('URL to download pdf. (In LITE projection.)'),
      'isAvailable?': type('boolean').describe(
        'Is a scanned image pdf available either as public domain or for purchase. (In LITE projection.)',
      ),
    }).describe('Information about pdf content. (In LITE projection.)'),
    'publicDomain?': type('boolean').describe(
      'Whether or not this book is public domain in the country listed above.',
    ),
    'quoteSharingAllowed?': type('boolean').describe(
      'Whether quote sharing is allowed for this volume.',
    ),
    'textToSpeechPermission?': type('string').describe(
      'Whether text-to-speech is permitted for this volume. Values can be ALLOWED, ALLOWED_FOR_ACCESSIBILITY, or NOT_ALLOWED.',
    ),
    'viewOrderUrl?': type('string').describe(
      'For ordered but not yet processed orders, we give a URL that can be used to go to the appropriate Google Wallet page.',
    ),
    'viewability?': type('string').describe(
      'The read access of a volume. Possible values are PARTIAL, ALL_PAGES, NO_PAGES or UNKNOWN. This value depends on the country listed above. A value of PARTIAL means that the publisher has allowed some portion of the volume to be viewed publicly, without purchase. This can apply to eBooks as well as non-eBooks. Public domain books will always have a value of ALL_PAGES.',
    ),
    'webReaderLink?': type('string').describe(
      'URL to read this volume on the Google Books site. Link will not allow users to read non-viewable volumes.',
    ),
  }).describe(
    'Any information about a volume related to reading or obtaining that volume text. This information can depend on country (books may be public domain in one country but not in another, e.g.).',
  ),
  'etag?': type('string').describe(
    'Opaque identifier for a specific version of a volume resource. (In LITE projection)',
  ),
  'id?': type('string').describe('Unique identifier for a volume. (In LITE projection.)'),
  'kind?': type('string').describe('Resource type for a volume. (In LITE projection.)'),
  'layerInfo?': type({
    'layers?': type(
      type({
        'layerId?': type('string').describe('The layer id of this layer (e.g. "geo").'),
        'volumeAnnotationsVersion?': type('string').describe(
          "The current version of this layer's volume annotations. Note that this version applies only to the data in the books.layers.volumeAnnotations.* responses. The actual annotation data is versioned separately.",
        ),
      }),
    )
      .array()
      .describe('A layer should appear here if and only if the layer exists for this book.'),
  }).describe('What layers exist in this volume and high level information about them.'),
  'recommendedInfo?': type({
    'explanation?': type('string').describe('A text explaining why this volume is recommended.'),
  }).describe('Recommendation related information for this volume.'),
  'saleInfo?': type({
    'buyLink?': type('string').describe(
      'URL to purchase this volume on the Google Books site. (In LITE projection)',
    ),
    'country?': type('string').describe(
      'The two-letter ISO_3166-1 country code for which this sale information is valid. (In LITE projection.)',
    ),
    'isEbook?': type('boolean').describe(
      'Whether or not this volume is an eBook (can be added to the My eBooks shelf).',
    ),
    'listPrice?': type({
      'amount?': type('number').describe(
        'Amount in the currency listed below. (In LITE projection.)',
      ),
      'currencyCode?': type('string').describe(
        'An ISO 4217, three-letter currency code. (In LITE projection.)',
      ),
    }).describe('Suggested retail price. (In LITE projection.)'),
    'offers?': type(
      type({
        'finskyOfferType?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The finsky offer type (e.g., PURCHASE=0 RENTAL=3)'),
        'giftable?': type('boolean').describe('Indicates whether the offer is giftable.'),
        'listPrice?': type({ 'amountInMicros?': 'number', 'currencyCode?': 'string' }).describe(
          'Offer list (=undiscounted) price in Micros.',
        ),
        'rentalDuration?': type({ 'count?': 'number', 'unit?': 'string' }).describe(
          'The rental duration (for rental offers only).',
        ),
        'retailPrice?': type({ 'amountInMicros?': 'number', 'currencyCode?': 'string' }).describe(
          'Offer retail (=discounted) price in Micros',
        ),
      }),
    )
      .array()
      .describe('Offers available for this volume (sales and rentals).'),
    'onSaleDate?': type('string').describe('The date on which this book is available for sale.'),
    'retailPrice?': type({
      'amount?': type('number').describe(
        'Amount in the currency listed below. (In LITE projection.)',
      ),
      'currencyCode?': type('string').describe(
        'An ISO 4217, three-letter currency code. (In LITE projection.)',
      ),
    }).describe(
      'The actual selling price of the book. This is the same as the suggested retail or list price unless there are offers or discounts on this volume. (In LITE projection.)',
    ),
    'saleability?': type('string').describe(
      'Whether or not this book is available for sale or offered for free in the Google eBookstore for the country listed above. Possible values are FOR_SALE, FOR_RENTAL_ONLY, FOR_SALE_AND_RENTAL, FREE, NOT_FOR_SALE, or FOR_PREORDER.',
    ),
  }).describe(
    'Any information about a volume related to the eBookstore and/or purchaseability. This information can depend on the country where the request originates from (i.e. books may not be for sale in certain countries).',
  ),
  'searchInfo?': type({
    'textSnippet?': type('string').describe('A text snippet containing the search query.'),
  }).describe('Search result information related to this volume.'),
  'selfLink?': type('string').describe('URL to this resource. (In LITE projection.)'),
  'userInfo?': type({
    'acquiredTime?': type('string').describe(
      'Timestamp when this volume was acquired by the user. (RFC 3339 UTC date-time format) Acquiring includes purchase, user upload, receiving family sharing, etc.',
    ),
    'acquisitionType?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('How this volume was acquired.'),
    'copy?': type({
      'allowedCharacterCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'limitType?': 'string',
      'remainingCharacterCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'updated?': 'string',
    }).describe('Copy/Paste accounting information.'),
    'entitlementType?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('Whether this volume is purchased, sample, pd download etc.'),
    'familySharing?': type({
      'familyRole?': type('string').describe('The role of the user in the family.'),
      'isSharingAllowed?': type('boolean').describe(
        'Whether or not this volume can be shared with the family by the user. This includes sharing eligibility of both the volume and the user. If the value is true, the user can initiate a family sharing action.',
      ),
      'isSharingDisabledByFop?': type('boolean').describe(
        'Whether or not sharing this volume is temporarily disabled due to issues with the Family Wallet.',
      ),
    }).describe('Information on the ability to share with the family.'),
    'isFamilySharedFromUser?': type('boolean').describe(
      'Whether or not the user shared this volume with the family.',
    ),
    'isFamilySharedToUser?': type('boolean').describe(
      'Whether or not the user received this volume through family sharing.',
    ),
    'isFamilySharingAllowed?': type('boolean').describe('Deprecated: Replaced by familySharing.'),
    'isFamilySharingDisabledByFop?': type('boolean').describe(
      'Deprecated: Replaced by familySharing.',
    ),
    'isInMyBooks?': type('boolean').describe(
      'Whether or not this volume is currently in "my books."',
    ),
    'isPreordered?': type('boolean').describe(
      'Whether or not this volume was pre-ordered by the authenticated user making the request. (In LITE projection.)',
    ),
    'isPurchased?': type('boolean').describe(
      'Whether or not this volume was purchased by the authenticated user making the request. (In LITE projection.)',
    ),
    'isUploaded?': type('boolean').describe('Whether or not this volume was user uploaded.'),
    'readingPosition?': ReadingPositionSchema.describe(
      "The user's current reading position in the volume, if one is available. (In LITE projection.)",
    ),
    'rentalPeriod?': type({ 'endUtcSec?': 'string', 'startUtcSec?': 'string' }).describe(
      'Period during this book is/was a valid rental.',
    ),
    'rentalState?': type('string').describe('Whether this book is an active or an expired rental.'),
    'review?': ReviewSchema.describe("This user's review of this volume, if one exists."),
    'updated?': type('string').describe(
      'Timestamp when this volume was last modified by a user action, such as a reading position update, volume purchase or writing a review. (RFC 3339 UTC date-time format).',
    ),
    'userUploadedVolumeInfo?': type({ 'processingState?': 'string' }),
  }).describe(
    'User specific information related to this volume. (e.g. page this user last read or whether they purchased this book)',
  ),
  'volumeInfo?': type({
    'allowAnonLogging?': type('boolean').describe('Whether anonymous logging should be allowed.'),
    'authors?': type('string[]').describe(
      'The names of the authors and/or editors for this volume. (In LITE projection)',
    ),
    'averageRating?': type('number').describe(
      'The mean review rating for this volume. (min = 1.0, max = 5.0)',
    ),
    'canonicalVolumeLink?': type('string').describe(
      'Canonical URL for a volume. (In LITE projection.)',
    ),
    'categories?': type('string[]').describe(
      'A list of subject categories, such as "Fiction", "Suspense", etc.',
    ),
    'comicsContent?': type('boolean').describe('Whether the volume has comics content.'),
    'contentVersion?': type('string').describe(
      'An identifier for the version of the volume content (text & images). (In LITE projection)',
    ),
    'description?': type('string').describe(
      'A synopsis of the volume. The text of the description is formatted in HTML and includes simple formatting elements, such as b, i, and br tags. (In LITE projection.)',
    ),
    'dimensions?': type({
      'height?': type('string').describe('Height or length of this volume (in cm).'),
      'thickness?': type('string').describe('Thickness of this volume (in cm).'),
      'width?': type('string').describe('Width of this volume (in cm).'),
    }).describe('Physical dimensions of this volume.'),
    'imageLinks?': type({
      'extraLarge?': type('string').describe(
        'Image link for extra large size (width of ~1280 pixels). (In LITE projection)',
      ),
      'large?': type('string').describe(
        'Image link for large size (width of ~800 pixels). (In LITE projection)',
      ),
      'medium?': type('string').describe(
        'Image link for medium size (width of ~575 pixels). (In LITE projection)',
      ),
      'small?': type('string').describe(
        'Image link for small size (width of ~300 pixels). (In LITE projection)',
      ),
      'smallThumbnail?': type('string').describe(
        'Image link for small thumbnail size (width of ~80 pixels). (In LITE projection)',
      ),
      'thumbnail?': type('string').describe(
        'Image link for thumbnail size (width of ~128 pixels). (In LITE projection)',
      ),
    }).describe(
      'A list of image links for all the sizes that are available. (In LITE projection.)',
    ),
    'industryIdentifiers?': type(
      type({
        'identifier?': type('string').describe('Industry specific volume identifier.'),
        'type?': type('string').describe(
          'Identifier type. Possible values are ISBN_10, ISBN_13, ISSN and OTHER.',
        ),
      }),
    )
      .array()
      .describe('Industry standard identifiers for this volume.'),
    'infoLink?': type('string').describe(
      'URL to view information about this volume on the Google Books site. (In LITE projection)',
    ),
    'language?': type('string').describe(
      "Best language for this volume (based on content). It is the two-letter ISO 639-1 code such as 'fr', 'en', etc.",
    ),
    'mainCategory?': type('string').describe(
      'The main category to which this volume belongs. It will be the category from the categories list returned below that has the highest weight.',
    ),
    'maturityRating?': 'string',
    'pageCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Total number of pages as per publisher metadata.',
    ),
    'panelizationSummary?': type({
      'containsEpubBubbles?': 'boolean',
      'containsImageBubbles?': 'boolean',
      'epubBubbleVersion?': 'string',
      'imageBubbleVersion?': 'string',
    }).describe('A top-level summary of the panelization info in this volume.'),
    'previewLink?': type('string').describe('URL to preview this volume on the Google Books site.'),
    'printType?': type('string').describe(
      'Type of publication of this volume. Possible values are BOOK or MAGAZINE.',
    ),
    'printedPageCount?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('Total number of printed pages in generated pdf representation.'),
    'publishedDate?': type('string').describe('Date of publication. (In LITE projection.)'),
    'publisher?': type('string').describe('Publisher of this volume. (In LITE projection.)'),
    'ratingsCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The number of review ratings for this volume.',
    ),
    'readingModes?': type({ 'image?': 'boolean', 'text?': 'boolean' }).describe(
      'The reading modes available for this volume.',
    ),
    'samplePageCount?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('Total number of sample pages as per publisher metadata.'),
    'seriesInfo?': VolumeseriesinfoSchema,
    'subtitle?': type('string').describe('Volume subtitle. (In LITE projection.)'),
    'title?': type('string').describe('Volume title. (In LITE projection.)'),
  }).describe('General volume information.'),
}).configure({ ref: 'Volume' })

export type Volume = typeof VolumeSchema.infer

export const DiscoveryclustersSchema = type({
  'clusters?': type(
    type({
      'banner_with_content_container?': type({
        'fillColorArgb?': 'string',
        'imageUrl?': 'string',
        'maskColorArgb?': 'string',
        'moreButtonText?': 'string',
        'moreButtonUrl?': 'string',
        'textColorArgb?': 'string',
      }),
      'subTitle?': 'string',
      'title?': 'string',
      'totalVolumes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'uid?': 'string',
      'volumes?': type(VolumeSchema).array(),
    }),
  ).array(),
  'kind?': type('string').describe('Resorce type.'),
  'totalClusters?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Discoveryclusters' })

export type Discoveryclusters = typeof DiscoveryclustersSchema.infer

export const DownloadAccessesSchema = type({
  'downloadAccessList?': type(DownloadAccessRestrictionSchema)
    .array()
    .describe('A list of download access responses.'),
  'kind?': type('string').describe('Resource type.'),
}).configure({ ref: 'DownloadAccesses' })

export type DownloadAccesses = typeof DownloadAccessesSchema.infer

export const EmptySchema = type({})
  .describe(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  )
  .configure({ ref: 'Empty' })

export type Empty = typeof EmptySchema.infer

export const FamilyInfoSchema = type({
  'kind?': type('string').describe('Resource type.'),
  'membership?': type({
    'acquirePermission?': type('string').describe(
      'Restrictions on user buying and acquiring content.',
    ),
    'ageGroup?': type('string').describe('The age group of the user.'),
    'allowedMaturityRating?': type('string').describe(
      'The maximum allowed maturity rating for the user.',
    ),
    'isInFamily?': 'boolean',
    'role?': type('string').describe('The role of the user in the family.'),
  }).describe('Family membership info of the user that made the request.'),
}).configure({ ref: 'FamilyInfo' })

export type FamilyInfo = typeof FamilyInfoSchema.infer

export const LayersummarySchema = type({
  'annotationCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of annotations for this layer.',
  ),
  'annotationTypes?': type('string[]').describe(
    'The list of annotation types contained for this layer.',
  ),
  'annotationsDataLink?': type('string').describe('Link to get data for this annotation.'),
  'annotationsLink?': type('string').describe('The link to get the annotations for this layer.'),
  'contentVersion?': type('string').describe('The content version this resource is for.'),
  'dataCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of data items for this layer.',
  ),
  'id?': type('string').describe('Unique id of this layer summary.'),
  'kind?': type('string').describe('Resource Type'),
  'layerId?': type('string').describe('The layer id for this summary.'),
  'selfLink?': type('string').describe('URL to this resource.'),
  'updated?': type('string').describe(
    'Timestamp for the last time an item in this layer was updated. (RFC 3339 UTC date-time format).',
  ),
  'volumeAnnotationsVersion?': type('string').describe(
    "The current version of this layer's volume annotations. Note that this version applies only to the data in the books.layers.volumeAnnotations.* responses. The actual annotation data is versioned separately.",
  ),
  'volumeId?': type('string').describe('The volume id this resource is for.'),
}).configure({ ref: 'Layersummary' })

export type Layersummary = typeof LayersummarySchema.infer

export const LayersummariesSchema = type({
  'items?': type(LayersummarySchema).array().describe('A list of layer summary items.'),
  'kind?': type('string').describe('Resource type.'),
  'totalItems?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of layer summaries found.',
  ),
}).configure({ ref: 'Layersummaries' })

export type Layersummaries = typeof LayersummariesSchema.infer

export const MetadataSchema = type({
  'items?': type(
    type({
      'download_url?': 'string',
      'encrypted_key?': 'string',
      'language?': 'string',
      'size?': 'string',
      'version?': 'string',
    }),
  )
    .array()
    .describe('A list of offline dictionary metadata.'),
  'kind?': type('string').describe('Resource type.'),
}).configure({ ref: 'Metadata' })

export type Metadata = typeof MetadataSchema.infer

export const NotificationSchema = type({
  'body?': 'string',
  'crmExperimentIds?': type('string[]').describe('The list of crm experiment ids.'),
  'doc_id?': 'string',
  'doc_type?': 'string',
  'dont_show_notification?': 'boolean',
  'iconUrl?': 'string',
  'is_document_mature?': 'boolean',
  'kind?': type('string').describe('Resource type.'),
  'notificationGroup?': 'string',
  'notification_type?': 'string',
  'pcampaign_id?': 'string',
  'reason?': 'string',
  'show_notification_settings_action?': 'boolean',
  'targetUrl?': 'string',
  'timeToExpireMs?': 'string',
  'title?': 'string',
}).configure({ ref: 'Notification' })

export type Notification = typeof NotificationSchema.infer

export const OffersSchema = type({
  'items?': type(
    type({
      'artUrl?': 'string',
      'gservicesKey?': 'string',
      'id?': 'string',
      'items?': type(
        type({
          'author?': 'string',
          'canonicalVolumeLink?': 'string',
          'coverUrl?': 'string',
          'description?': 'string',
          'title?': 'string',
          'volumeId?': 'string',
        }),
      ).array(),
    }),
  )
    .array()
    .describe('A list of offers.'),
  'kind?': type('string').describe('Resource type.'),
}).configure({ ref: 'Offers' })

export type Offers = typeof OffersSchema.infer

export const RequestAccessDataSchema = type({
  'concurrentAccess?': ConcurrentAccessRestrictionSchema.describe('A concurrent access response.'),
  'downloadAccess?': DownloadAccessRestrictionSchema.describe('A download access response.'),
  'kind?': type('string').describe('Resource type.'),
}).configure({ ref: 'RequestAccessData' })

export type RequestAccessData = typeof RequestAccessDataSchema.infer

export const SeriesSchema = type({
  'kind?': type('string').describe('Resource type.'),
  'series?': type(
    type({
      'bannerImageUrl?': 'string',
      'eligibleForSubscription?': 'boolean',
      'imageUrl?': 'string',
      'isComplete?': 'boolean',
      'seriesFormatType?': 'string',
      'seriesId?': 'string',
      'seriesSubscriptionReleaseInfo?': type({
        'cancelTime?': 'string',
        'currentReleaseInfo?': type({
          'amountInMicros?': 'number',
          'currencyCode?': 'string',
          'releaseNumber?': 'string',
          'releaseTime?': 'string',
        }),
        'nextReleaseInfo?': type({
          'amountInMicros?': 'number',
          'currencyCode?': 'string',
          'releaseNumber?': 'string',
          'releaseTime?': 'string',
        }),
        'seriesSubscriptionType?': 'string',
      }),
      'seriesType?': 'string',
      'subscriptionId?': 'string',
      'title?': 'string',
    }),
  ).array(),
}).configure({ ref: 'Series' })

export type Series = typeof SeriesSchema.infer

export const SeriesmembershipSchema = type({
  'kind?': type('string').describe('Resorce type.'),
  'member?': type(VolumeSchema).array(),
  'nextPageToken?': 'string',
}).configure({ ref: 'Seriesmembership' })

export type Seriesmembership = typeof SeriesmembershipSchema.infer

export const UsersettingsSchema = type({
  'kind?': type('string').describe('Resource type.'),
  'notesExport?': type({ 'folderName?': 'string', 'isEnabled?': 'boolean' }).describe(
    'User settings in sub-objects, each for different purposes.',
  ),
  'notification?': type({
    'matchMyInterests?': type({ 'opted_state?': 'string' }),
    'moreFromAuthors?': type({ 'opted_state?': 'string' }),
    'moreFromSeries?': type({ 'opted_state?': 'string' }),
    'priceDrop?': type({ 'opted_state?': 'string' }),
    'rewardExpirations?': type({ 'opted_state?': 'string' }),
  }),
}).configure({ ref: 'Usersettings' })

export type Usersettings = typeof UsersettingsSchema.infer

export const Volume2Schema = type({
  'items?': type(VolumeSchema).array().describe('A list of volumes.'),
  'kind?': type('string').describe('Resource type.'),
  'nextPageToken?': 'string',
}).configure({ ref: 'Volume2' })

export type Volume2 = typeof Volume2Schema.infer

export const VolumeannotationSchema = type({
  'annotationDataId?': type('string').describe(
    'The annotation data id for this volume annotation.',
  ),
  'annotationDataLink?': type('string').describe('Link to get data for this annotation.'),
  'annotationType?': type('string').describe('The type of annotation this is.'),
  'contentRanges?': type({
    'cfiRange?': BooksAnnotationsRangeSchema.describe(
      'Range in CFI format for this annotation for version above.',
    ),
    'contentVersion?': type('string').describe('Content version applicable to ranges below.'),
    'gbImageRange?': BooksAnnotationsRangeSchema.describe(
      'Range in GB image format for this annotation for version above.',
    ),
    'gbTextRange?': BooksAnnotationsRangeSchema.describe(
      'Range in GB text format for this annotation for version above.',
    ),
  }).describe('The content ranges to identify the selected text.'),
  'data?': type('string').describe('Data for this annotation.'),
  'deleted?': type('boolean').describe('Indicates that this annotation is deleted.'),
  'id?': type('string').describe('Unique id of this volume annotation.'),
  'kind?': type('string').describe('Resource Type'),
  'layerId?': type('string').describe('The Layer this annotation is for.'),
  'pageIds?': type('string[]').describe('Pages the annotation spans.'),
  'selectedText?': type('string').describe('Excerpt from the volume.'),
  'selfLink?': type('string').describe('URL to this resource.'),
  'updated?': type('string').describe(
    'Timestamp for the last time this anntoation was updated. (RFC 3339 UTC date-time format).',
  ),
  'volumeId?': type('string').describe('The Volume this annotation is for.'),
}).configure({ ref: 'Volumeannotation' })

export type Volumeannotation = typeof VolumeannotationSchema.infer

export const VolumeannotationsSchema = type({
  'items?': type(VolumeannotationSchema).array().describe('A list of volume annotations.'),
  'kind?': type('string').describe('Resource type'),
  'nextPageToken?': type('string').describe(
    'Token to pass in for pagination for the next page. This will not be present if this request does not have more results.',
  ),
  'totalItems?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of volume annotations found.',
  ),
  'version?': type('string').describe(
    "The version string for all of the volume annotations in this layer (not just the ones in this response). Note: the version string doesn't apply to the annotation data, just the information in this response (e.g. the location of annotations in the book).",
  ),
}).configure({ ref: 'Volumeannotations' })

export type Volumeannotations = typeof VolumeannotationsSchema.infer

export const VolumesSchema = type({
  'items?': type(VolumeSchema).array().describe('A list of volumes.'),
  'kind?': type('string').describe('Resource type.'),
  'totalItems?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of volumes found. This might be greater than the number of volumes returned in this response if results have been paginated.',
  ),
}).configure({ ref: 'Volumes' })

export type Volumes = typeof VolumesSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: { 'https://www.googleapis.com/auth/books': 'Manage your books' },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: { 'https://www.googleapis.com/auth/books': 'Manage your books' },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
