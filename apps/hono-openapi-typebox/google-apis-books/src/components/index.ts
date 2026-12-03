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

export const BooksAnnotationsRangeSchema = Type.Object(
  {
    endOffset: Type.Optional(Type.String({ description: 'The offset from the ending position.' })),
    endPosition: Type.Optional(Type.String({ description: 'The ending position for the range.' })),
    startOffset: Type.Optional(
      Type.String({ description: 'The offset from the starting position.' }),
    ),
    startPosition: Type.Optional(
      Type.String({ description: 'The starting position for the range.' }),
    ),
  },
  { ref: 'BooksAnnotationsRange' },
)

export type BooksAnnotationsRange = Static<typeof BooksAnnotationsRangeSchema>

export const AnnotationSchema = Type.Object(
  {
    afterSelectedText: Type.Optional(
      Type.String({
        description:
          'Anchor text after excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
      }),
    ),
    beforeSelectedText: Type.Optional(
      Type.String({
        description:
          'Anchor text before excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
      }),
    ),
    clientVersionRanges: Type.Optional(
      Type.Object(
        {
          cfiRange: Type.Optional(BooksAnnotationsRangeSchema),
          contentVersion: Type.Optional(
            Type.String({ description: 'Content version the client sent in.' }),
          ),
          gbImageRange: Type.Optional(BooksAnnotationsRangeSchema),
          gbTextRange: Type.Optional(BooksAnnotationsRangeSchema),
          imageCfiRange: Type.Optional(BooksAnnotationsRangeSchema),
        },
        { description: 'Selection ranges sent from the client.' },
      ),
    ),
    created: Type.Optional(
      Type.String({ description: 'Timestamp for the created time of this annotation.' }),
    ),
    currentVersionRanges: Type.Optional(
      Type.Object(
        {
          cfiRange: Type.Optional(BooksAnnotationsRangeSchema),
          contentVersion: Type.Optional(
            Type.String({ description: 'Content version applicable to ranges below.' }),
          ),
          gbImageRange: Type.Optional(BooksAnnotationsRangeSchema),
          gbTextRange: Type.Optional(BooksAnnotationsRangeSchema),
          imageCfiRange: Type.Optional(BooksAnnotationsRangeSchema),
        },
        { description: 'Selection ranges for the most recent content version.' },
      ),
    ),
    data: Type.Optional(Type.String({ description: 'User-created data for this annotation.' })),
    deleted: Type.Optional(
      Type.Boolean({ description: 'Indicates that this annotation is deleted.' }),
    ),
    highlightStyle: Type.Optional(
      Type.String({ description: 'The highlight style for this annotation.' }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Id of this annotation, in the form of a GUID.' }),
    ),
    kind: Type.Optional(Type.String({ description: 'Resource type.' })),
    layerId: Type.Optional(Type.String({ description: 'The layer this annotation is for.' })),
    layerSummary: Type.Optional(
      Type.Object({
        allowedCharacterCount: Type.Optional(
          Type.Integer({
            description:
              'Maximum allowed characters on this layer, especially for the "copy" layer.',
          }),
        ),
        limitType: Type.Optional(
          Type.String({
            description:
              'Type of limitation on this layer. "limited" or "unlimited" for the "copy" layer.',
          }),
        ),
        remainingCharacterCount: Type.Optional(
          Type.Integer({
            description:
              'Remaining allowed characters on this layer, especially for the "copy" layer.',
          }),
        ),
      }),
    ),
    pageIds: Type.Optional(
      Type.Array(Type.String(), { description: 'Pages that this annotation spans.' }),
    ),
    selectedText: Type.Optional(Type.String({ description: 'Excerpt from the volume.' })),
    selfLink: Type.Optional(Type.String({ description: 'URL to this resource.' })),
    updated: Type.Optional(
      Type.String({ description: 'Timestamp for the last time this annotation was modified.' }),
    ),
    volumeId: Type.Optional(
      Type.String({ description: 'The volume that this annotation belongs to.' }),
    ),
  },
  { ref: 'Annotation' },
)

export type Annotation = Static<typeof AnnotationSchema>

export const AnnotationsSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(AnnotationSchema, { description: 'A list of annotations.' })),
    kind: Type.Optional(Type.String({ description: 'Resource type.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to pass in for pagination for the next page. This will not be present if this request does not have more results.',
      }),
    ),
    totalItems: Type.Optional(
      Type.Integer({
        description:
          'Total number of annotations found. This may be greater than the number of notes returned in this response if results have been paginated.',
      }),
    ),
  },
  { ref: 'Annotations' },
)

export type Annotations = Static<typeof AnnotationsSchema>

export const AnnotationsSummarySchema = Type.Object(
  {
    kind: Type.Optional(Type.String()),
    layers: Type.Optional(
      Type.Array(
        Type.Object({
          allowedCharacterCount: Type.Optional(Type.Integer()),
          layerId: Type.Optional(Type.String()),
          limitType: Type.Optional(Type.String()),
          remainingCharacterCount: Type.Optional(Type.Integer()),
          updated: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'AnnotationsSummary' },
)

export type AnnotationsSummary = Static<typeof AnnotationsSummarySchema>

export const GeolayerdataSchema = Type.Object(
  {
    common: Type.Optional(
      Type.Object({
        lang: Type.Optional(
          Type.String({ description: 'The language of the information url and description.' }),
        ),
        previewImageUrl: Type.Optional(
          Type.String({ description: 'The URL for the preview image information.' }),
        ),
        snippet: Type.Optional(Type.String({ description: 'The description for this location.' })),
        snippetUrl: Type.Optional(
          Type.String({
            description: 'The URL for information for this location. Ex: wikipedia link.',
          }),
        ),
        title: Type.Optional(
          Type.String({
            description:
              'The display title and localized canonical name to use when searching for this entity on Google search.',
          }),
        ),
      }),
    ),
    geo: Type.Optional(
      Type.Object({
        boundary: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The boundary of the location as a set of loops containing pairs of latitude, longitude coordinates.',
          }),
        ),
        cachePolicy: Type.Optional(
          Type.String({
            description:
              'The cache policy active for this data. EX: UNRESTRICTED, RESTRICTED, NEVER',
          }),
        ),
        countryCode: Type.Optional(
          Type.String({ description: 'The country code of the location.' }),
        ),
        latitude: Type.Optional(Type.Number({ description: 'The latitude of the location.' })),
        longitude: Type.Optional(Type.Number({ description: 'The longitude of the location.' })),
        mapType: Type.Optional(
          Type.String({
            description:
              'The type of map that should be used for this location. EX: HYBRID, ROADMAP, SATELLITE, TERRAIN',
          }),
        ),
        viewport: Type.Optional(
          Type.Object(
            {
              hi: Type.Optional(
                Type.Object({
                  latitude: Type.Optional(Type.Number()),
                  longitude: Type.Optional(Type.Number()),
                }),
              ),
              lo: Type.Optional(
                Type.Object({
                  latitude: Type.Optional(Type.Number()),
                  longitude: Type.Optional(Type.Number()),
                }),
              ),
            },
            {
              description:
                'The viewport for showing this location. This is a latitude, longitude rectangle.',
            },
          ),
        ),
        zoom: Type.Optional(
          Type.Integer({
            description:
              'The Zoom level to use for the map. Zoom levels between 0 (the lowest zoom level, in which the entire world can be seen on one map) to 21+ (down to individual buildings). See: https: //developers.google.com/maps/documentation/staticmaps/#Zoomlevels',
          }),
        ),
      }),
    ),
    kind: Type.Optional(Type.String()),
  },
  { ref: 'Geolayerdata' },
)

export type Geolayerdata = Static<typeof GeolayerdataSchema>

export const GeoAnnotationdataSchema = Type.Object(
  {
    annotationType: Type.Optional(
      Type.String({ description: 'The type of annotation this data is for.' }),
    ),
    data: Type.Optional(GeolayerdataSchema),
    encodedData: Type.Optional(
      Type.String({ description: 'Base64 encoded data for this annotation data.' }),
    ),
    id: Type.Optional(Type.String({ description: 'Unique id for this annotation data.' })),
    kind: Type.Optional(Type.String({ description: 'Resource Type' })),
    layerId: Type.Optional(Type.String({ description: 'The Layer id for this data. *' })),
    selfLink: Type.Optional(Type.String({ description: 'URL for this resource. *' })),
    updated: Type.Optional(
      Type.String({
        description:
          'Timestamp for the last time this data was updated. (RFC 3339 UTC date-time format).',
      }),
    ),
    volumeId: Type.Optional(Type.String({ description: 'The volume id for this data. *' })),
  },
  { ref: 'GeoAnnotationdata' },
)

export type GeoAnnotationdata = Static<typeof GeoAnnotationdataSchema>

export const AnnotationsdataSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(GeoAnnotationdataSchema, { description: 'A list of Annotation Data.' }),
    ),
    kind: Type.Optional(Type.String({ description: 'Resource type' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to pass in for pagination for the next page. This will not be present if this request does not have more results.',
      }),
    ),
    totalItems: Type.Optional(
      Type.Integer({ description: 'The total number of volume annotations found.' }),
    ),
  },
  { ref: 'Annotationsdata' },
)

export type Annotationsdata = Static<typeof AnnotationsdataSchema>

export const BooksCloudloadingResourceSchema = Type.Object(
  {
    author: Type.Optional(Type.String()),
    processingState: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    volumeId: Type.Optional(Type.String()),
  },
  { ref: 'BooksCloudloadingResource' },
)

export type BooksCloudloadingResource = Static<typeof BooksCloudloadingResourceSchema>

export const BooksVolumesRecommendedRateResponseSchema = Type.Object(
  { consistency_token: Type.Optional(Type.String()) },
  { ref: 'BooksVolumesRecommendedRateResponse' },
)

export type BooksVolumesRecommendedRateResponse = Static<
  typeof BooksVolumesRecommendedRateResponseSchema
>

export const BookshelfSchema = Type.Object(
  {
    access: Type.Optional(
      Type.String({ description: 'Whether this bookshelf is PUBLIC or PRIVATE.' }),
    ),
    created: Type.Optional(
      Type.String({
        description:
          'Created time for this bookshelf (formatted UTC timestamp with millisecond resolution).',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of this bookshelf.' })),
    id: Type.Optional(Type.Integer({ description: 'Id of this bookshelf, only unique by user.' })),
    kind: Type.Optional(Type.String({ description: 'Resource type for bookshelf metadata.' })),
    selfLink: Type.Optional(Type.String({ description: 'URL to this resource.' })),
    title: Type.Optional(Type.String({ description: 'Title of this bookshelf.' })),
    updated: Type.Optional(
      Type.String({
        description:
          'Last modified time of this bookshelf (formatted UTC timestamp with millisecond resolution).',
      }),
    ),
    volumeCount: Type.Optional(
      Type.Integer({ description: 'Number of volumes in this bookshelf.' }),
    ),
    volumesLastUpdated: Type.Optional(
      Type.String({
        description:
          'Last time a volume was added or removed from this bookshelf (formatted UTC timestamp with millisecond resolution).',
      }),
    ),
  },
  { ref: 'Bookshelf' },
)

export type Bookshelf = Static<typeof BookshelfSchema>

export const BookshelvesSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(BookshelfSchema, { description: 'A list of bookshelves.' })),
    kind: Type.Optional(Type.String({ description: 'Resource type.' })),
  },
  { ref: 'Bookshelves' },
)

export type Bookshelves = Static<typeof BookshelvesSchema>

export const CategorySchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(
        Type.Object({
          badgeUrl: Type.Optional(Type.String()),
          categoryId: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
        }),
        { description: 'A list of onboarding categories.' },
      ),
    ),
    kind: Type.Optional(Type.String({ description: 'Resource type.' })),
  },
  { ref: 'Category' },
)

export type Category = Static<typeof CategorySchema>

export const ConcurrentAccessRestrictionSchema = Type.Object(
  {
    deviceAllowed: Type.Optional(
      Type.Boolean({ description: 'Whether access is granted for this (user, device, volume).' }),
    ),
    kind: Type.Optional(Type.String({ description: 'Resource type.' })),
    maxConcurrentDevices: Type.Optional(
      Type.Integer({
        description: 'The maximum number of concurrent access licenses for this volume.',
      }),
    ),
    message: Type.Optional(Type.String({ description: 'Error/warning message.' })),
    nonce: Type.Optional(
      Type.String({
        description: 'Client nonce for verification. Download access and client-validation only.',
      }),
    ),
    reasonCode: Type.Optional(Type.String({ description: 'Error/warning reason code.' })),
    restricted: Type.Optional(
      Type.Boolean({ description: 'Whether this volume has any concurrent access restrictions.' }),
    ),
    signature: Type.Optional(Type.String({ description: 'Response signature.' })),
    source: Type.Optional(
      Type.String({
        description:
          'Client app identifier for verification. Download access and client-validation only.',
      }),
    ),
    timeWindowSeconds: Type.Optional(
      Type.Integer({ description: 'Time in seconds for license auto-expiration.' }),
    ),
    volumeId: Type.Optional(
      Type.String({ description: 'Identifies the volume for which this entry applies.' }),
    ),
  },
  { ref: 'ConcurrentAccessRestriction' },
)

export type ConcurrentAccessRestriction = Static<typeof ConcurrentAccessRestrictionSchema>

export const DictlayerdataSchema = Type.Object(
  {
    common: Type.Optional(
      Type.Object({
        title: Type.Optional(
          Type.String({
            description:
              'The display title and localized canonical name to use when searching for this entity on Google search.',
          }),
        ),
      }),
    ),
    dict: Type.Optional(
      Type.Object({
        source: Type.Optional(
          Type.Object(
            { attribution: Type.Optional(Type.String()), url: Type.Optional(Type.String()) },
            { description: 'The source, url and attribution for this dictionary data.' },
          ),
        ),
        words: Type.Optional(
          Type.Array(
            Type.Object({
              derivatives: Type.Optional(
                Type.Array(
                  Type.Object({
                    source: Type.Optional(
                      Type.Object({
                        attribution: Type.Optional(Type.String()),
                        url: Type.Optional(Type.String()),
                      }),
                    ),
                    text: Type.Optional(Type.String()),
                  }),
                ),
              ),
              examples: Type.Optional(
                Type.Array(
                  Type.Object({
                    source: Type.Optional(
                      Type.Object({
                        attribution: Type.Optional(Type.String()),
                        url: Type.Optional(Type.String()),
                      }),
                    ),
                    text: Type.Optional(Type.String()),
                  }),
                ),
              ),
              senses: Type.Optional(
                Type.Array(
                  Type.Object({
                    conjugations: Type.Optional(
                      Type.Array(
                        Type.Object({
                          type: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    definitions: Type.Optional(
                      Type.Array(
                        Type.Object({
                          definition: Type.Optional(Type.String()),
                          examples: Type.Optional(
                            Type.Array(
                              Type.Object({
                                source: Type.Optional(
                                  Type.Object({
                                    attribution: Type.Optional(Type.String()),
                                    url: Type.Optional(Type.String()),
                                  }),
                                ),
                                text: Type.Optional(Type.String()),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                    partOfSpeech: Type.Optional(Type.String()),
                    pronunciation: Type.Optional(Type.String()),
                    pronunciationUrl: Type.Optional(Type.String()),
                    source: Type.Optional(
                      Type.Object({
                        attribution: Type.Optional(Type.String()),
                        url: Type.Optional(Type.String()),
                      }),
                    ),
                    syllabification: Type.Optional(Type.String()),
                    synonyms: Type.Optional(
                      Type.Array(
                        Type.Object({
                          source: Type.Optional(
                            Type.Object({
                              attribution: Type.Optional(Type.String()),
                              url: Type.Optional(Type.String()),
                            }),
                          ),
                          text: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
              source: Type.Optional(
                Type.Object(
                  { attribution: Type.Optional(Type.String()), url: Type.Optional(Type.String()) },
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
    kind: Type.Optional(Type.String()),
  },
  { ref: 'Dictlayerdata' },
)

export type Dictlayerdata = Static<typeof DictlayerdataSchema>

export const DictionaryAnnotationdataSchema = Type.Object(
  {
    annotationType: Type.Optional(
      Type.String({ description: 'The type of annotation this data is for.' }),
    ),
    data: Type.Optional(DictlayerdataSchema),
    encodedData: Type.Optional(
      Type.String({ description: 'Base64 encoded data for this annotation data.' }),
    ),
    id: Type.Optional(Type.String({ description: 'Unique id for this annotation data.' })),
    kind: Type.Optional(Type.String({ description: 'Resource Type' })),
    layerId: Type.Optional(Type.String({ description: 'The Layer id for this data. *' })),
    selfLink: Type.Optional(Type.String({ description: 'URL for this resource. *' })),
    updated: Type.Optional(
      Type.String({
        description:
          'Timestamp for the last time this data was updated. (RFC 3339 UTC date-time format).',
      }),
    ),
    volumeId: Type.Optional(Type.String({ description: 'The volume id for this data. *' })),
  },
  { ref: 'DictionaryAnnotationdata' },
)

export type DictionaryAnnotationdata = Static<typeof DictionaryAnnotationdataSchema>

export const DownloadAccessRestrictionSchema = Type.Object(
  {
    deviceAllowed: Type.Optional(
      Type.Boolean({
        description: 'If restricted, whether access is granted for this (user, device, volume).',
      }),
    ),
    downloadsAcquired: Type.Optional(
      Type.Integer({
        description:
          'If restricted, the number of content download licenses already acquired (including the requesting client, if licensed).',
      }),
    ),
    justAcquired: Type.Optional(
      Type.Boolean({
        description: 'If deviceAllowed, whether access was just acquired with this request.',
      }),
    ),
    kind: Type.Optional(Type.String({ description: 'Resource type.' })),
    maxDownloadDevices: Type.Optional(
      Type.Integer({
        description:
          'If restricted, the maximum number of content download licenses for this volume.',
      }),
    ),
    message: Type.Optional(Type.String({ description: 'Error/warning message.' })),
    nonce: Type.Optional(
      Type.String({
        description: 'Client nonce for verification. Download access and client-validation only.',
      }),
    ),
    reasonCode: Type.Optional(
      Type.String({
        description:
          'Error/warning reason code. Additional codes may be added in the future. 0 OK 100 ACCESS_DENIED_PUBLISHER_LIMIT 101 ACCESS_DENIED_LIMIT 200 WARNING_USED_LAST_ACCESS',
      }),
    ),
    restricted: Type.Optional(
      Type.Boolean({ description: 'Whether this volume has any download access restrictions.' }),
    ),
    signature: Type.Optional(Type.String({ description: 'Response signature.' })),
    source: Type.Optional(
      Type.String({
        description:
          'Client app identifier for verification. Download access and client-validation only.',
      }),
    ),
    volumeId: Type.Optional(
      Type.String({ description: 'Identifies the volume for which this entry applies.' }),
    ),
  },
  { ref: 'DownloadAccessRestriction' },
)

export type DownloadAccessRestriction = Static<typeof DownloadAccessRestrictionSchema>

export const ReadingPositionSchema = Type.Object(
  {
    epubCfiPosition: Type.Optional(Type.String({ description: 'Position in an EPUB as a CFI.' })),
    gbImagePosition: Type.Optional(
      Type.String({ description: 'Position in a volume for image-based content.' }),
    ),
    gbTextPosition: Type.Optional(
      Type.String({ description: 'Position in a volume for text-based content.' }),
    ),
    kind: Type.Optional(Type.String({ description: 'Resource type for a reading position.' })),
    pdfPosition: Type.Optional(Type.String({ description: 'Position in a PDF file.' })),
    updated: Type.Optional(
      Type.String({
        description:
          'Timestamp when this reading position was last updated (formatted UTC timestamp with millisecond resolution).',
      }),
    ),
    volumeId: Type.Optional(
      Type.String({ description: 'Volume id associated with this reading position.' }),
    ),
  },
  { ref: 'ReadingPosition' },
)

export type ReadingPosition = Static<typeof ReadingPositionSchema>

export const ReviewSchema = Type.Object(
  {
    author: Type.Optional(
      Type.Object(
        { displayName: Type.Optional(Type.String({ description: 'Name of this person.' })) },
        { description: 'Author of this review.' },
      ),
    ),
    content: Type.Optional(Type.String({ description: 'Review text.' })),
    date: Type.Optional(Type.String({ description: 'Date of this review.' })),
    fullTextUrl: Type.Optional(
      Type.String({
        description: 'URL for the full review text, for reviews gathered from the web.',
      }),
    ),
    kind: Type.Optional(Type.String({ description: 'Resource type for a review.' })),
    rating: Type.Optional(
      Type.String({
        description:
          'Star rating for this review. Possible values are ONE, TWO, THREE, FOUR, FIVE or NOT_RATED.',
      }),
    ),
    source: Type.Optional(
      Type.Object(
        {
          description: Type.Optional(Type.String({ description: 'Name of the source.' })),
          extraDescription: Type.Optional(
            Type.String({ description: 'Extra text about the source of the review.' }),
          ),
          url: Type.Optional(Type.String({ description: 'URL of the source of the review.' })),
        },
        {
          description:
            'Information regarding the source of this review, when the review is not from a Google Books user.',
        },
      ),
    ),
    title: Type.Optional(Type.String({ description: 'Title for this review.' })),
    type: Type.Optional(
      Type.String({
        description:
          'Source type for this review. Possible values are EDITORIAL, WEB_USER or GOOGLE_USER.',
      }),
    ),
    volumeId: Type.Optional(Type.String({ description: 'Volume that this review is for.' })),
  },
  { ref: 'Review' },
)

export type Review = Static<typeof ReviewSchema>

export const VolumeseriesinfoSchema = Type.Object(
  {
    bookDisplayNumber: Type.Optional(
      Type.String({
        description:
          'The display number string. This should be used only for display purposes and the actual sequence should be inferred from the below orderNumber.',
      }),
    ),
    kind: Type.Optional(Type.String({ description: 'Resource type.' })),
    shortSeriesBookTitle: Type.Optional(
      Type.String({ description: 'Short book title in the context of the series.' }),
    ),
    volumeSeries: Type.Optional(
      Type.Array(
        Type.Object({
          issue: Type.Optional(
            Type.Array(
              Type.Object({
                issueDisplayNumber: Type.Optional(Type.String()),
                issueOrderNumber: Type.Optional(Type.Integer()),
              }),
              {
                description: 'List of issues. Applicable only for Collection Edition and Omnibus.',
              },
            ),
          ),
          orderNumber: Type.Optional(
            Type.Integer({ description: 'The book order number in the series.' }),
          ),
          seriesBookType: Type.Optional(
            Type.String({
              description:
                'The book type in the context of series. Examples - Single Issue, Collection Edition, etc.',
            }),
          ),
          seriesId: Type.Optional(Type.String({ description: 'The series id.' })),
        }),
      ),
    ),
  },
  { ref: 'Volumeseriesinfo' },
)

export type Volumeseriesinfo = Static<typeof VolumeseriesinfoSchema>

export const VolumeSchema = Type.Object(
  {
    accessInfo: Type.Optional(
      Type.Object(
        {
          accessViewStatus: Type.Optional(
            Type.String({
              description:
                'Combines the access and viewability of this volume into a single status field for this user. Values can be FULL_PURCHASED, FULL_PUBLIC_DOMAIN, SAMPLE or NONE. (In LITE projection.)',
            }),
          ),
          country: Type.Optional(
            Type.String({
              description:
                'The two-letter ISO_3166-1 country code for which this access information is valid. (In LITE projection.)',
            }),
          ),
          downloadAccess: Type.Optional(DownloadAccessRestrictionSchema),
          driveImportedContentLink: Type.Optional(
            Type.String({
              description:
                'URL to the Google Drive viewer if this volume is uploaded by the user by selecting the file from Google Drive.',
            }),
          ),
          embeddable: Type.Optional(
            Type.Boolean({
              description:
                'Whether this volume can be embedded in a viewport using the Embedded Viewer API.',
            }),
          ),
          epub: Type.Optional(
            Type.Object(
              {
                acsTokenLink: Type.Optional(
                  Type.String({
                    description:
                      'URL to retrieve ACS token for epub download. (In LITE projection.)',
                  }),
                ),
                downloadLink: Type.Optional(
                  Type.String({ description: 'URL to download epub. (In LITE projection.)' }),
                ),
                isAvailable: Type.Optional(
                  Type.Boolean({
                    description:
                      'Is a flowing text epub available either as public domain or for purchase. (In LITE projection.)',
                  }),
                ),
              },
              { description: 'Information about epub content. (In LITE projection.)' },
            ),
          ),
          explicitOfflineLicenseManagement: Type.Optional(
            Type.Boolean({
              description:
                'Whether this volume requires that the client explicitly request offline download license rather than have it done automatically when loading the content, if the client supports it.',
            }),
          ),
          pdf: Type.Optional(
            Type.Object(
              {
                acsTokenLink: Type.Optional(
                  Type.String({
                    description:
                      'URL to retrieve ACS token for pdf download. (In LITE projection.)',
                  }),
                ),
                downloadLink: Type.Optional(
                  Type.String({ description: 'URL to download pdf. (In LITE projection.)' }),
                ),
                isAvailable: Type.Optional(
                  Type.Boolean({
                    description:
                      'Is a scanned image pdf available either as public domain or for purchase. (In LITE projection.)',
                  }),
                ),
              },
              { description: 'Information about pdf content. (In LITE projection.)' },
            ),
          ),
          publicDomain: Type.Optional(
            Type.Boolean({
              description: 'Whether or not this book is public domain in the country listed above.',
            }),
          ),
          quoteSharingAllowed: Type.Optional(
            Type.Boolean({ description: 'Whether quote sharing is allowed for this volume.' }),
          ),
          textToSpeechPermission: Type.Optional(
            Type.String({
              description:
                'Whether text-to-speech is permitted for this volume. Values can be ALLOWED, ALLOWED_FOR_ACCESSIBILITY, or NOT_ALLOWED.',
            }),
          ),
          viewOrderUrl: Type.Optional(
            Type.String({
              description:
                'For ordered but not yet processed orders, we give a URL that can be used to go to the appropriate Google Wallet page.',
            }),
          ),
          viewability: Type.Optional(
            Type.String({
              description:
                'The read access of a volume. Possible values are PARTIAL, ALL_PAGES, NO_PAGES or UNKNOWN. This value depends on the country listed above. A value of PARTIAL means that the publisher has allowed some portion of the volume to be viewed publicly, without purchase. This can apply to eBooks as well as non-eBooks. Public domain books will always have a value of ALL_PAGES.',
            }),
          ),
          webReaderLink: Type.Optional(
            Type.String({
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
    etag: Type.Optional(
      Type.String({
        description:
          'Opaque identifier for a specific version of a volume resource. (In LITE projection)',
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Unique identifier for a volume. (In LITE projection.)' }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'Resource type for a volume. (In LITE projection.)' }),
    ),
    layerInfo: Type.Optional(
      Type.Object(
        {
          layers: Type.Optional(
            Type.Array(
              Type.Object({
                layerId: Type.Optional(
                  Type.String({ description: 'The layer id of this layer (e.g. "geo").' }),
                ),
                volumeAnnotationsVersion: Type.Optional(
                  Type.String({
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
    recommendedInfo: Type.Optional(
      Type.Object(
        {
          explanation: Type.Optional(
            Type.String({ description: 'A text explaining why this volume is recommended.' }),
          ),
        },
        { description: 'Recommendation related information for this volume.' },
      ),
    ),
    saleInfo: Type.Optional(
      Type.Object(
        {
          buyLink: Type.Optional(
            Type.String({
              description:
                'URL to purchase this volume on the Google Books site. (In LITE projection)',
            }),
          ),
          country: Type.Optional(
            Type.String({
              description:
                'The two-letter ISO_3166-1 country code for which this sale information is valid. (In LITE projection.)',
            }),
          ),
          isEbook: Type.Optional(
            Type.Boolean({
              description:
                'Whether or not this volume is an eBook (can be added to the My eBooks shelf).',
            }),
          ),
          listPrice: Type.Optional(
            Type.Object(
              {
                amount: Type.Optional(
                  Type.Number({
                    description: 'Amount in the currency listed below. (In LITE projection.)',
                  }),
                ),
                currencyCode: Type.Optional(
                  Type.String({
                    description: 'An ISO 4217, three-letter currency code. (In LITE projection.)',
                  }),
                ),
              },
              { description: 'Suggested retail price. (In LITE projection.)' },
            ),
          ),
          offers: Type.Optional(
            Type.Array(
              Type.Object({
                finskyOfferType: Type.Optional(
                  Type.Integer({
                    description: 'The finsky offer type (e.g., PURCHASE=0 RENTAL=3)',
                  }),
                ),
                giftable: Type.Optional(
                  Type.Boolean({ description: 'Indicates whether the offer is giftable.' }),
                ),
                listPrice: Type.Optional(
                  Type.Object(
                    {
                      amountInMicros: Type.Optional(Type.Number()),
                      currencyCode: Type.Optional(Type.String()),
                    },
                    { description: 'Offer list (=undiscounted) price in Micros.' },
                  ),
                ),
                rentalDuration: Type.Optional(
                  Type.Object(
                    { count: Type.Optional(Type.Number()), unit: Type.Optional(Type.String()) },
                    { description: 'The rental duration (for rental offers only).' },
                  ),
                ),
                retailPrice: Type.Optional(
                  Type.Object(
                    {
                      amountInMicros: Type.Optional(Type.Number()),
                      currencyCode: Type.Optional(Type.String()),
                    },
                    { description: 'Offer retail (=discounted) price in Micros' },
                  ),
                ),
              }),
              { description: 'Offers available for this volume (sales and rentals).' },
            ),
          ),
          onSaleDate: Type.Optional(
            Type.String({ description: 'The date on which this book is available for sale.' }),
          ),
          retailPrice: Type.Optional(
            Type.Object(
              {
                amount: Type.Optional(
                  Type.Number({
                    description: 'Amount in the currency listed below. (In LITE projection.)',
                  }),
                ),
                currencyCode: Type.Optional(
                  Type.String({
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
          saleability: Type.Optional(
            Type.String({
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
    searchInfo: Type.Optional(
      Type.Object(
        {
          textSnippet: Type.Optional(
            Type.String({ description: 'A text snippet containing the search query.' }),
          ),
        },
        { description: 'Search result information related to this volume.' },
      ),
    ),
    selfLink: Type.Optional(
      Type.String({ description: 'URL to this resource. (In LITE projection.)' }),
    ),
    userInfo: Type.Optional(
      Type.Object(
        {
          acquiredTime: Type.Optional(
            Type.String({
              description:
                'Timestamp when this volume was acquired by the user. (RFC 3339 UTC date-time format) Acquiring includes purchase, user upload, receiving family sharing, etc.',
            }),
          ),
          acquisitionType: Type.Optional(
            Type.Integer({ description: 'How this volume was acquired.' }),
          ),
          copy: Type.Optional(
            Type.Object(
              {
                allowedCharacterCount: Type.Optional(Type.Integer()),
                limitType: Type.Optional(Type.String()),
                remainingCharacterCount: Type.Optional(Type.Integer()),
                updated: Type.Optional(Type.String()),
              },
              { description: 'Copy/Paste accounting information.' },
            ),
          ),
          entitlementType: Type.Optional(
            Type.Integer({
              description: 'Whether this volume is purchased, sample, pd download etc.',
            }),
          ),
          familySharing: Type.Optional(
            Type.Object(
              {
                familyRole: Type.Optional(
                  Type.String({ description: 'The role of the user in the family.' }),
                ),
                isSharingAllowed: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether or not this volume can be shared with the family by the user. This includes sharing eligibility of both the volume and the user. If the value is true, the user can initiate a family sharing action.',
                  }),
                ),
                isSharingDisabledByFop: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether or not sharing this volume is temporarily disabled due to issues with the Family Wallet.',
                  }),
                ),
              },
              { description: 'Information on the ability to share with the family.' },
            ),
          ),
          isFamilySharedFromUser: Type.Optional(
            Type.Boolean({
              description: 'Whether or not the user shared this volume with the family.',
            }),
          ),
          isFamilySharedToUser: Type.Optional(
            Type.Boolean({
              description: 'Whether or not the user received this volume through family sharing.',
            }),
          ),
          isFamilySharingAllowed: Type.Optional(
            Type.Boolean({ description: 'Deprecated: Replaced by familySharing.' }),
          ),
          isFamilySharingDisabledByFop: Type.Optional(
            Type.Boolean({ description: 'Deprecated: Replaced by familySharing.' }),
          ),
          isInMyBooks: Type.Optional(
            Type.Boolean({ description: 'Whether or not this volume is currently in "my books."' }),
          ),
          isPreordered: Type.Optional(
            Type.Boolean({
              description:
                'Whether or not this volume was pre-ordered by the authenticated user making the request. (In LITE projection.)',
            }),
          ),
          isPurchased: Type.Optional(
            Type.Boolean({
              description:
                'Whether or not this volume was purchased by the authenticated user making the request. (In LITE projection.)',
            }),
          ),
          isUploaded: Type.Optional(
            Type.Boolean({ description: 'Whether or not this volume was user uploaded.' }),
          ),
          readingPosition: Type.Optional(ReadingPositionSchema),
          rentalPeriod: Type.Optional(
            Type.Object(
              {
                endUtcSec: Type.Optional(Type.String()),
                startUtcSec: Type.Optional(Type.String()),
              },
              { description: 'Period during this book is/was a valid rental.' },
            ),
          ),
          rentalState: Type.Optional(
            Type.String({ description: 'Whether this book is an active or an expired rental.' }),
          ),
          review: Type.Optional(ReviewSchema),
          updated: Type.Optional(
            Type.String({
              description:
                'Timestamp when this volume was last modified by a user action, such as a reading position update, volume purchase or writing a review. (RFC 3339 UTC date-time format).',
            }),
          ),
          userUploadedVolumeInfo: Type.Optional(
            Type.Object({ processingState: Type.Optional(Type.String()) }),
          ),
        },
        {
          description:
            'User specific information related to this volume. (e.g. page this user last read or whether they purchased this book)',
        },
      ),
    ),
    volumeInfo: Type.Optional(
      Type.Object(
        {
          allowAnonLogging: Type.Optional(
            Type.Boolean({ description: 'Whether anonymous logging should be allowed.' }),
          ),
          authors: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'The names of the authors and/or editors for this volume. (In LITE projection)',
            }),
          ),
          averageRating: Type.Optional(
            Type.Number({
              description: 'The mean review rating for this volume. (min = 1.0, max = 5.0)',
            }),
          ),
          canonicalVolumeLink: Type.Optional(
            Type.String({ description: 'Canonical URL for a volume. (In LITE projection.)' }),
          ),
          categories: Type.Optional(
            Type.Array(Type.String(), {
              description: 'A list of subject categories, such as "Fiction", "Suspense", etc.',
            }),
          ),
          comicsContent: Type.Optional(
            Type.Boolean({ description: 'Whether the volume has comics content.' }),
          ),
          contentVersion: Type.Optional(
            Type.String({
              description:
                'An identifier for the version of the volume content (text & images). (In LITE projection)',
            }),
          ),
          description: Type.Optional(
            Type.String({
              description:
                'A synopsis of the volume. The text of the description is formatted in HTML and includes simple formatting elements, such as b, i, and br tags. (In LITE projection.)',
            }),
          ),
          dimensions: Type.Optional(
            Type.Object(
              {
                height: Type.Optional(
                  Type.String({ description: 'Height or length of this volume (in cm).' }),
                ),
                thickness: Type.Optional(
                  Type.String({ description: 'Thickness of this volume (in cm).' }),
                ),
                width: Type.Optional(Type.String({ description: 'Width of this volume (in cm).' })),
              },
              { description: 'Physical dimensions of this volume.' },
            ),
          ),
          imageLinks: Type.Optional(
            Type.Object(
              {
                extraLarge: Type.Optional(
                  Type.String({
                    description:
                      'Image link for extra large size (width of ~1280 pixels). (In LITE projection)',
                  }),
                ),
                large: Type.Optional(
                  Type.String({
                    description:
                      'Image link for large size (width of ~800 pixels). (In LITE projection)',
                  }),
                ),
                medium: Type.Optional(
                  Type.String({
                    description:
                      'Image link for medium size (width of ~575 pixels). (In LITE projection)',
                  }),
                ),
                small: Type.Optional(
                  Type.String({
                    description:
                      'Image link for small size (width of ~300 pixels). (In LITE projection)',
                  }),
                ),
                smallThumbnail: Type.Optional(
                  Type.String({
                    description:
                      'Image link for small thumbnail size (width of ~80 pixels). (In LITE projection)',
                  }),
                ),
                thumbnail: Type.Optional(
                  Type.String({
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
          industryIdentifiers: Type.Optional(
            Type.Array(
              Type.Object({
                identifier: Type.Optional(
                  Type.String({ description: 'Industry specific volume identifier.' }),
                ),
                type: Type.Optional(
                  Type.String({
                    description:
                      'Identifier type. Possible values are ISBN_10, ISBN_13, ISSN and OTHER.',
                  }),
                ),
              }),
              { description: 'Industry standard identifiers for this volume.' },
            ),
          ),
          infoLink: Type.Optional(
            Type.String({
              description:
                'URL to view information about this volume on the Google Books site. (In LITE projection)',
            }),
          ),
          language: Type.Optional(
            Type.String({
              description:
                "Best language for this volume (based on content). It is the two-letter ISO 639-1 code such as 'fr', 'en', etc.",
            }),
          ),
          mainCategory: Type.Optional(
            Type.String({
              description:
                'The main category to which this volume belongs. It will be the category from the categories list returned below that has the highest weight.',
            }),
          ),
          maturityRating: Type.Optional(Type.String()),
          pageCount: Type.Optional(
            Type.Integer({ description: 'Total number of pages as per publisher metadata.' }),
          ),
          panelizationSummary: Type.Optional(
            Type.Object(
              {
                containsEpubBubbles: Type.Optional(Type.Boolean()),
                containsImageBubbles: Type.Optional(Type.Boolean()),
                epubBubbleVersion: Type.Optional(Type.String()),
                imageBubbleVersion: Type.Optional(Type.String()),
              },
              { description: 'A top-level summary of the panelization info in this volume.' },
            ),
          ),
          previewLink: Type.Optional(
            Type.String({ description: 'URL to preview this volume on the Google Books site.' }),
          ),
          printType: Type.Optional(
            Type.String({
              description:
                'Type of publication of this volume. Possible values are BOOK or MAGAZINE.',
            }),
          ),
          printedPageCount: Type.Optional(
            Type.Integer({
              description: 'Total number of printed pages in generated pdf representation.',
            }),
          ),
          publishedDate: Type.Optional(
            Type.String({ description: 'Date of publication. (In LITE projection.)' }),
          ),
          publisher: Type.Optional(
            Type.String({ description: 'Publisher of this volume. (In LITE projection.)' }),
          ),
          ratingsCount: Type.Optional(
            Type.Integer({ description: 'The number of review ratings for this volume.' }),
          ),
          readingModes: Type.Optional(
            Type.Object(
              { image: Type.Optional(Type.Boolean()), text: Type.Optional(Type.Boolean()) },
              { description: 'The reading modes available for this volume.' },
            ),
          ),
          samplePageCount: Type.Optional(
            Type.Integer({
              description: 'Total number of sample pages as per publisher metadata.',
            }),
          ),
          seriesInfo: Type.Optional(VolumeseriesinfoSchema),
          subtitle: Type.Optional(
            Type.String({ description: 'Volume subtitle. (In LITE projection.)' }),
          ),
          title: Type.Optional(Type.String({ description: 'Volume title. (In LITE projection.)' })),
        },
        { description: 'General volume information.' },
      ),
    ),
  },
  { ref: 'Volume' },
)

export type Volume = Static<typeof VolumeSchema>

export const DiscoveryclustersSchema = Type.Object(
  {
    clusters: Type.Optional(
      Type.Array(
        Type.Object({
          banner_with_content_container: Type.Optional(
            Type.Object({
              fillColorArgb: Type.Optional(Type.String()),
              imageUrl: Type.Optional(Type.String()),
              maskColorArgb: Type.Optional(Type.String()),
              moreButtonText: Type.Optional(Type.String()),
              moreButtonUrl: Type.Optional(Type.String()),
              textColorArgb: Type.Optional(Type.String()),
            }),
          ),
          subTitle: Type.Optional(Type.String()),
          title: Type.Optional(Type.String()),
          totalVolumes: Type.Optional(Type.Integer()),
          uid: Type.Optional(Type.String()),
          volumes: Type.Optional(Type.Array(VolumeSchema)),
        }),
      ),
    ),
    kind: Type.Optional(Type.String({ description: 'Resorce type.' })),
    totalClusters: Type.Optional(Type.Integer()),
  },
  { ref: 'Discoveryclusters' },
)

export type Discoveryclusters = Static<typeof DiscoveryclustersSchema>

export const DownloadAccessesSchema = Type.Object(
  {
    downloadAccessList: Type.Optional(
      Type.Array(DownloadAccessRestrictionSchema, {
        description: 'A list of download access responses.',
      }),
    ),
    kind: Type.Optional(Type.String({ description: 'Resource type.' })),
  },
  { ref: 'DownloadAccesses' },
)

export type DownloadAccesses = Static<typeof DownloadAccessesSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const FamilyInfoSchema = Type.Object(
  {
    kind: Type.Optional(Type.String({ description: 'Resource type.' })),
    membership: Type.Optional(
      Type.Object(
        {
          acquirePermission: Type.Optional(
            Type.String({ description: 'Restrictions on user buying and acquiring content.' }),
          ),
          ageGroup: Type.Optional(Type.String({ description: 'The age group of the user.' })),
          allowedMaturityRating: Type.Optional(
            Type.String({ description: 'The maximum allowed maturity rating for the user.' }),
          ),
          isInFamily: Type.Optional(Type.Boolean()),
          role: Type.Optional(Type.String({ description: 'The role of the user in the family.' })),
        },
        { description: 'Family membership info of the user that made the request.' },
      ),
    ),
  },
  { ref: 'FamilyInfo' },
)

export type FamilyInfo = Static<typeof FamilyInfoSchema>

export const LayersummarySchema = Type.Object(
  {
    annotationCount: Type.Optional(
      Type.Integer({ description: 'The number of annotations for this layer.' }),
    ),
    annotationTypes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of annotation types contained for this layer.',
      }),
    ),
    annotationsDataLink: Type.Optional(
      Type.String({ description: 'Link to get data for this annotation.' }),
    ),
    annotationsLink: Type.Optional(
      Type.String({ description: 'The link to get the annotations for this layer.' }),
    ),
    contentVersion: Type.Optional(
      Type.String({ description: 'The content version this resource is for.' }),
    ),
    dataCount: Type.Optional(
      Type.Integer({ description: 'The number of data items for this layer.' }),
    ),
    id: Type.Optional(Type.String({ description: 'Unique id of this layer summary.' })),
    kind: Type.Optional(Type.String({ description: 'Resource Type' })),
    layerId: Type.Optional(Type.String({ description: 'The layer id for this summary.' })),
    selfLink: Type.Optional(Type.String({ description: 'URL to this resource.' })),
    updated: Type.Optional(
      Type.String({
        description:
          'Timestamp for the last time an item in this layer was updated. (RFC 3339 UTC date-time format).',
      }),
    ),
    volumeAnnotationsVersion: Type.Optional(
      Type.String({
        description:
          "The current version of this layer's volume annotations. Note that this version applies only to the data in the books.layers.volumeAnnotations.* responses. The actual annotation data is versioned separately.",
      }),
    ),
    volumeId: Type.Optional(Type.String({ description: 'The volume id this resource is for.' })),
  },
  { ref: 'Layersummary' },
)

export type Layersummary = Static<typeof LayersummarySchema>

export const LayersummariesSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(LayersummarySchema, { description: 'A list of layer summary items.' }),
    ),
    kind: Type.Optional(Type.String({ description: 'Resource type.' })),
    totalItems: Type.Optional(
      Type.Integer({ description: 'The total number of layer summaries found.' }),
    ),
  },
  { ref: 'Layersummaries' },
)

export type Layersummaries = Static<typeof LayersummariesSchema>

export const MetadataSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(
        Type.Object({
          download_url: Type.Optional(Type.String()),
          encrypted_key: Type.Optional(Type.String()),
          language: Type.Optional(Type.String()),
          size: Type.Optional(Type.String()),
          version: Type.Optional(Type.String()),
        }),
        { description: 'A list of offline dictionary metadata.' },
      ),
    ),
    kind: Type.Optional(Type.String({ description: 'Resource type.' })),
  },
  { ref: 'Metadata' },
)

export type Metadata = Static<typeof MetadataSchema>

export const NotificationSchema = Type.Object(
  {
    body: Type.Optional(Type.String()),
    crmExperimentIds: Type.Optional(
      Type.Array(Type.String(), { description: 'The list of crm experiment ids.' }),
    ),
    doc_id: Type.Optional(Type.String()),
    doc_type: Type.Optional(Type.String()),
    dont_show_notification: Type.Optional(Type.Boolean()),
    iconUrl: Type.Optional(Type.String()),
    is_document_mature: Type.Optional(Type.Boolean()),
    kind: Type.Optional(Type.String({ description: 'Resource type.' })),
    notificationGroup: Type.Optional(Type.String()),
    notification_type: Type.Optional(Type.String()),
    pcampaign_id: Type.Optional(Type.String()),
    reason: Type.Optional(Type.String()),
    show_notification_settings_action: Type.Optional(Type.Boolean()),
    targetUrl: Type.Optional(Type.String()),
    timeToExpireMs: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
  },
  { ref: 'Notification' },
)

export type Notification = Static<typeof NotificationSchema>

export const OffersSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(
        Type.Object({
          artUrl: Type.Optional(Type.String()),
          gservicesKey: Type.Optional(Type.String()),
          id: Type.Optional(Type.String()),
          items: Type.Optional(
            Type.Array(
              Type.Object({
                author: Type.Optional(Type.String()),
                canonicalVolumeLink: Type.Optional(Type.String()),
                coverUrl: Type.Optional(Type.String()),
                description: Type.Optional(Type.String()),
                title: Type.Optional(Type.String()),
                volumeId: Type.Optional(Type.String()),
              }),
            ),
          ),
        }),
        { description: 'A list of offers.' },
      ),
    ),
    kind: Type.Optional(Type.String({ description: 'Resource type.' })),
  },
  { ref: 'Offers' },
)

export type Offers = Static<typeof OffersSchema>

export const RequestAccessDataSchema = Type.Object(
  {
    concurrentAccess: Type.Optional(ConcurrentAccessRestrictionSchema),
    downloadAccess: Type.Optional(DownloadAccessRestrictionSchema),
    kind: Type.Optional(Type.String({ description: 'Resource type.' })),
  },
  { ref: 'RequestAccessData' },
)

export type RequestAccessData = Static<typeof RequestAccessDataSchema>

export const SeriesSchema = Type.Object(
  {
    kind: Type.Optional(Type.String({ description: 'Resource type.' })),
    series: Type.Optional(
      Type.Array(
        Type.Object({
          bannerImageUrl: Type.Optional(Type.String()),
          eligibleForSubscription: Type.Optional(Type.Boolean()),
          imageUrl: Type.Optional(Type.String()),
          isComplete: Type.Optional(Type.Boolean()),
          seriesFormatType: Type.Optional(Type.String()),
          seriesId: Type.Optional(Type.String()),
          seriesSubscriptionReleaseInfo: Type.Optional(
            Type.Object({
              cancelTime: Type.Optional(Type.String()),
              currentReleaseInfo: Type.Optional(
                Type.Object({
                  amountInMicros: Type.Optional(Type.Number()),
                  currencyCode: Type.Optional(Type.String()),
                  releaseNumber: Type.Optional(Type.String()),
                  releaseTime: Type.Optional(Type.String()),
                }),
              ),
              nextReleaseInfo: Type.Optional(
                Type.Object({
                  amountInMicros: Type.Optional(Type.Number()),
                  currencyCode: Type.Optional(Type.String()),
                  releaseNumber: Type.Optional(Type.String()),
                  releaseTime: Type.Optional(Type.String()),
                }),
              ),
              seriesSubscriptionType: Type.Optional(Type.String()),
            }),
          ),
          seriesType: Type.Optional(Type.String()),
          subscriptionId: Type.Optional(Type.String()),
          title: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'Series' },
)

export type Series = Static<typeof SeriesSchema>

export const SeriesmembershipSchema = Type.Object(
  {
    kind: Type.Optional(Type.String({ description: 'Resorce type.' })),
    member: Type.Optional(Type.Array(VolumeSchema)),
    nextPageToken: Type.Optional(Type.String()),
  },
  { ref: 'Seriesmembership' },
)

export type Seriesmembership = Static<typeof SeriesmembershipSchema>

export const UsersettingsSchema = Type.Object(
  {
    kind: Type.Optional(Type.String({ description: 'Resource type.' })),
    notesExport: Type.Optional(
      Type.Object(
        { folderName: Type.Optional(Type.String()), isEnabled: Type.Optional(Type.Boolean()) },
        { description: 'User settings in sub-objects, each for different purposes.' },
      ),
    ),
    notification: Type.Optional(
      Type.Object({
        matchMyInterests: Type.Optional(Type.Object({ opted_state: Type.Optional(Type.String()) })),
        moreFromAuthors: Type.Optional(Type.Object({ opted_state: Type.Optional(Type.String()) })),
        moreFromSeries: Type.Optional(Type.Object({ opted_state: Type.Optional(Type.String()) })),
        priceDrop: Type.Optional(Type.Object({ opted_state: Type.Optional(Type.String()) })),
        rewardExpirations: Type.Optional(
          Type.Object({ opted_state: Type.Optional(Type.String()) }),
        ),
      }),
    ),
  },
  { ref: 'Usersettings' },
)

export type Usersettings = Static<typeof UsersettingsSchema>

export const Volume2Schema = Type.Object(
  {
    items: Type.Optional(Type.Array(VolumeSchema, { description: 'A list of volumes.' })),
    kind: Type.Optional(Type.String({ description: 'Resource type.' })),
    nextPageToken: Type.Optional(Type.String()),
  },
  { ref: 'Volume2' },
)

export type Volume2 = Static<typeof Volume2Schema>

export const VolumeannotationSchema = Type.Object(
  {
    annotationDataId: Type.Optional(
      Type.String({ description: 'The annotation data id for this volume annotation.' }),
    ),
    annotationDataLink: Type.Optional(
      Type.String({ description: 'Link to get data for this annotation.' }),
    ),
    annotationType: Type.Optional(Type.String({ description: 'The type of annotation this is.' })),
    contentRanges: Type.Optional(
      Type.Object(
        {
          cfiRange: Type.Optional(BooksAnnotationsRangeSchema),
          contentVersion: Type.Optional(
            Type.String({ description: 'Content version applicable to ranges below.' }),
          ),
          gbImageRange: Type.Optional(BooksAnnotationsRangeSchema),
          gbTextRange: Type.Optional(BooksAnnotationsRangeSchema),
        },
        { description: 'The content ranges to identify the selected text.' },
      ),
    ),
    data: Type.Optional(Type.String({ description: 'Data for this annotation.' })),
    deleted: Type.Optional(
      Type.Boolean({ description: 'Indicates that this annotation is deleted.' }),
    ),
    id: Type.Optional(Type.String({ description: 'Unique id of this volume annotation.' })),
    kind: Type.Optional(Type.String({ description: 'Resource Type' })),
    layerId: Type.Optional(Type.String({ description: 'The Layer this annotation is for.' })),
    pageIds: Type.Optional(
      Type.Array(Type.String(), { description: 'Pages the annotation spans.' }),
    ),
    selectedText: Type.Optional(Type.String({ description: 'Excerpt from the volume.' })),
    selfLink: Type.Optional(Type.String({ description: 'URL to this resource.' })),
    updated: Type.Optional(
      Type.String({
        description:
          'Timestamp for the last time this anntoation was updated. (RFC 3339 UTC date-time format).',
      }),
    ),
    volumeId: Type.Optional(Type.String({ description: 'The Volume this annotation is for.' })),
  },
  { ref: 'Volumeannotation' },
)

export type Volumeannotation = Static<typeof VolumeannotationSchema>

export const VolumeannotationsSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(VolumeannotationSchema, { description: 'A list of volume annotations.' }),
    ),
    kind: Type.Optional(Type.String({ description: 'Resource type' })),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to pass in for pagination for the next page. This will not be present if this request does not have more results.',
      }),
    ),
    totalItems: Type.Optional(
      Type.Integer({ description: 'The total number of volume annotations found.' }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          "The version string for all of the volume annotations in this layer (not just the ones in this response). Note: the version string doesn't apply to the annotation data, just the information in this response (e.g. the location of annotations in the book).",
      }),
    ),
  },
  { ref: 'Volumeannotations' },
)

export type Volumeannotations = Static<typeof VolumeannotationsSchema>

export const VolumesSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(VolumeSchema, { description: 'A list of volumes.' })),
    kind: Type.Optional(Type.String({ description: 'Resource type.' })),
    totalItems: Type.Optional(
      Type.Integer({
        description:
          'Total number of volumes found. This might be greater than the number of volumes returned in this response if results have been paginated.',
      }),
    ),
  },
  { ref: 'Volumes' },
)

export type Volumes = Static<typeof VolumesSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
