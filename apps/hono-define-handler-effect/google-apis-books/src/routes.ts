import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const BooksAnnotationsRangeSchema = Schema.Struct({
  endOffset: Schema.optionalKey(
    Schema.String.annotate({ description: 'The offset from the ending position.' }),
  ),
  endPosition: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ending position for the range.' }),
  ),
  startOffset: Schema.optionalKey(
    Schema.String.annotate({ description: 'The offset from the starting position.' }),
  ),
  startPosition: Schema.optionalKey(
    Schema.String.annotate({ description: 'The starting position for the range.' }),
  ),
})

export type BooksAnnotationsRange = Schema.Schema.Type<typeof BooksAnnotationsRangeSchema>

export const AnnotationSchema = Schema.Struct({
  afterSelectedText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Anchor text after excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
    }),
  ),
  beforeSelectedText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Anchor text before excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
    }),
  ),
  clientVersionRanges: Schema.optionalKey(
    Schema.Struct({
      cfiRange: Schema.optionalKey(
        BooksAnnotationsRangeSchema.annotate({
          description: 'Range in CFI format for this annotation sent by client.',
        }),
      ),
      contentVersion: Schema.optionalKey(
        Schema.String.annotate({ description: 'Content version the client sent in.' }),
      ),
      gbImageRange: Schema.optionalKey(
        BooksAnnotationsRangeSchema.annotate({
          description: 'Range in GB image format for this annotation sent by client.',
        }),
      ),
      gbTextRange: Schema.optionalKey(
        BooksAnnotationsRangeSchema.annotate({
          description: 'Range in GB text format for this annotation sent by client.',
        }),
      ),
      imageCfiRange: Schema.optionalKey(
        BooksAnnotationsRangeSchema.annotate({
          description: 'Range in image CFI format for this annotation sent by client.',
        }),
      ),
    }).annotate({ description: 'Selection ranges sent from the client.' }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp for the created time of this annotation.' }),
  ),
  currentVersionRanges: Schema.optionalKey(
    Schema.Struct({
      cfiRange: Schema.optionalKey(
        BooksAnnotationsRangeSchema.annotate({
          description: 'Range in CFI format for this annotation for version above.',
        }),
      ),
      contentVersion: Schema.optionalKey(
        Schema.String.annotate({ description: 'Content version applicable to ranges below.' }),
      ),
      gbImageRange: Schema.optionalKey(
        BooksAnnotationsRangeSchema.annotate({
          description: 'Range in GB image format for this annotation for version above.',
        }),
      ),
      gbTextRange: Schema.optionalKey(
        BooksAnnotationsRangeSchema.annotate({
          description: 'Range in GB text format for this annotation for version above.',
        }),
      ),
      imageCfiRange: Schema.optionalKey(
        BooksAnnotationsRangeSchema.annotate({
          description: 'Range in image CFI format for this annotation for version above.',
        }),
      ),
    }).annotate({ description: 'Selection ranges for the most recent content version.' }),
  ),
  data: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-created data for this annotation.' }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates that this annotation is deleted.' }),
  ),
  highlightStyle: Schema.optionalKey(
    Schema.String.annotate({ description: 'The highlight style for this annotation.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Id of this annotation, in the form of a GUID.' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type.' })),
  layerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The layer this annotation is for.' }),
  ),
  layerSummary: Schema.optionalKey(
    Schema.Struct({
      allowedCharacterCount: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Maximum allowed characters on this layer, especially for the "copy" layer.',
        }),
      ),
      limitType: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Type of limitation on this layer. "limited" or "unlimited" for the "copy" layer.',
        }),
      ),
      remainingCharacterCount: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description:
            'Remaining allowed characters on this layer, especially for the "copy" layer.',
        }),
      ),
    }),
  ),
  pageIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Pages that this annotation spans.' }),
  ),
  selectedText: Schema.optionalKey(
    Schema.String.annotate({ description: 'Excerpt from the volume.' }),
  ),
  selfLink: Schema.optionalKey(Schema.String.annotate({ description: 'URL to this resource.' })),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp for the last time this annotation was modified.',
    }),
  ),
  volumeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The volume that this annotation belongs to.' }),
  ),
})

export type Annotation = Schema.Schema.Type<typeof AnnotationSchema>

export const AnnotationsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(AnnotationSchema).annotate({ description: 'A list of annotations.' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type.' })),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to pass in for pagination for the next page. This will not be present if this request does not have more results.',
    }),
  ),
  totalItems: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Total number of annotations found. This may be greater than the number of notes returned in this response if results have been paginated.',
    }),
  ),
})

export type Annotations = Schema.Schema.Type<typeof AnnotationsSchema>

export const AnnotationsSummarySchema = Schema.Struct({
  kind: Schema.optionalKey(Schema.String),
  layers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        allowedCharacterCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        layerId: Schema.optionalKey(Schema.String),
        limitType: Schema.optionalKey(Schema.String),
        remainingCharacterCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        updated: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export type AnnotationsSummary = Schema.Schema.Type<typeof AnnotationsSummarySchema>

export const GeolayerdataSchema = Schema.Struct({
  common: Schema.optionalKey(
    Schema.Struct({
      lang: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The language of the information url and description.',
        }),
      ),
      previewImageUrl: Schema.optionalKey(
        Schema.String.annotate({ description: 'The URL for the preview image information.' }),
      ),
      snippet: Schema.optionalKey(
        Schema.String.annotate({ description: 'The description for this location.' }),
      ),
      snippetUrl: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The URL for information for this location. Ex: wikipedia link.',
        }),
      ),
      title: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The display title and localized canonical name to use when searching for this entity on Google search.',
        }),
      ),
    }),
  ),
  geo: Schema.optionalKey(
    Schema.Struct({
      boundary: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'The boundary of the location as a set of loops containing pairs of latitude, longitude coordinates.',
        }),
      ),
      cachePolicy: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The cache policy active for this data. EX: UNRESTRICTED, RESTRICTED, NEVER',
        }),
      ),
      countryCode: Schema.optionalKey(
        Schema.String.annotate({ description: 'The country code of the location.' }),
      ),
      latitude: Schema.optionalKey(
        Schema.Number.annotate({ description: 'The latitude of the location.' }),
      ),
      longitude: Schema.optionalKey(
        Schema.Number.annotate({ description: 'The longitude of the location.' }),
      ),
      mapType: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The type of map that should be used for this location. EX: HYBRID, ROADMAP, SATELLITE, TERRAIN',
        }),
      ),
      viewport: Schema.optionalKey(
        Schema.Struct({
          hi: Schema.optionalKey(
            Schema.Struct({
              latitude: Schema.optionalKey(Schema.Number),
              longitude: Schema.optionalKey(Schema.Number),
            }),
          ),
          lo: Schema.optionalKey(
            Schema.Struct({
              latitude: Schema.optionalKey(Schema.Number),
              longitude: Schema.optionalKey(Schema.Number),
            }),
          ),
        }).annotate({
          description:
            'The viewport for showing this location. This is a latitude, longitude rectangle.',
        }),
      ),
      zoom: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description:
            'The Zoom level to use for the map. Zoom levels between 0 (the lowest zoom level, in which the entire world can be seen on one map) to 21+ (down to individual buildings). See: https: //developers.google.com/maps/documentation/staticmaps/#Zoomlevels',
        }),
      ),
    }),
  ),
  kind: Schema.optionalKey(Schema.String),
})

export type Geolayerdata = Schema.Schema.Type<typeof GeolayerdataSchema>

export const GeoAnnotationdataSchema = Schema.Struct({
  annotationType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of annotation this data is for.' }),
  ),
  data: Schema.optionalKey(
    GeolayerdataSchema.annotate({
      description:
        "JSON encoded data for this geo annotation data. Emitted with name 'data' in JSON output. Either this or dict_data will be populated.",
    }),
  ),
  encodedData: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base64 encoded data for this annotation data.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique id for this annotation data.' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource Type' })),
  layerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Layer id for this data. *' }),
  ),
  selfLink: Schema.optionalKey(Schema.String.annotate({ description: 'URL for this resource. *' })),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp for the last time this data was updated. (RFC 3339 UTC date-time format).',
    }),
  ),
  volumeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The volume id for this data. *' }),
  ),
})

export type GeoAnnotationdata = Schema.Schema.Type<typeof GeoAnnotationdataSchema>

export const AnnotationsdataSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(GeoAnnotationdataSchema).annotate({ description: 'A list of Annotation Data.' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type' })),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to pass in for pagination for the next page. This will not be present if this request does not have more results.',
    }),
  ),
  totalItems: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of volume annotations found.',
    }),
  ),
})

export type Annotationsdata = Schema.Schema.Type<typeof AnnotationsdataSchema>

export const BooksCloudloadingResourceSchema = Schema.Struct({
  author: Schema.optionalKey(Schema.String),
  processingState: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  volumeId: Schema.optionalKey(Schema.String),
})

export type BooksCloudloadingResource = Schema.Schema.Type<typeof BooksCloudloadingResourceSchema>

export const BooksVolumesRecommendedRateResponseSchema = Schema.Struct({
  consistency_token: Schema.optionalKey(Schema.String),
})

export type BooksVolumesRecommendedRateResponse = Schema.Schema.Type<
  typeof BooksVolumesRecommendedRateResponseSchema
>

export const BookshelfSchema = Schema.Struct({
  access: Schema.optionalKey(
    Schema.String.annotate({ description: 'Whether this bookshelf is PUBLIC or PRIVATE.' }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Created time for this bookshelf (formatted UTC timestamp with millisecond resolution).',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of this bookshelf.' }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Id of this bookshelf, only unique by user.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'Resource type for bookshelf metadata.' }),
  ),
  selfLink: Schema.optionalKey(Schema.String.annotate({ description: 'URL to this resource.' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of this bookshelf.' })),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last modified time of this bookshelf (formatted UTC timestamp with millisecond resolution).',
    }),
  ),
  volumeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of volumes in this bookshelf.',
    }),
  ),
  volumesLastUpdated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Last time a volume was added or removed from this bookshelf (formatted UTC timestamp with millisecond resolution).',
    }),
  ),
})

export type Bookshelf = Schema.Schema.Type<typeof BookshelfSchema>

export const BookshelvesSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(BookshelfSchema).annotate({ description: 'A list of bookshelves.' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type.' })),
})

export type Bookshelves = Schema.Schema.Type<typeof BookshelvesSchema>

export const CategorySchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        badgeUrl: Schema.optionalKey(Schema.String),
        categoryId: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
      }),
    ).annotate({ description: 'A list of onboarding categories.' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type.' })),
})

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const ConcurrentAccessRestrictionSchema = Schema.Struct({
  deviceAllowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether access is granted for this (user, device, volume).',
    }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type.' })),
  maxConcurrentDevices: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The maximum number of concurrent access licenses for this volume.',
    }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Error/warning message.' })),
  nonce: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Client nonce for verification. Download access and client-validation only.',
    }),
  ),
  reasonCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error/warning reason code.' }),
  ),
  restricted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this volume has any concurrent access restrictions.',
    }),
  ),
  signature: Schema.optionalKey(Schema.String.annotate({ description: 'Response signature.' })),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Client app identifier for verification. Download access and client-validation only.',
    }),
  ),
  timeWindowSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Time in seconds for license auto-expiration.',
    }),
  ),
  volumeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifies the volume for which this entry applies.' }),
  ),
})

export type ConcurrentAccessRestriction = Schema.Schema.Type<
  typeof ConcurrentAccessRestrictionSchema
>

export const DictlayerdataSchema = Schema.Struct({
  common: Schema.optionalKey(
    Schema.Struct({
      title: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The display title and localized canonical name to use when searching for this entity on Google search.',
        }),
      ),
    }),
  ),
  dict: Schema.optionalKey(
    Schema.Struct({
      source: Schema.optionalKey(
        Schema.Struct({
          attribution: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.String),
        }).annotate({ description: 'The source, url and attribution for this dictionary data.' }),
      ),
      words: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            derivatives: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  source: Schema.optionalKey(
                    Schema.Struct({
                      attribution: Schema.optionalKey(Schema.String),
                      url: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  text: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            examples: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  source: Schema.optionalKey(
                    Schema.Struct({
                      attribution: Schema.optionalKey(Schema.String),
                      url: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  text: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
            senses: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  conjugations: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        type: Schema.optionalKey(Schema.String),
                        value: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  definitions: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        definition: Schema.optionalKey(Schema.String),
                        examples: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              source: Schema.optionalKey(
                                Schema.Struct({
                                  attribution: Schema.optionalKey(Schema.String),
                                  url: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              text: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        ),
                      }),
                    ),
                  ),
                  partOfSpeech: Schema.optionalKey(Schema.String),
                  pronunciation: Schema.optionalKey(Schema.String),
                  pronunciationUrl: Schema.optionalKey(Schema.String),
                  source: Schema.optionalKey(
                    Schema.Struct({
                      attribution: Schema.optionalKey(Schema.String),
                      url: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  syllabification: Schema.optionalKey(Schema.String),
                  synonyms: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        source: Schema.optionalKey(
                          Schema.Struct({
                            attribution: Schema.optionalKey(Schema.String),
                            url: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        text: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                }),
              ),
            ),
            source: Schema.optionalKey(
              Schema.Struct({
                attribution: Schema.optionalKey(Schema.String),
                url: Schema.optionalKey(Schema.String),
              }).annotate({
                description:
                  'The words with different meanings but not related words, e.g. "go" (game) and "go" (verb).',
              }),
            ),
          }),
        ),
      ),
    }),
  ),
  kind: Schema.optionalKey(Schema.String),
})

export type Dictlayerdata = Schema.Schema.Type<typeof DictlayerdataSchema>

export const DictionaryAnnotationdataSchema = Schema.Struct({
  annotationType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of annotation this data is for.' }),
  ),
  data: Schema.optionalKey(
    DictlayerdataSchema.annotate({
      description:
        "JSON encoded data for this dictionary annotation data. Emitted with name 'data' in JSON output. Either this or geo_data will be populated.",
    }),
  ),
  encodedData: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base64 encoded data for this annotation data.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique id for this annotation data.' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource Type' })),
  layerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Layer id for this data. *' }),
  ),
  selfLink: Schema.optionalKey(Schema.String.annotate({ description: 'URL for this resource. *' })),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp for the last time this data was updated. (RFC 3339 UTC date-time format).',
    }),
  ),
  volumeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The volume id for this data. *' }),
  ),
})

export type DictionaryAnnotationdata = Schema.Schema.Type<typeof DictionaryAnnotationdataSchema>

export const DownloadAccessRestrictionSchema = Schema.Struct({
  deviceAllowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If restricted, whether access is granted for this (user, device, volume).',
    }),
  ),
  downloadsAcquired: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'If restricted, the number of content download licenses already acquired (including the requesting client, if licensed).',
    }),
  ),
  justAcquired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If deviceAllowed, whether access was just acquired with this request.',
    }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type.' })),
  maxDownloadDevices: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'If restricted, the maximum number of content download licenses for this volume.',
    }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Error/warning message.' })),
  nonce: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Client nonce for verification. Download access and client-validation only.',
    }),
  ),
  reasonCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Error/warning reason code. Additional codes may be added in the future. 0 OK 100 ACCESS_DENIED_PUBLISHER_LIMIT 101 ACCESS_DENIED_LIMIT 200 WARNING_USED_LAST_ACCESS',
    }),
  ),
  restricted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this volume has any download access restrictions.',
    }),
  ),
  signature: Schema.optionalKey(Schema.String.annotate({ description: 'Response signature.' })),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Client app identifier for verification. Download access and client-validation only.',
    }),
  ),
  volumeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifies the volume for which this entry applies.' }),
  ),
})

export type DownloadAccessRestriction = Schema.Schema.Type<typeof DownloadAccessRestrictionSchema>

export const ReadingPositionSchema = Schema.Struct({
  epubCfiPosition: Schema.optionalKey(
    Schema.String.annotate({ description: 'Position in an EPUB as a CFI.' }),
  ),
  gbImagePosition: Schema.optionalKey(
    Schema.String.annotate({ description: 'Position in a volume for image-based content.' }),
  ),
  gbTextPosition: Schema.optionalKey(
    Schema.String.annotate({ description: 'Position in a volume for text-based content.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'Resource type for a reading position.' }),
  ),
  pdfPosition: Schema.optionalKey(
    Schema.String.annotate({ description: 'Position in a PDF file.' }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp when this reading position was last updated (formatted UTC timestamp with millisecond resolution).',
    }),
  ),
  volumeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Volume id associated with this reading position.' }),
  ),
})

export type ReadingPosition = Schema.Schema.Type<typeof ReadingPositionSchema>

export const ReviewSchema = Schema.Struct({
  author: Schema.optionalKey(
    Schema.Struct({
      displayName: Schema.optionalKey(
        Schema.String.annotate({ description: 'Name of this person.' }),
      ),
    }).annotate({ description: 'Author of this review.' }),
  ),
  content: Schema.optionalKey(Schema.String.annotate({ description: 'Review text.' })),
  date: Schema.optionalKey(Schema.String.annotate({ description: 'Date of this review.' })),
  fullTextUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL for the full review text, for reviews gathered from the web.',
    }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type for a review.' })),
  rating: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Star rating for this review. Possible values are ONE, TWO, THREE, FOUR, FIVE or NOT_RATED.',
    }),
  ),
  source: Schema.optionalKey(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Name of the source.' }),
      ),
      extraDescription: Schema.optionalKey(
        Schema.String.annotate({ description: 'Extra text about the source of the review.' }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({ description: 'URL of the source of the review.' }),
      ),
    }).annotate({
      description:
        'Information regarding the source of this review, when the review is not from a Google Books user.',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title for this review.' })),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Source type for this review. Possible values are EDITORIAL, WEB_USER or GOOGLE_USER.',
    }),
  ),
  volumeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Volume that this review is for.' }),
  ),
})

export type Review = Schema.Schema.Type<typeof ReviewSchema>

export const VolumeseriesinfoSchema = Schema.Struct({
  bookDisplayNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The display number string. This should be used only for display purposes and the actual sequence should be inferred from the below orderNumber.',
    }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type.' })),
  shortSeriesBookTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'Short book title in the context of the series.' }),
  ),
  volumeSeries: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        issue: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              issueDisplayNumber: Schema.optionalKey(Schema.String),
              issueOrderNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
            }),
          ).annotate({
            description: 'List of issues. Applicable only for Collection Edition and Omnibus.',
          }),
        ),
        orderNumber: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The book order number in the series.',
          }),
        ),
        seriesBookType: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The book type in the context of series. Examples - Single Issue, Collection Edition, etc.',
          }),
        ),
        seriesId: Schema.optionalKey(Schema.String.annotate({ description: 'The series id.' })),
      }),
    ),
  ),
})

export type Volumeseriesinfo = Schema.Schema.Type<typeof VolumeseriesinfoSchema>

export const VolumeSchema = Schema.Struct({
  accessInfo: Schema.optionalKey(
    Schema.Struct({
      accessViewStatus: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Combines the access and viewability of this volume into a single status field for this user. Values can be FULL_PURCHASED, FULL_PUBLIC_DOMAIN, SAMPLE or NONE. (In LITE projection.)',
        }),
      ),
      country: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The two-letter ISO_3166-1 country code for which this access information is valid. (In LITE projection.)',
        }),
      ),
      downloadAccess: Schema.optionalKey(
        DownloadAccessRestrictionSchema.annotate({
          description: "Information about a volume's download license access restrictions.",
        }),
      ),
      driveImportedContentLink: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'URL to the Google Drive viewer if this volume is uploaded by the user by selecting the file from Google Drive.',
        }),
      ),
      embeddable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether this volume can be embedded in a viewport using the Embedded Viewer API.',
        }),
      ),
      epub: Schema.optionalKey(
        Schema.Struct({
          acsTokenLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL to retrieve ACS token for epub download. (In LITE projection.)',
            }),
          ),
          downloadLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL to download epub. (In LITE projection.)' }),
          ),
          isAvailable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Is a flowing text epub available either as public domain or for purchase. (In LITE projection.)',
            }),
          ),
        }).annotate({ description: 'Information about epub content. (In LITE projection.)' }),
      ),
      explicitOfflineLicenseManagement: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether this volume requires that the client explicitly request offline download license rather than have it done automatically when loading the content, if the client supports it.',
        }),
      ),
      pdf: Schema.optionalKey(
        Schema.Struct({
          acsTokenLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL to retrieve ACS token for pdf download. (In LITE projection.)',
            }),
          ),
          downloadLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL to download pdf. (In LITE projection.)' }),
          ),
          isAvailable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Is a scanned image pdf available either as public domain or for purchase. (In LITE projection.)',
            }),
          ),
        }).annotate({ description: 'Information about pdf content. (In LITE projection.)' }),
      ),
      publicDomain: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether or not this book is public domain in the country listed above.',
        }),
      ),
      quoteSharingAllowed: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether quote sharing is allowed for this volume.',
        }),
      ),
      textToSpeechPermission: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Whether text-to-speech is permitted for this volume. Values can be ALLOWED, ALLOWED_FOR_ACCESSIBILITY, or NOT_ALLOWED.',
        }),
      ),
      viewOrderUrl: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'For ordered but not yet processed orders, we give a URL that can be used to go to the appropriate Google Wallet page.',
        }),
      ),
      viewability: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The read access of a volume. Possible values are PARTIAL, ALL_PAGES, NO_PAGES or UNKNOWN. This value depends on the country listed above. A value of PARTIAL means that the publisher has allowed some portion of the volume to be viewed publicly, without purchase. This can apply to eBooks as well as non-eBooks. Public domain books will always have a value of ALL_PAGES.',
        }),
      ),
      webReaderLink: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'URL to read this volume on the Google Books site. Link will not allow users to read non-viewable volumes.',
        }),
      ),
    }).annotate({
      description:
        'Any information about a volume related to reading or obtaining that volume text. This information can depend on country (books may be public domain in one country but not in another, e.g.).',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Opaque identifier for a specific version of a volume resource. (In LITE projection)',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for a volume. (In LITE projection.)',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'Resource type for a volume. (In LITE projection.)' }),
  ),
  layerInfo: Schema.optionalKey(
    Schema.Struct({
      layers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            layerId: Schema.optionalKey(
              Schema.String.annotate({ description: 'The layer id of this layer (e.g. "geo").' }),
            ),
            volumeAnnotationsVersion: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The current version of this layer's volume annotations. Note that this version applies only to the data in the books.layers.volumeAnnotations.* responses. The actual annotation data is versioned separately.",
              }),
            ),
          }),
        ).annotate({
          description: 'A layer should appear here if and only if the layer exists for this book.',
        }),
      ),
    }).annotate({
      description: 'What layers exist in this volume and high level information about them.',
    }),
  ),
  recommendedInfo: Schema.optionalKey(
    Schema.Struct({
      explanation: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A text explaining why this volume is recommended.',
        }),
      ),
    }).annotate({ description: 'Recommendation related information for this volume.' }),
  ),
  saleInfo: Schema.optionalKey(
    Schema.Struct({
      buyLink: Schema.optionalKey(
        Schema.String.annotate({
          description: 'URL to purchase this volume on the Google Books site. (In LITE projection)',
        }),
      ),
      country: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The two-letter ISO_3166-1 country code for which this sale information is valid. (In LITE projection.)',
        }),
      ),
      isEbook: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether or not this volume is an eBook (can be added to the My eBooks shelf).',
        }),
      ),
      listPrice: Schema.optionalKey(
        Schema.Struct({
          amount: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Amount in the currency listed below. (In LITE projection.)',
            }),
          ),
          currencyCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An ISO 4217, three-letter currency code. (In LITE projection.)',
            }),
          ),
        }).annotate({ description: 'Suggested retail price. (In LITE projection.)' }),
      ),
      offers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            finskyOfferType: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: 'The finsky offer type (e.g., PURCHASE=0 RENTAL=3)',
              }),
            ),
            giftable: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Indicates whether the offer is giftable.' }),
            ),
            listPrice: Schema.optionalKey(
              Schema.Struct({
                amountInMicros: Schema.optionalKey(Schema.Number),
                currencyCode: Schema.optionalKey(Schema.String),
              }).annotate({ description: 'Offer list (=undiscounted) price in Micros.' }),
            ),
            rentalDuration: Schema.optionalKey(
              Schema.Struct({
                count: Schema.optionalKey(Schema.Number),
                unit: Schema.optionalKey(Schema.String),
              }).annotate({ description: 'The rental duration (for rental offers only).' }),
            ),
            retailPrice: Schema.optionalKey(
              Schema.Struct({
                amountInMicros: Schema.optionalKey(Schema.Number),
                currencyCode: Schema.optionalKey(Schema.String),
              }).annotate({ description: 'Offer retail (=discounted) price in Micros' }),
            ),
          }),
        ).annotate({ description: 'Offers available for this volume (sales and rentals).' }),
      ),
      onSaleDate: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The date on which this book is available for sale.',
        }),
      ),
      retailPrice: Schema.optionalKey(
        Schema.Struct({
          amount: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Amount in the currency listed below. (In LITE projection.)',
            }),
          ),
          currencyCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An ISO 4217, three-letter currency code. (In LITE projection.)',
            }),
          ),
        }).annotate({
          description:
            'The actual selling price of the book. This is the same as the suggested retail or list price unless there are offers or discounts on this volume. (In LITE projection.)',
        }),
      ),
      saleability: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Whether or not this book is available for sale or offered for free in the Google eBookstore for the country listed above. Possible values are FOR_SALE, FOR_RENTAL_ONLY, FOR_SALE_AND_RENTAL, FREE, NOT_FOR_SALE, or FOR_PREORDER.',
        }),
      ),
    }).annotate({
      description:
        'Any information about a volume related to the eBookstore and/or purchaseability. This information can depend on the country where the request originates from (i.e. books may not be for sale in certain countries).',
    }),
  ),
  searchInfo: Schema.optionalKey(
    Schema.Struct({
      textSnippet: Schema.optionalKey(
        Schema.String.annotate({ description: 'A text snippet containing the search query.' }),
      ),
    }).annotate({ description: 'Search result information related to this volume.' }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to this resource. (In LITE projection.)' }),
  ),
  userInfo: Schema.optionalKey(
    Schema.Struct({
      acquiredTime: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Timestamp when this volume was acquired by the user. (RFC 3339 UTC date-time format) Acquiring includes purchase, user upload, receiving family sharing, etc.',
        }),
      ),
      acquisitionType: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'How this volume was acquired.',
        }),
      ),
      copy: Schema.optionalKey(
        Schema.Struct({
          allowedCharacterCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limitType: Schema.optionalKey(Schema.String),
          remainingCharacterCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          updated: Schema.optionalKey(Schema.String),
        }).annotate({ description: 'Copy/Paste accounting information.' }),
      ),
      entitlementType: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Whether this volume is purchased, sample, pd download etc.',
        }),
      ),
      familySharing: Schema.optionalKey(
        Schema.Struct({
          familyRole: Schema.optionalKey(
            Schema.String.annotate({ description: 'The role of the user in the family.' }),
          ),
          isSharingAllowed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not this volume can be shared with the family by the user. This includes sharing eligibility of both the volume and the user. If the value is true, the user can initiate a family sharing action.',
            }),
          ),
          isSharingDisabledByFop: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not sharing this volume is temporarily disabled due to issues with the Family Wallet.',
            }),
          ),
        }).annotate({ description: 'Information on the ability to share with the family.' }),
      ),
      isFamilySharedFromUser: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether or not the user shared this volume with the family.',
        }),
      ),
      isFamilySharedToUser: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether or not the user received this volume through family sharing.',
        }),
      ),
      isFamilySharingAllowed: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Deprecated: Replaced by familySharing.' }),
      ),
      isFamilySharingDisabledByFop: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Deprecated: Replaced by familySharing.' }),
      ),
      isInMyBooks: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether or not this volume is currently in "my books."',
        }),
      ),
      isPreordered: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether or not this volume was pre-ordered by the authenticated user making the request. (In LITE projection.)',
        }),
      ),
      isPurchased: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether or not this volume was purchased by the authenticated user making the request. (In LITE projection.)',
        }),
      ),
      isUploaded: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether or not this volume was user uploaded.' }),
      ),
      readingPosition: Schema.optionalKey(
        ReadingPositionSchema.annotate({
          description:
            "The user's current reading position in the volume, if one is available. (In LITE projection.)",
        }),
      ),
      rentalPeriod: Schema.optionalKey(
        Schema.Struct({
          endUtcSec: Schema.optionalKey(Schema.String),
          startUtcSec: Schema.optionalKey(Schema.String),
        }).annotate({ description: 'Period during this book is/was a valid rental.' }),
      ),
      rentalState: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Whether this book is an active or an expired rental.',
        }),
      ),
      review: Schema.optionalKey(
        ReviewSchema.annotate({ description: "This user's review of this volume, if one exists." }),
      ),
      updated: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Timestamp when this volume was last modified by a user action, such as a reading position update, volume purchase or writing a review. (RFC 3339 UTC date-time format).',
        }),
      ),
      userUploadedVolumeInfo: Schema.optionalKey(
        Schema.Struct({ processingState: Schema.optionalKey(Schema.String) }),
      ),
    }).annotate({
      description:
        'User specific information related to this volume. (e.g. page this user last read or whether they purchased this book)',
    }),
  ),
  volumeInfo: Schema.optionalKey(
    Schema.Struct({
      allowAnonLogging: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether anonymous logging should be allowed.' }),
      ),
      authors: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'The names of the authors and/or editors for this volume. (In LITE projection)',
        }),
      ),
      averageRating: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The mean review rating for this volume. (min = 1.0, max = 5.0)',
        }),
      ),
      canonicalVolumeLink: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Canonical URL for a volume. (In LITE projection.)',
        }),
      ),
      categories: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'A list of subject categories, such as "Fiction", "Suspense", etc.',
        }),
      ),
      comicsContent: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether the volume has comics content.' }),
      ),
      contentVersion: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An identifier for the version of the volume content (text & images). (In LITE projection)',
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A synopsis of the volume. The text of the description is formatted in HTML and includes simple formatting elements, such as b, i, and br tags. (In LITE projection.)',
        }),
      ),
      dimensions: Schema.optionalKey(
        Schema.Struct({
          height: Schema.optionalKey(
            Schema.String.annotate({ description: 'Height or length of this volume (in cm).' }),
          ),
          thickness: Schema.optionalKey(
            Schema.String.annotate({ description: 'Thickness of this volume (in cm).' }),
          ),
          width: Schema.optionalKey(
            Schema.String.annotate({ description: 'Width of this volume (in cm).' }),
          ),
        }).annotate({ description: 'Physical dimensions of this volume.' }),
      ),
      imageLinks: Schema.optionalKey(
        Schema.Struct({
          extraLarge: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Image link for extra large size (width of ~1280 pixels). (In LITE projection)',
            }),
          ),
          large: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Image link for large size (width of ~800 pixels). (In LITE projection)',
            }),
          ),
          medium: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Image link for medium size (width of ~575 pixels). (In LITE projection)',
            }),
          ),
          small: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Image link for small size (width of ~300 pixels). (In LITE projection)',
            }),
          ),
          smallThumbnail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Image link for small thumbnail size (width of ~80 pixels). (In LITE projection)',
            }),
          ),
          thumbnail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Image link for thumbnail size (width of ~128 pixels). (In LITE projection)',
            }),
          ),
        }).annotate({
          description:
            'A list of image links for all the sizes that are available. (In LITE projection.)',
        }),
      ),
      industryIdentifiers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            identifier: Schema.optionalKey(
              Schema.String.annotate({ description: 'Industry specific volume identifier.' }),
            ),
            type: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Identifier type. Possible values are ISBN_10, ISBN_13, ISSN and OTHER.',
              }),
            ),
          }),
        ).annotate({ description: 'Industry standard identifiers for this volume.' }),
      ),
      infoLink: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'URL to view information about this volume on the Google Books site. (In LITE projection)',
        }),
      ),
      language: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Best language for this volume (based on content). It is the two-letter ISO 639-1 code such as 'fr', 'en', etc.",
        }),
      ),
      mainCategory: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The main category to which this volume belongs. It will be the category from the categories list returned below that has the highest weight.',
        }),
      ),
      maturityRating: Schema.optionalKey(Schema.String),
      pageCount: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Total number of pages as per publisher metadata.',
        }),
      ),
      panelizationSummary: Schema.optionalKey(
        Schema.Struct({
          containsEpubBubbles: Schema.optionalKey(Schema.Boolean),
          containsImageBubbles: Schema.optionalKey(Schema.Boolean),
          epubBubbleVersion: Schema.optionalKey(Schema.String),
          imageBubbleVersion: Schema.optionalKey(Schema.String),
        }).annotate({
          description: 'A top-level summary of the panelization info in this volume.',
        }),
      ),
      previewLink: Schema.optionalKey(
        Schema.String.annotate({
          description: 'URL to preview this volume on the Google Books site.',
        }),
      ),
      printType: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Type of publication of this volume. Possible values are BOOK or MAGAZINE.',
        }),
      ),
      printedPageCount: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Total number of printed pages in generated pdf representation.',
        }),
      ),
      publishedDate: Schema.optionalKey(
        Schema.String.annotate({ description: 'Date of publication. (In LITE projection.)' }),
      ),
      publisher: Schema.optionalKey(
        Schema.String.annotate({ description: 'Publisher of this volume. (In LITE projection.)' }),
      ),
      ratingsCount: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'The number of review ratings for this volume.',
        }),
      ),
      readingModes: Schema.optionalKey(
        Schema.Struct({
          image: Schema.optionalKey(Schema.Boolean),
          text: Schema.optionalKey(Schema.Boolean),
        }).annotate({ description: 'The reading modes available for this volume.' }),
      ),
      samplePageCount: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Total number of sample pages as per publisher metadata.',
        }),
      ),
      seriesInfo: Schema.optionalKey(VolumeseriesinfoSchema),
      subtitle: Schema.optionalKey(
        Schema.String.annotate({ description: 'Volume subtitle. (In LITE projection.)' }),
      ),
      title: Schema.optionalKey(
        Schema.String.annotate({ description: 'Volume title. (In LITE projection.)' }),
      ),
    }).annotate({ description: 'General volume information.' }),
  ),
})

export type Volume = Schema.Schema.Type<typeof VolumeSchema>

export const DiscoveryclustersSchema = Schema.Struct({
  clusters: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        banner_with_content_container: Schema.optionalKey(
          Schema.Struct({
            fillColorArgb: Schema.optionalKey(Schema.String),
            imageUrl: Schema.optionalKey(Schema.String),
            maskColorArgb: Schema.optionalKey(Schema.String),
            moreButtonText: Schema.optionalKey(Schema.String),
            moreButtonUrl: Schema.optionalKey(Schema.String),
            textColorArgb: Schema.optionalKey(Schema.String),
          }),
        ),
        subTitle: Schema.optionalKey(Schema.String),
        title: Schema.optionalKey(Schema.String),
        totalVolumes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        uid: Schema.optionalKey(Schema.String),
        volumes: Schema.optionalKey(Schema.Array(VolumeSchema)),
      }),
    ),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resorce type.' })),
  totalClusters: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type Discoveryclusters = Schema.Schema.Type<typeof DiscoveryclustersSchema>

export const DownloadAccessesSchema = Schema.Struct({
  downloadAccessList: Schema.optionalKey(
    Schema.Array(DownloadAccessRestrictionSchema).annotate({
      description: 'A list of download access responses.',
    }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type.' })),
})

export type DownloadAccesses = Schema.Schema.Type<typeof DownloadAccessesSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const FamilyInfoSchema = Schema.Struct({
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type.' })),
  membership: Schema.optionalKey(
    Schema.Struct({
      acquirePermission: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Restrictions on user buying and acquiring content.',
        }),
      ),
      ageGroup: Schema.optionalKey(
        Schema.String.annotate({ description: 'The age group of the user.' }),
      ),
      allowedMaturityRating: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The maximum allowed maturity rating for the user.',
        }),
      ),
      isInFamily: Schema.optionalKey(Schema.Boolean),
      role: Schema.optionalKey(
        Schema.String.annotate({ description: 'The role of the user in the family.' }),
      ),
    }).annotate({ description: 'Family membership info of the user that made the request.' }),
  ),
})

export type FamilyInfo = Schema.Schema.Type<typeof FamilyInfoSchema>

export const LayersummarySchema = Schema.Struct({
  annotationCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of annotations for this layer.',
    }),
  ),
  annotationTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of annotation types contained for this layer.',
    }),
  ),
  annotationsDataLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to get data for this annotation.' }),
  ),
  annotationsLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'The link to get the annotations for this layer.' }),
  ),
  contentVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The content version this resource is for.' }),
  ),
  dataCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of data items for this layer.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique id of this layer summary.' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource Type' })),
  layerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The layer id for this summary.' }),
  ),
  selfLink: Schema.optionalKey(Schema.String.annotate({ description: 'URL to this resource.' })),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp for the last time an item in this layer was updated. (RFC 3339 UTC date-time format).',
    }),
  ),
  volumeAnnotationsVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The current version of this layer's volume annotations. Note that this version applies only to the data in the books.layers.volumeAnnotations.* responses. The actual annotation data is versioned separately.",
    }),
  ),
  volumeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The volume id this resource is for.' }),
  ),
})

export type Layersummary = Schema.Schema.Type<typeof LayersummarySchema>

export const LayersummariesSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(LayersummarySchema).annotate({ description: 'A list of layer summary items.' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type.' })),
  totalItems: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of layer summaries found.',
    }),
  ),
})

export type Layersummaries = Schema.Schema.Type<typeof LayersummariesSchema>

export const MetadataSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        download_url: Schema.optionalKey(Schema.String),
        encrypted_key: Schema.optionalKey(Schema.String),
        language: Schema.optionalKey(Schema.String),
        size: Schema.optionalKey(Schema.String),
        version: Schema.optionalKey(Schema.String),
      }),
    ).annotate({ description: 'A list of offline dictionary metadata.' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type.' })),
})

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const NotificationSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  crmExperimentIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The list of crm experiment ids.' }),
  ),
  doc_id: Schema.optionalKey(Schema.String),
  doc_type: Schema.optionalKey(Schema.String),
  dont_show_notification: Schema.optionalKey(Schema.Boolean),
  iconUrl: Schema.optionalKey(Schema.String),
  is_document_mature: Schema.optionalKey(Schema.Boolean),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type.' })),
  notificationGroup: Schema.optionalKey(Schema.String),
  notification_type: Schema.optionalKey(Schema.String),
  pcampaign_id: Schema.optionalKey(Schema.String),
  reason: Schema.optionalKey(Schema.String),
  show_notification_settings_action: Schema.optionalKey(Schema.Boolean),
  targetUrl: Schema.optionalKey(Schema.String),
  timeToExpireMs: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
})

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const OffersSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        artUrl: Schema.optionalKey(Schema.String),
        gservicesKey: Schema.optionalKey(Schema.String),
        id: Schema.optionalKey(Schema.String),
        items: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              author: Schema.optionalKey(Schema.String),
              canonicalVolumeLink: Schema.optionalKey(Schema.String),
              coverUrl: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
              title: Schema.optionalKey(Schema.String),
              volumeId: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
      }),
    ).annotate({ description: 'A list of offers.' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type.' })),
})

export type Offers = Schema.Schema.Type<typeof OffersSchema>

export const RequestAccessDataSchema = Schema.Struct({
  concurrentAccess: Schema.optionalKey(
    ConcurrentAccessRestrictionSchema.annotate({ description: 'A concurrent access response.' }),
  ),
  downloadAccess: Schema.optionalKey(
    DownloadAccessRestrictionSchema.annotate({ description: 'A download access response.' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type.' })),
})

export type RequestAccessData = Schema.Schema.Type<typeof RequestAccessDataSchema>

export const SeriesSchema = Schema.Struct({
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type.' })),
  series: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        bannerImageUrl: Schema.optionalKey(Schema.String),
        eligibleForSubscription: Schema.optionalKey(Schema.Boolean),
        imageUrl: Schema.optionalKey(Schema.String),
        isComplete: Schema.optionalKey(Schema.Boolean),
        seriesFormatType: Schema.optionalKey(Schema.String),
        seriesId: Schema.optionalKey(Schema.String),
        seriesSubscriptionReleaseInfo: Schema.optionalKey(
          Schema.Struct({
            cancelTime: Schema.optionalKey(Schema.String),
            currentReleaseInfo: Schema.optionalKey(
              Schema.Struct({
                amountInMicros: Schema.optionalKey(Schema.Number),
                currencyCode: Schema.optionalKey(Schema.String),
                releaseNumber: Schema.optionalKey(Schema.String),
                releaseTime: Schema.optionalKey(Schema.String),
              }),
            ),
            nextReleaseInfo: Schema.optionalKey(
              Schema.Struct({
                amountInMicros: Schema.optionalKey(Schema.Number),
                currencyCode: Schema.optionalKey(Schema.String),
                releaseNumber: Schema.optionalKey(Schema.String),
                releaseTime: Schema.optionalKey(Schema.String),
              }),
            ),
            seriesSubscriptionType: Schema.optionalKey(Schema.String),
          }),
        ),
        seriesType: Schema.optionalKey(Schema.String),
        subscriptionId: Schema.optionalKey(Schema.String),
        title: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export type Series = Schema.Schema.Type<typeof SeriesSchema>

export const SeriesmembershipSchema = Schema.Struct({
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resorce type.' })),
  member: Schema.optionalKey(Schema.Array(VolumeSchema)),
  nextPageToken: Schema.optionalKey(Schema.String),
})

export type Seriesmembership = Schema.Schema.Type<typeof SeriesmembershipSchema>

export const UsersettingsSchema = Schema.Struct({
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type.' })),
  notesExport: Schema.optionalKey(
    Schema.Struct({
      folderName: Schema.optionalKey(Schema.String),
      isEnabled: Schema.optionalKey(Schema.Boolean),
    }).annotate({ description: 'User settings in sub-objects, each for different purposes.' }),
  ),
  notification: Schema.optionalKey(
    Schema.Struct({
      matchMyInterests: Schema.optionalKey(
        Schema.Struct({ opted_state: Schema.optionalKey(Schema.String) }),
      ),
      moreFromAuthors: Schema.optionalKey(
        Schema.Struct({ opted_state: Schema.optionalKey(Schema.String) }),
      ),
      moreFromSeries: Schema.optionalKey(
        Schema.Struct({ opted_state: Schema.optionalKey(Schema.String) }),
      ),
      priceDrop: Schema.optionalKey(
        Schema.Struct({ opted_state: Schema.optionalKey(Schema.String) }),
      ),
      rewardExpirations: Schema.optionalKey(
        Schema.Struct({ opted_state: Schema.optionalKey(Schema.String) }),
      ),
    }),
  ),
})

export type Usersettings = Schema.Schema.Type<typeof UsersettingsSchema>

export const Volume2Schema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(VolumeSchema).annotate({ description: 'A list of volumes.' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type.' })),
  nextPageToken: Schema.optionalKey(Schema.String),
})

export type Volume2 = Schema.Schema.Type<typeof Volume2Schema>

export const VolumeannotationSchema = Schema.Struct({
  annotationDataId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The annotation data id for this volume annotation.' }),
  ),
  annotationDataLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to get data for this annotation.' }),
  ),
  annotationType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of annotation this is.' }),
  ),
  contentRanges: Schema.optionalKey(
    Schema.Struct({
      cfiRange: Schema.optionalKey(
        BooksAnnotationsRangeSchema.annotate({
          description: 'Range in CFI format for this annotation for version above.',
        }),
      ),
      contentVersion: Schema.optionalKey(
        Schema.String.annotate({ description: 'Content version applicable to ranges below.' }),
      ),
      gbImageRange: Schema.optionalKey(
        BooksAnnotationsRangeSchema.annotate({
          description: 'Range in GB image format for this annotation for version above.',
        }),
      ),
      gbTextRange: Schema.optionalKey(
        BooksAnnotationsRangeSchema.annotate({
          description: 'Range in GB text format for this annotation for version above.',
        }),
      ),
    }).annotate({ description: 'The content ranges to identify the selected text.' }),
  ),
  data: Schema.optionalKey(Schema.String.annotate({ description: 'Data for this annotation.' })),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates that this annotation is deleted.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique id of this volume annotation.' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource Type' })),
  layerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Layer this annotation is for.' }),
  ),
  pageIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Pages the annotation spans.' }),
  ),
  selectedText: Schema.optionalKey(
    Schema.String.annotate({ description: 'Excerpt from the volume.' }),
  ),
  selfLink: Schema.optionalKey(Schema.String.annotate({ description: 'URL to this resource.' })),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp for the last time this anntoation was updated. (RFC 3339 UTC date-time format).',
    }),
  ),
  volumeId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Volume this annotation is for.' }),
  ),
})

export type Volumeannotation = Schema.Schema.Type<typeof VolumeannotationSchema>

export const VolumeannotationsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(VolumeannotationSchema).annotate({ description: 'A list of volume annotations.' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type' })),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to pass in for pagination for the next page. This will not be present if this request does not have more results.',
    }),
  ),
  totalItems: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of volume annotations found.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version string for all of the volume annotations in this layer (not just the ones in this response). Note: the version string doesn't apply to the annotation data, just the information in this response (e.g. the location of annotations in the book).",
    }),
  ),
})

export type Volumeannotations = Schema.Schema.Type<typeof VolumeannotationsSchema>

export const VolumesSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(VolumeSchema).annotate({ description: 'A list of volumes.' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Resource type.' })),
  totalItems: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Total number of volumes found. This might be greater than the number of volumes returned in this response if results have been paginated.',
    }),
  ),
})

export type Volumes = Schema.Schema.Type<typeof VolumesSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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

export const postBooksV1CloudloadingAddBookHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      drive_document_id: Schema.optionalKey(Schema.String),
      mime_type: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      upload_client_token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BooksCloudloadingResourceSchema),
})

export const postBooksV1CloudloadingDeleteBookHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      volumeId: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postBooksV1CloudloadingUpdateBookHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BooksCloudloadingResourceSchema),
  response: Schema.toStandardSchemaV1(BooksCloudloadingResourceSchema),
})

export const getBooksV1DictionaryListOfflineMetadataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      cpksver: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(MetadataSchema),
})

export const getBooksV1FamilysharingGetFamilyInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FamilyInfoSchema),
})

export const postBooksV1FamilysharingShareHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      docId: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
      volumeId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postBooksV1FamilysharingUnshareHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      docId: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
      volumeId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getBooksV1MyconfigGetUserSettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      country: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UsersettingsSchema),
})

export const postBooksV1MyconfigReleaseDownloadAccessHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      cpksver: Schema.String,
      volumeIds: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      locale: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DownloadAccessesSchema),
})

export const postBooksV1MyconfigRequestAccessHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      cpksver: Schema.String,
      nonce: Schema.String,
      source: Schema.String,
      volumeId: Schema.String,
      licenseTypes: Schema.optionalKey(
        Schema.Literals(['LICENSE_TYPES_UNDEFINED', 'BOTH', 'CONCURRENT', 'DOWNLOAD']),
      ),
      locale: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RequestAccessDataSchema),
})

export const postBooksV1MyconfigSyncVolumeLicensesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      cpksver: Schema.String,
      nonce: Schema.String,
      source: Schema.String,
      features: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['FEATURES_UNDEFINED', 'RENTALS']))),
        ),
      ),
      includeNonComicsSeries: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      locale: Schema.optionalKey(Schema.String),
      showPreorders: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      volumeIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VolumesSchema),
})

export const postBooksV1MyconfigUpdateUserSettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UsersettingsSchema),
  response: Schema.toStandardSchemaV1(UsersettingsSchema),
})

export const getBooksV1MylibraryAnnotationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      contentVersion: Schema.optionalKey(Schema.String),
      layerId: Schema.optionalKey(Schema.String),
      layerIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(40)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      showDeleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      source: Schema.optionalKey(Schema.String),
      updatedMax: Schema.optionalKey(Schema.String),
      updatedMin: Schema.optionalKey(Schema.String),
      volumeId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnnotationsSchema),
})

export const postBooksV1MylibraryAnnotationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      annotationId: Schema.optionalKey(Schema.String),
      country: Schema.optionalKey(Schema.String),
      showOnlySummaryInResponse: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnnotationSchema),
  response: Schema.toStandardSchemaV1(AnnotationSchema),
})

export const postBooksV1MylibraryAnnotationsSummaryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      layerIds: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      volumeId: Schema.String,
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnnotationsSummarySchema),
})

export const putBooksV1MylibraryAnnotationsAnnotationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ annotationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AnnotationSchema),
  response: Schema.toStandardSchemaV1(AnnotationSchema),
})

export const deleteBooksV1MylibraryAnnotationsAnnotationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ annotationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getBooksV1MylibraryBookshelvesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BookshelvesSchema),
})

export const getBooksV1MylibraryBookshelvesShelfHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shelf: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BookshelfSchema),
})

export const postBooksV1MylibraryBookshelvesShelfAddVolumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shelf: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      volumeId: Schema.String,
      reason: Schema.optionalKey(
        Schema.Literals(['REASON_UNDEFINED', 'IOS_PREX', 'IOS_SEARCH', 'ONBOARDING']),
      ),
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postBooksV1MylibraryBookshelvesShelfClearVolumesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shelf: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postBooksV1MylibraryBookshelvesShelfMoveVolumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shelf: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      volumeId: Schema.String,
      volumePosition: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postBooksV1MylibraryBookshelvesShelfRemoveVolumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shelf: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      volumeId: Schema.String,
      reason: Schema.optionalKey(Schema.Literals(['REASON_UNDEFINED', 'ONBOARDING'])),
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getBooksV1MylibraryBookshelvesShelfVolumesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ shelf: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      country: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      projection: Schema.optionalKey(Schema.Literals(['PROJECTION_UNDEFINED', 'FULL', 'LITE'])),
      q: Schema.optionalKey(Schema.String),
      showPreorders: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      source: Schema.optionalKey(Schema.String),
      startIndex: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VolumesSchema),
})

export const getBooksV1MylibraryReadingpositionsVolumeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ volumeId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      contentVersion: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReadingPositionSchema),
})

export const postBooksV1MylibraryReadingpositionsVolumeIdSetPositionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ volumeId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      position: Schema.String,
      timestamp: Schema.String,
      action: Schema.optionalKey(
        Schema.Literals([
          'ACTION_UNDEFINED',
          'bookmark',
          'chapter',
          'next-page',
          'prev-page',
          'scroll',
          'search',
        ]),
      ),
      contentVersion: Schema.optionalKey(Schema.String),
      deviceCookie: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getBooksV1NotificationGetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      notification_id: Schema.String,
      locale: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(NotificationSchema),
})

export const getBooksV1OnboardingListCategoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      locale: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CategorySchema),
})

export const getBooksV1OnboardingListCategoryVolumesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      categoryId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      locale: Schema.optionalKey(Schema.String),
      maxAllowedMaturityRating: Schema.optionalKey(
        Schema.Literals(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature']),
      ),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Volume2Schema),
})

export const getBooksV1PersonalizedstreamGetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      locale: Schema.optionalKey(Schema.String),
      maxAllowedMaturityRating: Schema.optionalKey(
        Schema.Literals(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature']),
      ),
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DiscoveryclustersSchema),
})

export const postBooksV1PromoofferAcceptHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      androidId: Schema.optionalKey(Schema.String),
      device: Schema.optionalKey(Schema.String),
      manufacturer: Schema.optionalKey(Schema.String),
      model: Schema.optionalKey(Schema.String),
      offerId: Schema.optionalKey(Schema.String),
      product: Schema.optionalKey(Schema.String),
      serial: Schema.optionalKey(Schema.String),
      volumeId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postBooksV1PromoofferDismissHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      androidId: Schema.optionalKey(Schema.String),
      device: Schema.optionalKey(Schema.String),
      manufacturer: Schema.optionalKey(Schema.String),
      model: Schema.optionalKey(Schema.String),
      offerId: Schema.optionalKey(Schema.String),
      product: Schema.optionalKey(Schema.String),
      serial: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const getBooksV1PromoofferGetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      androidId: Schema.optionalKey(Schema.String),
      device: Schema.optionalKey(Schema.String),
      manufacturer: Schema.optionalKey(Schema.String),
      model: Schema.optionalKey(Schema.String),
      product: Schema.optionalKey(Schema.String),
      serial: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OffersSchema),
})

export const getBooksV1SeriesGetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      series_id: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SeriesSchema),
})

export const getBooksV1SeriesMembershipGetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      series_id: Schema.String,
      page_size: Schema.optionalKey(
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
      page_token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SeriesmembershipSchema),
})

export const getBooksV1UsersUserIdBookshelvesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BookshelvesSchema),
})

export const getBooksV1UsersUserIdBookshelvesShelfHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, shelf: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BookshelfSchema),
})

export const getBooksV1UsersUserIdBookshelvesShelfVolumesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, shelf: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      showPreorders: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      source: Schema.optionalKey(Schema.String),
      startIndex: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VolumesSchema),
})

export const getBooksV1VolumesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      q: Schema.String,
      download: Schema.optionalKey(Schema.Literals(['DOWNLOAD_UNDEFINED', 'EPUB'])),
      filter: Schema.optionalKey(
        Schema.Literals([
          'FILTER_UNDEFINED',
          'ebooks',
          'free-ebooks',
          'full',
          'paid-ebooks',
          'partial',
        ]),
      ),
      langRestrict: Schema.optionalKey(Schema.String),
      libraryRestrict: Schema.optionalKey(
        Schema.Literals(['LIBRARY_RESTRICT_UNDEFINED', 'my-library', 'no-restrict']),
      ),
      maxAllowedMaturityRating: Schema.optionalKey(
        Schema.Literals(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature']),
      ),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(40)),
      ),
      orderBy: Schema.optionalKey(Schema.Literals(['ORDER_BY_UNDEFINED', 'newest', 'relevance'])),
      partner: Schema.optionalKey(Schema.String),
      printType: Schema.optionalKey(
        Schema.Literals(['PRINT_TYPE_UNDEFINED', 'ALL', 'BOOKS', 'MAGAZINES']),
      ),
      projection: Schema.optionalKey(Schema.Literals(['PROJECTION_UNDEFINED', 'FULL', 'LITE'])),
      showPreorders: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      source: Schema.optionalKey(Schema.String),
      startIndex: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VolumesSchema),
})

export const getBooksV1VolumesMybooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      acquireMethod: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'ACQUIRE_METHOD_UNDEFINED',
                'FAMILY_SHARED',
                'PREORDERED',
                'PREVIOUSLY_RENTED',
                'PUBLIC_DOMAIN',
                'PURCHASED',
                'RENTED',
                'SAMPLE',
                'UPLOADED',
              ]),
            ),
          ),
        ),
      ),
      country: Schema.optionalKey(Schema.String),
      locale: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)),
      ),
      processingState: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'PROCESSING_STATE_UNDEFINED',
                'COMPLETED_FAILED',
                'COMPLETED_SUCCESS',
                'RUNNING',
              ]),
            ),
          ),
        ),
      ),
      source: Schema.optionalKey(Schema.String),
      startIndex: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VolumesSchema),
})

export const getBooksV1VolumesRecommendedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      locale: Schema.optionalKey(Schema.String),
      maxAllowedMaturityRating: Schema.optionalKey(
        Schema.Literals(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature']),
      ),
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VolumesSchema),
})

export const postBooksV1VolumesRecommendedRateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      rating: Schema.Literals(['RATING_UNDEFINED', 'HAVE_IT', 'NOT_INTERESTED']),
      volumeId: Schema.String,
      locale: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BooksVolumesRecommendedRateResponseSchema),
})

export const getBooksV1VolumesUseruploadedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      locale: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(40)),
      ),
      processingState: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'PROCESSING_STATE_UNDEFINED',
                'COMPLETED_FAILED',
                'COMPLETED_SUCCESS',
                'RUNNING',
              ]),
            ),
          ),
        ),
      ),
      source: Schema.optionalKey(Schema.String),
      startIndex: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      volumeId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VolumesSchema),
})

export const getBooksV1VolumesVolumeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ volumeId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      country: Schema.optionalKey(Schema.String),
      includeNonComicsSeries: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      partner: Schema.optionalKey(Schema.String),
      projection: Schema.optionalKey(Schema.Literals(['PROJECTION_UNDEFINED', 'FULL', 'LITE'])),
      source: Schema.optionalKey(Schema.String),
      user_library_consistent_read: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VolumeSchema),
})

export const getBooksV1VolumesVolumeIdAssociatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ volumeId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      association: Schema.optionalKey(
        Schema.Literals([
          'ASSOCIATION_UNDEFINED',
          'end-of-sample',
          'end-of-volume',
          'related-for-play',
        ]),
      ),
      locale: Schema.optionalKey(Schema.String),
      maxAllowedMaturityRating: Schema.optionalKey(
        Schema.Literals(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature']),
      ),
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VolumesSchema),
})

export const getBooksV1VolumesVolumeIdLayersLayerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ volumeId: Schema.String, layerId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      contentVersion: Schema.String,
      endOffset: Schema.optionalKey(Schema.String),
      endPosition: Schema.optionalKey(Schema.String),
      locale: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(200)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      showDeleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      source: Schema.optionalKey(Schema.String),
      startOffset: Schema.optionalKey(Schema.String),
      startPosition: Schema.optionalKey(Schema.String),
      updatedMax: Schema.optionalKey(Schema.String),
      updatedMin: Schema.optionalKey(Schema.String),
      volumeAnnotationsVersion: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VolumeannotationsSchema),
})

export const getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ volumeId: Schema.String, layerId: Schema.String, annotationId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      locale: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VolumeannotationSchema),
})

export const getBooksV1VolumesVolumeIdLayersLayerIdDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ volumeId: Schema.String, layerId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      contentVersion: Schema.String,
      annotationDataId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      h: Schema.optionalKey(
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
      locale: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(200)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      scale: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      source: Schema.optionalKey(Schema.String),
      updatedMax: Schema.optionalKey(Schema.String),
      updatedMin: Schema.optionalKey(Schema.String),
      w: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(AnnotationsdataSchema),
})

export const getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      volumeId: Schema.String,
      layerId: Schema.String,
      annotationDataId: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      contentVersion: Schema.String,
      allowWebDefinitions: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      h: Schema.optionalKey(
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
      locale: Schema.optionalKey(Schema.String),
      scale: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      source: Schema.optionalKey(Schema.String),
      w: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(DictionaryAnnotationdataSchema),
})

export const getBooksV1VolumesVolumeIdLayersummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ volumeId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      contentVersion: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(200)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LayersummariesSchema),
})

export const getBooksV1VolumesVolumeIdLayersummarySummaryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ volumeId: Schema.String, summaryId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      contentVersion: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LayersummarySchema),
})
