import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const BooksAnnotationsRangeSchema = v.pipe(
  v.partial(
    v.object({
      endOffset: v.pipe(v.string(), v.description('The offset from the ending position.')),
      endPosition: v.pipe(v.string(), v.description('The ending position for the range.')),
      startOffset: v.pipe(v.string(), v.description('The offset from the starting position.')),
      startPosition: v.pipe(v.string(), v.description('The starting position for the range.')),
    }),
  ),
  v.metadata({ ref: 'BooksAnnotationsRange' }),
)

export type BooksAnnotationsRange = v.InferOutput<typeof BooksAnnotationsRangeSchema>

export const AnnotationSchema = v.pipe(
  v.partial(
    v.object({
      afterSelectedText: v.pipe(
        v.string(),
        v.description(
          'Anchor text after excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
        ),
      ),
      beforeSelectedText: v.pipe(
        v.string(),
        v.description(
          'Anchor text before excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
        ),
      ),
      clientVersionRanges: v.pipe(
        v.partial(
          v.object({
            cfiRange: v.pipe(
              BooksAnnotationsRangeSchema,
              v.description('Range in CFI format for this annotation sent by client.'),
            ),
            contentVersion: v.pipe(
              v.string(),
              v.description('Content version the client sent in.'),
            ),
            gbImageRange: v.pipe(
              BooksAnnotationsRangeSchema,
              v.description('Range in GB image format for this annotation sent by client.'),
            ),
            gbTextRange: v.pipe(
              BooksAnnotationsRangeSchema,
              v.description('Range in GB text format for this annotation sent by client.'),
            ),
            imageCfiRange: v.pipe(
              BooksAnnotationsRangeSchema,
              v.description('Range in image CFI format for this annotation sent by client.'),
            ),
          }),
        ),
        v.description('Selection ranges sent from the client.'),
      ),
      created: v.pipe(
        v.string(),
        v.description('Timestamp for the created time of this annotation.'),
      ),
      currentVersionRanges: v.pipe(
        v.partial(
          v.object({
            cfiRange: v.pipe(
              BooksAnnotationsRangeSchema,
              v.description('Range in CFI format for this annotation for version above.'),
            ),
            contentVersion: v.pipe(
              v.string(),
              v.description('Content version applicable to ranges below.'),
            ),
            gbImageRange: v.pipe(
              BooksAnnotationsRangeSchema,
              v.description('Range in GB image format for this annotation for version above.'),
            ),
            gbTextRange: v.pipe(
              BooksAnnotationsRangeSchema,
              v.description('Range in GB text format for this annotation for version above.'),
            ),
            imageCfiRange: v.pipe(
              BooksAnnotationsRangeSchema,
              v.description('Range in image CFI format for this annotation for version above.'),
            ),
          }),
        ),
        v.description('Selection ranges for the most recent content version.'),
      ),
      data: v.pipe(v.string(), v.description('User-created data for this annotation.')),
      deleted: v.pipe(v.boolean(), v.description('Indicates that this annotation is deleted.')),
      highlightStyle: v.pipe(v.string(), v.description('The highlight style for this annotation.')),
      id: v.pipe(v.string(), v.description('Id of this annotation, in the form of a GUID.')),
      kind: v.pipe(v.string(), v.description('Resource type.')),
      layerId: v.pipe(v.string(), v.description('The layer this annotation is for.')),
      layerSummary: v.partial(
        v.object({
          allowedCharacterCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Maximum allowed characters on this layer, especially for the "copy" layer.',
            ),
          ),
          limitType: v.pipe(
            v.string(),
            v.description(
              'Type of limitation on this layer. "limited" or "unlimited" for the "copy" layer.',
            ),
          ),
          remainingCharacterCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Remaining allowed characters on this layer, especially for the "copy" layer.',
            ),
          ),
        }),
      ),
      pageIds: v.pipe(v.array(v.string()), v.description('Pages that this annotation spans.')),
      selectedText: v.pipe(v.string(), v.description('Excerpt from the volume.')),
      selfLink: v.pipe(v.string(), v.description('URL to this resource.')),
      updated: v.pipe(
        v.string(),
        v.description('Timestamp for the last time this annotation was modified.'),
      ),
      volumeId: v.pipe(v.string(), v.description('The volume that this annotation belongs to.')),
    }),
  ),
  v.metadata({ ref: 'Annotation' }),
)

export type Annotation = v.InferOutput<typeof AnnotationSchema>

export const AnnotationsSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(v.array(AnnotationSchema), v.description('A list of annotations.')),
      kind: v.pipe(v.string(), v.description('Resource type.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to pass in for pagination for the next page. This will not be present if this request does not have more results.',
        ),
      ),
      totalItems: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Total number of annotations found. This may be greater than the number of notes returned in this response if results have been paginated.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Annotations' }),
)

export type Annotations = v.InferOutput<typeof AnnotationsSchema>

export const AnnotationsSummarySchema = v.pipe(
  v.partial(
    v.object({
      kind: v.string(),
      layers: v.array(
        v.partial(
          v.object({
            allowedCharacterCount: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            layerId: v.string(),
            limitType: v.string(),
            remainingCharacterCount: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            updated: v.string(),
          }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'AnnotationsSummary' }),
)

export type AnnotationsSummary = v.InferOutput<typeof AnnotationsSummarySchema>

export const GeolayerdataSchema = v.pipe(
  v.partial(
    v.object({
      common: v.partial(
        v.object({
          lang: v.pipe(
            v.string(),
            v.description('The language of the information url and description.'),
          ),
          previewImageUrl: v.pipe(
            v.string(),
            v.description('The URL for the preview image information.'),
          ),
          snippet: v.pipe(v.string(), v.description('The description for this location.')),
          snippetUrl: v.pipe(
            v.string(),
            v.description('The URL for information for this location. Ex: wikipedia link.'),
          ),
          title: v.pipe(
            v.string(),
            v.description(
              'The display title and localized canonical name to use when searching for this entity on Google search.',
            ),
          ),
        }),
      ),
      geo: v.partial(
        v.object({
          boundary: v.pipe(
            v.array(v.string()),
            v.description(
              'The boundary of the location as a set of loops containing pairs of latitude, longitude coordinates.',
            ),
          ),
          cachePolicy: v.pipe(
            v.string(),
            v.description(
              'The cache policy active for this data. EX: UNRESTRICTED, RESTRICTED, NEVER',
            ),
          ),
          countryCode: v.pipe(v.string(), v.description('The country code of the location.')),
          latitude: v.pipe(v.number(), v.description('The latitude of the location.')),
          longitude: v.pipe(v.number(), v.description('The longitude of the location.')),
          mapType: v.pipe(
            v.string(),
            v.description(
              'The type of map that should be used for this location. EX: HYBRID, ROADMAP, SATELLITE, TERRAIN',
            ),
          ),
          viewport: v.pipe(
            v.partial(
              v.object({
                hi: v.partial(v.object({ latitude: v.number(), longitude: v.number() })),
                lo: v.partial(v.object({ latitude: v.number(), longitude: v.number() })),
              }),
            ),
            v.description(
              'The viewport for showing this location. This is a latitude, longitude rectangle.',
            ),
          ),
          zoom: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The Zoom level to use for the map. Zoom levels between 0 (the lowest zoom level, in which the entire world can be seen on one map) to 21+ (down to individual buildings). See: https: //developers.google.com/maps/documentation/staticmaps/#Zoomlevels',
            ),
          ),
        }),
      ),
      kind: v.string(),
    }),
  ),
  v.metadata({ ref: 'Geolayerdata' }),
)

export type Geolayerdata = v.InferOutput<typeof GeolayerdataSchema>

export const GeoAnnotationdataSchema = v.pipe(
  v.partial(
    v.object({
      annotationType: v.pipe(v.string(), v.description('The type of annotation this data is for.')),
      data: v.pipe(
        GeolayerdataSchema,
        v.description(
          "JSON encoded data for this geo annotation data. Emitted with name 'data' in JSON output. Either this or dict_data will be populated.",
        ),
      ),
      encodedData: v.pipe(
        v.string(),
        v.description('Base64 encoded data for this annotation data.'),
      ),
      id: v.pipe(v.string(), v.description('Unique id for this annotation data.')),
      kind: v.pipe(v.string(), v.description('Resource Type')),
      layerId: v.pipe(v.string(), v.description('The Layer id for this data. *')),
      selfLink: v.pipe(v.string(), v.description('URL for this resource. *')),
      updated: v.pipe(
        v.string(),
        v.description(
          'Timestamp for the last time this data was updated. (RFC 3339 UTC date-time format).',
        ),
      ),
      volumeId: v.pipe(v.string(), v.description('The volume id for this data. *')),
    }),
  ),
  v.metadata({ ref: 'GeoAnnotationdata' }),
)

export type GeoAnnotationdata = v.InferOutput<typeof GeoAnnotationdataSchema>

export const AnnotationsdataSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(v.array(GeoAnnotationdataSchema), v.description('A list of Annotation Data.')),
      kind: v.pipe(v.string(), v.description('Resource type')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to pass in for pagination for the next page. This will not be present if this request does not have more results.',
        ),
      ),
      totalItems: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of volume annotations found.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Annotationsdata' }),
)

export type Annotationsdata = v.InferOutput<typeof AnnotationsdataSchema>

export const BooksCloudloadingResourceSchema = v.pipe(
  v.partial(
    v.object({
      author: v.string(),
      processingState: v.string(),
      title: v.string(),
      volumeId: v.string(),
    }),
  ),
  v.metadata({ ref: 'BooksCloudloadingResource' }),
)

export type BooksCloudloadingResource = v.InferOutput<typeof BooksCloudloadingResourceSchema>

export const BooksVolumesRecommendedRateResponseSchema = v.pipe(
  v.partial(v.object({ consistency_token: v.string() })),
  v.metadata({ ref: 'BooksVolumesRecommendedRateResponse' }),
)

export type BooksVolumesRecommendedRateResponse = v.InferOutput<
  typeof BooksVolumesRecommendedRateResponseSchema
>

export const BookshelfSchema = v.pipe(
  v.partial(
    v.object({
      access: v.pipe(v.string(), v.description('Whether this bookshelf is PUBLIC or PRIVATE.')),
      created: v.pipe(
        v.string(),
        v.description(
          'Created time for this bookshelf (formatted UTC timestamp with millisecond resolution).',
        ),
      ),
      description: v.pipe(v.string(), v.description('Description of this bookshelf.')),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Id of this bookshelf, only unique by user.'),
      ),
      kind: v.pipe(v.string(), v.description('Resource type for bookshelf metadata.')),
      selfLink: v.pipe(v.string(), v.description('URL to this resource.')),
      title: v.pipe(v.string(), v.description('Title of this bookshelf.')),
      updated: v.pipe(
        v.string(),
        v.description(
          'Last modified time of this bookshelf (formatted UTC timestamp with millisecond resolution).',
        ),
      ),
      volumeCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of volumes in this bookshelf.'),
      ),
      volumesLastUpdated: v.pipe(
        v.string(),
        v.description(
          'Last time a volume was added or removed from this bookshelf (formatted UTC timestamp with millisecond resolution).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Bookshelf' }),
)

export type Bookshelf = v.InferOutput<typeof BookshelfSchema>

export const BookshelvesSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(v.array(BookshelfSchema), v.description('A list of bookshelves.')),
      kind: v.pipe(v.string(), v.description('Resource type.')),
    }),
  ),
  v.metadata({ ref: 'Bookshelves' }),
)

export type Bookshelves = v.InferOutput<typeof BookshelvesSchema>

export const CategorySchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(
          v.partial(v.object({ badgeUrl: v.string(), categoryId: v.string(), name: v.string() })),
        ),
        v.description('A list of onboarding categories.'),
      ),
      kind: v.pipe(v.string(), v.description('Resource type.')),
    }),
  ),
  v.metadata({ ref: 'Category' }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const ConcurrentAccessRestrictionSchema = v.pipe(
  v.partial(
    v.object({
      deviceAllowed: v.pipe(
        v.boolean(),
        v.description('Whether access is granted for this (user, device, volume).'),
      ),
      kind: v.pipe(v.string(), v.description('Resource type.')),
      maxConcurrentDevices: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The maximum number of concurrent access licenses for this volume.'),
      ),
      message: v.pipe(v.string(), v.description('Error/warning message.')),
      nonce: v.pipe(
        v.string(),
        v.description('Client nonce for verification. Download access and client-validation only.'),
      ),
      reasonCode: v.pipe(v.string(), v.description('Error/warning reason code.')),
      restricted: v.pipe(
        v.boolean(),
        v.description('Whether this volume has any concurrent access restrictions.'),
      ),
      signature: v.pipe(v.string(), v.description('Response signature.')),
      source: v.pipe(
        v.string(),
        v.description(
          'Client app identifier for verification. Download access and client-validation only.',
        ),
      ),
      timeWindowSeconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Time in seconds for license auto-expiration.'),
      ),
      volumeId: v.pipe(
        v.string(),
        v.description('Identifies the volume for which this entry applies.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ConcurrentAccessRestriction' }),
)

export type ConcurrentAccessRestriction = v.InferOutput<typeof ConcurrentAccessRestrictionSchema>

export const DictlayerdataSchema = v.pipe(
  v.partial(
    v.object({
      common: v.partial(
        v.object({
          title: v.pipe(
            v.string(),
            v.description(
              'The display title and localized canonical name to use when searching for this entity on Google search.',
            ),
          ),
        }),
      ),
      dict: v.partial(
        v.object({
          source: v.pipe(
            v.partial(v.object({ attribution: v.string(), url: v.string() })),
            v.description('The source, url and attribution for this dictionary data.'),
          ),
          words: v.array(
            v.partial(
              v.object({
                derivatives: v.array(
                  v.partial(
                    v.object({
                      source: v.partial(v.object({ attribution: v.string(), url: v.string() })),
                      text: v.string(),
                    }),
                  ),
                ),
                examples: v.array(
                  v.partial(
                    v.object({
                      source: v.partial(v.object({ attribution: v.string(), url: v.string() })),
                      text: v.string(),
                    }),
                  ),
                ),
                senses: v.array(
                  v.partial(
                    v.object({
                      conjugations: v.array(
                        v.partial(v.object({ type: v.string(), value: v.string() })),
                      ),
                      definitions: v.array(
                        v.partial(
                          v.object({
                            definition: v.string(),
                            examples: v.array(
                              v.partial(
                                v.object({
                                  source: v.partial(
                                    v.object({ attribution: v.string(), url: v.string() }),
                                  ),
                                  text: v.string(),
                                }),
                              ),
                            ),
                          }),
                        ),
                      ),
                      partOfSpeech: v.string(),
                      pronunciation: v.string(),
                      pronunciationUrl: v.string(),
                      source: v.partial(v.object({ attribution: v.string(), url: v.string() })),
                      syllabification: v.string(),
                      synonyms: v.array(
                        v.partial(
                          v.object({
                            source: v.partial(
                              v.object({ attribution: v.string(), url: v.string() }),
                            ),
                            text: v.string(),
                          }),
                        ),
                      ),
                    }),
                  ),
                ),
                source: v.pipe(
                  v.partial(v.object({ attribution: v.string(), url: v.string() })),
                  v.description(
                    'The words with different meanings but not related words, e.g. "go" (game) and "go" (verb).',
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
      kind: v.string(),
    }),
  ),
  v.metadata({ ref: 'Dictlayerdata' }),
)

export type Dictlayerdata = v.InferOutput<typeof DictlayerdataSchema>

export const DictionaryAnnotationdataSchema = v.pipe(
  v.partial(
    v.object({
      annotationType: v.pipe(v.string(), v.description('The type of annotation this data is for.')),
      data: v.pipe(
        DictlayerdataSchema,
        v.description(
          "JSON encoded data for this dictionary annotation data. Emitted with name 'data' in JSON output. Either this or geo_data will be populated.",
        ),
      ),
      encodedData: v.pipe(
        v.string(),
        v.description('Base64 encoded data for this annotation data.'),
      ),
      id: v.pipe(v.string(), v.description('Unique id for this annotation data.')),
      kind: v.pipe(v.string(), v.description('Resource Type')),
      layerId: v.pipe(v.string(), v.description('The Layer id for this data. *')),
      selfLink: v.pipe(v.string(), v.description('URL for this resource. *')),
      updated: v.pipe(
        v.string(),
        v.description(
          'Timestamp for the last time this data was updated. (RFC 3339 UTC date-time format).',
        ),
      ),
      volumeId: v.pipe(v.string(), v.description('The volume id for this data. *')),
    }),
  ),
  v.metadata({ ref: 'DictionaryAnnotationdata' }),
)

export type DictionaryAnnotationdata = v.InferOutput<typeof DictionaryAnnotationdataSchema>

export const DownloadAccessRestrictionSchema = v.pipe(
  v.partial(
    v.object({
      deviceAllowed: v.pipe(
        v.boolean(),
        v.description('If restricted, whether access is granted for this (user, device, volume).'),
      ),
      downloadsAcquired: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'If restricted, the number of content download licenses already acquired (including the requesting client, if licensed).',
        ),
      ),
      justAcquired: v.pipe(
        v.boolean(),
        v.description('If deviceAllowed, whether access was just acquired with this request.'),
      ),
      kind: v.pipe(v.string(), v.description('Resource type.')),
      maxDownloadDevices: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'If restricted, the maximum number of content download licenses for this volume.',
        ),
      ),
      message: v.pipe(v.string(), v.description('Error/warning message.')),
      nonce: v.pipe(
        v.string(),
        v.description('Client nonce for verification. Download access and client-validation only.'),
      ),
      reasonCode: v.pipe(
        v.string(),
        v.description(
          'Error/warning reason code. Additional codes may be added in the future. 0 OK 100 ACCESS_DENIED_PUBLISHER_LIMIT 101 ACCESS_DENIED_LIMIT 200 WARNING_USED_LAST_ACCESS',
        ),
      ),
      restricted: v.pipe(
        v.boolean(),
        v.description('Whether this volume has any download access restrictions.'),
      ),
      signature: v.pipe(v.string(), v.description('Response signature.')),
      source: v.pipe(
        v.string(),
        v.description(
          'Client app identifier for verification. Download access and client-validation only.',
        ),
      ),
      volumeId: v.pipe(
        v.string(),
        v.description('Identifies the volume for which this entry applies.'),
      ),
    }),
  ),
  v.metadata({ ref: 'DownloadAccessRestriction' }),
)

export type DownloadAccessRestriction = v.InferOutput<typeof DownloadAccessRestrictionSchema>

export const ReadingPositionSchema = v.pipe(
  v.partial(
    v.object({
      epubCfiPosition: v.pipe(v.string(), v.description('Position in an EPUB as a CFI.')),
      gbImagePosition: v.pipe(
        v.string(),
        v.description('Position in a volume for image-based content.'),
      ),
      gbTextPosition: v.pipe(
        v.string(),
        v.description('Position in a volume for text-based content.'),
      ),
      kind: v.pipe(v.string(), v.description('Resource type for a reading position.')),
      pdfPosition: v.pipe(v.string(), v.description('Position in a PDF file.')),
      updated: v.pipe(
        v.string(),
        v.description(
          'Timestamp when this reading position was last updated (formatted UTC timestamp with millisecond resolution).',
        ),
      ),
      volumeId: v.pipe(
        v.string(),
        v.description('Volume id associated with this reading position.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ReadingPosition' }),
)

export type ReadingPosition = v.InferOutput<typeof ReadingPositionSchema>

export const ReviewSchema = v.pipe(
  v.partial(
    v.object({
      author: v.pipe(
        v.partial(
          v.object({ displayName: v.pipe(v.string(), v.description('Name of this person.')) }),
        ),
        v.description('Author of this review.'),
      ),
      content: v.pipe(v.string(), v.description('Review text.')),
      date: v.pipe(v.string(), v.description('Date of this review.')),
      fullTextUrl: v.pipe(
        v.string(),
        v.description('URL for the full review text, for reviews gathered from the web.'),
      ),
      kind: v.pipe(v.string(), v.description('Resource type for a review.')),
      rating: v.pipe(
        v.string(),
        v.description(
          'Star rating for this review. Possible values are ONE, TWO, THREE, FOUR, FIVE or NOT_RATED.',
        ),
      ),
      source: v.pipe(
        v.partial(
          v.object({
            description: v.pipe(v.string(), v.description('Name of the source.')),
            extraDescription: v.pipe(
              v.string(),
              v.description('Extra text about the source of the review.'),
            ),
            url: v.pipe(v.string(), v.description('URL of the source of the review.')),
          }),
        ),
        v.description(
          'Information regarding the source of this review, when the review is not from a Google Books user.',
        ),
      ),
      title: v.pipe(v.string(), v.description('Title for this review.')),
      type: v.pipe(
        v.string(),
        v.description(
          'Source type for this review. Possible values are EDITORIAL, WEB_USER or GOOGLE_USER.',
        ),
      ),
      volumeId: v.pipe(v.string(), v.description('Volume that this review is for.')),
    }),
  ),
  v.metadata({ ref: 'Review' }),
)

export type Review = v.InferOutput<typeof ReviewSchema>

export const VolumeseriesinfoSchema = v.pipe(
  v.partial(
    v.object({
      bookDisplayNumber: v.pipe(
        v.string(),
        v.description(
          'The display number string. This should be used only for display purposes and the actual sequence should be inferred from the below orderNumber.',
        ),
      ),
      kind: v.pipe(v.string(), v.description('Resource type.')),
      shortSeriesBookTitle: v.pipe(
        v.string(),
        v.description('Short book title in the context of the series.'),
      ),
      volumeSeries: v.array(
        v.partial(
          v.object({
            issue: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    issueDisplayNumber: v.string(),
                    issueOrderNumber: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
              v.description('List of issues. Applicable only for Collection Edition and Omnibus.'),
            ),
            orderNumber: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The book order number in the series.'),
            ),
            seriesBookType: v.pipe(
              v.string(),
              v.description(
                'The book type in the context of series. Examples - Single Issue, Collection Edition, etc.',
              ),
            ),
            seriesId: v.pipe(v.string(), v.description('The series id.')),
          }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Volumeseriesinfo' }),
)

export type Volumeseriesinfo = v.InferOutput<typeof VolumeseriesinfoSchema>

export const VolumeSchema = v.pipe(
  v.partial(
    v.object({
      accessInfo: v.pipe(
        v.partial(
          v.object({
            accessViewStatus: v.pipe(
              v.string(),
              v.description(
                'Combines the access and viewability of this volume into a single status field for this user. Values can be FULL_PURCHASED, FULL_PUBLIC_DOMAIN, SAMPLE or NONE. (In LITE projection.)',
              ),
            ),
            country: v.pipe(
              v.string(),
              v.description(
                'The two-letter ISO_3166-1 country code for which this access information is valid. (In LITE projection.)',
              ),
            ),
            downloadAccess: v.pipe(
              DownloadAccessRestrictionSchema,
              v.description("Information about a volume's download license access restrictions."),
            ),
            driveImportedContentLink: v.pipe(
              v.string(),
              v.description(
                'URL to the Google Drive viewer if this volume is uploaded by the user by selecting the file from Google Drive.',
              ),
            ),
            embeddable: v.pipe(
              v.boolean(),
              v.description(
                'Whether this volume can be embedded in a viewport using the Embedded Viewer API.',
              ),
            ),
            epub: v.pipe(
              v.partial(
                v.object({
                  acsTokenLink: v.pipe(
                    v.string(),
                    v.description(
                      'URL to retrieve ACS token for epub download. (In LITE projection.)',
                    ),
                  ),
                  downloadLink: v.pipe(
                    v.string(),
                    v.description('URL to download epub. (In LITE projection.)'),
                  ),
                  isAvailable: v.pipe(
                    v.boolean(),
                    v.description(
                      'Is a flowing text epub available either as public domain or for purchase. (In LITE projection.)',
                    ),
                  ),
                }),
              ),
              v.description('Information about epub content. (In LITE projection.)'),
            ),
            explicitOfflineLicenseManagement: v.pipe(
              v.boolean(),
              v.description(
                'Whether this volume requires that the client explicitly request offline download license rather than have it done automatically when loading the content, if the client supports it.',
              ),
            ),
            pdf: v.pipe(
              v.partial(
                v.object({
                  acsTokenLink: v.pipe(
                    v.string(),
                    v.description(
                      'URL to retrieve ACS token for pdf download. (In LITE projection.)',
                    ),
                  ),
                  downloadLink: v.pipe(
                    v.string(),
                    v.description('URL to download pdf. (In LITE projection.)'),
                  ),
                  isAvailable: v.pipe(
                    v.boolean(),
                    v.description(
                      'Is a scanned image pdf available either as public domain or for purchase. (In LITE projection.)',
                    ),
                  ),
                }),
              ),
              v.description('Information about pdf content. (In LITE projection.)'),
            ),
            publicDomain: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not this book is public domain in the country listed above.',
              ),
            ),
            quoteSharingAllowed: v.pipe(
              v.boolean(),
              v.description('Whether quote sharing is allowed for this volume.'),
            ),
            textToSpeechPermission: v.pipe(
              v.string(),
              v.description(
                'Whether text-to-speech is permitted for this volume. Values can be ALLOWED, ALLOWED_FOR_ACCESSIBILITY, or NOT_ALLOWED.',
              ),
            ),
            viewOrderUrl: v.pipe(
              v.string(),
              v.description(
                'For ordered but not yet processed orders, we give a URL that can be used to go to the appropriate Google Wallet page.',
              ),
            ),
            viewability: v.pipe(
              v.string(),
              v.description(
                'The read access of a volume. Possible values are PARTIAL, ALL_PAGES, NO_PAGES or UNKNOWN. This value depends on the country listed above. A value of PARTIAL means that the publisher has allowed some portion of the volume to be viewed publicly, without purchase. This can apply to eBooks as well as non-eBooks. Public domain books will always have a value of ALL_PAGES.',
              ),
            ),
            webReaderLink: v.pipe(
              v.string(),
              v.description(
                'URL to read this volume on the Google Books site. Link will not allow users to read non-viewable volumes.',
              ),
            ),
          }),
        ),
        v.description(
          'Any information about a volume related to reading or obtaining that volume text. This information can depend on country (books may be public domain in one country but not in another, e.g.).',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'Opaque identifier for a specific version of a volume resource. (In LITE projection)',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for a volume. (In LITE projection.)'),
      ),
      kind: v.pipe(v.string(), v.description('Resource type for a volume. (In LITE projection.)')),
      layerInfo: v.pipe(
        v.partial(
          v.object({
            layers: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    layerId: v.pipe(
                      v.string(),
                      v.description('The layer id of this layer (e.g. "geo").'),
                    ),
                    volumeAnnotationsVersion: v.pipe(
                      v.string(),
                      v.description(
                        "The current version of this layer's volume annotations. Note that this version applies only to the data in the books.layers.volumeAnnotations.* responses. The actual annotation data is versioned separately.",
                      ),
                    ),
                  }),
                ),
              ),
              v.description(
                'A layer should appear here if and only if the layer exists for this book.',
              ),
            ),
          }),
        ),
        v.description('What layers exist in this volume and high level information about them.'),
      ),
      recommendedInfo: v.pipe(
        v.partial(
          v.object({
            explanation: v.pipe(
              v.string(),
              v.description('A text explaining why this volume is recommended.'),
            ),
          }),
        ),
        v.description('Recommendation related information for this volume.'),
      ),
      saleInfo: v.pipe(
        v.partial(
          v.object({
            buyLink: v.pipe(
              v.string(),
              v.description(
                'URL to purchase this volume on the Google Books site. (In LITE projection)',
              ),
            ),
            country: v.pipe(
              v.string(),
              v.description(
                'The two-letter ISO_3166-1 country code for which this sale information is valid. (In LITE projection.)',
              ),
            ),
            isEbook: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not this volume is an eBook (can be added to the My eBooks shelf).',
              ),
            ),
            listPrice: v.pipe(
              v.partial(
                v.object({
                  amount: v.pipe(
                    v.number(),
                    v.description('Amount in the currency listed below. (In LITE projection.)'),
                  ),
                  currencyCode: v.pipe(
                    v.string(),
                    v.description('An ISO 4217, three-letter currency code. (In LITE projection.)'),
                  ),
                }),
              ),
              v.description('Suggested retail price. (In LITE projection.)'),
            ),
            offers: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    finskyOfferType: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('The finsky offer type (e.g., PURCHASE=0 RENTAL=3)'),
                    ),
                    giftable: v.pipe(
                      v.boolean(),
                      v.description('Indicates whether the offer is giftable.'),
                    ),
                    listPrice: v.pipe(
                      v.partial(v.object({ amountInMicros: v.number(), currencyCode: v.string() })),
                      v.description('Offer list (=undiscounted) price in Micros.'),
                    ),
                    rentalDuration: v.pipe(
                      v.partial(v.object({ count: v.number(), unit: v.string() })),
                      v.description('The rental duration (for rental offers only).'),
                    ),
                    retailPrice: v.pipe(
                      v.partial(v.object({ amountInMicros: v.number(), currencyCode: v.string() })),
                      v.description('Offer retail (=discounted) price in Micros'),
                    ),
                  }),
                ),
              ),
              v.description('Offers available for this volume (sales and rentals).'),
            ),
            onSaleDate: v.pipe(
              v.string(),
              v.description('The date on which this book is available for sale.'),
            ),
            retailPrice: v.pipe(
              v.partial(
                v.object({
                  amount: v.pipe(
                    v.number(),
                    v.description('Amount in the currency listed below. (In LITE projection.)'),
                  ),
                  currencyCode: v.pipe(
                    v.string(),
                    v.description('An ISO 4217, three-letter currency code. (In LITE projection.)'),
                  ),
                }),
              ),
              v.description(
                'The actual selling price of the book. This is the same as the suggested retail or list price unless there are offers or discounts on this volume. (In LITE projection.)',
              ),
            ),
            saleability: v.pipe(
              v.string(),
              v.description(
                'Whether or not this book is available for sale or offered for free in the Google eBookstore for the country listed above. Possible values are FOR_SALE, FOR_RENTAL_ONLY, FOR_SALE_AND_RENTAL, FREE, NOT_FOR_SALE, or FOR_PREORDER.',
              ),
            ),
          }),
        ),
        v.description(
          'Any information about a volume related to the eBookstore and/or purchaseability. This information can depend on the country where the request originates from (i.e. books may not be for sale in certain countries).',
        ),
      ),
      searchInfo: v.pipe(
        v.partial(
          v.object({
            textSnippet: v.pipe(
              v.string(),
              v.description('A text snippet containing the search query.'),
            ),
          }),
        ),
        v.description('Search result information related to this volume.'),
      ),
      selfLink: v.pipe(v.string(), v.description('URL to this resource. (In LITE projection.)')),
      userInfo: v.pipe(
        v.partial(
          v.object({
            acquiredTime: v.pipe(
              v.string(),
              v.description(
                'Timestamp when this volume was acquired by the user. (RFC 3339 UTC date-time format) Acquiring includes purchase, user upload, receiving family sharing, etc.',
              ),
            ),
            acquisitionType: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('How this volume was acquired.'),
            ),
            copy: v.pipe(
              v.partial(
                v.object({
                  allowedCharacterCount: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  limitType: v.string(),
                  remainingCharacterCount: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  updated: v.string(),
                }),
              ),
              v.description('Copy/Paste accounting information.'),
            ),
            entitlementType: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Whether this volume is purchased, sample, pd download etc.'),
            ),
            familySharing: v.pipe(
              v.partial(
                v.object({
                  familyRole: v.pipe(
                    v.string(),
                    v.description('The role of the user in the family.'),
                  ),
                  isSharingAllowed: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not this volume can be shared with the family by the user. This includes sharing eligibility of both the volume and the user. If the value is true, the user can initiate a family sharing action.',
                    ),
                  ),
                  isSharingDisabledByFop: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether or not sharing this volume is temporarily disabled due to issues with the Family Wallet.',
                    ),
                  ),
                }),
              ),
              v.description('Information on the ability to share with the family.'),
            ),
            isFamilySharedFromUser: v.pipe(
              v.boolean(),
              v.description('Whether or not the user shared this volume with the family.'),
            ),
            isFamilySharedToUser: v.pipe(
              v.boolean(),
              v.description('Whether or not the user received this volume through family sharing.'),
            ),
            isFamilySharingAllowed: v.pipe(
              v.boolean(),
              v.description('Deprecated: Replaced by familySharing.'),
            ),
            isFamilySharingDisabledByFop: v.pipe(
              v.boolean(),
              v.description('Deprecated: Replaced by familySharing.'),
            ),
            isInMyBooks: v.pipe(
              v.boolean(),
              v.description('Whether or not this volume is currently in "my books."'),
            ),
            isPreordered: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not this volume was pre-ordered by the authenticated user making the request. (In LITE projection.)',
              ),
            ),
            isPurchased: v.pipe(
              v.boolean(),
              v.description(
                'Whether or not this volume was purchased by the authenticated user making the request. (In LITE projection.)',
              ),
            ),
            isUploaded: v.pipe(
              v.boolean(),
              v.description('Whether or not this volume was user uploaded.'),
            ),
            readingPosition: v.pipe(
              ReadingPositionSchema,
              v.description(
                "The user's current reading position in the volume, if one is available. (In LITE projection.)",
              ),
            ),
            rentalPeriod: v.pipe(
              v.partial(v.object({ endUtcSec: v.string(), startUtcSec: v.string() })),
              v.description('Period during this book is/was a valid rental.'),
            ),
            rentalState: v.pipe(
              v.string(),
              v.description('Whether this book is an active or an expired rental.'),
            ),
            review: v.pipe(
              ReviewSchema,
              v.description("This user's review of this volume, if one exists."),
            ),
            updated: v.pipe(
              v.string(),
              v.description(
                'Timestamp when this volume was last modified by a user action, such as a reading position update, volume purchase or writing a review. (RFC 3339 UTC date-time format).',
              ),
            ),
            userUploadedVolumeInfo: v.partial(v.object({ processingState: v.string() })),
          }),
        ),
        v.description(
          'User specific information related to this volume. (e.g. page this user last read or whether they purchased this book)',
        ),
      ),
      volumeInfo: v.pipe(
        v.partial(
          v.object({
            allowAnonLogging: v.pipe(
              v.boolean(),
              v.description('Whether anonymous logging should be allowed.'),
            ),
            authors: v.pipe(
              v.array(v.string()),
              v.description(
                'The names of the authors and/or editors for this volume. (In LITE projection)',
              ),
            ),
            averageRating: v.pipe(
              v.number(),
              v.description('The mean review rating for this volume. (min = 1.0, max = 5.0)'),
            ),
            canonicalVolumeLink: v.pipe(
              v.string(),
              v.description('Canonical URL for a volume. (In LITE projection.)'),
            ),
            categories: v.pipe(
              v.array(v.string()),
              v.description('A list of subject categories, such as "Fiction", "Suspense", etc.'),
            ),
            comicsContent: v.pipe(
              v.boolean(),
              v.description('Whether the volume has comics content.'),
            ),
            contentVersion: v.pipe(
              v.string(),
              v.description(
                'An identifier for the version of the volume content (text & images). (In LITE projection)',
              ),
            ),
            description: v.pipe(
              v.string(),
              v.description(
                'A synopsis of the volume. The text of the description is formatted in HTML and includes simple formatting elements, such as b, i, and br tags. (In LITE projection.)',
              ),
            ),
            dimensions: v.pipe(
              v.partial(
                v.object({
                  height: v.pipe(
                    v.string(),
                    v.description('Height or length of this volume (in cm).'),
                  ),
                  thickness: v.pipe(v.string(), v.description('Thickness of this volume (in cm).')),
                  width: v.pipe(v.string(), v.description('Width of this volume (in cm).')),
                }),
              ),
              v.description('Physical dimensions of this volume.'),
            ),
            imageLinks: v.pipe(
              v.partial(
                v.object({
                  extraLarge: v.pipe(
                    v.string(),
                    v.description(
                      'Image link for extra large size (width of ~1280 pixels). (In LITE projection)',
                    ),
                  ),
                  large: v.pipe(
                    v.string(),
                    v.description(
                      'Image link for large size (width of ~800 pixels). (In LITE projection)',
                    ),
                  ),
                  medium: v.pipe(
                    v.string(),
                    v.description(
                      'Image link for medium size (width of ~575 pixels). (In LITE projection)',
                    ),
                  ),
                  small: v.pipe(
                    v.string(),
                    v.description(
                      'Image link for small size (width of ~300 pixels). (In LITE projection)',
                    ),
                  ),
                  smallThumbnail: v.pipe(
                    v.string(),
                    v.description(
                      'Image link for small thumbnail size (width of ~80 pixels). (In LITE projection)',
                    ),
                  ),
                  thumbnail: v.pipe(
                    v.string(),
                    v.description(
                      'Image link for thumbnail size (width of ~128 pixels). (In LITE projection)',
                    ),
                  ),
                }),
              ),
              v.description(
                'A list of image links for all the sizes that are available. (In LITE projection.)',
              ),
            ),
            industryIdentifiers: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    identifier: v.pipe(
                      v.string(),
                      v.description('Industry specific volume identifier.'),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description(
                        'Identifier type. Possible values are ISBN_10, ISBN_13, ISSN and OTHER.',
                      ),
                    ),
                  }),
                ),
              ),
              v.description('Industry standard identifiers for this volume.'),
            ),
            infoLink: v.pipe(
              v.string(),
              v.description(
                'URL to view information about this volume on the Google Books site. (In LITE projection)',
              ),
            ),
            language: v.pipe(
              v.string(),
              v.description(
                "Best language for this volume (based on content). It is the two-letter ISO 639-1 code such as 'fr', 'en', etc.",
              ),
            ),
            mainCategory: v.pipe(
              v.string(),
              v.description(
                'The main category to which this volume belongs. It will be the category from the categories list returned below that has the highest weight.',
              ),
            ),
            maturityRating: v.string(),
            pageCount: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Total number of pages as per publisher metadata.'),
            ),
            panelizationSummary: v.pipe(
              v.partial(
                v.object({
                  containsEpubBubbles: v.boolean(),
                  containsImageBubbles: v.boolean(),
                  epubBubbleVersion: v.string(),
                  imageBubbleVersion: v.string(),
                }),
              ),
              v.description('A top-level summary of the panelization info in this volume.'),
            ),
            previewLink: v.pipe(
              v.string(),
              v.description('URL to preview this volume on the Google Books site.'),
            ),
            printType: v.pipe(
              v.string(),
              v.description(
                'Type of publication of this volume. Possible values are BOOK or MAGAZINE.',
              ),
            ),
            printedPageCount: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Total number of printed pages in generated pdf representation.'),
            ),
            publishedDate: v.pipe(
              v.string(),
              v.description('Date of publication. (In LITE projection.)'),
            ),
            publisher: v.pipe(
              v.string(),
              v.description('Publisher of this volume. (In LITE projection.)'),
            ),
            ratingsCount: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('The number of review ratings for this volume.'),
            ),
            readingModes: v.pipe(
              v.partial(v.object({ image: v.boolean(), text: v.boolean() })),
              v.description('The reading modes available for this volume.'),
            ),
            samplePageCount: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Total number of sample pages as per publisher metadata.'),
            ),
            seriesInfo: VolumeseriesinfoSchema,
            subtitle: v.pipe(v.string(), v.description('Volume subtitle. (In LITE projection.)')),
            title: v.pipe(v.string(), v.description('Volume title. (In LITE projection.)')),
          }),
        ),
        v.description('General volume information.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Volume' }),
)

export type Volume = v.InferOutput<typeof VolumeSchema>

export const DiscoveryclustersSchema = v.pipe(
  v.partial(
    v.object({
      clusters: v.array(
        v.partial(
          v.object({
            banner_with_content_container: v.partial(
              v.object({
                fillColorArgb: v.string(),
                imageUrl: v.string(),
                maskColorArgb: v.string(),
                moreButtonText: v.string(),
                moreButtonUrl: v.string(),
                textColorArgb: v.string(),
              }),
            ),
            subTitle: v.string(),
            title: v.string(),
            totalVolumes: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            uid: v.string(),
            volumes: v.array(VolumeSchema),
          }),
        ),
      ),
      kind: v.pipe(v.string(), v.description('Resorce type.')),
      totalClusters: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  v.metadata({ ref: 'Discoveryclusters' }),
)

export type Discoveryclusters = v.InferOutput<typeof DiscoveryclustersSchema>

export const DownloadAccessesSchema = v.pipe(
  v.partial(
    v.object({
      downloadAccessList: v.pipe(
        v.array(DownloadAccessRestrictionSchema),
        v.description('A list of download access responses.'),
      ),
      kind: v.pipe(v.string(), v.description('Resource type.')),
    }),
  ),
  v.metadata({ ref: 'DownloadAccesses' }),
)

export type DownloadAccesses = v.InferOutput<typeof DownloadAccessesSchema>

export const EmptySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
    ),
  ),
  v.metadata({ ref: 'Empty' }),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const FamilyInfoSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(v.string(), v.description('Resource type.')),
      membership: v.pipe(
        v.partial(
          v.object({
            acquirePermission: v.pipe(
              v.string(),
              v.description('Restrictions on user buying and acquiring content.'),
            ),
            ageGroup: v.pipe(v.string(), v.description('The age group of the user.')),
            allowedMaturityRating: v.pipe(
              v.string(),
              v.description('The maximum allowed maturity rating for the user.'),
            ),
            isInFamily: v.boolean(),
            role: v.pipe(v.string(), v.description('The role of the user in the family.')),
          }),
        ),
        v.description('Family membership info of the user that made the request.'),
      ),
    }),
  ),
  v.metadata({ ref: 'FamilyInfo' }),
)

export type FamilyInfo = v.InferOutput<typeof FamilyInfoSchema>

export const LayersummarySchema = v.pipe(
  v.partial(
    v.object({
      annotationCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of annotations for this layer.'),
      ),
      annotationTypes: v.pipe(
        v.array(v.string()),
        v.description('The list of annotation types contained for this layer.'),
      ),
      annotationsDataLink: v.pipe(
        v.string(),
        v.description('Link to get data for this annotation.'),
      ),
      annotationsLink: v.pipe(
        v.string(),
        v.description('The link to get the annotations for this layer.'),
      ),
      contentVersion: v.pipe(
        v.string(),
        v.description('The content version this resource is for.'),
      ),
      dataCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of data items for this layer.'),
      ),
      id: v.pipe(v.string(), v.description('Unique id of this layer summary.')),
      kind: v.pipe(v.string(), v.description('Resource Type')),
      layerId: v.pipe(v.string(), v.description('The layer id for this summary.')),
      selfLink: v.pipe(v.string(), v.description('URL to this resource.')),
      updated: v.pipe(
        v.string(),
        v.description(
          'Timestamp for the last time an item in this layer was updated. (RFC 3339 UTC date-time format).',
        ),
      ),
      volumeAnnotationsVersion: v.pipe(
        v.string(),
        v.description(
          "The current version of this layer's volume annotations. Note that this version applies only to the data in the books.layers.volumeAnnotations.* responses. The actual annotation data is versioned separately.",
        ),
      ),
      volumeId: v.pipe(v.string(), v.description('The volume id this resource is for.')),
    }),
  ),
  v.metadata({ ref: 'Layersummary' }),
)

export type Layersummary = v.InferOutput<typeof LayersummarySchema>

export const LayersummariesSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(v.array(LayersummarySchema), v.description('A list of layer summary items.')),
      kind: v.pipe(v.string(), v.description('Resource type.')),
      totalItems: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of layer summaries found.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Layersummaries' }),
)

export type Layersummaries = v.InferOutput<typeof LayersummariesSchema>

export const MetadataSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(
          v.partial(
            v.object({
              download_url: v.string(),
              encrypted_key: v.string(),
              language: v.string(),
              size: v.string(),
              version: v.string(),
            }),
          ),
        ),
        v.description('A list of offline dictionary metadata.'),
      ),
      kind: v.pipe(v.string(), v.description('Resource type.')),
    }),
  ),
  v.metadata({ ref: 'Metadata' }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const NotificationSchema = v.pipe(
  v.partial(
    v.object({
      body: v.string(),
      crmExperimentIds: v.pipe(
        v.array(v.string()),
        v.description('The list of crm experiment ids.'),
      ),
      doc_id: v.string(),
      doc_type: v.string(),
      dont_show_notification: v.boolean(),
      iconUrl: v.string(),
      is_document_mature: v.boolean(),
      kind: v.pipe(v.string(), v.description('Resource type.')),
      notificationGroup: v.string(),
      notification_type: v.string(),
      pcampaign_id: v.string(),
      reason: v.string(),
      show_notification_settings_action: v.boolean(),
      targetUrl: v.string(),
      timeToExpireMs: v.string(),
      title: v.string(),
    }),
  ),
  v.metadata({ ref: 'Notification' }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const OffersSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(
          v.partial(
            v.object({
              artUrl: v.string(),
              gservicesKey: v.string(),
              id: v.string(),
              items: v.array(
                v.partial(
                  v.object({
                    author: v.string(),
                    canonicalVolumeLink: v.string(),
                    coverUrl: v.string(),
                    description: v.string(),
                    title: v.string(),
                    volumeId: v.string(),
                  }),
                ),
              ),
            }),
          ),
        ),
        v.description('A list of offers.'),
      ),
      kind: v.pipe(v.string(), v.description('Resource type.')),
    }),
  ),
  v.metadata({ ref: 'Offers' }),
)

export type Offers = v.InferOutput<typeof OffersSchema>

export const RequestAccessDataSchema = v.pipe(
  v.partial(
    v.object({
      concurrentAccess: v.pipe(
        ConcurrentAccessRestrictionSchema,
        v.description('A concurrent access response.'),
      ),
      downloadAccess: v.pipe(
        DownloadAccessRestrictionSchema,
        v.description('A download access response.'),
      ),
      kind: v.pipe(v.string(), v.description('Resource type.')),
    }),
  ),
  v.metadata({ ref: 'RequestAccessData' }),
)

export type RequestAccessData = v.InferOutput<typeof RequestAccessDataSchema>

export const SeriesSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(v.string(), v.description('Resource type.')),
      series: v.array(
        v.partial(
          v.object({
            bannerImageUrl: v.string(),
            eligibleForSubscription: v.boolean(),
            imageUrl: v.string(),
            isComplete: v.boolean(),
            seriesFormatType: v.string(),
            seriesId: v.string(),
            seriesSubscriptionReleaseInfo: v.partial(
              v.object({
                cancelTime: v.string(),
                currentReleaseInfo: v.partial(
                  v.object({
                    amountInMicros: v.number(),
                    currencyCode: v.string(),
                    releaseNumber: v.string(),
                    releaseTime: v.string(),
                  }),
                ),
                nextReleaseInfo: v.partial(
                  v.object({
                    amountInMicros: v.number(),
                    currencyCode: v.string(),
                    releaseNumber: v.string(),
                    releaseTime: v.string(),
                  }),
                ),
                seriesSubscriptionType: v.string(),
              }),
            ),
            seriesType: v.string(),
            subscriptionId: v.string(),
            title: v.string(),
          }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Series' }),
)

export type Series = v.InferOutput<typeof SeriesSchema>

export const SeriesmembershipSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(v.string(), v.description('Resorce type.')),
      member: v.array(VolumeSchema),
      nextPageToken: v.string(),
    }),
  ),
  v.metadata({ ref: 'Seriesmembership' }),
)

export type Seriesmembership = v.InferOutput<typeof SeriesmembershipSchema>

export const UsersettingsSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(v.string(), v.description('Resource type.')),
      notesExport: v.pipe(
        v.partial(v.object({ folderName: v.string(), isEnabled: v.boolean() })),
        v.description('User settings in sub-objects, each for different purposes.'),
      ),
      notification: v.partial(
        v.object({
          matchMyInterests: v.partial(v.object({ opted_state: v.string() })),
          moreFromAuthors: v.partial(v.object({ opted_state: v.string() })),
          moreFromSeries: v.partial(v.object({ opted_state: v.string() })),
          priceDrop: v.partial(v.object({ opted_state: v.string() })),
          rewardExpirations: v.partial(v.object({ opted_state: v.string() })),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Usersettings' }),
)

export type Usersettings = v.InferOutput<typeof UsersettingsSchema>

export const Volume2Schema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(v.array(VolumeSchema), v.description('A list of volumes.')),
      kind: v.pipe(v.string(), v.description('Resource type.')),
      nextPageToken: v.string(),
    }),
  ),
  v.metadata({ ref: 'Volume2' }),
)

export type Volume2 = v.InferOutput<typeof Volume2Schema>

export const VolumeannotationSchema = v.pipe(
  v.partial(
    v.object({
      annotationDataId: v.pipe(
        v.string(),
        v.description('The annotation data id for this volume annotation.'),
      ),
      annotationDataLink: v.pipe(
        v.string(),
        v.description('Link to get data for this annotation.'),
      ),
      annotationType: v.pipe(v.string(), v.description('The type of annotation this is.')),
      contentRanges: v.pipe(
        v.partial(
          v.object({
            cfiRange: v.pipe(
              BooksAnnotationsRangeSchema,
              v.description('Range in CFI format for this annotation for version above.'),
            ),
            contentVersion: v.pipe(
              v.string(),
              v.description('Content version applicable to ranges below.'),
            ),
            gbImageRange: v.pipe(
              BooksAnnotationsRangeSchema,
              v.description('Range in GB image format for this annotation for version above.'),
            ),
            gbTextRange: v.pipe(
              BooksAnnotationsRangeSchema,
              v.description('Range in GB text format for this annotation for version above.'),
            ),
          }),
        ),
        v.description('The content ranges to identify the selected text.'),
      ),
      data: v.pipe(v.string(), v.description('Data for this annotation.')),
      deleted: v.pipe(v.boolean(), v.description('Indicates that this annotation is deleted.')),
      id: v.pipe(v.string(), v.description('Unique id of this volume annotation.')),
      kind: v.pipe(v.string(), v.description('Resource Type')),
      layerId: v.pipe(v.string(), v.description('The Layer this annotation is for.')),
      pageIds: v.pipe(v.array(v.string()), v.description('Pages the annotation spans.')),
      selectedText: v.pipe(v.string(), v.description('Excerpt from the volume.')),
      selfLink: v.pipe(v.string(), v.description('URL to this resource.')),
      updated: v.pipe(
        v.string(),
        v.description(
          'Timestamp for the last time this anntoation was updated. (RFC 3339 UTC date-time format).',
        ),
      ),
      volumeId: v.pipe(v.string(), v.description('The Volume this annotation is for.')),
    }),
  ),
  v.metadata({ ref: 'Volumeannotation' }),
)

export type Volumeannotation = v.InferOutput<typeof VolumeannotationSchema>

export const VolumeannotationsSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(VolumeannotationSchema),
        v.description('A list of volume annotations.'),
      ),
      kind: v.pipe(v.string(), v.description('Resource type')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to pass in for pagination for the next page. This will not be present if this request does not have more results.',
        ),
      ),
      totalItems: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of volume annotations found.'),
      ),
      version: v.pipe(
        v.string(),
        v.description(
          "The version string for all of the volume annotations in this layer (not just the ones in this response). Note: the version string doesn't apply to the annotation data, just the information in this response (e.g. the location of annotations in the book).",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Volumeannotations' }),
)

export type Volumeannotations = v.InferOutput<typeof VolumeannotationsSchema>

export const VolumesSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(v.array(VolumeSchema), v.description('A list of volumes.')),
      kind: v.pipe(v.string(), v.description('Resource type.')),
      totalItems: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Total number of volumes found. This might be greater than the number of volumes returned in this response if results have been paginated.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Volumes' }),
)

export type Volumes = v.InferOutput<typeof VolumesSchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
