import { t } from 'elysia'

export const BooksAnnotationsRangeSchema = t.Object({
  endOffset: t.Optional(t.String({ description: 'The offset from the ending position.' })),
  endPosition: t.Optional(t.String({ description: 'The ending position for the range.' })),
  startOffset: t.Optional(t.String({ description: 'The offset from the starting position.' })),
  startPosition: t.Optional(t.String({ description: 'The starting position for the range.' })),
})

export const AnnotationSchema = t.Object({
  afterSelectedText: t.Optional(
    t.String({
      description:
        'Anchor text after excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
    }),
  ),
  beforeSelectedText: t.Optional(
    t.String({
      description:
        'Anchor text before excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
    }),
  ),
  clientVersionRanges: t.Optional(
    t.Object(
      {
        cfiRange: t.Optional(BooksAnnotationsRangeSchema),
        contentVersion: t.Optional(
          t.String({ description: 'Content version the client sent in.' }),
        ),
        gbImageRange: t.Optional(BooksAnnotationsRangeSchema),
        gbTextRange: t.Optional(BooksAnnotationsRangeSchema),
        imageCfiRange: t.Optional(BooksAnnotationsRangeSchema),
      },
      { description: 'Selection ranges sent from the client.' },
    ),
  ),
  created: t.Optional(
    t.String({ description: 'Timestamp for the created time of this annotation.' }),
  ),
  currentVersionRanges: t.Optional(
    t.Object(
      {
        cfiRange: t.Optional(BooksAnnotationsRangeSchema),
        contentVersion: t.Optional(
          t.String({ description: 'Content version applicable to ranges below.' }),
        ),
        gbImageRange: t.Optional(BooksAnnotationsRangeSchema),
        gbTextRange: t.Optional(BooksAnnotationsRangeSchema),
        imageCfiRange: t.Optional(BooksAnnotationsRangeSchema),
      },
      { description: 'Selection ranges for the most recent content version.' },
    ),
  ),
  data: t.Optional(t.String({ description: 'User-created data for this annotation.' })),
  deleted: t.Optional(t.Boolean({ description: 'Indicates that this annotation is deleted.' })),
  highlightStyle: t.Optional(t.String({ description: 'The highlight style for this annotation.' })),
  id: t.Optional(t.String({ description: 'Id of this annotation, in the form of a GUID.' })),
  kind: t.Optional(t.String({ description: 'Resource type.' })),
  layerId: t.Optional(t.String({ description: 'The layer this annotation is for.' })),
  layerSummary: t.Optional(
    t.Object({
      allowedCharacterCount: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description: 'Maximum allowed characters on this layer, especially for the "copy" layer.',
        }),
      ),
      limitType: t.Optional(
        t.String({
          description:
            'Type of limitation on this layer. "limited" or "unlimited" for the "copy" layer.',
        }),
      ),
      remainingCharacterCount: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Remaining allowed characters on this layer, especially for the "copy" layer.',
        }),
      ),
    }),
  ),
  pageIds: t.Optional(t.Array(t.String(), { description: 'Pages that this annotation spans.' })),
  selectedText: t.Optional(t.String({ description: 'Excerpt from the volume.' })),
  selfLink: t.Optional(t.String({ description: 'URL to this resource.' })),
  updated: t.Optional(
    t.String({ description: 'Timestamp for the last time this annotation was modified.' }),
  ),
  volumeId: t.Optional(t.String({ description: 'The volume that this annotation belongs to.' })),
})

export const AnnotationsSchema = t.Object({
  items: t.Optional(t.Array(AnnotationSchema, { description: 'A list of annotations.' })),
  kind: t.Optional(t.String({ description: 'Resource type.' })),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Token to pass in for pagination for the next page. This will not be present if this request does not have more results.',
    }),
  ),
  totalItems: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Total number of annotations found. This may be greater than the number of notes returned in this response if results have been paginated.',
    }),
  ),
})

export const AnnotationsSummarySchema = t.Object({
  kind: t.Optional(t.String()),
  layers: t.Optional(
    t.Array(
      t.Object({
        allowedCharacterCount: t.Optional(
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        ),
        layerId: t.Optional(t.String()),
        limitType: t.Optional(t.String()),
        remainingCharacterCount: t.Optional(
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        ),
        updated: t.Optional(t.String()),
      }),
    ),
  ),
})

export const GeolayerdataSchema = t.Object({
  common: t.Optional(
    t.Object({
      lang: t.Optional(
        t.String({ description: 'The language of the information url and description.' }),
      ),
      previewImageUrl: t.Optional(
        t.String({ description: 'The URL for the preview image information.' }),
      ),
      snippet: t.Optional(t.String({ description: 'The description for this location.' })),
      snippetUrl: t.Optional(
        t.String({ description: 'The URL for information for this location. Ex: wikipedia link.' }),
      ),
      title: t.Optional(
        t.String({
          description:
            'The display title and localized canonical name to use when searching for this entity on Google search.',
        }),
      ),
    }),
  ),
  geo: t.Optional(
    t.Object({
      boundary: t.Optional(
        t.Array(t.String(), {
          description:
            'The boundary of the location as a set of loops containing pairs of latitude, longitude coordinates.',
        }),
      ),
      cachePolicy: t.Optional(
        t.String({
          description: 'The cache policy active for this data. EX: UNRESTRICTED, RESTRICTED, NEVER',
        }),
      ),
      countryCode: t.Optional(t.String({ description: 'The country code of the location.' })),
      latitude: t.Optional(
        t.Number({ format: 'double', description: 'The latitude of the location.' }),
      ),
      longitude: t.Optional(
        t.Number({ format: 'double', description: 'The longitude of the location.' }),
      ),
      mapType: t.Optional(
        t.String({
          description:
            'The type of map that should be used for this location. EX: HYBRID, ROADMAP, SATELLITE, TERRAIN',
        }),
      ),
      viewport: t.Optional(
        t.Object(
          {
            hi: t.Optional(
              t.Object({
                latitude: t.Optional(t.Number({ format: 'double' })),
                longitude: t.Optional(t.Number({ format: 'double' })),
              }),
            ),
            lo: t.Optional(
              t.Object({
                latitude: t.Optional(t.Number({ format: 'double' })),
                longitude: t.Optional(t.Number({ format: 'double' })),
              }),
            ),
          },
          {
            description:
              'The viewport for showing this location. This is a latitude, longitude rectangle.',
          },
        ),
      ),
      zoom: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'The Zoom level to use for the map. Zoom levels between 0 (the lowest zoom level, in which the entire world can be seen on one map) to 21+ (down to individual buildings). See: https: //developers.google.com/maps/documentation/staticmaps/#Zoomlevels',
        }),
      ),
    }),
  ),
  kind: t.Optional(t.String()),
})

export const GeoAnnotationdataSchema = t.Object({
  annotationType: t.Optional(t.String({ description: 'The type of annotation this data is for.' })),
  data: t.Optional(GeolayerdataSchema),
  encodedData: t.Optional(
    t.String({ format: 'byte', description: 'Base64 encoded data for this annotation data.' }),
  ),
  id: t.Optional(t.String({ description: 'Unique id for this annotation data.' })),
  kind: t.Optional(t.String({ description: 'Resource Type' })),
  layerId: t.Optional(t.String({ description: 'The Layer id for this data. *' })),
  selfLink: t.Optional(t.String({ description: 'URL for this resource. *' })),
  updated: t.Optional(
    t.String({
      description:
        'Timestamp for the last time this data was updated. (RFC 3339 UTC date-time format).',
    }),
  ),
  volumeId: t.Optional(t.String({ description: 'The volume id for this data. *' })),
})

export const AnnotationsdataSchema = t.Object({
  items: t.Optional(
    t.Array(GeoAnnotationdataSchema, { description: 'A list of Annotation Data.' }),
  ),
  kind: t.Optional(t.String({ description: 'Resource type' })),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Token to pass in for pagination for the next page. This will not be present if this request does not have more results.',
    }),
  ),
  totalItems: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The total number of volume annotations found.',
    }),
  ),
})

export const BooksCloudloadingResourceSchema = t.Object({
  author: t.Optional(t.String()),
  processingState: t.Optional(t.String()),
  title: t.Optional(t.String()),
  volumeId: t.Optional(t.String()),
})

export const BooksVolumesRecommendedRateResponseSchema = t.Object({
  consistency_token: t.Optional(t.String()),
})

export const BookshelfSchema = t.Object({
  access: t.Optional(t.String({ description: 'Whether this bookshelf is PUBLIC or PRIVATE.' })),
  created: t.Optional(
    t.String({
      description:
        'Created time for this bookshelf (formatted UTC timestamp with millisecond resolution).',
    }),
  ),
  description: t.Optional(t.String({ description: 'Description of this bookshelf.' })),
  id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of this bookshelf, only unique by user.',
    }),
  ),
  kind: t.Optional(t.String({ description: 'Resource type for bookshelf metadata.' })),
  selfLink: t.Optional(t.String({ description: 'URL to this resource.' })),
  title: t.Optional(t.String({ description: 'Title of this bookshelf.' })),
  updated: t.Optional(
    t.String({
      description:
        'Last modified time of this bookshelf (formatted UTC timestamp with millisecond resolution).',
    }),
  ),
  volumeCount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of volumes in this bookshelf.',
    }),
  ),
  volumesLastUpdated: t.Optional(
    t.String({
      description:
        'Last time a volume was added or removed from this bookshelf (formatted UTC timestamp with millisecond resolution).',
    }),
  ),
})

export const BookshelvesSchema = t.Object({
  items: t.Optional(t.Array(BookshelfSchema, { description: 'A list of bookshelves.' })),
  kind: t.Optional(t.String({ description: 'Resource type.' })),
})

export const CategorySchema = t.Object({
  items: t.Optional(
    t.Array(
      t.Object({
        badgeUrl: t.Optional(t.String()),
        categoryId: t.Optional(t.String()),
        name: t.Optional(t.String()),
      }),
      { description: 'A list of onboarding categories.' },
    ),
  ),
  kind: t.Optional(t.String({ description: 'Resource type.' })),
})

export const ConcurrentAccessRestrictionSchema = t.Object({
  deviceAllowed: t.Optional(
    t.Boolean({ description: 'Whether access is granted for this (user, device, volume).' }),
  ),
  kind: t.Optional(t.String({ description: 'Resource type.' })),
  maxConcurrentDevices: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The maximum number of concurrent access licenses for this volume.',
    }),
  ),
  message: t.Optional(t.String({ description: 'Error/warning message.' })),
  nonce: t.Optional(
    t.String({
      description: 'Client nonce for verification. Download access and client-validation only.',
    }),
  ),
  reasonCode: t.Optional(t.String({ description: 'Error/warning reason code.' })),
  restricted: t.Optional(
    t.Boolean({ description: 'Whether this volume has any concurrent access restrictions.' }),
  ),
  signature: t.Optional(t.String({ description: 'Response signature.' })),
  source: t.Optional(
    t.String({
      description:
        'Client app identifier for verification. Download access and client-validation only.',
    }),
  ),
  timeWindowSeconds: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Time in seconds for license auto-expiration.',
    }),
  ),
  volumeId: t.Optional(
    t.String({ description: 'Identifies the volume for which this entry applies.' }),
  ),
})

export const DictlayerdataSchema = t.Object({
  common: t.Optional(
    t.Object({
      title: t.Optional(
        t.String({
          description:
            'The display title and localized canonical name to use when searching for this entity on Google search.',
        }),
      ),
    }),
  ),
  dict: t.Optional(
    t.Object({
      source: t.Optional(
        t.Object(
          { attribution: t.Optional(t.String()), url: t.Optional(t.String()) },
          { description: 'The source, url and attribution for this dictionary data.' },
        ),
      ),
      words: t.Optional(
        t.Array(
          t.Object({
            derivatives: t.Optional(
              t.Array(
                t.Object({
                  source: t.Optional(
                    t.Object({ attribution: t.Optional(t.String()), url: t.Optional(t.String()) }),
                  ),
                  text: t.Optional(t.String()),
                }),
              ),
            ),
            examples: t.Optional(
              t.Array(
                t.Object({
                  source: t.Optional(
                    t.Object({ attribution: t.Optional(t.String()), url: t.Optional(t.String()) }),
                  ),
                  text: t.Optional(t.String()),
                }),
              ),
            ),
            senses: t.Optional(
              t.Array(
                t.Object({
                  conjugations: t.Optional(
                    t.Array(
                      t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
                    ),
                  ),
                  definitions: t.Optional(
                    t.Array(
                      t.Object({
                        definition: t.Optional(t.String()),
                        examples: t.Optional(
                          t.Array(
                            t.Object({
                              source: t.Optional(
                                t.Object({
                                  attribution: t.Optional(t.String()),
                                  url: t.Optional(t.String()),
                                }),
                              ),
                              text: t.Optional(t.String()),
                            }),
                          ),
                        ),
                      }),
                    ),
                  ),
                  partOfSpeech: t.Optional(t.String()),
                  pronunciation: t.Optional(t.String()),
                  pronunciationUrl: t.Optional(t.String()),
                  source: t.Optional(
                    t.Object({ attribution: t.Optional(t.String()), url: t.Optional(t.String()) }),
                  ),
                  syllabification: t.Optional(t.String()),
                  synonyms: t.Optional(
                    t.Array(
                      t.Object({
                        source: t.Optional(
                          t.Object({
                            attribution: t.Optional(t.String()),
                            url: t.Optional(t.String()),
                          }),
                        ),
                        text: t.Optional(t.String()),
                      }),
                    ),
                  ),
                }),
              ),
            ),
            source: t.Optional(
              t.Object(
                { attribution: t.Optional(t.String()), url: t.Optional(t.String()) },
                {
                  description:
                    'The words with different meanings but not related words, e.g. "go" (game) and "go" (verb).',
                },
              ),
            ),
          }),
        ),
      ),
    }),
  ),
  kind: t.Optional(t.String()),
})

export const DictionaryAnnotationdataSchema = t.Object({
  annotationType: t.Optional(t.String({ description: 'The type of annotation this data is for.' })),
  data: t.Optional(DictlayerdataSchema),
  encodedData: t.Optional(
    t.String({ format: 'byte', description: 'Base64 encoded data for this annotation data.' }),
  ),
  id: t.Optional(t.String({ description: 'Unique id for this annotation data.' })),
  kind: t.Optional(t.String({ description: 'Resource Type' })),
  layerId: t.Optional(t.String({ description: 'The Layer id for this data. *' })),
  selfLink: t.Optional(t.String({ description: 'URL for this resource. *' })),
  updated: t.Optional(
    t.String({
      description:
        'Timestamp for the last time this data was updated. (RFC 3339 UTC date-time format).',
    }),
  ),
  volumeId: t.Optional(t.String({ description: 'The volume id for this data. *' })),
})

export const DownloadAccessRestrictionSchema = t.Object({
  deviceAllowed: t.Optional(
    t.Boolean({
      description: 'If restricted, whether access is granted for this (user, device, volume).',
    }),
  ),
  downloadsAcquired: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'If restricted, the number of content download licenses already acquired (including the requesting client, if licensed).',
    }),
  ),
  justAcquired: t.Optional(
    t.Boolean({
      description: 'If deviceAllowed, whether access was just acquired with this request.',
    }),
  ),
  kind: t.Optional(t.String({ description: 'Resource type.' })),
  maxDownloadDevices: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'If restricted, the maximum number of content download licenses for this volume.',
    }),
  ),
  message: t.Optional(t.String({ description: 'Error/warning message.' })),
  nonce: t.Optional(
    t.String({
      description: 'Client nonce for verification. Download access and client-validation only.',
    }),
  ),
  reasonCode: t.Optional(
    t.String({
      description:
        'Error/warning reason code. Additional codes may be added in the future. 0 OK 100 ACCESS_DENIED_PUBLISHER_LIMIT 101 ACCESS_DENIED_LIMIT 200 WARNING_USED_LAST_ACCESS',
    }),
  ),
  restricted: t.Optional(
    t.Boolean({ description: 'Whether this volume has any download access restrictions.' }),
  ),
  signature: t.Optional(t.String({ description: 'Response signature.' })),
  source: t.Optional(
    t.String({
      description:
        'Client app identifier for verification. Download access and client-validation only.',
    }),
  ),
  volumeId: t.Optional(
    t.String({ description: 'Identifies the volume for which this entry applies.' }),
  ),
})

export const ReadingPositionSchema = t.Object({
  epubCfiPosition: t.Optional(t.String({ description: 'Position in an EPUB as a CFI.' })),
  gbImagePosition: t.Optional(
    t.String({ description: 'Position in a volume for image-based content.' }),
  ),
  gbTextPosition: t.Optional(
    t.String({ description: 'Position in a volume for text-based content.' }),
  ),
  kind: t.Optional(t.String({ description: 'Resource type for a reading position.' })),
  pdfPosition: t.Optional(t.String({ description: 'Position in a PDF file.' })),
  updated: t.Optional(
    t.String({
      description:
        'Timestamp when this reading position was last updated (formatted UTC timestamp with millisecond resolution).',
    }),
  ),
  volumeId: t.Optional(
    t.String({ description: 'Volume id associated with this reading position.' }),
  ),
})

export const ReviewSchema = t.Object({
  author: t.Optional(
    t.Object(
      { displayName: t.Optional(t.String({ description: 'Name of this person.' })) },
      { description: 'Author of this review.' },
    ),
  ),
  content: t.Optional(t.String({ description: 'Review text.' })),
  date: t.Optional(t.String({ description: 'Date of this review.' })),
  fullTextUrl: t.Optional(
    t.String({ description: 'URL for the full review text, for reviews gathered from the web.' }),
  ),
  kind: t.Optional(t.String({ description: 'Resource type for a review.' })),
  rating: t.Optional(
    t.String({
      description:
        'Star rating for this review. Possible values are ONE, TWO, THREE, FOUR, FIVE or NOT_RATED.',
    }),
  ),
  source: t.Optional(
    t.Object(
      {
        description: t.Optional(t.String({ description: 'Name of the source.' })),
        extraDescription: t.Optional(
          t.String({ description: 'Extra text about the source of the review.' }),
        ),
        url: t.Optional(t.String({ description: 'URL of the source of the review.' })),
      },
      {
        description:
          'Information regarding the source of this review, when the review is not from a Google Books user.',
      },
    ),
  ),
  title: t.Optional(t.String({ description: 'Title for this review.' })),
  type: t.Optional(
    t.String({
      description:
        'Source type for this review. Possible values are EDITORIAL, WEB_USER or GOOGLE_USER.',
    }),
  ),
  volumeId: t.Optional(t.String({ description: 'Volume that this review is for.' })),
})

export const VolumeseriesinfoSchema = t.Object({
  bookDisplayNumber: t.Optional(
    t.String({
      description:
        'The display number string. This should be used only for display purposes and the actual sequence should be inferred from the below orderNumber.',
    }),
  ),
  kind: t.Optional(t.String({ description: 'Resource type.' })),
  shortSeriesBookTitle: t.Optional(
    t.String({ description: 'Short book title in the context of the series.' }),
  ),
  volumeSeries: t.Optional(
    t.Array(
      t.Object({
        issue: t.Optional(
          t.Array(
            t.Object({
              issueDisplayNumber: t.Optional(t.String()),
              issueOrderNumber: t.Optional(
                t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              ),
            }),
            { description: 'List of issues. Applicable only for Collection Edition and Omnibus.' },
          ),
        ),
        orderNumber: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'The book order number in the series.',
          }),
        ),
        seriesBookType: t.Optional(
          t.String({
            description:
              'The book type in the context of series. Examples - Single Issue, Collection Edition, etc.',
          }),
        ),
        seriesId: t.Optional(t.String({ description: 'The series id.' })),
      }),
    ),
  ),
})

export const VolumeSchema = t.Object({
  accessInfo: t.Optional(
    t.Object(
      {
        accessViewStatus: t.Optional(
          t.String({
            description:
              'Combines the access and viewability of this volume into a single status field for this user. Values can be FULL_PURCHASED, FULL_PUBLIC_DOMAIN, SAMPLE or NONE. (In LITE projection.)',
          }),
        ),
        country: t.Optional(
          t.String({
            description:
              'The two-letter ISO_3166-1 country code for which this access information is valid. (In LITE projection.)',
          }),
        ),
        downloadAccess: t.Optional(DownloadAccessRestrictionSchema),
        driveImportedContentLink: t.Optional(
          t.String({
            description:
              'URL to the Google Drive viewer if this volume is uploaded by the user by selecting the file from Google Drive.',
          }),
        ),
        embeddable: t.Optional(
          t.Boolean({
            description:
              'Whether this volume can be embedded in a viewport using the Embedded Viewer API.',
          }),
        ),
        epub: t.Optional(
          t.Object(
            {
              acsTokenLink: t.Optional(
                t.String({
                  description: 'URL to retrieve ACS token for epub download. (In LITE projection.)',
                }),
              ),
              downloadLink: t.Optional(
                t.String({ description: 'URL to download epub. (In LITE projection.)' }),
              ),
              isAvailable: t.Optional(
                t.Boolean({
                  description:
                    'Is a flowing text epub available either as public domain or for purchase. (In LITE projection.)',
                }),
              ),
            },
            { description: 'Information about epub content. (In LITE projection.)' },
          ),
        ),
        explicitOfflineLicenseManagement: t.Optional(
          t.Boolean({
            description:
              'Whether this volume requires that the client explicitly request offline download license rather than have it done automatically when loading the content, if the client supports it.',
          }),
        ),
        pdf: t.Optional(
          t.Object(
            {
              acsTokenLink: t.Optional(
                t.String({
                  description: 'URL to retrieve ACS token for pdf download. (In LITE projection.)',
                }),
              ),
              downloadLink: t.Optional(
                t.String({ description: 'URL to download pdf. (In LITE projection.)' }),
              ),
              isAvailable: t.Optional(
                t.Boolean({
                  description:
                    'Is a scanned image pdf available either as public domain or for purchase. (In LITE projection.)',
                }),
              ),
            },
            { description: 'Information about pdf content. (In LITE projection.)' },
          ),
        ),
        publicDomain: t.Optional(
          t.Boolean({
            description: 'Whether or not this book is public domain in the country listed above.',
          }),
        ),
        quoteSharingAllowed: t.Optional(
          t.Boolean({ description: 'Whether quote sharing is allowed for this volume.' }),
        ),
        textToSpeechPermission: t.Optional(
          t.String({
            description:
              'Whether text-to-speech is permitted for this volume. Values can be ALLOWED, ALLOWED_FOR_ACCESSIBILITY, or NOT_ALLOWED.',
          }),
        ),
        viewOrderUrl: t.Optional(
          t.String({
            description:
              'For ordered but not yet processed orders, we give a URL that can be used to go to the appropriate Google Wallet page.',
          }),
        ),
        viewability: t.Optional(
          t.String({
            description:
              'The read access of a volume. Possible values are PARTIAL, ALL_PAGES, NO_PAGES or UNKNOWN. This value depends on the country listed above. A value of PARTIAL means that the publisher has allowed some portion of the volume to be viewed publicly, without purchase. This can apply to eBooks as well as non-eBooks. Public domain books will always have a value of ALL_PAGES.',
          }),
        ),
        webReaderLink: t.Optional(
          t.String({
            description:
              'URL to read this volume on the Google Books site. Link will not allow users to read non-viewable volumes.',
          }),
        ),
      },
      {
        description:
          'Any information about a volume related to reading or obtaining that volume text. This information can depend on country (books may be public domain in one country but not in another, e.g.).',
      },
    ),
  ),
  etag: t.Optional(
    t.String({
      description:
        'Opaque identifier for a specific version of a volume resource. (In LITE projection)',
    }),
  ),
  id: t.Optional(
    t.String({ description: 'Unique identifier for a volume. (In LITE projection.)' }),
  ),
  kind: t.Optional(t.String({ description: 'Resource type for a volume. (In LITE projection.)' })),
  layerInfo: t.Optional(
    t.Object(
      {
        layers: t.Optional(
          t.Array(
            t.Object({
              layerId: t.Optional(
                t.String({ description: 'The layer id of this layer (e.g. "geo").' }),
              ),
              volumeAnnotationsVersion: t.Optional(
                t.String({
                  description:
                    "The current version of this layer's volume annotations. Note that this version applies only to the data in the books.layers.volumeAnnotations.* responses. The actual annotation data is versioned separately.",
                }),
              ),
            }),
            {
              description:
                'A layer should appear here if and only if the layer exists for this book.',
            },
          ),
        ),
      },
      { description: 'What layers exist in this volume and high level information about them.' },
    ),
  ),
  recommendedInfo: t.Optional(
    t.Object(
      {
        explanation: t.Optional(
          t.String({ description: 'A text explaining why this volume is recommended.' }),
        ),
      },
      { description: 'Recommendation related information for this volume.' },
    ),
  ),
  saleInfo: t.Optional(
    t.Object(
      {
        buyLink: t.Optional(
          t.String({
            description:
              'URL to purchase this volume on the Google Books site. (In LITE projection)',
          }),
        ),
        country: t.Optional(
          t.String({
            description:
              'The two-letter ISO_3166-1 country code for which this sale information is valid. (In LITE projection.)',
          }),
        ),
        isEbook: t.Optional(
          t.Boolean({
            description:
              'Whether or not this volume is an eBook (can be added to the My eBooks shelf).',
          }),
        ),
        listPrice: t.Optional(
          t.Object(
            {
              amount: t.Optional(
                t.Number({
                  format: 'double',
                  description: 'Amount in the currency listed below. (In LITE projection.)',
                }),
              ),
              currencyCode: t.Optional(
                t.String({
                  description: 'An ISO 4217, three-letter currency code. (In LITE projection.)',
                }),
              ),
            },
            { description: 'Suggested retail price. (In LITE projection.)' },
          ),
        ),
        offers: t.Optional(
          t.Array(
            t.Object({
              finskyOfferType: t.Optional(
                t.Integer({
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                  description: 'The finsky offer type (e.g., PURCHASE=0 RENTAL=3)',
                }),
              ),
              giftable: t.Optional(
                t.Boolean({ description: 'Indicates whether the offer is giftable.' }),
              ),
              listPrice: t.Optional(
                t.Object(
                  {
                    amountInMicros: t.Optional(t.Number({ format: 'double' })),
                    currencyCode: t.Optional(t.String()),
                  },
                  { description: 'Offer list (=undiscounted) price in Micros.' },
                ),
              ),
              rentalDuration: t.Optional(
                t.Object(
                  {
                    count: t.Optional(t.Number({ format: 'double' })),
                    unit: t.Optional(t.String()),
                  },
                  { description: 'The rental duration (for rental offers only).' },
                ),
              ),
              retailPrice: t.Optional(
                t.Object(
                  {
                    amountInMicros: t.Optional(t.Number({ format: 'double' })),
                    currencyCode: t.Optional(t.String()),
                  },
                  { description: 'Offer retail (=discounted) price in Micros' },
                ),
              ),
            }),
            { description: 'Offers available for this volume (sales and rentals).' },
          ),
        ),
        onSaleDate: t.Optional(
          t.String({ description: 'The date on which this book is available for sale.' }),
        ),
        retailPrice: t.Optional(
          t.Object(
            {
              amount: t.Optional(
                t.Number({
                  format: 'double',
                  description: 'Amount in the currency listed below. (In LITE projection.)',
                }),
              ),
              currencyCode: t.Optional(
                t.String({
                  description: 'An ISO 4217, three-letter currency code. (In LITE projection.)',
                }),
              ),
            },
            {
              description:
                'The actual selling price of the book. This is the same as the suggested retail or list price unless there are offers or discounts on this volume. (In LITE projection.)',
            },
          ),
        ),
        saleability: t.Optional(
          t.String({
            description:
              'Whether or not this book is available for sale or offered for free in the Google eBookstore for the country listed above. Possible values are FOR_SALE, FOR_RENTAL_ONLY, FOR_SALE_AND_RENTAL, FREE, NOT_FOR_SALE, or FOR_PREORDER.',
          }),
        ),
      },
      {
        description:
          'Any information about a volume related to the eBookstore and/or purchaseability. This information can depend on the country where the request originates from (i.e. books may not be for sale in certain countries).',
      },
    ),
  ),
  searchInfo: t.Optional(
    t.Object(
      {
        textSnippet: t.Optional(
          t.String({ description: 'A text snippet containing the search query.' }),
        ),
      },
      { description: 'Search result information related to this volume.' },
    ),
  ),
  selfLink: t.Optional(t.String({ description: 'URL to this resource. (In LITE projection.)' })),
  userInfo: t.Optional(
    t.Object(
      {
        acquiredTime: t.Optional(
          t.String({
            description:
              'Timestamp when this volume was acquired by the user. (RFC 3339 UTC date-time format) Acquiring includes purchase, user upload, receiving family sharing, etc.',
          }),
        ),
        acquisitionType: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'How this volume was acquired.',
          }),
        ),
        copy: t.Optional(
          t.Object(
            {
              allowedCharacterCount: t.Optional(
                t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              ),
              limitType: t.Optional(t.String()),
              remainingCharacterCount: t.Optional(
                t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              ),
              updated: t.Optional(t.String()),
            },
            { description: 'Copy/Paste accounting information.' },
          ),
        ),
        entitlementType: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Whether this volume is purchased, sample, pd download etc.',
          }),
        ),
        familySharing: t.Optional(
          t.Object(
            {
              familyRole: t.Optional(
                t.String({ description: 'The role of the user in the family.' }),
              ),
              isSharingAllowed: t.Optional(
                t.Boolean({
                  description:
                    'Whether or not this volume can be shared with the family by the user. This includes sharing eligibility of both the volume and the user. If the value is true, the user can initiate a family sharing action.',
                }),
              ),
              isSharingDisabledByFop: t.Optional(
                t.Boolean({
                  description:
                    'Whether or not sharing this volume is temporarily disabled due to issues with the Family Wallet.',
                }),
              ),
            },
            { description: 'Information on the ability to share with the family.' },
          ),
        ),
        isFamilySharedFromUser: t.Optional(
          t.Boolean({ description: 'Whether or not the user shared this volume with the family.' }),
        ),
        isFamilySharedToUser: t.Optional(
          t.Boolean({
            description: 'Whether or not the user received this volume through family sharing.',
          }),
        ),
        isFamilySharingAllowed: t.Optional(
          t.Boolean({ description: 'Deprecated: Replaced by familySharing.' }),
        ),
        isFamilySharingDisabledByFop: t.Optional(
          t.Boolean({ description: 'Deprecated: Replaced by familySharing.' }),
        ),
        isInMyBooks: t.Optional(
          t.Boolean({ description: 'Whether or not this volume is currently in "my books."' }),
        ),
        isPreordered: t.Optional(
          t.Boolean({
            description:
              'Whether or not this volume was pre-ordered by the authenticated user making the request. (In LITE projection.)',
          }),
        ),
        isPurchased: t.Optional(
          t.Boolean({
            description:
              'Whether or not this volume was purchased by the authenticated user making the request. (In LITE projection.)',
          }),
        ),
        isUploaded: t.Optional(
          t.Boolean({ description: 'Whether or not this volume was user uploaded.' }),
        ),
        readingPosition: t.Optional(ReadingPositionSchema),
        rentalPeriod: t.Optional(
          t.Object(
            { endUtcSec: t.Optional(t.String()), startUtcSec: t.Optional(t.String()) },
            { description: 'Period during this book is/was a valid rental.' },
          ),
        ),
        rentalState: t.Optional(
          t.String({ description: 'Whether this book is an active or an expired rental.' }),
        ),
        review: t.Optional(ReviewSchema),
        updated: t.Optional(
          t.String({
            description:
              'Timestamp when this volume was last modified by a user action, such as a reading position update, volume purchase or writing a review. (RFC 3339 UTC date-time format).',
          }),
        ),
        userUploadedVolumeInfo: t.Optional(t.Object({ processingState: t.Optional(t.String()) })),
      },
      {
        description:
          'User specific information related to this volume. (e.g. page this user last read or whether they purchased this book)',
      },
    ),
  ),
  volumeInfo: t.Optional(
    t.Object(
      {
        allowAnonLogging: t.Optional(
          t.Boolean({ description: 'Whether anonymous logging should be allowed.' }),
        ),
        authors: t.Optional(
          t.Array(t.String(), {
            description:
              'The names of the authors and/or editors for this volume. (In LITE projection)',
          }),
        ),
        averageRating: t.Optional(
          t.Number({
            format: 'double',
            description: 'The mean review rating for this volume. (min = 1.0, max = 5.0)',
          }),
        ),
        canonicalVolumeLink: t.Optional(
          t.String({ description: 'Canonical URL for a volume. (In LITE projection.)' }),
        ),
        categories: t.Optional(
          t.Array(t.String(), {
            description: 'A list of subject categories, such as "Fiction", "Suspense", etc.',
          }),
        ),
        comicsContent: t.Optional(
          t.Boolean({ description: 'Whether the volume has comics content.' }),
        ),
        contentVersion: t.Optional(
          t.String({
            description:
              'An identifier for the version of the volume content (text & images). (In LITE projection)',
          }),
        ),
        description: t.Optional(
          t.String({
            description:
              'A synopsis of the volume. The text of the description is formatted in HTML and includes simple formatting elements, such as b, i, and br tags. (In LITE projection.)',
          }),
        ),
        dimensions: t.Optional(
          t.Object(
            {
              height: t.Optional(
                t.String({ description: 'Height or length of this volume (in cm).' }),
              ),
              thickness: t.Optional(t.String({ description: 'Thickness of this volume (in cm).' })),
              width: t.Optional(t.String({ description: 'Width of this volume (in cm).' })),
            },
            { description: 'Physical dimensions of this volume.' },
          ),
        ),
        imageLinks: t.Optional(
          t.Object(
            {
              extraLarge: t.Optional(
                t.String({
                  description:
                    'Image link for extra large size (width of ~1280 pixels). (In LITE projection)',
                }),
              ),
              large: t.Optional(
                t.String({
                  description:
                    'Image link for large size (width of ~800 pixels). (In LITE projection)',
                }),
              ),
              medium: t.Optional(
                t.String({
                  description:
                    'Image link for medium size (width of ~575 pixels). (In LITE projection)',
                }),
              ),
              small: t.Optional(
                t.String({
                  description:
                    'Image link for small size (width of ~300 pixels). (In LITE projection)',
                }),
              ),
              smallThumbnail: t.Optional(
                t.String({
                  description:
                    'Image link for small thumbnail size (width of ~80 pixels). (In LITE projection)',
                }),
              ),
              thumbnail: t.Optional(
                t.String({
                  description:
                    'Image link for thumbnail size (width of ~128 pixels). (In LITE projection)',
                }),
              ),
            },
            {
              description:
                'A list of image links for all the sizes that are available. (In LITE projection.)',
            },
          ),
        ),
        industryIdentifiers: t.Optional(
          t.Array(
            t.Object({
              identifier: t.Optional(
                t.String({ description: 'Industry specific volume identifier.' }),
              ),
              type: t.Optional(
                t.String({
                  description:
                    'Identifier type. Possible values are ISBN_10, ISBN_13, ISSN and OTHER.',
                }),
              ),
            }),
            { description: 'Industry standard identifiers for this volume.' },
          ),
        ),
        infoLink: t.Optional(
          t.String({
            description:
              'URL to view information about this volume on the Google Books site. (In LITE projection)',
          }),
        ),
        language: t.Optional(
          t.String({
            description:
              "Best language for this volume (based on content). It is the two-letter ISO 639-1 code such as 'fr', 'en', etc.",
          }),
        ),
        mainCategory: t.Optional(
          t.String({
            description:
              'The main category to which this volume belongs. It will be the category from the categories list returned below that has the highest weight.',
          }),
        ),
        maturityRating: t.Optional(t.String()),
        pageCount: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Total number of pages as per publisher metadata.',
          }),
        ),
        panelizationSummary: t.Optional(
          t.Object(
            {
              containsEpubBubbles: t.Optional(t.Boolean()),
              containsImageBubbles: t.Optional(t.Boolean()),
              epubBubbleVersion: t.Optional(t.String()),
              imageBubbleVersion: t.Optional(t.String()),
            },
            { description: 'A top-level summary of the panelization info in this volume.' },
          ),
        ),
        previewLink: t.Optional(
          t.String({ description: 'URL to preview this volume on the Google Books site.' }),
        ),
        printType: t.Optional(
          t.String({
            description:
              'Type of publication of this volume. Possible values are BOOK or MAGAZINE.',
          }),
        ),
        printedPageCount: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Total number of printed pages in generated pdf representation.',
          }),
        ),
        publishedDate: t.Optional(
          t.String({ description: 'Date of publication. (In LITE projection.)' }),
        ),
        publisher: t.Optional(
          t.String({ description: 'Publisher of this volume. (In LITE projection.)' }),
        ),
        ratingsCount: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'The number of review ratings for this volume.',
          }),
        ),
        readingModes: t.Optional(
          t.Object(
            { image: t.Optional(t.Boolean()), text: t.Optional(t.Boolean()) },
            { description: 'The reading modes available for this volume.' },
          ),
        ),
        samplePageCount: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Total number of sample pages as per publisher metadata.',
          }),
        ),
        seriesInfo: t.Optional(VolumeseriesinfoSchema),
        subtitle: t.Optional(t.String({ description: 'Volume subtitle. (In LITE projection.)' })),
        title: t.Optional(t.String({ description: 'Volume title. (In LITE projection.)' })),
      },
      { description: 'General volume information.' },
    ),
  ),
})

export const DiscoveryclustersSchema = t.Object({
  clusters: t.Optional(
    t.Array(
      t.Object({
        banner_with_content_container: t.Optional(
          t.Object({
            fillColorArgb: t.Optional(t.String()),
            imageUrl: t.Optional(t.String()),
            maskColorArgb: t.Optional(t.String()),
            moreButtonText: t.Optional(t.String()),
            moreButtonUrl: t.Optional(t.String()),
            textColorArgb: t.Optional(t.String()),
          }),
        ),
        subTitle: t.Optional(t.String()),
        title: t.Optional(t.String()),
        totalVolumes: t.Optional(
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        ),
        uid: t.Optional(t.String()),
        volumes: t.Optional(t.Array(VolumeSchema)),
      }),
    ),
  ),
  kind: t.Optional(t.String({ description: 'Resorce type.' })),
  totalClusters: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const DownloadAccessesSchema = t.Object({
  downloadAccessList: t.Optional(
    t.Array(DownloadAccessRestrictionSchema, {
      description: 'A list of download access responses.',
    }),
  ),
  kind: t.Optional(t.String({ description: 'Resource type.' })),
})

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const FamilyInfoSchema = t.Object({
  kind: t.Optional(t.String({ description: 'Resource type.' })),
  membership: t.Optional(
    t.Object(
      {
        acquirePermission: t.Optional(
          t.String({ description: 'Restrictions on user buying and acquiring content.' }),
        ),
        ageGroup: t.Optional(t.String({ description: 'The age group of the user.' })),
        allowedMaturityRating: t.Optional(
          t.String({ description: 'The maximum allowed maturity rating for the user.' }),
        ),
        isInFamily: t.Optional(t.Boolean()),
        role: t.Optional(t.String({ description: 'The role of the user in the family.' })),
      },
      { description: 'Family membership info of the user that made the request.' },
    ),
  ),
})

export const LayersummarySchema = t.Object({
  annotationCount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of annotations for this layer.',
    }),
  ),
  annotationTypes: t.Optional(
    t.Array(t.String(), { description: 'The list of annotation types contained for this layer.' }),
  ),
  annotationsDataLink: t.Optional(
    t.String({ description: 'Link to get data for this annotation.' }),
  ),
  annotationsLink: t.Optional(
    t.String({ description: 'The link to get the annotations for this layer.' }),
  ),
  contentVersion: t.Optional(
    t.String({ description: 'The content version this resource is for.' }),
  ),
  dataCount: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of data items for this layer.',
    }),
  ),
  id: t.Optional(t.String({ description: 'Unique id of this layer summary.' })),
  kind: t.Optional(t.String({ description: 'Resource Type' })),
  layerId: t.Optional(t.String({ description: 'The layer id for this summary.' })),
  selfLink: t.Optional(t.String({ description: 'URL to this resource.' })),
  updated: t.Optional(
    t.String({
      description:
        'Timestamp for the last time an item in this layer was updated. (RFC 3339 UTC date-time format).',
    }),
  ),
  volumeAnnotationsVersion: t.Optional(
    t.String({
      description:
        "The current version of this layer's volume annotations. Note that this version applies only to the data in the books.layers.volumeAnnotations.* responses. The actual annotation data is versioned separately.",
    }),
  ),
  volumeId: t.Optional(t.String({ description: 'The volume id this resource is for.' })),
})

export const LayersummariesSchema = t.Object({
  items: t.Optional(t.Array(LayersummarySchema, { description: 'A list of layer summary items.' })),
  kind: t.Optional(t.String({ description: 'Resource type.' })),
  totalItems: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The total number of layer summaries found.',
    }),
  ),
})

export const MetadataSchema = t.Object({
  items: t.Optional(
    t.Array(
      t.Object({
        download_url: t.Optional(t.String()),
        encrypted_key: t.Optional(t.String()),
        language: t.Optional(t.String()),
        size: t.Optional(t.String()),
        version: t.Optional(t.String()),
      }),
      { description: 'A list of offline dictionary metadata.' },
    ),
  ),
  kind: t.Optional(t.String({ description: 'Resource type.' })),
})

export const NotificationSchema = t.Object({
  body: t.Optional(t.String()),
  crmExperimentIds: t.Optional(
    t.Array(t.String(), { description: 'The list of crm experiment ids.' }),
  ),
  doc_id: t.Optional(t.String()),
  doc_type: t.Optional(t.String()),
  dont_show_notification: t.Optional(t.Boolean()),
  iconUrl: t.Optional(t.String()),
  is_document_mature: t.Optional(t.Boolean()),
  kind: t.Optional(t.String({ description: 'Resource type.' })),
  notificationGroup: t.Optional(t.String()),
  notification_type: t.Optional(t.String()),
  pcampaign_id: t.Optional(t.String()),
  reason: t.Optional(t.String()),
  show_notification_settings_action: t.Optional(t.Boolean()),
  targetUrl: t.Optional(t.String()),
  timeToExpireMs: t.Optional(t.String()),
  title: t.Optional(t.String()),
})

export const OffersSchema = t.Object({
  items: t.Optional(
    t.Array(
      t.Object({
        artUrl: t.Optional(t.String()),
        gservicesKey: t.Optional(t.String()),
        id: t.Optional(t.String()),
        items: t.Optional(
          t.Array(
            t.Object({
              author: t.Optional(t.String()),
              canonicalVolumeLink: t.Optional(t.String()),
              coverUrl: t.Optional(t.String()),
              description: t.Optional(t.String()),
              title: t.Optional(t.String()),
              volumeId: t.Optional(t.String()),
            }),
          ),
        ),
      }),
      { description: 'A list of offers.' },
    ),
  ),
  kind: t.Optional(t.String({ description: 'Resource type.' })),
})

export const RequestAccessDataSchema = t.Object({
  concurrentAccess: t.Optional(ConcurrentAccessRestrictionSchema),
  downloadAccess: t.Optional(DownloadAccessRestrictionSchema),
  kind: t.Optional(t.String({ description: 'Resource type.' })),
})

export const SeriesSchema = t.Object({
  kind: t.Optional(t.String({ description: 'Resource type.' })),
  series: t.Optional(
    t.Array(
      t.Object({
        bannerImageUrl: t.Optional(t.String()),
        eligibleForSubscription: t.Optional(t.Boolean()),
        imageUrl: t.Optional(t.String()),
        isComplete: t.Optional(t.Boolean()),
        seriesFormatType: t.Optional(t.String()),
        seriesId: t.Optional(t.String()),
        seriesSubscriptionReleaseInfo: t.Optional(
          t.Object({
            cancelTime: t.Optional(t.String()),
            currentReleaseInfo: t.Optional(
              t.Object({
                amountInMicros: t.Optional(t.Number({ format: 'double' })),
                currencyCode: t.Optional(t.String()),
                releaseNumber: t.Optional(t.String()),
                releaseTime: t.Optional(t.String()),
              }),
            ),
            nextReleaseInfo: t.Optional(
              t.Object({
                amountInMicros: t.Optional(t.Number({ format: 'double' })),
                currencyCode: t.Optional(t.String()),
                releaseNumber: t.Optional(t.String()),
                releaseTime: t.Optional(t.String()),
              }),
            ),
            seriesSubscriptionType: t.Optional(t.String()),
          }),
        ),
        seriesType: t.Optional(t.String()),
        subscriptionId: t.Optional(t.String()),
        title: t.Optional(t.String()),
      }),
    ),
  ),
})

export const SeriesmembershipSchema = t.Object({
  kind: t.Optional(t.String({ description: 'Resorce type.' })),
  member: t.Optional(t.Array(VolumeSchema)),
  nextPageToken: t.Optional(t.String()),
})

export const UsersettingsSchema = t.Object({
  kind: t.Optional(t.String({ description: 'Resource type.' })),
  notesExport: t.Optional(
    t.Object(
      { folderName: t.Optional(t.String()), isEnabled: t.Optional(t.Boolean()) },
      { description: 'User settings in sub-objects, each for different purposes.' },
    ),
  ),
  notification: t.Optional(
    t.Object({
      matchMyInterests: t.Optional(t.Object({ opted_state: t.Optional(t.String()) })),
      moreFromAuthors: t.Optional(t.Object({ opted_state: t.Optional(t.String()) })),
      moreFromSeries: t.Optional(t.Object({ opted_state: t.Optional(t.String()) })),
      priceDrop: t.Optional(t.Object({ opted_state: t.Optional(t.String()) })),
      rewardExpirations: t.Optional(t.Object({ opted_state: t.Optional(t.String()) })),
    }),
  ),
})

export const Volume2Schema = t.Object({
  items: t.Optional(t.Array(VolumeSchema, { description: 'A list of volumes.' })),
  kind: t.Optional(t.String({ description: 'Resource type.' })),
  nextPageToken: t.Optional(t.String()),
})

export const VolumeannotationSchema = t.Object({
  annotationDataId: t.Optional(
    t.String({ description: 'The annotation data id for this volume annotation.' }),
  ),
  annotationDataLink: t.Optional(
    t.String({ description: 'Link to get data for this annotation.' }),
  ),
  annotationType: t.Optional(t.String({ description: 'The type of annotation this is.' })),
  contentRanges: t.Optional(
    t.Object(
      {
        cfiRange: t.Optional(BooksAnnotationsRangeSchema),
        contentVersion: t.Optional(
          t.String({ description: 'Content version applicable to ranges below.' }),
        ),
        gbImageRange: t.Optional(BooksAnnotationsRangeSchema),
        gbTextRange: t.Optional(BooksAnnotationsRangeSchema),
      },
      { description: 'The content ranges to identify the selected text.' },
    ),
  ),
  data: t.Optional(t.String({ description: 'Data for this annotation.' })),
  deleted: t.Optional(t.Boolean({ description: 'Indicates that this annotation is deleted.' })),
  id: t.Optional(t.String({ description: 'Unique id of this volume annotation.' })),
  kind: t.Optional(t.String({ description: 'Resource Type' })),
  layerId: t.Optional(t.String({ description: 'The Layer this annotation is for.' })),
  pageIds: t.Optional(t.Array(t.String(), { description: 'Pages the annotation spans.' })),
  selectedText: t.Optional(t.String({ description: 'Excerpt from the volume.' })),
  selfLink: t.Optional(t.String({ description: 'URL to this resource.' })),
  updated: t.Optional(
    t.String({
      description:
        'Timestamp for the last time this anntoation was updated. (RFC 3339 UTC date-time format).',
    }),
  ),
  volumeId: t.Optional(t.String({ description: 'The Volume this annotation is for.' })),
})

export const VolumeannotationsSchema = t.Object({
  items: t.Optional(
    t.Array(VolumeannotationSchema, { description: 'A list of volume annotations.' }),
  ),
  kind: t.Optional(t.String({ description: 'Resource type' })),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Token to pass in for pagination for the next page. This will not be present if this request does not have more results.',
    }),
  ),
  totalItems: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The total number of volume annotations found.',
    }),
  ),
  version: t.Optional(
    t.String({
      description:
        "The version string for all of the volume annotations in this layer (not just the ones in this response). Note: the version string doesn't apply to the annotation data, just the information in this response (e.g. the location of annotations in the book).",
    }),
  ),
})

export const VolumesSchema = t.Object({
  items: t.Optional(t.Array(VolumeSchema, { description: 'A list of volumes.' })),
  kind: t.Optional(t.String({ description: 'Resource type.' })),
  totalItems: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Total number of volumes found. This might be greater than the number of volumes returned in this response if results have been paginated.',
    }),
  ),
})
