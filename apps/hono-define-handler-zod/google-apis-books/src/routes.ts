import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BooksAnnotationsRangeSchema = z.object({
  endOffset: z
    .string()
    .meta({ description: 'The offset from the ending position.' })
    .exactOptional(),
  endPosition: z
    .string()
    .meta({ description: 'The ending position for the range.' })
    .exactOptional(),
  startOffset: z
    .string()
    .meta({ description: 'The offset from the starting position.' })
    .exactOptional(),
  startPosition: z
    .string()
    .meta({ description: 'The starting position for the range.' })
    .exactOptional(),
})

export type BooksAnnotationsRange = z.infer<typeof BooksAnnotationsRangeSchema>

export const AnnotationSchema = z.object({
  afterSelectedText: z
    .string()
    .meta({
      description:
        'Anchor text after excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
    })
    .exactOptional(),
  beforeSelectedText: z
    .string()
    .meta({
      description:
        'Anchor text before excerpt. For requests, if the user bookmarked a screen that has no flowing text on it, then this field should be empty.',
    })
    .exactOptional(),
  clientVersionRanges: z
    .object({
      cfiRange: BooksAnnotationsRangeSchema.meta({
        description: 'Range in CFI format for this annotation sent by client.',
      }).exactOptional(),
      contentVersion: z
        .string()
        .meta({ description: 'Content version the client sent in.' })
        .exactOptional(),
      gbImageRange: BooksAnnotationsRangeSchema.meta({
        description: 'Range in GB image format for this annotation sent by client.',
      }).exactOptional(),
      gbTextRange: BooksAnnotationsRangeSchema.meta({
        description: 'Range in GB text format for this annotation sent by client.',
      }).exactOptional(),
      imageCfiRange: BooksAnnotationsRangeSchema.meta({
        description: 'Range in image CFI format for this annotation sent by client.',
      }).exactOptional(),
    })
    .meta({ description: 'Selection ranges sent from the client.' })
    .exactOptional(),
  created: z
    .string()
    .meta({ description: 'Timestamp for the created time of this annotation.' })
    .exactOptional(),
  currentVersionRanges: z
    .object({
      cfiRange: BooksAnnotationsRangeSchema.meta({
        description: 'Range in CFI format for this annotation for version above.',
      }).exactOptional(),
      contentVersion: z
        .string()
        .meta({ description: 'Content version applicable to ranges below.' })
        .exactOptional(),
      gbImageRange: BooksAnnotationsRangeSchema.meta({
        description: 'Range in GB image format for this annotation for version above.',
      }).exactOptional(),
      gbTextRange: BooksAnnotationsRangeSchema.meta({
        description: 'Range in GB text format for this annotation for version above.',
      }).exactOptional(),
      imageCfiRange: BooksAnnotationsRangeSchema.meta({
        description: 'Range in image CFI format for this annotation for version above.',
      }).exactOptional(),
    })
    .meta({ description: 'Selection ranges for the most recent content version.' })
    .exactOptional(),
  data: z.string().meta({ description: 'User-created data for this annotation.' }).exactOptional(),
  deleted: z
    .boolean()
    .meta({ description: 'Indicates that this annotation is deleted.' })
    .exactOptional(),
  highlightStyle: z
    .string()
    .meta({ description: 'The highlight style for this annotation.' })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'Id of this annotation, in the form of a GUID.' })
    .exactOptional(),
  kind: z.string().meta({ description: 'Resource type.' }).exactOptional(),
  layerId: z.string().meta({ description: 'The layer this annotation is for.' }).exactOptional(),
  layerSummary: z
    .object({
      allowedCharacterCount: z
        .int32()
        .meta({
          description: 'Maximum allowed characters on this layer, especially for the "copy" layer.',
        })
        .exactOptional(),
      limitType: z
        .string()
        .meta({
          description:
            'Type of limitation on this layer. "limited" or "unlimited" for the "copy" layer.',
        })
        .exactOptional(),
      remainingCharacterCount: z
        .int32()
        .meta({
          description:
            'Remaining allowed characters on this layer, especially for the "copy" layer.',
        })
        .exactOptional(),
    })
    .exactOptional(),
  pageIds: z
    .array(z.string())
    .meta({ description: 'Pages that this annotation spans.' })
    .exactOptional(),
  selectedText: z.string().meta({ description: 'Excerpt from the volume.' }).exactOptional(),
  selfLink: z.string().meta({ description: 'URL to this resource.' }).exactOptional(),
  updated: z
    .string()
    .meta({ description: 'Timestamp for the last time this annotation was modified.' })
    .exactOptional(),
  volumeId: z
    .string()
    .meta({ description: 'The volume that this annotation belongs to.' })
    .exactOptional(),
})

export type Annotation = z.infer<typeof AnnotationSchema>

export const AnnotationsSchema = z.object({
  items: z.array(AnnotationSchema).meta({ description: 'A list of annotations.' }).exactOptional(),
  kind: z.string().meta({ description: 'Resource type.' }).exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'Token to pass in for pagination for the next page. This will not be present if this request does not have more results.',
    })
    .exactOptional(),
  totalItems: z
    .int32()
    .meta({
      description:
        'Total number of annotations found. This may be greater than the number of notes returned in this response if results have been paginated.',
    })
    .exactOptional(),
})

export type Annotations = z.infer<typeof AnnotationsSchema>

export const AnnotationsSummarySchema = z.object({
  kind: z.string().exactOptional(),
  layers: z
    .array(
      z.object({
        allowedCharacterCount: z.int32().exactOptional(),
        layerId: z.string().exactOptional(),
        limitType: z.string().exactOptional(),
        remainingCharacterCount: z.int32().exactOptional(),
        updated: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type AnnotationsSummary = z.infer<typeof AnnotationsSummarySchema>

export const GeolayerdataSchema = z.object({
  common: z
    .object({
      lang: z
        .string()
        .meta({ description: 'The language of the information url and description.' })
        .exactOptional(),
      previewImageUrl: z
        .string()
        .meta({ description: 'The URL for the preview image information.' })
        .exactOptional(),
      snippet: z
        .string()
        .meta({ description: 'The description for this location.' })
        .exactOptional(),
      snippetUrl: z
        .string()
        .meta({ description: 'The URL for information for this location. Ex: wikipedia link.' })
        .exactOptional(),
      title: z
        .string()
        .meta({
          description:
            'The display title and localized canonical name to use when searching for this entity on Google search.',
        })
        .exactOptional(),
    })
    .exactOptional(),
  geo: z
    .object({
      boundary: z
        .array(z.string())
        .meta({
          description:
            'The boundary of the location as a set of loops containing pairs of latitude, longitude coordinates.',
        })
        .exactOptional(),
      cachePolicy: z
        .string()
        .meta({
          description: 'The cache policy active for this data. EX: UNRESTRICTED, RESTRICTED, NEVER',
        })
        .exactOptional(),
      countryCode: z
        .string()
        .meta({ description: 'The country code of the location.' })
        .exactOptional(),
      latitude: z.number().meta({ description: 'The latitude of the location.' }).exactOptional(),
      longitude: z.number().meta({ description: 'The longitude of the location.' }).exactOptional(),
      mapType: z
        .string()
        .meta({
          description:
            'The type of map that should be used for this location. EX: HYBRID, ROADMAP, SATELLITE, TERRAIN',
        })
        .exactOptional(),
      viewport: z
        .object({
          hi: z
            .object({ latitude: z.number().exactOptional(), longitude: z.number().exactOptional() })
            .exactOptional(),
          lo: z
            .object({ latitude: z.number().exactOptional(), longitude: z.number().exactOptional() })
            .exactOptional(),
        })
        .meta({
          description:
            'The viewport for showing this location. This is a latitude, longitude rectangle.',
        })
        .exactOptional(),
      zoom: z
        .int32()
        .meta({
          description:
            'The Zoom level to use for the map. Zoom levels between 0 (the lowest zoom level, in which the entire world can be seen on one map) to 21+ (down to individual buildings). See: https: //developers.google.com/maps/documentation/staticmaps/#Zoomlevels',
        })
        .exactOptional(),
    })
    .exactOptional(),
  kind: z.string().exactOptional(),
})

export type Geolayerdata = z.infer<typeof GeolayerdataSchema>

export const GeoAnnotationdataSchema = z.object({
  annotationType: z
    .string()
    .meta({ description: 'The type of annotation this data is for.' })
    .exactOptional(),
  data: GeolayerdataSchema.meta({
    description:
      "JSON encoded data for this geo annotation data. Emitted with name 'data' in JSON output. Either this or dict_data will be populated.",
  }).exactOptional(),
  encodedData: z
    .string()
    .meta({ description: 'Base64 encoded data for this annotation data.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Unique id for this annotation data.' }).exactOptional(),
  kind: z.string().meta({ description: 'Resource Type' }).exactOptional(),
  layerId: z.string().meta({ description: 'The Layer id for this data. *' }).exactOptional(),
  selfLink: z.string().meta({ description: 'URL for this resource. *' }).exactOptional(),
  updated: z
    .string()
    .meta({
      description:
        'Timestamp for the last time this data was updated. (RFC 3339 UTC date-time format).',
    })
    .exactOptional(),
  volumeId: z.string().meta({ description: 'The volume id for this data. *' }).exactOptional(),
})

export type GeoAnnotationdata = z.infer<typeof GeoAnnotationdataSchema>

export const AnnotationsdataSchema = z.object({
  items: z
    .array(GeoAnnotationdataSchema)
    .meta({ description: 'A list of Annotation Data.' })
    .exactOptional(),
  kind: z.string().meta({ description: 'Resource type' }).exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'Token to pass in for pagination for the next page. This will not be present if this request does not have more results.',
    })
    .exactOptional(),
  totalItems: z
    .int32()
    .meta({ description: 'The total number of volume annotations found.' })
    .exactOptional(),
})

export type Annotationsdata = z.infer<typeof AnnotationsdataSchema>

export const BooksCloudloadingResourceSchema = z.object({
  author: z.string().exactOptional(),
  processingState: z.string().exactOptional(),
  title: z.string().exactOptional(),
  volumeId: z.string().exactOptional(),
})

export type BooksCloudloadingResource = z.infer<typeof BooksCloudloadingResourceSchema>

export const BooksVolumesRecommendedRateResponseSchema = z.object({
  consistency_token: z.string().exactOptional(),
})

export type BooksVolumesRecommendedRateResponse = z.infer<
  typeof BooksVolumesRecommendedRateResponseSchema
>

export const BookshelfSchema = z.object({
  access: z
    .string()
    .meta({ description: 'Whether this bookshelf is PUBLIC or PRIVATE.' })
    .exactOptional(),
  created: z
    .string()
    .meta({
      description:
        'Created time for this bookshelf (formatted UTC timestamp with millisecond resolution).',
    })
    .exactOptional(),
  description: z.string().meta({ description: 'Description of this bookshelf.' }).exactOptional(),
  id: z.int32().meta({ description: 'Id of this bookshelf, only unique by user.' }).exactOptional(),
  kind: z.string().meta({ description: 'Resource type for bookshelf metadata.' }).exactOptional(),
  selfLink: z.string().meta({ description: 'URL to this resource.' }).exactOptional(),
  title: z.string().meta({ description: 'Title of this bookshelf.' }).exactOptional(),
  updated: z
    .string()
    .meta({
      description:
        'Last modified time of this bookshelf (formatted UTC timestamp with millisecond resolution).',
    })
    .exactOptional(),
  volumeCount: z
    .int32()
    .meta({ description: 'Number of volumes in this bookshelf.' })
    .exactOptional(),
  volumesLastUpdated: z
    .string()
    .meta({
      description:
        'Last time a volume was added or removed from this bookshelf (formatted UTC timestamp with millisecond resolution).',
    })
    .exactOptional(),
})

export type Bookshelf = z.infer<typeof BookshelfSchema>

export const BookshelvesSchema = z.object({
  items: z.array(BookshelfSchema).meta({ description: 'A list of bookshelves.' }).exactOptional(),
  kind: z.string().meta({ description: 'Resource type.' }).exactOptional(),
})

export type Bookshelves = z.infer<typeof BookshelvesSchema>

export const CategorySchema = z.object({
  items: z
    .array(
      z.object({
        badgeUrl: z.string().exactOptional(),
        categoryId: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .meta({ description: 'A list of onboarding categories.' })
    .exactOptional(),
  kind: z.string().meta({ description: 'Resource type.' }).exactOptional(),
})

export type Category = z.infer<typeof CategorySchema>

export const ConcurrentAccessRestrictionSchema = z.object({
  deviceAllowed: z
    .boolean()
    .meta({ description: 'Whether access is granted for this (user, device, volume).' })
    .exactOptional(),
  kind: z.string().meta({ description: 'Resource type.' }).exactOptional(),
  maxConcurrentDevices: z
    .int32()
    .meta({ description: 'The maximum number of concurrent access licenses for this volume.' })
    .exactOptional(),
  message: z.string().meta({ description: 'Error/warning message.' }).exactOptional(),
  nonce: z
    .string()
    .meta({
      description: 'Client nonce for verification. Download access and client-validation only.',
    })
    .exactOptional(),
  reasonCode: z.string().meta({ description: 'Error/warning reason code.' }).exactOptional(),
  restricted: z
    .boolean()
    .meta({ description: 'Whether this volume has any concurrent access restrictions.' })
    .exactOptional(),
  signature: z.string().meta({ description: 'Response signature.' }).exactOptional(),
  source: z
    .string()
    .meta({
      description:
        'Client app identifier for verification. Download access and client-validation only.',
    })
    .exactOptional(),
  timeWindowSeconds: z
    .int32()
    .meta({ description: 'Time in seconds for license auto-expiration.' })
    .exactOptional(),
  volumeId: z
    .string()
    .meta({ description: 'Identifies the volume for which this entry applies.' })
    .exactOptional(),
})

export type ConcurrentAccessRestriction = z.infer<typeof ConcurrentAccessRestrictionSchema>

export const DictlayerdataSchema = z.object({
  common: z
    .object({
      title: z
        .string()
        .meta({
          description:
            'The display title and localized canonical name to use when searching for this entity on Google search.',
        })
        .exactOptional(),
    })
    .exactOptional(),
  dict: z
    .object({
      source: z
        .object({ attribution: z.string().exactOptional(), url: z.string().exactOptional() })
        .meta({ description: 'The source, url and attribution for this dictionary data.' })
        .exactOptional(),
      words: z
        .array(
          z.object({
            derivatives: z
              .array(
                z.object({
                  source: z
                    .object({
                      attribution: z.string().exactOptional(),
                      url: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  text: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            examples: z
              .array(
                z.object({
                  source: z
                    .object({
                      attribution: z.string().exactOptional(),
                      url: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  text: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            senses: z
              .array(
                z.object({
                  conjugations: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  definitions: z
                    .array(
                      z.object({
                        definition: z.string().exactOptional(),
                        examples: z
                          .array(
                            z.object({
                              source: z
                                .object({
                                  attribution: z.string().exactOptional(),
                                  url: z.string().exactOptional(),
                                })
                                .exactOptional(),
                              text: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  partOfSpeech: z.string().exactOptional(),
                  pronunciation: z.string().exactOptional(),
                  pronunciationUrl: z.string().exactOptional(),
                  source: z
                    .object({
                      attribution: z.string().exactOptional(),
                      url: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  syllabification: z.string().exactOptional(),
                  synonyms: z
                    .array(
                      z.object({
                        source: z
                          .object({
                            attribution: z.string().exactOptional(),
                            url: z.string().exactOptional(),
                          })
                          .exactOptional(),
                        text: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            source: z
              .object({ attribution: z.string().exactOptional(), url: z.string().exactOptional() })
              .meta({
                description:
                  'The words with different meanings but not related words, e.g. "go" (game) and "go" (verb).',
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    })
    .exactOptional(),
  kind: z.string().exactOptional(),
})

export type Dictlayerdata = z.infer<typeof DictlayerdataSchema>

export const DictionaryAnnotationdataSchema = z.object({
  annotationType: z
    .string()
    .meta({ description: 'The type of annotation this data is for.' })
    .exactOptional(),
  data: DictlayerdataSchema.meta({
    description:
      "JSON encoded data for this dictionary annotation data. Emitted with name 'data' in JSON output. Either this or geo_data will be populated.",
  }).exactOptional(),
  encodedData: z
    .string()
    .meta({ description: 'Base64 encoded data for this annotation data.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Unique id for this annotation data.' }).exactOptional(),
  kind: z.string().meta({ description: 'Resource Type' }).exactOptional(),
  layerId: z.string().meta({ description: 'The Layer id for this data. *' }).exactOptional(),
  selfLink: z.string().meta({ description: 'URL for this resource. *' }).exactOptional(),
  updated: z
    .string()
    .meta({
      description:
        'Timestamp for the last time this data was updated. (RFC 3339 UTC date-time format).',
    })
    .exactOptional(),
  volumeId: z.string().meta({ description: 'The volume id for this data. *' }).exactOptional(),
})

export type DictionaryAnnotationdata = z.infer<typeof DictionaryAnnotationdataSchema>

export const DownloadAccessRestrictionSchema = z.object({
  deviceAllowed: z
    .boolean()
    .meta({
      description: 'If restricted, whether access is granted for this (user, device, volume).',
    })
    .exactOptional(),
  downloadsAcquired: z
    .int32()
    .meta({
      description:
        'If restricted, the number of content download licenses already acquired (including the requesting client, if licensed).',
    })
    .exactOptional(),
  justAcquired: z
    .boolean()
    .meta({ description: 'If deviceAllowed, whether access was just acquired with this request.' })
    .exactOptional(),
  kind: z.string().meta({ description: 'Resource type.' }).exactOptional(),
  maxDownloadDevices: z
    .int32()
    .meta({
      description:
        'If restricted, the maximum number of content download licenses for this volume.',
    })
    .exactOptional(),
  message: z.string().meta({ description: 'Error/warning message.' }).exactOptional(),
  nonce: z
    .string()
    .meta({
      description: 'Client nonce for verification. Download access and client-validation only.',
    })
    .exactOptional(),
  reasonCode: z
    .string()
    .meta({
      description:
        'Error/warning reason code. Additional codes may be added in the future. 0 OK 100 ACCESS_DENIED_PUBLISHER_LIMIT 101 ACCESS_DENIED_LIMIT 200 WARNING_USED_LAST_ACCESS',
    })
    .exactOptional(),
  restricted: z
    .boolean()
    .meta({ description: 'Whether this volume has any download access restrictions.' })
    .exactOptional(),
  signature: z.string().meta({ description: 'Response signature.' }).exactOptional(),
  source: z
    .string()
    .meta({
      description:
        'Client app identifier for verification. Download access and client-validation only.',
    })
    .exactOptional(),
  volumeId: z
    .string()
    .meta({ description: 'Identifies the volume for which this entry applies.' })
    .exactOptional(),
})

export type DownloadAccessRestriction = z.infer<typeof DownloadAccessRestrictionSchema>

export const ReadingPositionSchema = z.object({
  epubCfiPosition: z
    .string()
    .meta({ description: 'Position in an EPUB as a CFI.' })
    .exactOptional(),
  gbImagePosition: z
    .string()
    .meta({ description: 'Position in a volume for image-based content.' })
    .exactOptional(),
  gbTextPosition: z
    .string()
    .meta({ description: 'Position in a volume for text-based content.' })
    .exactOptional(),
  kind: z.string().meta({ description: 'Resource type for a reading position.' }).exactOptional(),
  pdfPosition: z.string().meta({ description: 'Position in a PDF file.' }).exactOptional(),
  updated: z
    .string()
    .meta({
      description:
        'Timestamp when this reading position was last updated (formatted UTC timestamp with millisecond resolution).',
    })
    .exactOptional(),
  volumeId: z
    .string()
    .meta({ description: 'Volume id associated with this reading position.' })
    .exactOptional(),
})

export type ReadingPosition = z.infer<typeof ReadingPositionSchema>

export const ReviewSchema = z.object({
  author: z
    .object({
      displayName: z.string().meta({ description: 'Name of this person.' }).exactOptional(),
    })
    .meta({ description: 'Author of this review.' })
    .exactOptional(),
  content: z.string().meta({ description: 'Review text.' }).exactOptional(),
  date: z.string().meta({ description: 'Date of this review.' }).exactOptional(),
  fullTextUrl: z
    .string()
    .meta({ description: 'URL for the full review text, for reviews gathered from the web.' })
    .exactOptional(),
  kind: z.string().meta({ description: 'Resource type for a review.' }).exactOptional(),
  rating: z
    .string()
    .meta({
      description:
        'Star rating for this review. Possible values are ONE, TWO, THREE, FOUR, FIVE or NOT_RATED.',
    })
    .exactOptional(),
  source: z
    .object({
      description: z.string().meta({ description: 'Name of the source.' }).exactOptional(),
      extraDescription: z
        .string()
        .meta({ description: 'Extra text about the source of the review.' })
        .exactOptional(),
      url: z.string().meta({ description: 'URL of the source of the review.' }).exactOptional(),
    })
    .meta({
      description:
        'Information regarding the source of this review, when the review is not from a Google Books user.',
    })
    .exactOptional(),
  title: z.string().meta({ description: 'Title for this review.' }).exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'Source type for this review. Possible values are EDITORIAL, WEB_USER or GOOGLE_USER.',
    })
    .exactOptional(),
  volumeId: z.string().meta({ description: 'Volume that this review is for.' }).exactOptional(),
})

export type Review = z.infer<typeof ReviewSchema>

export const VolumeseriesinfoSchema = z.object({
  bookDisplayNumber: z
    .string()
    .meta({
      description:
        'The display number string. This should be used only for display purposes and the actual sequence should be inferred from the below orderNumber.',
    })
    .exactOptional(),
  kind: z.string().meta({ description: 'Resource type.' }).exactOptional(),
  shortSeriesBookTitle: z
    .string()
    .meta({ description: 'Short book title in the context of the series.' })
    .exactOptional(),
  volumeSeries: z
    .array(
      z.object({
        issue: z
          .array(
            z.object({
              issueDisplayNumber: z.string().exactOptional(),
              issueOrderNumber: z.int32().exactOptional(),
            }),
          )
          .meta({
            description: 'List of issues. Applicable only for Collection Edition and Omnibus.',
          })
          .exactOptional(),
        orderNumber: z
          .int32()
          .meta({ description: 'The book order number in the series.' })
          .exactOptional(),
        seriesBookType: z
          .string()
          .meta({
            description:
              'The book type in the context of series. Examples - Single Issue, Collection Edition, etc.',
          })
          .exactOptional(),
        seriesId: z.string().meta({ description: 'The series id.' }).exactOptional(),
      }),
    )
    .exactOptional(),
})

export type Volumeseriesinfo = z.infer<typeof VolumeseriesinfoSchema>

export const VolumeSchema = z.object({
  accessInfo: z
    .object({
      accessViewStatus: z
        .string()
        .meta({
          description:
            'Combines the access and viewability of this volume into a single status field for this user. Values can be FULL_PURCHASED, FULL_PUBLIC_DOMAIN, SAMPLE or NONE. (In LITE projection.)',
        })
        .exactOptional(),
      country: z
        .string()
        .meta({
          description:
            'The two-letter ISO_3166-1 country code for which this access information is valid. (In LITE projection.)',
        })
        .exactOptional(),
      downloadAccess: DownloadAccessRestrictionSchema.meta({
        description: "Information about a volume's download license access restrictions.",
      }).exactOptional(),
      driveImportedContentLink: z
        .string()
        .meta({
          description:
            'URL to the Google Drive viewer if this volume is uploaded by the user by selecting the file from Google Drive.',
        })
        .exactOptional(),
      embeddable: z
        .boolean()
        .meta({
          description:
            'Whether this volume can be embedded in a viewport using the Embedded Viewer API.',
        })
        .exactOptional(),
      epub: z
        .object({
          acsTokenLink: z
            .string()
            .meta({
              description: 'URL to retrieve ACS token for epub download. (In LITE projection.)',
            })
            .exactOptional(),
          downloadLink: z
            .string()
            .meta({ description: 'URL to download epub. (In LITE projection.)' })
            .exactOptional(),
          isAvailable: z
            .boolean()
            .meta({
              description:
                'Is a flowing text epub available either as public domain or for purchase. (In LITE projection.)',
            })
            .exactOptional(),
        })
        .meta({ description: 'Information about epub content. (In LITE projection.)' })
        .exactOptional(),
      explicitOfflineLicenseManagement: z
        .boolean()
        .meta({
          description:
            'Whether this volume requires that the client explicitly request offline download license rather than have it done automatically when loading the content, if the client supports it.',
        })
        .exactOptional(),
      pdf: z
        .object({
          acsTokenLink: z
            .string()
            .meta({
              description: 'URL to retrieve ACS token for pdf download. (In LITE projection.)',
            })
            .exactOptional(),
          downloadLink: z
            .string()
            .meta({ description: 'URL to download pdf. (In LITE projection.)' })
            .exactOptional(),
          isAvailable: z
            .boolean()
            .meta({
              description:
                'Is a scanned image pdf available either as public domain or for purchase. (In LITE projection.)',
            })
            .exactOptional(),
        })
        .meta({ description: 'Information about pdf content. (In LITE projection.)' })
        .exactOptional(),
      publicDomain: z
        .boolean()
        .meta({
          description: 'Whether or not this book is public domain in the country listed above.',
        })
        .exactOptional(),
      quoteSharingAllowed: z
        .boolean()
        .meta({ description: 'Whether quote sharing is allowed for this volume.' })
        .exactOptional(),
      textToSpeechPermission: z
        .string()
        .meta({
          description:
            'Whether text-to-speech is permitted for this volume. Values can be ALLOWED, ALLOWED_FOR_ACCESSIBILITY, or NOT_ALLOWED.',
        })
        .exactOptional(),
      viewOrderUrl: z
        .string()
        .meta({
          description:
            'For ordered but not yet processed orders, we give a URL that can be used to go to the appropriate Google Wallet page.',
        })
        .exactOptional(),
      viewability: z
        .string()
        .meta({
          description:
            'The read access of a volume. Possible values are PARTIAL, ALL_PAGES, NO_PAGES or UNKNOWN. This value depends on the country listed above. A value of PARTIAL means that the publisher has allowed some portion of the volume to be viewed publicly, without purchase. This can apply to eBooks as well as non-eBooks. Public domain books will always have a value of ALL_PAGES.',
        })
        .exactOptional(),
      webReaderLink: z
        .string()
        .meta({
          description:
            'URL to read this volume on the Google Books site. Link will not allow users to read non-viewable volumes.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Any information about a volume related to reading or obtaining that volume text. This information can depend on country (books may be public domain in one country but not in another, e.g.).',
    })
    .exactOptional(),
  etag: z
    .string()
    .meta({
      description:
        'Opaque identifier for a specific version of a volume resource. (In LITE projection)',
    })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'Unique identifier for a volume. (In LITE projection.)' })
    .exactOptional(),
  kind: z
    .string()
    .meta({ description: 'Resource type for a volume. (In LITE projection.)' })
    .exactOptional(),
  layerInfo: z
    .object({
      layers: z
        .array(
          z.object({
            layerId: z
              .string()
              .meta({ description: 'The layer id of this layer (e.g. "geo").' })
              .exactOptional(),
            volumeAnnotationsVersion: z
              .string()
              .meta({
                description:
                  "The current version of this layer's volume annotations. Note that this version applies only to the data in the books.layers.volumeAnnotations.* responses. The actual annotation data is versioned separately.",
              })
              .exactOptional(),
          }),
        )
        .meta({
          description: 'A layer should appear here if and only if the layer exists for this book.',
        })
        .exactOptional(),
    })
    .meta({
      description: 'What layers exist in this volume and high level information about them.',
    })
    .exactOptional(),
  recommendedInfo: z
    .object({
      explanation: z
        .string()
        .meta({ description: 'A text explaining why this volume is recommended.' })
        .exactOptional(),
    })
    .meta({ description: 'Recommendation related information for this volume.' })
    .exactOptional(),
  saleInfo: z
    .object({
      buyLink: z
        .string()
        .meta({
          description: 'URL to purchase this volume on the Google Books site. (In LITE projection)',
        })
        .exactOptional(),
      country: z
        .string()
        .meta({
          description:
            'The two-letter ISO_3166-1 country code for which this sale information is valid. (In LITE projection.)',
        })
        .exactOptional(),
      isEbook: z
        .boolean()
        .meta({
          description:
            'Whether or not this volume is an eBook (can be added to the My eBooks shelf).',
        })
        .exactOptional(),
      listPrice: z
        .object({
          amount: z
            .number()
            .meta({ description: 'Amount in the currency listed below. (In LITE projection.)' })
            .exactOptional(),
          currencyCode: z
            .string()
            .meta({ description: 'An ISO 4217, three-letter currency code. (In LITE projection.)' })
            .exactOptional(),
        })
        .meta({ description: 'Suggested retail price. (In LITE projection.)' })
        .exactOptional(),
      offers: z
        .array(
          z.object({
            finskyOfferType: z
              .int32()
              .meta({ description: 'The finsky offer type (e.g., PURCHASE=0 RENTAL=3)' })
              .exactOptional(),
            giftable: z
              .boolean()
              .meta({ description: 'Indicates whether the offer is giftable.' })
              .exactOptional(),
            listPrice: z
              .object({
                amountInMicros: z.number().exactOptional(),
                currencyCode: z.string().exactOptional(),
              })
              .meta({ description: 'Offer list (=undiscounted) price in Micros.' })
              .exactOptional(),
            rentalDuration: z
              .object({ count: z.number().exactOptional(), unit: z.string().exactOptional() })
              .meta({ description: 'The rental duration (for rental offers only).' })
              .exactOptional(),
            retailPrice: z
              .object({
                amountInMicros: z.number().exactOptional(),
                currencyCode: z.string().exactOptional(),
              })
              .meta({ description: 'Offer retail (=discounted) price in Micros' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Offers available for this volume (sales and rentals).' })
        .exactOptional(),
      onSaleDate: z
        .string()
        .meta({ description: 'The date on which this book is available for sale.' })
        .exactOptional(),
      retailPrice: z
        .object({
          amount: z
            .number()
            .meta({ description: 'Amount in the currency listed below. (In LITE projection.)' })
            .exactOptional(),
          currencyCode: z
            .string()
            .meta({ description: 'An ISO 4217, three-letter currency code. (In LITE projection.)' })
            .exactOptional(),
        })
        .meta({
          description:
            'The actual selling price of the book. This is the same as the suggested retail or list price unless there are offers or discounts on this volume. (In LITE projection.)',
        })
        .exactOptional(),
      saleability: z
        .string()
        .meta({
          description:
            'Whether or not this book is available for sale or offered for free in the Google eBookstore for the country listed above. Possible values are FOR_SALE, FOR_RENTAL_ONLY, FOR_SALE_AND_RENTAL, FREE, NOT_FOR_SALE, or FOR_PREORDER.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Any information about a volume related to the eBookstore and/or purchaseability. This information can depend on the country where the request originates from (i.e. books may not be for sale in certain countries).',
    })
    .exactOptional(),
  searchInfo: z
    .object({
      textSnippet: z
        .string()
        .meta({ description: 'A text snippet containing the search query.' })
        .exactOptional(),
    })
    .meta({ description: 'Search result information related to this volume.' })
    .exactOptional(),
  selfLink: z
    .string()
    .meta({ description: 'URL to this resource. (In LITE projection.)' })
    .exactOptional(),
  userInfo: z
    .object({
      acquiredTime: z
        .string()
        .meta({
          description:
            'Timestamp when this volume was acquired by the user. (RFC 3339 UTC date-time format) Acquiring includes purchase, user upload, receiving family sharing, etc.',
        })
        .exactOptional(),
      acquisitionType: z
        .int32()
        .meta({ description: 'How this volume was acquired.' })
        .exactOptional(),
      copy: z
        .object({
          allowedCharacterCount: z.int32().exactOptional(),
          limitType: z.string().exactOptional(),
          remainingCharacterCount: z.int32().exactOptional(),
          updated: z.string().exactOptional(),
        })
        .meta({ description: 'Copy/Paste accounting information.' })
        .exactOptional(),
      entitlementType: z
        .int32()
        .meta({ description: 'Whether this volume is purchased, sample, pd download etc.' })
        .exactOptional(),
      familySharing: z
        .object({
          familyRole: z
            .string()
            .meta({ description: 'The role of the user in the family.' })
            .exactOptional(),
          isSharingAllowed: z
            .boolean()
            .meta({
              description:
                'Whether or not this volume can be shared with the family by the user. This includes sharing eligibility of both the volume and the user. If the value is true, the user can initiate a family sharing action.',
            })
            .exactOptional(),
          isSharingDisabledByFop: z
            .boolean()
            .meta({
              description:
                'Whether or not sharing this volume is temporarily disabled due to issues with the Family Wallet.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Information on the ability to share with the family.' })
        .exactOptional(),
      isFamilySharedFromUser: z
        .boolean()
        .meta({ description: 'Whether or not the user shared this volume with the family.' })
        .exactOptional(),
      isFamilySharedToUser: z
        .boolean()
        .meta({
          description: 'Whether or not the user received this volume through family sharing.',
        })
        .exactOptional(),
      isFamilySharingAllowed: z
        .boolean()
        .meta({ description: 'Deprecated: Replaced by familySharing.' })
        .exactOptional(),
      isFamilySharingDisabledByFop: z
        .boolean()
        .meta({ description: 'Deprecated: Replaced by familySharing.' })
        .exactOptional(),
      isInMyBooks: z
        .boolean()
        .meta({ description: 'Whether or not this volume is currently in "my books."' })
        .exactOptional(),
      isPreordered: z
        .boolean()
        .meta({
          description:
            'Whether or not this volume was pre-ordered by the authenticated user making the request. (In LITE projection.)',
        })
        .exactOptional(),
      isPurchased: z
        .boolean()
        .meta({
          description:
            'Whether or not this volume was purchased by the authenticated user making the request. (In LITE projection.)',
        })
        .exactOptional(),
      isUploaded: z
        .boolean()
        .meta({ description: 'Whether or not this volume was user uploaded.' })
        .exactOptional(),
      readingPosition: ReadingPositionSchema.meta({
        description:
          "The user's current reading position in the volume, if one is available. (In LITE projection.)",
      }).exactOptional(),
      rentalPeriod: z
        .object({ endUtcSec: z.string().exactOptional(), startUtcSec: z.string().exactOptional() })
        .meta({ description: 'Period during this book is/was a valid rental.' })
        .exactOptional(),
      rentalState: z
        .string()
        .meta({ description: 'Whether this book is an active or an expired rental.' })
        .exactOptional(),
      review: ReviewSchema.meta({
        description: "This user's review of this volume, if one exists.",
      }).exactOptional(),
      updated: z
        .string()
        .meta({
          description:
            'Timestamp when this volume was last modified by a user action, such as a reading position update, volume purchase or writing a review. (RFC 3339 UTC date-time format).',
        })
        .exactOptional(),
      userUploadedVolumeInfo: z
        .object({ processingState: z.string().exactOptional() })
        .exactOptional(),
    })
    .meta({
      description:
        'User specific information related to this volume. (e.g. page this user last read or whether they purchased this book)',
    })
    .exactOptional(),
  volumeInfo: z
    .object({
      allowAnonLogging: z
        .boolean()
        .meta({ description: 'Whether anonymous logging should be allowed.' })
        .exactOptional(),
      authors: z
        .array(z.string())
        .meta({
          description:
            'The names of the authors and/or editors for this volume. (In LITE projection)',
        })
        .exactOptional(),
      averageRating: z
        .number()
        .meta({ description: 'The mean review rating for this volume. (min = 1.0, max = 5.0)' })
        .exactOptional(),
      canonicalVolumeLink: z
        .string()
        .meta({ description: 'Canonical URL for a volume. (In LITE projection.)' })
        .exactOptional(),
      categories: z
        .array(z.string())
        .meta({ description: 'A list of subject categories, such as "Fiction", "Suspense", etc.' })
        .exactOptional(),
      comicsContent: z
        .boolean()
        .meta({ description: 'Whether the volume has comics content.' })
        .exactOptional(),
      contentVersion: z
        .string()
        .meta({
          description:
            'An identifier for the version of the volume content (text & images). (In LITE projection)',
        })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description:
            'A synopsis of the volume. The text of the description is formatted in HTML and includes simple formatting elements, such as b, i, and br tags. (In LITE projection.)',
        })
        .exactOptional(),
      dimensions: z
        .object({
          height: z
            .string()
            .meta({ description: 'Height or length of this volume (in cm).' })
            .exactOptional(),
          thickness: z
            .string()
            .meta({ description: 'Thickness of this volume (in cm).' })
            .exactOptional(),
          width: z.string().meta({ description: 'Width of this volume (in cm).' }).exactOptional(),
        })
        .meta({ description: 'Physical dimensions of this volume.' })
        .exactOptional(),
      imageLinks: z
        .object({
          extraLarge: z
            .string()
            .meta({
              description:
                'Image link for extra large size (width of ~1280 pixels). (In LITE projection)',
            })
            .exactOptional(),
          large: z
            .string()
            .meta({
              description: 'Image link for large size (width of ~800 pixels). (In LITE projection)',
            })
            .exactOptional(),
          medium: z
            .string()
            .meta({
              description:
                'Image link for medium size (width of ~575 pixels). (In LITE projection)',
            })
            .exactOptional(),
          small: z
            .string()
            .meta({
              description: 'Image link for small size (width of ~300 pixels). (In LITE projection)',
            })
            .exactOptional(),
          smallThumbnail: z
            .string()
            .meta({
              description:
                'Image link for small thumbnail size (width of ~80 pixels). (In LITE projection)',
            })
            .exactOptional(),
          thumbnail: z
            .string()
            .meta({
              description:
                'Image link for thumbnail size (width of ~128 pixels). (In LITE projection)',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'A list of image links for all the sizes that are available. (In LITE projection.)',
        })
        .exactOptional(),
      industryIdentifiers: z
        .array(
          z.object({
            identifier: z
              .string()
              .meta({ description: 'Industry specific volume identifier.' })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  'Identifier type. Possible values are ISBN_10, ISBN_13, ISSN and OTHER.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Industry standard identifiers for this volume.' })
        .exactOptional(),
      infoLink: z
        .string()
        .meta({
          description:
            'URL to view information about this volume on the Google Books site. (In LITE projection)',
        })
        .exactOptional(),
      language: z
        .string()
        .meta({
          description:
            "Best language for this volume (based on content). It is the two-letter ISO 639-1 code such as 'fr', 'en', etc.",
        })
        .exactOptional(),
      mainCategory: z
        .string()
        .meta({
          description:
            'The main category to which this volume belongs. It will be the category from the categories list returned below that has the highest weight.',
        })
        .exactOptional(),
      maturityRating: z.string().exactOptional(),
      pageCount: z
        .int32()
        .meta({ description: 'Total number of pages as per publisher metadata.' })
        .exactOptional(),
      panelizationSummary: z
        .object({
          containsEpubBubbles: z.boolean().exactOptional(),
          containsImageBubbles: z.boolean().exactOptional(),
          epubBubbleVersion: z.string().exactOptional(),
          imageBubbleVersion: z.string().exactOptional(),
        })
        .meta({ description: 'A top-level summary of the panelization info in this volume.' })
        .exactOptional(),
      previewLink: z
        .string()
        .meta({ description: 'URL to preview this volume on the Google Books site.' })
        .exactOptional(),
      printType: z
        .string()
        .meta({
          description: 'Type of publication of this volume. Possible values are BOOK or MAGAZINE.',
        })
        .exactOptional(),
      printedPageCount: z
        .int32()
        .meta({ description: 'Total number of printed pages in generated pdf representation.' })
        .exactOptional(),
      publishedDate: z
        .string()
        .meta({ description: 'Date of publication. (In LITE projection.)' })
        .exactOptional(),
      publisher: z
        .string()
        .meta({ description: 'Publisher of this volume. (In LITE projection.)' })
        .exactOptional(),
      ratingsCount: z
        .int32()
        .meta({ description: 'The number of review ratings for this volume.' })
        .exactOptional(),
      readingModes: z
        .object({ image: z.boolean().exactOptional(), text: z.boolean().exactOptional() })
        .meta({ description: 'The reading modes available for this volume.' })
        .exactOptional(),
      samplePageCount: z
        .int32()
        .meta({ description: 'Total number of sample pages as per publisher metadata.' })
        .exactOptional(),
      seriesInfo: VolumeseriesinfoSchema.exactOptional(),
      subtitle: z
        .string()
        .meta({ description: 'Volume subtitle. (In LITE projection.)' })
        .exactOptional(),
      title: z
        .string()
        .meta({ description: 'Volume title. (In LITE projection.)' })
        .exactOptional(),
    })
    .meta({ description: 'General volume information.' })
    .exactOptional(),
})

export type Volume = z.infer<typeof VolumeSchema>

export const DiscoveryclustersSchema = z.object({
  clusters: z
    .array(
      z.object({
        banner_with_content_container: z
          .object({
            fillColorArgb: z.string().exactOptional(),
            imageUrl: z.string().exactOptional(),
            maskColorArgb: z.string().exactOptional(),
            moreButtonText: z.string().exactOptional(),
            moreButtonUrl: z.string().exactOptional(),
            textColorArgb: z.string().exactOptional(),
          })
          .exactOptional(),
        subTitle: z.string().exactOptional(),
        title: z.string().exactOptional(),
        totalVolumes: z.int32().exactOptional(),
        uid: z.string().exactOptional(),
        volumes: z.array(VolumeSchema).exactOptional(),
      }),
    )
    .exactOptional(),
  kind: z.string().meta({ description: 'Resorce type.' }).exactOptional(),
  totalClusters: z.int32().exactOptional(),
})

export type Discoveryclusters = z.infer<typeof DiscoveryclustersSchema>

export const DownloadAccessesSchema = z.object({
  downloadAccessList: z
    .array(DownloadAccessRestrictionSchema)
    .meta({ description: 'A list of download access responses.' })
    .exactOptional(),
  kind: z.string().meta({ description: 'Resource type.' }).exactOptional(),
})

export type DownloadAccesses = z.infer<typeof DownloadAccessesSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const FamilyInfoSchema = z.object({
  kind: z.string().meta({ description: 'Resource type.' }).exactOptional(),
  membership: z
    .object({
      acquirePermission: z
        .string()
        .meta({ description: 'Restrictions on user buying and acquiring content.' })
        .exactOptional(),
      ageGroup: z.string().meta({ description: 'The age group of the user.' }).exactOptional(),
      allowedMaturityRating: z
        .string()
        .meta({ description: 'The maximum allowed maturity rating for the user.' })
        .exactOptional(),
      isInFamily: z.boolean().exactOptional(),
      role: z.string().meta({ description: 'The role of the user in the family.' }).exactOptional(),
    })
    .meta({ description: 'Family membership info of the user that made the request.' })
    .exactOptional(),
})

export type FamilyInfo = z.infer<typeof FamilyInfoSchema>

export const LayersummarySchema = z.object({
  annotationCount: z
    .int32()
    .meta({ description: 'The number of annotations for this layer.' })
    .exactOptional(),
  annotationTypes: z
    .array(z.string())
    .meta({ description: 'The list of annotation types contained for this layer.' })
    .exactOptional(),
  annotationsDataLink: z
    .string()
    .meta({ description: 'Link to get data for this annotation.' })
    .exactOptional(),
  annotationsLink: z
    .string()
    .meta({ description: 'The link to get the annotations for this layer.' })
    .exactOptional(),
  contentVersion: z
    .string()
    .meta({ description: 'The content version this resource is for.' })
    .exactOptional(),
  dataCount: z
    .int32()
    .meta({ description: 'The number of data items for this layer.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Unique id of this layer summary.' }).exactOptional(),
  kind: z.string().meta({ description: 'Resource Type' }).exactOptional(),
  layerId: z.string().meta({ description: 'The layer id for this summary.' }).exactOptional(),
  selfLink: z.string().meta({ description: 'URL to this resource.' }).exactOptional(),
  updated: z
    .string()
    .meta({
      description:
        'Timestamp for the last time an item in this layer was updated. (RFC 3339 UTC date-time format).',
    })
    .exactOptional(),
  volumeAnnotationsVersion: z
    .string()
    .meta({
      description:
        "The current version of this layer's volume annotations. Note that this version applies only to the data in the books.layers.volumeAnnotations.* responses. The actual annotation data is versioned separately.",
    })
    .exactOptional(),
  volumeId: z.string().meta({ description: 'The volume id this resource is for.' }).exactOptional(),
})

export type Layersummary = z.infer<typeof LayersummarySchema>

export const LayersummariesSchema = z.object({
  items: z
    .array(LayersummarySchema)
    .meta({ description: 'A list of layer summary items.' })
    .exactOptional(),
  kind: z.string().meta({ description: 'Resource type.' }).exactOptional(),
  totalItems: z
    .int32()
    .meta({ description: 'The total number of layer summaries found.' })
    .exactOptional(),
})

export type Layersummaries = z.infer<typeof LayersummariesSchema>

export const MetadataSchema = z.object({
  items: z
    .array(
      z.object({
        download_url: z.string().exactOptional(),
        encrypted_key: z.string().exactOptional(),
        language: z.string().exactOptional(),
        size: z.string().exactOptional(),
        version: z.string().exactOptional(),
      }),
    )
    .meta({ description: 'A list of offline dictionary metadata.' })
    .exactOptional(),
  kind: z.string().meta({ description: 'Resource type.' }).exactOptional(),
})

export type Metadata = z.infer<typeof MetadataSchema>

export const NotificationSchema = z.object({
  body: z.string().exactOptional(),
  crmExperimentIds: z
    .array(z.string())
    .meta({ description: 'The list of crm experiment ids.' })
    .exactOptional(),
  doc_id: z.string().exactOptional(),
  doc_type: z.string().exactOptional(),
  dont_show_notification: z.boolean().exactOptional(),
  iconUrl: z.string().exactOptional(),
  is_document_mature: z.boolean().exactOptional(),
  kind: z.string().meta({ description: 'Resource type.' }).exactOptional(),
  notificationGroup: z.string().exactOptional(),
  notification_type: z.string().exactOptional(),
  pcampaign_id: z.string().exactOptional(),
  reason: z.string().exactOptional(),
  show_notification_settings_action: z.boolean().exactOptional(),
  targetUrl: z.string().exactOptional(),
  timeToExpireMs: z.string().exactOptional(),
  title: z.string().exactOptional(),
})

export type Notification = z.infer<typeof NotificationSchema>

export const OffersSchema = z.object({
  items: z
    .array(
      z.object({
        artUrl: z.string().exactOptional(),
        gservicesKey: z.string().exactOptional(),
        id: z.string().exactOptional(),
        items: z
          .array(
            z.object({
              author: z.string().exactOptional(),
              canonicalVolumeLink: z.string().exactOptional(),
              coverUrl: z.string().exactOptional(),
              description: z.string().exactOptional(),
              title: z.string().exactOptional(),
              volumeId: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .meta({ description: 'A list of offers.' })
    .exactOptional(),
  kind: z.string().meta({ description: 'Resource type.' }).exactOptional(),
})

export type Offers = z.infer<typeof OffersSchema>

export const RequestAccessDataSchema = z.object({
  concurrentAccess: ConcurrentAccessRestrictionSchema.meta({
    description: 'A concurrent access response.',
  }).exactOptional(),
  downloadAccess: DownloadAccessRestrictionSchema.meta({
    description: 'A download access response.',
  }).exactOptional(),
  kind: z.string().meta({ description: 'Resource type.' }).exactOptional(),
})

export type RequestAccessData = z.infer<typeof RequestAccessDataSchema>

export const SeriesSchema = z.object({
  kind: z.string().meta({ description: 'Resource type.' }).exactOptional(),
  series: z
    .array(
      z.object({
        bannerImageUrl: z.string().exactOptional(),
        eligibleForSubscription: z.boolean().exactOptional(),
        imageUrl: z.string().exactOptional(),
        isComplete: z.boolean().exactOptional(),
        seriesFormatType: z.string().exactOptional(),
        seriesId: z.string().exactOptional(),
        seriesSubscriptionReleaseInfo: z
          .object({
            cancelTime: z.string().exactOptional(),
            currentReleaseInfo: z
              .object({
                amountInMicros: z.number().exactOptional(),
                currencyCode: z.string().exactOptional(),
                releaseNumber: z.string().exactOptional(),
                releaseTime: z.string().exactOptional(),
              })
              .exactOptional(),
            nextReleaseInfo: z
              .object({
                amountInMicros: z.number().exactOptional(),
                currencyCode: z.string().exactOptional(),
                releaseNumber: z.string().exactOptional(),
                releaseTime: z.string().exactOptional(),
              })
              .exactOptional(),
            seriesSubscriptionType: z.string().exactOptional(),
          })
          .exactOptional(),
        seriesType: z.string().exactOptional(),
        subscriptionId: z.string().exactOptional(),
        title: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type Series = z.infer<typeof SeriesSchema>

export const SeriesmembershipSchema = z.object({
  kind: z.string().meta({ description: 'Resorce type.' }).exactOptional(),
  member: z.array(VolumeSchema).exactOptional(),
  nextPageToken: z.string().exactOptional(),
})

export type Seriesmembership = z.infer<typeof SeriesmembershipSchema>

export const UsersettingsSchema = z.object({
  kind: z.string().meta({ description: 'Resource type.' }).exactOptional(),
  notesExport: z
    .object({ folderName: z.string().exactOptional(), isEnabled: z.boolean().exactOptional() })
    .meta({ description: 'User settings in sub-objects, each for different purposes.' })
    .exactOptional(),
  notification: z
    .object({
      matchMyInterests: z.object({ opted_state: z.string().exactOptional() }).exactOptional(),
      moreFromAuthors: z.object({ opted_state: z.string().exactOptional() }).exactOptional(),
      moreFromSeries: z.object({ opted_state: z.string().exactOptional() }).exactOptional(),
      priceDrop: z.object({ opted_state: z.string().exactOptional() }).exactOptional(),
      rewardExpirations: z.object({ opted_state: z.string().exactOptional() }).exactOptional(),
    })
    .exactOptional(),
})

export type Usersettings = z.infer<typeof UsersettingsSchema>

export const Volume2Schema = z.object({
  items: z.array(VolumeSchema).meta({ description: 'A list of volumes.' }).exactOptional(),
  kind: z.string().meta({ description: 'Resource type.' }).exactOptional(),
  nextPageToken: z.string().exactOptional(),
})

export type Volume2 = z.infer<typeof Volume2Schema>

export const VolumeannotationSchema = z.object({
  annotationDataId: z
    .string()
    .meta({ description: 'The annotation data id for this volume annotation.' })
    .exactOptional(),
  annotationDataLink: z
    .string()
    .meta({ description: 'Link to get data for this annotation.' })
    .exactOptional(),
  annotationType: z
    .string()
    .meta({ description: 'The type of annotation this is.' })
    .exactOptional(),
  contentRanges: z
    .object({
      cfiRange: BooksAnnotationsRangeSchema.meta({
        description: 'Range in CFI format for this annotation for version above.',
      }).exactOptional(),
      contentVersion: z
        .string()
        .meta({ description: 'Content version applicable to ranges below.' })
        .exactOptional(),
      gbImageRange: BooksAnnotationsRangeSchema.meta({
        description: 'Range in GB image format for this annotation for version above.',
      }).exactOptional(),
      gbTextRange: BooksAnnotationsRangeSchema.meta({
        description: 'Range in GB text format for this annotation for version above.',
      }).exactOptional(),
    })
    .meta({ description: 'The content ranges to identify the selected text.' })
    .exactOptional(),
  data: z.string().meta({ description: 'Data for this annotation.' }).exactOptional(),
  deleted: z
    .boolean()
    .meta({ description: 'Indicates that this annotation is deleted.' })
    .exactOptional(),
  id: z.string().meta({ description: 'Unique id of this volume annotation.' }).exactOptional(),
  kind: z.string().meta({ description: 'Resource Type' }).exactOptional(),
  layerId: z.string().meta({ description: 'The Layer this annotation is for.' }).exactOptional(),
  pageIds: z.array(z.string()).meta({ description: 'Pages the annotation spans.' }).exactOptional(),
  selectedText: z.string().meta({ description: 'Excerpt from the volume.' }).exactOptional(),
  selfLink: z.string().meta({ description: 'URL to this resource.' }).exactOptional(),
  updated: z
    .string()
    .meta({
      description:
        'Timestamp for the last time this anntoation was updated. (RFC 3339 UTC date-time format).',
    })
    .exactOptional(),
  volumeId: z.string().meta({ description: 'The Volume this annotation is for.' }).exactOptional(),
})

export type Volumeannotation = z.infer<typeof VolumeannotationSchema>

export const VolumeannotationsSchema = z.object({
  items: z
    .array(VolumeannotationSchema)
    .meta({ description: 'A list of volume annotations.' })
    .exactOptional(),
  kind: z.string().meta({ description: 'Resource type' }).exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'Token to pass in for pagination for the next page. This will not be present if this request does not have more results.',
    })
    .exactOptional(),
  totalItems: z
    .int32()
    .meta({ description: 'The total number of volume annotations found.' })
    .exactOptional(),
  version: z
    .string()
    .meta({
      description:
        "The version string for all of the volume annotations in this layer (not just the ones in this response). Note: the version string doesn't apply to the annotation data, just the information in this response (e.g. the location of annotations in the book).",
    })
    .exactOptional(),
})

export type Volumeannotations = z.infer<typeof VolumeannotationsSchema>

export const VolumesSchema = z.object({
  items: z.array(VolumeSchema).meta({ description: 'A list of volumes.' }).exactOptional(),
  kind: z.string().meta({ description: 'Resource type.' }).exactOptional(),
  totalItems: z
    .int32()
    .meta({
      description:
        'Total number of volumes found. This might be greater than the number of volumes returned in this response if results have been paginated.',
    })
    .exactOptional(),
})

export type Volumes = z.infer<typeof VolumesSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    drive_document_id: z.string().exactOptional(),
    mime_type: z.string().exactOptional(),
    name: z.string().exactOptional(),
    upload_client_token: z.string().exactOptional(),
  }),
  response: BooksCloudloadingResourceSchema,
})

export const postBooksV1CloudloadingDeleteBookHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    volumeId: z.string(),
  }),
  response: EmptySchema,
})

export const postBooksV1CloudloadingUpdateBookHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: BooksCloudloadingResourceSchema,
  response: BooksCloudloadingResourceSchema,
})

export const getBooksV1DictionaryListOfflineMetadataHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    cpksver: z.string(),
  }),
  response: MetadataSchema,
})

export const getBooksV1FamilysharingGetFamilyInfoHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    source: z.string().exactOptional(),
  }),
  response: FamilyInfoSchema,
})

export const postBooksV1FamilysharingShareHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    docId: z.string().exactOptional(),
    source: z.string().exactOptional(),
    volumeId: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const postBooksV1FamilysharingUnshareHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    docId: z.string().exactOptional(),
    source: z.string().exactOptional(),
    volumeId: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const getBooksV1MyconfigGetUserSettingsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    country: z.string().exactOptional(),
  }),
  response: UsersettingsSchema,
})

export const postBooksV1MyconfigReleaseDownloadAccessHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    cpksver: z.string(),
    volumeIds: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    locale: z.string().exactOptional(),
    source: z.string().exactOptional(),
  }),
  response: DownloadAccessesSchema,
})

export const postBooksV1MyconfigRequestAccessHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    cpksver: z.string(),
    nonce: z.string(),
    source: z.string(),
    volumeId: z.string(),
    licenseTypes: z
      .enum(['LICENSE_TYPES_UNDEFINED', 'BOTH', 'CONCURRENT', 'DOWNLOAD'])
      .exactOptional(),
    locale: z.string().exactOptional(),
  }),
  response: RequestAccessDataSchema,
})

export const postBooksV1MyconfigSyncVolumeLicensesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    cpksver: z.string(),
    nonce: z.string(),
    source: z.string(),
    features: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['FEATURES_UNDEFINED', 'RENTALS'])),
      )
      .exactOptional(),
    includeNonComicsSeries: z.stringbool().exactOptional(),
    locale: z.string().exactOptional(),
    showPreorders: z.stringbool().exactOptional(),
    volumeIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: VolumesSchema,
})

export const postBooksV1MyconfigUpdateUserSettingsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: UsersettingsSchema,
  response: UsersettingsSchema,
})

export const getBooksV1MylibraryAnnotationsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    contentVersion: z.string().exactOptional(),
    layerId: z.string().exactOptional(),
    layerIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(40),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    showDeleted: z.stringbool().exactOptional(),
    source: z.string().exactOptional(),
    updatedMax: z.string().exactOptional(),
    updatedMin: z.string().exactOptional(),
    volumeId: z.string().exactOptional(),
  }),
  response: AnnotationsSchema,
})

export const postBooksV1MylibraryAnnotationsHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    annotationId: z.string().exactOptional(),
    country: z.string().exactOptional(),
    showOnlySummaryInResponse: z.stringbool().exactOptional(),
    source: z.string().exactOptional(),
  }),
  json: AnnotationSchema,
  response: AnnotationSchema,
})

export const postBooksV1MylibraryAnnotationsSummaryHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    layerIds: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    volumeId: z.string(),
    source: z.string().exactOptional(),
  }),
  response: AnnotationsSummarySchema,
})

export const putBooksV1MylibraryAnnotationsAnnotationIdHandler = defineHandler({
  param: z.object({ annotationId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    source: z.string().exactOptional(),
  }),
  json: AnnotationSchema,
  response: AnnotationSchema,
})

export const deleteBooksV1MylibraryAnnotationsAnnotationIdHandler = defineHandler({
  param: z.object({ annotationId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    source: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const getBooksV1MylibraryBookshelvesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    source: z.string().exactOptional(),
  }),
  response: BookshelvesSchema,
})

export const getBooksV1MylibraryBookshelvesShelfHandler = defineHandler({
  param: z.object({ shelf: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    source: z.string().exactOptional(),
  }),
  response: BookshelfSchema,
})

export const postBooksV1MylibraryBookshelvesShelfAddVolumeHandler = defineHandler({
  param: z.object({ shelf: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    volumeId: z.string(),
    reason: z.enum(['REASON_UNDEFINED', 'IOS_PREX', 'IOS_SEARCH', 'ONBOARDING']).exactOptional(),
    source: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const postBooksV1MylibraryBookshelvesShelfClearVolumesHandler = defineHandler({
  param: z.object({ shelf: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    source: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const postBooksV1MylibraryBookshelvesShelfMoveVolumeHandler = defineHandler({
  param: z.object({ shelf: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    volumeId: z.string(),
    volumePosition: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    source: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const postBooksV1MylibraryBookshelvesShelfRemoveVolumeHandler = defineHandler({
  param: z.object({ shelf: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    volumeId: z.string(),
    reason: z.enum(['REASON_UNDEFINED', 'ONBOARDING']).exactOptional(),
    source: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const getBooksV1MylibraryBookshelvesShelfVolumesHandler = defineHandler({
  param: z.object({ shelf: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    country: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    projection: z.enum(['PROJECTION_UNDEFINED', 'FULL', 'LITE']).exactOptional(),
    q: z.string().exactOptional(),
    showPreorders: z.stringbool().exactOptional(),
    source: z.string().exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  response: VolumesSchema,
})

export const getBooksV1MylibraryReadingpositionsVolumeIdHandler = defineHandler({
  param: z.object({ volumeId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    contentVersion: z.string().exactOptional(),
    source: z.string().exactOptional(),
  }),
  response: ReadingPositionSchema,
})

export const postBooksV1MylibraryReadingpositionsVolumeIdSetPositionHandler = defineHandler({
  param: z.object({ volumeId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    position: z.string(),
    timestamp: z.string(),
    action: z
      .enum([
        'ACTION_UNDEFINED',
        'bookmark',
        'chapter',
        'next-page',
        'prev-page',
        'scroll',
        'search',
      ])
      .exactOptional(),
    contentVersion: z.string().exactOptional(),
    deviceCookie: z.string().exactOptional(),
    source: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const getBooksV1NotificationGetHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    notification_id: z.string(),
    locale: z.string().exactOptional(),
    source: z.string().exactOptional(),
  }),
  response: NotificationSchema,
})

export const getBooksV1OnboardingListCategoriesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    locale: z.string().exactOptional(),
  }),
  response: CategorySchema,
})

export const getBooksV1OnboardingListCategoryVolumesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    categoryId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    locale: z.string().exactOptional(),
    maxAllowedMaturityRating: z
      .enum(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature'])
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: Volume2Schema,
})

export const getBooksV1PersonalizedstreamGetHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    locale: z.string().exactOptional(),
    maxAllowedMaturityRating: z
      .enum(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature'])
      .exactOptional(),
    source: z.string().exactOptional(),
  }),
  response: DiscoveryclustersSchema,
})

export const postBooksV1PromoofferAcceptHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    androidId: z.string().exactOptional(),
    device: z.string().exactOptional(),
    manufacturer: z.string().exactOptional(),
    model: z.string().exactOptional(),
    offerId: z.string().exactOptional(),
    product: z.string().exactOptional(),
    serial: z.string().exactOptional(),
    volumeId: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const postBooksV1PromoofferDismissHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    androidId: z.string().exactOptional(),
    device: z.string().exactOptional(),
    manufacturer: z.string().exactOptional(),
    model: z.string().exactOptional(),
    offerId: z.string().exactOptional(),
    product: z.string().exactOptional(),
    serial: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const getBooksV1PromoofferGetHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    androidId: z.string().exactOptional(),
    device: z.string().exactOptional(),
    manufacturer: z.string().exactOptional(),
    model: z.string().exactOptional(),
    product: z.string().exactOptional(),
    serial: z.string().exactOptional(),
  }),
  response: OffersSchema,
})

export const getBooksV1SeriesGetHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    series_id: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: SeriesSchema,
})

export const getBooksV1SeriesMembershipGetHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    series_id: z.string(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: SeriesmembershipSchema,
})

export const getBooksV1UsersUserIdBookshelvesHandler = defineHandler({
  param: z.object({ userId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    source: z.string().exactOptional(),
  }),
  response: BookshelvesSchema,
})

export const getBooksV1UsersUserIdBookshelvesShelfHandler = defineHandler({
  param: z.object({ userId: z.string(), shelf: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    source: z.string().exactOptional(),
  }),
  response: BookshelfSchema,
})

export const getBooksV1UsersUserIdBookshelvesShelfVolumesHandler = defineHandler({
  param: z.object({ userId: z.string(), shelf: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    showPreorders: z.stringbool().exactOptional(),
    source: z.string().exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  response: VolumesSchema,
})

export const getBooksV1VolumesHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    q: z.string(),
    download: z.enum(['DOWNLOAD_UNDEFINED', 'EPUB']).exactOptional(),
    filter: z
      .enum(['FILTER_UNDEFINED', 'ebooks', 'free-ebooks', 'full', 'paid-ebooks', 'partial'])
      .exactOptional(),
    langRestrict: z.string().exactOptional(),
    libraryRestrict: z
      .enum(['LIBRARY_RESTRICT_UNDEFINED', 'my-library', 'no-restrict'])
      .exactOptional(),
    maxAllowedMaturityRating: z
      .enum(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature'])
      .exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(40),
      )
      .exactOptional(),
    orderBy: z.enum(['ORDER_BY_UNDEFINED', 'newest', 'relevance']).exactOptional(),
    partner: z.string().exactOptional(),
    printType: z.enum(['PRINT_TYPE_UNDEFINED', 'ALL', 'BOOKS', 'MAGAZINES']).exactOptional(),
    projection: z.enum(['PROJECTION_UNDEFINED', 'FULL', 'LITE']).exactOptional(),
    showPreorders: z.stringbool().exactOptional(),
    source: z.string().exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  response: VolumesSchema,
})

export const getBooksV1VolumesMybooksHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    acquireMethod: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    country: z.string().exactOptional(),
    locale: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(100),
      )
      .exactOptional(),
    processingState: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'PROCESSING_STATE_UNDEFINED',
            'COMPLETED_FAILED',
            'COMPLETED_SUCCESS',
            'RUNNING',
          ]),
        ),
      )
      .exactOptional(),
    source: z.string().exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  response: VolumesSchema,
})

export const getBooksV1VolumesRecommendedHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    locale: z.string().exactOptional(),
    maxAllowedMaturityRating: z
      .enum(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature'])
      .exactOptional(),
    source: z.string().exactOptional(),
  }),
  response: VolumesSchema,
})

export const postBooksV1VolumesRecommendedRateHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    rating: z.enum(['RATING_UNDEFINED', 'HAVE_IT', 'NOT_INTERESTED']),
    volumeId: z.string(),
    locale: z.string().exactOptional(),
    source: z.string().exactOptional(),
  }),
  response: BooksVolumesRecommendedRateResponseSchema,
})

export const getBooksV1VolumesUseruploadedHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    locale: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(40),
      )
      .exactOptional(),
    processingState: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'PROCESSING_STATE_UNDEFINED',
            'COMPLETED_FAILED',
            'COMPLETED_SUCCESS',
            'RUNNING',
          ]),
        ),
      )
      .exactOptional(),
    source: z.string().exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    volumeId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: VolumesSchema,
})

export const getBooksV1VolumesVolumeIdHandler = defineHandler({
  param: z.object({ volumeId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    country: z.string().exactOptional(),
    includeNonComicsSeries: z.stringbool().exactOptional(),
    partner: z.string().exactOptional(),
    projection: z.enum(['PROJECTION_UNDEFINED', 'FULL', 'LITE']).exactOptional(),
    source: z.string().exactOptional(),
    user_library_consistent_read: z.stringbool().exactOptional(),
  }),
  response: VolumeSchema,
})

export const getBooksV1VolumesVolumeIdAssociatedHandler = defineHandler({
  param: z.object({ volumeId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    association: z
      .enum(['ASSOCIATION_UNDEFINED', 'end-of-sample', 'end-of-volume', 'related-for-play'])
      .exactOptional(),
    locale: z.string().exactOptional(),
    maxAllowedMaturityRating: z
      .enum(['MAX_ALLOWED_MATURITY_RATING_UNDEFINED', 'MATURE', 'not-mature'])
      .exactOptional(),
    source: z.string().exactOptional(),
  }),
  response: VolumesSchema,
})

export const getBooksV1VolumesVolumeIdLayersLayerIdHandler = defineHandler({
  param: z.object({ volumeId: z.string(), layerId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    contentVersion: z.string(),
    endOffset: z.string().exactOptional(),
    endPosition: z.string().exactOptional(),
    locale: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(200),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    showDeleted: z.stringbool().exactOptional(),
    source: z.string().exactOptional(),
    startOffset: z.string().exactOptional(),
    startPosition: z.string().exactOptional(),
    updatedMax: z.string().exactOptional(),
    updatedMin: z.string().exactOptional(),
    volumeAnnotationsVersion: z.string().exactOptional(),
  }),
  response: VolumeannotationsSchema,
})

export const getBooksV1VolumesVolumeIdLayersLayerIdAnnotationsAnnotationIdHandler = defineHandler({
  param: z.object({ volumeId: z.string(), layerId: z.string(), annotationId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    locale: z.string().exactOptional(),
    source: z.string().exactOptional(),
  }),
  response: VolumeannotationSchema,
})

export const getBooksV1VolumesVolumeIdLayersLayerIdDataHandler = defineHandler({
  param: z.object({ volumeId: z.string(), layerId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    contentVersion: z.string(),
    annotationDataId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    h: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    locale: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(200),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    scale: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    source: z.string().exactOptional(),
    updatedMax: z.string().exactOptional(),
    updatedMin: z.string().exactOptional(),
    w: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: AnnotationsdataSchema,
})

export const getBooksV1VolumesVolumeIdLayersLayerIdDataAnnotationDataIdHandler = defineHandler({
  param: z.object({ volumeId: z.string(), layerId: z.string(), annotationDataId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    contentVersion: z.string(),
    allowWebDefinitions: z.stringbool().exactOptional(),
    h: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    locale: z.string().exactOptional(),
    scale: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    source: z.string().exactOptional(),
    w: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: DictionaryAnnotationdataSchema,
})

export const getBooksV1VolumesVolumeIdLayersummaryHandler = defineHandler({
  param: z.object({ volumeId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    contentVersion: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(200),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    source: z.string().exactOptional(),
  }),
  response: LayersummariesSchema,
})

export const getBooksV1VolumesVolumeIdLayersummarySummaryIdHandler = defineHandler({
  param: z.object({ volumeId: z.string(), summaryId: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    contentVersion: z.string().exactOptional(),
    source: z.string().exactOptional(),
  }),
  response: LayersummarySchema,
})
