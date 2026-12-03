import { t } from 'elysia'

export const ActivationOptionsSchema = t.Object(
  {
    activationUrl: t.Optional(
      t.String({
        description:
          'HTTPS URL that supports REST semantics. Would be used for requesting activation from partners for given valuable, triggered by the users.',
      }),
    ),
    allowReactivation: t.Optional(
      t.Boolean({
        description:
          'Flag to allow users to make activation call from different device. This allows client to render the activation button enabled even if the activationStatus is ACTIVATED but the requested device is different than the current device.',
      }),
    ),
  },
  { description: 'ActivationOptions for the class' },
)

export const ActivationStatusSchema = t.Object(
  {
    state: t.Optional(
      t.UnionEnum(['UNKNOWN_STATE', 'NOT_ACTIVATED', 'not_activated', 'ACTIVATED', 'activated'], {
        default: undefined,
      }),
    ),
  },
  {
    description:
      'The activation status of the object. This field includes activation status if valuable supports activation.',
  },
)

export const DateTimeSchema = t.Object({
  date: t.Optional(
    t.String({
      description:
        "An ISO 8601 extended format date/time. Offset may or may not be required (refer to the parent field's documentation). Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the date/time is intended for a physical location in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. Providing an offset makes this an absolute instant in time around the world. The date/time will be adjusted based on the user's time zone. For example, a time of `2018-06-19T18:30:00-04:00` will be 18:30:00 for a user in New York and 15:30:00 for a user in Los Angeles. Omitting the offset makes this a local date/time, representing several instants in time around the world. The date/time will always be in the user's current time zone. For example, a time of `2018-06-19T18:30:00` will be 18:30:00 for a user in New York and also 18:30:00 for a user in Los Angeles. This is useful when the same local date/time should apply to many physical locations across several time zones.",
    }),
  ),
})

export const TimeIntervalSchema = t.Object({
  end: t.Optional(DateTimeSchema),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#timeInterval"`.',
    }),
  ),
  start: t.Optional(DateTimeSchema),
})

export const TranslatedStringSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#translatedString"`.',
    }),
  ),
  language: t.Optional(
    t.String({
      description:
        'Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
    }),
  ),
  value: t.Optional(t.String({ description: 'The UTF-8 encoded translated string.' })),
})

export const LocalizedStringSchema = t.Object({
  defaultValue: t.Optional(TranslatedStringSchema),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#localizedString"`.',
    }),
  ),
  translatedValues: t.Optional(
    t.Array(TranslatedStringSchema, { description: 'Contains the translations for the string.' }),
  ),
})

export const MessageSchema = t.Object(
  {
    body: t.Optional(t.String({ description: 'The message body.' })),
    displayInterval: t.Optional(TimeIntervalSchema),
    header: t.Optional(t.String({ description: 'The message header.' })),
    id: t.Optional(
      t.String({
        description:
          'The ID associated with a message. This field is here to enable ease of management of messages. Notice ID values could possibly duplicate across multiple messages in the same class/instance, and care must be taken to select a reasonable ID for each message.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#walletObjectMessage"`.',
      }),
    ),
    localizedBody: t.Optional(LocalizedStringSchema),
    localizedHeader: t.Optional(LocalizedStringSchema),
    messageType: t.Optional(
      t.UnionEnum(
        [
          'MESSAGE_TYPE_UNSPECIFIED',
          'TEXT',
          'text',
          'EXPIRATION_NOTIFICATION',
          'expirationNotification',
        ],
        {
          description: 'The type of the message. Currently, this can only be set for offers.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'A message that will be displayed with a Valuable' },
)

export const AddMessageRequestSchema = t.Object(
  { message: t.Optional(MessageSchema) },
  { description: 'Resource used when the AddMessage endpoints are called.' },
)

export const AirportInfoSchema = t.Object({
  airportIataCode: t.Optional(
    t.String({
      description:
        'Three character IATA airport code. This is a required field for `origin` and `destination`. Eg: "SFO"',
    }),
  ),
  airportNameOverride: t.Optional(LocalizedStringSchema),
  gate: t.Optional(t.String({ description: 'A name of the gate. Eg: "B59" or "59"' })),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#airportInfo"`.',
    }),
  ),
  terminal: t.Optional(t.String({ description: 'Terminal name. Eg: "INTL" or "I"' })),
})

export const ImageUriSchema = t.Object({
  description: t.Optional(
    t.String({
      description:
        'Additional information about the image, which is unused and retained only for backward compatibility.',
    }),
  ),
  localizedDescription: t.Optional(LocalizedStringSchema),
  uri: t.Optional(t.String({ description: 'The location of the image. URIs must have a scheme.' })),
})

export const ImageSchema = t.Object(
  {
    contentDescription: t.Optional(LocalizedStringSchema),
    kind: t.Optional(
      t.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#image"`.',
      }),
    ),
    sourceUri: t.Optional(ImageUriSchema),
  },
  { description: 'Wrapping type for Google hosted images. Next ID: 7' },
)

export const UriSchema = t.Object({
  description: t.Optional(
    t.String({
      description:
        "The URI's title appearing in the app as text. Recommended maximum is 20 characters to ensure full string is displayed on smaller screens. Note that in some contexts this text is not used, such as when `description` is part of an image.",
    }),
  ),
  id: t.Optional(
    t.String({
      description:
        'The ID associated with a uri. This field is here to enable ease of management of uris.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#uri"`.',
    }),
  ),
  localizedDescription: t.Optional(LocalizedStringSchema),
  uri: t.Optional(
    t.String({
      description:
        'The location of a web page, image, or other resource. URIs in the `LinksModuleData` module can have different prefixes indicating the type of URI (a link to a web page, a link to a map, a telephone number, or an email address). URIs must have a scheme.',
    }),
  ),
})

export const AppLinkDataAppLinkInfoAppTargetSchema = t.Object({ targetUri: t.Optional(UriSchema) })

export const AppLinkDataAppLinkInfoSchema = t.Object({
  appLogoImage: t.Optional(ImageSchema),
  appTarget: t.Optional(AppLinkDataAppLinkInfoAppTargetSchema),
  description: t.Optional(LocalizedStringSchema),
  title: t.Optional(LocalizedStringSchema),
})

export const AppLinkDataSchema = t.Object({
  androidAppLinkInfo: t.Optional(AppLinkDataAppLinkInfoSchema),
  iosAppLinkInfo: t.Optional(AppLinkDataAppLinkInfoSchema),
  webAppLinkInfo: t.Optional(AppLinkDataAppLinkInfoSchema),
})

export const AuthenticationKeySchema = t.Object({
  id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
    }),
  ),
  publicKeyPem: t.Optional(
    t.String({
      description:
        'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
    }),
  ),
})

export const BarcodeSchema = t.Object({
  alternateText: t.Optional(
    t.String({
      description:
        'An optional text that will override the default text that shows under the barcode. This field is intended for a human readable equivalent of the barcode value, used when the barcode cannot be scanned.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#barcode"`.',
    }),
  ),
  renderEncoding: t.Optional(
    t.UnionEnum(['RENDER_ENCODING_UNSPECIFIED', 'UTF_8'], {
      description:
        'The render encoding for the barcode. When specified, barcode is rendered in the given encoding. Otherwise best known encoding is chosen by Google.',
      default: undefined,
    }),
  ),
  showCodeText: t.Optional(LocalizedStringSchema),
  type: t.Optional(
    t.UnionEnum(
      [
        'BARCODE_TYPE_UNSPECIFIED',
        'AZTEC',
        'aztec',
        'CODE_39',
        'code39',
        'CODE_128',
        'code128',
        'CODABAR',
        'codabar',
        'DATA_MATRIX',
        'dataMatrix',
        'EAN_8',
        'ean8',
        'EAN_13',
        'ean13',
        'EAN13',
        'ITF_14',
        'itf14',
        'PDF_417',
        'pdf417',
        'PDF417',
        'QR_CODE',
        'qrCode',
        'qrcode',
        'UPC_A',
        'upcA',
        'TEXT_ONLY',
        'textOnly',
      ],
      { description: 'The type of barcode.', default: undefined },
    ),
  ),
  value: t.Optional(t.String({ description: 'The value encoded in the barcode.' })),
})

export const FieldReferenceSchema = t.Object(
  {
    dateFormat: t.Optional(
      t.UnionEnum(
        [
          'DATE_FORMAT_UNSPECIFIED',
          'DATE_TIME',
          'dateTime',
          'DATE_ONLY',
          'dateOnly',
          'TIME_ONLY',
          'timeOnly',
          'DATE_TIME_YEAR',
          'dateTimeYear',
          'DATE_YEAR',
          'dateYear',
          'YEAR_MONTH',
          'YEAR_MONTH_DAY',
        ],
        {
          description:
            'Only valid if the `fieldPath` references a date field. Chooses how the date field will be formatted and displayed in the UI.',
          default: undefined,
        },
      ),
    ),
    fieldPath: t.Optional(
      t.String({
        description:
          'Path to the field being referenced, prefixed with "object" or "class" and separated with dots. For example, it may be the string "object.purchaseDetails.purchasePrice".',
      }),
    ),
  },
  { description: 'Reference definition to use with field overrides.' },
)

export const FieldSelectorSchema = t.Object(
  {
    fields: t.Optional(
      t.Array(FieldReferenceSchema, {
        description:
          'If more than one reference is supplied, then the first one that references a non-empty field will be displayed.',
      }),
    ),
  },
  { description: 'Custom field selector to use with field overrides.' },
)

export const BarcodeSectionDetailSchema = t.Object({
  fieldSelector: t.Optional(FieldSelectorSchema),
})

export const Blobstore2InfoSchema = t.Object(
  {
    blobGeneration: t.Optional(t.String({ description: 'The blob generation id.' })),
    blobId: t.Optional(
      t.String({ description: 'The blob id, e.g., /blobstore/prod/playground/scotty' }),
    ),
    downloadReadHandle: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Read handle passed from Bigstore -> Scotty for a GCS download. This is a signed, serialized blobstore2.ReadHandle proto which must never be set outside of Bigstore, and is not applicable to non-GCS media downloads.',
      }),
    ),
    readToken: t.Optional(
      t.String({
        description:
          'The blob read token. Needed to read blobs that have not been replicated. Might not be available until the final call.',
      }),
    ),
    uploadMetadataContainer: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Metadata passed from Blobstore -> Scotty for a new GCS upload. This is a signed, serialized blobstore2.BlobMetadataContainer proto which must never be consumed outside of Bigstore, and is not applicable to non-GCS media uploads.',
      }),
    ),
  },
  { description: 'Information to read/write to blobstore2.' },
)

export const BoardingAndSeatingInfoSchema = t.Object({
  boardingDoor: t.Optional(
    t.UnionEnum(['BOARDING_DOOR_UNSPECIFIED', 'FRONT', 'front', 'BACK', 'back'], {
      description:
        'Set this field only if this flight boards through more than one door or bridge and you want to explicitly print the door location on the boarding pass. Most airlines route their passengers to the right door or bridge by refering to doors/bridges by the `seatClass`. In those cases `boardingDoor` should not be set.',
      default: undefined,
    }),
  ),
  boardingGroup: t.Optional(
    t.String({
      description:
        'The value of boarding group (or zone) this passenger shall board with. eg: "B" The label for this value will be determined by the `boardingPolicy` field in the `flightClass` referenced by this object.',
    }),
  ),
  boardingPosition: t.Optional(
    t.String({ description: 'The value of boarding position. eg: "76"' }),
  ),
  boardingPrivilegeImage: t.Optional(ImageSchema),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#boardingAndSeatingInfo"`.',
    }),
  ),
  seatAssignment: t.Optional(LocalizedStringSchema),
  seatClass: t.Optional(
    t.String({ description: 'The value of the seat class. eg: "Economy" or "Economy Plus"' }),
  ),
  seatNumber: t.Optional(
    t.String({
      description:
        'The value of passenger seat. If there is no specific identifier, use `seatAssignment` instead. eg: "25A"',
    }),
  ),
  sequenceNumber: t.Optional(
    t.String({
      description:
        'The sequence number on the boarding pass. This usually matches the sequence in which the passengers checked in. Airline might use the number for manual boarding and bag tags. eg: "49"',
    }),
  ),
})

export const BoardingAndSeatingPolicySchema = t.Object({
  boardingPolicy: t.Optional(
    t.UnionEnum(
      [
        'BOARDING_POLICY_UNSPECIFIED',
        'ZONE_BASED',
        'zoneBased',
        'GROUP_BASED',
        'groupBased',
        'BOARDING_POLICY_OTHER',
        'boardingPolicyOther',
      ],
      {
        description:
          'Indicates the policy the airline uses for boarding. If unset, Google will default to `zoneBased`.',
        default: undefined,
      },
    ),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#boardingAndSeatingPolicy"`.',
    }),
  ),
  seatClassPolicy: t.Optional(
    t.UnionEnum(
      [
        'SEAT_CLASS_POLICY_UNSPECIFIED',
        'CABIN_BASED',
        'cabinBased',
        'CLASS_BASED',
        'classBased',
        'TIER_BASED',
        'tierBased',
        'SEAT_CLASS_POLICY_OTHER',
        'seatClassPolicyOther',
      ],
      {
        description:
          'Seating policy which dictates how we display the seat class. If unset, Google will default to `cabinBased`.',
        default: undefined,
      },
    ),
  ),
})

export const CallbackOptionsSchema = t.Object({
  updateRequestUrl: t.Optional(
    t.String({
      description:
        'URL for the merchant endpoint that would be called to request updates. The URL should be hosted on HTTPS and robots.txt should allow the URL path to be accessible by UserAgent:Google-Valuables. Deprecated.',
    }),
  ),
  url: t.Optional(
    t.String({
      description:
        'The HTTPS url configured by the merchant. The URL should be hosted on HTTPS and robots.txt should allow the URL path to be accessible by UserAgent:Google-Valuables.',
    }),
  ),
})

export const CardBarcodeSectionDetailsSchema = t.Object({
  firstBottomDetail: t.Optional(BarcodeSectionDetailSchema),
  firstTopDetail: t.Optional(BarcodeSectionDetailSchema),
  secondTopDetail: t.Optional(BarcodeSectionDetailSchema),
})

export const TemplateItemSchema = t.Object({
  firstValue: t.Optional(FieldSelectorSchema),
  predefinedItem: t.Optional(
    t.UnionEnum(
      [
        'PREDEFINED_ITEM_UNSPECIFIED',
        'FREQUENT_FLYER_PROGRAM_NAME_AND_NUMBER',
        'frequentFlyerProgramNameAndNumber',
        'FLIGHT_NUMBER_AND_OPERATING_FLIGHT_NUMBER',
        'flightNumberAndOperatingFlightNumber',
      ],
      {
        description:
          'A predefined item to display. Only one of `firstValue` or `predefinedItem` may be set.',
        default: undefined,
      },
    ),
  ),
  secondValue: t.Optional(FieldSelectorSchema),
})

export const CardRowOneItemSchema = t.Object({ item: t.Optional(TemplateItemSchema) })

export const CardRowThreeItemsSchema = t.Object({
  endItem: t.Optional(TemplateItemSchema),
  middleItem: t.Optional(TemplateItemSchema),
  startItem: t.Optional(TemplateItemSchema),
})

export const CardRowTwoItemsSchema = t.Object({
  endItem: t.Optional(TemplateItemSchema),
  startItem: t.Optional(TemplateItemSchema),
})

export const CardRowTemplateInfoSchema = t.Object({
  oneItem: t.Optional(CardRowOneItemSchema),
  threeItems: t.Optional(CardRowThreeItemsSchema),
  twoItems: t.Optional(CardRowTwoItemsSchema),
})

export const CardTemplateOverrideSchema = t.Object({
  cardRowTemplateInfos: t.Optional(
    t.Array(CardRowTemplateInfoSchema, {
      description:
        'Template information for rows in the card view. At most three rows are allowed to be specified.',
    }),
  ),
})

export const DetailsItemInfoSchema = t.Object({ item: t.Optional(TemplateItemSchema) })

export const DetailsTemplateOverrideSchema = t.Object({
  detailsItemInfos: t.Optional(
    t.Array(DetailsItemInfoSchema, {
      description: 'Information for the "nth" item displayed in the details list.',
    }),
  ),
})

export const FirstRowOptionSchema = t.Object({
  fieldOption: t.Optional(FieldSelectorSchema),
  transitOption: t.Optional(
    t.UnionEnum(
      [
        'TRANSIT_OPTION_UNSPECIFIED',
        'ORIGIN_AND_DESTINATION_NAMES',
        'originAndDestinationNames',
        'ORIGIN_AND_DESTINATION_CODES',
        'originAndDestinationCodes',
        'ORIGIN_NAME',
        'originName',
      ],
      { default: undefined },
    ),
  ),
})

export const ListTemplateOverrideSchema = t.Object({
  firstRowOption: t.Optional(FirstRowOptionSchema),
  secondRowOption: t.Optional(FieldSelectorSchema),
  thirdRowOption: t.Optional(FieldSelectorSchema),
})

export const ClassTemplateInfoSchema = t.Object({
  cardBarcodeSectionDetails: t.Optional(CardBarcodeSectionDetailsSchema),
  cardTemplateOverride: t.Optional(CardTemplateOverrideSchema),
  detailsTemplateOverride: t.Optional(DetailsTemplateOverrideSchema),
  listTemplateOverride: t.Optional(ListTemplateOverrideSchema),
})

export const ObjectIdSchema = t.Object(
  {
    bucketName: t.Optional(
      t.String({ description: 'The name of the bucket to which this object belongs.' }),
    ),
    generation: t.Optional(
      t.String({
        description:
          'Generation of the object. Generations are monotonically increasing across writes, allowing them to be be compared to determine which generation is newer. If this is omitted in a request, then you are requesting the live object. See http://go/bigstore-versions',
      }),
    ),
    objectName: t.Optional(t.String({ description: 'The name of the object.' })),
  },
  {
    description:
      'This is a copy of the tech.blob.ObjectId proto, which could not be used directly here due to transitive closure issues with JavaScript support; see http://b/8801763.',
  },
)

export const CompositeMediaSchema = t.Object(
  {
    blobRef: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
      }),
    ),
    blobstore2Info: t.Optional(Blobstore2InfoSchema),
    cosmoBinaryReference: t.Optional(
      t.String({
        format: 'byte',
        description:
          "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
      }),
    ),
    crc32cHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'crc32.c hash for the payload.',
      }),
    ),
    inline: t.Optional(
      t.String({ format: 'byte', description: 'Media data, set if reference_type is INLINE' }),
    ),
    length: t.Optional(t.String({ description: 'Size of the data, in bytes' })),
    md5Hash: t.Optional(t.String({ format: 'byte', description: 'MD5 hash for the payload.' })),
    objectId: t.Optional(ObjectIdSchema),
    path: t.Optional(t.String({ description: 'Path to the data, set if reference_type is PATH' })),
    referenceType: t.Optional(
      t.UnionEnum(['PATH', 'BLOB_REF', 'INLINE', 'BIGSTORE_REF', 'COSMO_BINARY_REFERENCE'], {
        description: 'Describes what the field reference contains.',
        default: undefined,
      }),
    ),
    sha1Hash: t.Optional(t.String({ format: 'byte', description: 'SHA-1 hash for the payload.' })),
  },
  {
    description:
      'A sequence of media data references representing composite data. Introduced to support Bigstore composite objects. For details, visit http://go/bigstore-composites.',
  },
)

export const ContentTypeInfoSchema = t.Object(
  {
    bestGuess: t.Optional(
      t.String({ description: "Scotty's best guess of what the content type of the file is." }),
    ),
    fromBytes: t.Optional(
      t.String({
        description:
          'The content type of the file derived by looking at specific bytes (i.e. "magic bytes") of the actual file.',
      }),
    ),
    fromFileName: t.Optional(
      t.String({
        description:
          'The content type of the file derived from the file extension of the original file name used by the client.',
      }),
    ),
    fromHeader: t.Optional(
      t.String({
        description:
          'The content type of the file as specified in the request headers, multipart headers, or RUPIO start request.',
      }),
    ),
    fromUrlPath: t.Optional(
      t.String({
        description:
          'The content type of the file derived from the file extension of the URL path. The URL path is assumed to represent a file name (which is typically only true for agents that are providing a REST API).',
      }),
    ),
  },
  {
    description:
      "Detailed Content-Type information from Scotty. The Content-Type of the media will typically be filled in by the header or Scotty's best_guess, but this extended information provides the backend with more information so that it can make a better decision if needed. This is only used on media upload requests from Scotty.",
  },
)

export const DeviceContextSchema = t.Object(
  {
    deviceToken: t.Optional(
      t.String({
        description:
          "If set, redemption information will only be returned to the given device upon activation of the object. This should not be used as a stable identifier to trace a user's device. It can change across different passes for the same device or even across different activations for the same device. When setting this, callers must also set has_linked_device on the object being activated.",
      }),
    ),
  },
  { description: 'Device context associated with the object.' },
)

export const DiffChecksumsResponseSchema = t.Object(
  {
    checksumsLocation: t.Optional(CompositeMediaSchema),
    chunkSizeBytes: t.Optional(
      t.String({ description: 'The chunk size of checksums. Must be a multiple of 256KB.' }),
    ),
    objectLocation: t.Optional(CompositeMediaSchema),
    objectSizeBytes: t.Optional(t.String({ description: 'The total size of the server object.' })),
    objectVersion: t.Optional(
      t.String({
        description: 'The object version of the object the checksums are being returned for.',
      }),
    ),
  },
  {
    description:
      'Backend response for a Diff get checksums response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  },
)

export const DiffDownloadResponseSchema = t.Object(
  { objectLocation: t.Optional(CompositeMediaSchema) },
  {
    description:
      'Backend response for a Diff download response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  },
)

export const DiffUploadRequestSchema = t.Object(
  {
    checksumsInfo: t.Optional(CompositeMediaSchema),
    objectInfo: t.Optional(CompositeMediaSchema),
    objectVersion: t.Optional(
      t.String({
        description:
          'The object version of the object that is the base version the incoming diff script will be applied to. This field will always be filled in.',
      }),
    ),
  },
  {
    description:
      'A Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  },
)

export const DiffUploadResponseSchema = t.Object(
  {
    objectVersion: t.Optional(
      t.String({
        description:
          'The object version of the object at the server. Must be included in the end notification response. The version in the end notification response must correspond to the new version of the object that is now stored at the server, after the upload.',
      }),
    ),
    originalObject: t.Optional(CompositeMediaSchema),
  },
  {
    description:
      'Backend response for a Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  },
)

export const DiffVersionResponseSchema = t.Object(
  {
    objectSizeBytes: t.Optional(t.String({ description: 'The total size of the server object.' })),
    objectVersion: t.Optional(
      t.String({ description: 'The version of the object stored at the server.' }),
    ),
  },
  {
    description:
      'Backend response for a Diff get version response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  },
)

export const DiscoverableProgramMerchantSigninInfoSchema = t.Object(
  { signinWebsite: t.Optional(UriSchema) },
  { description: 'Information about the merchant hosted signin flow for a program.' },
)

export const DiscoverableProgramMerchantSignupInfoSchema = t.Object(
  {
    signupSharedDatas: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'SHARED_DATA_TYPE_UNSPECIFIED',
            'FIRST_NAME',
            'LAST_NAME',
            'STREET_ADDRESS',
            'ADDRESS_LINE_1',
            'ADDRESS_LINE_2',
            'ADDRESS_LINE_3',
            'CITY',
            'STATE',
            'ZIPCODE',
            'COUNTRY',
            'EMAIL',
            'PHONE',
          ],
          { default: undefined },
        ),
        {
          description:
            " User data that is sent in a POST request to the signup website URL. This information is encoded and then shared so that the merchant's website can prefill fields used to enroll the user for the discoverable program.",
        },
      ),
    ),
    signupWebsite: t.Optional(UriSchema),
  },
  { description: 'Information about the merchant hosted signup flow for a program.' },
)

export const DiscoverableProgramSchema = t.Object(
  {
    merchantSigninInfo: t.Optional(DiscoverableProgramMerchantSigninInfoSchema),
    merchantSignupInfo: t.Optional(DiscoverableProgramMerchantSignupInfoSchema),
    state: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'TRUSTED_TESTERS',
          'trustedTesters',
          'LIVE',
          'live',
          'DISABLED',
          'disabled',
        ],
        { description: 'Visibility state of the discoverable program.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Information about how a class may be discovered and instantiated from within the Android Pay app. This is done by searching for a loyalty or gift card program and scanning or manually entering.',
  },
)

export const DownloadParametersSchema = t.Object(
  {
    allowGzipCompression: t.Optional(
      t.Boolean({
        description:
          "A boolean to be returned in the response to Scotty. Allows/disallows gzip encoding of the payload content when the server thinks it's advantageous (hence, does not guarantee compression) which allows Scotty to GZip the response to the client.",
      }),
    ),
    ignoreRange: t.Optional(
      t.Boolean({
        description:
          'Determining whether or not Apiary should skip the inclusion of any Content-Range header on its response to Scotty.',
      }),
    ),
  },
  { description: 'Parameters specific to media downloads.' },
)

export const EventDateTimeSchema = t.Object({
  customDoorsOpenLabel: t.Optional(LocalizedStringSchema),
  doorsOpen: t.Optional(
    t.String({
      description:
        'The date/time when the doors open at the venue. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the venue. For example, if the event occurs at the 20th hour of June 5th, 2018 at the venue, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the venue is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
    }),
  ),
  doorsOpenLabel: t.Optional(
    t.UnionEnum(
      ['DOORS_OPEN_LABEL_UNSPECIFIED', 'DOORS_OPEN', 'doorsOpen', 'GATES_OPEN', 'gatesOpen'],
      {
        description:
          'The label to use for the doors open value (`doorsOpen`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `doorsOpenLabel` and `customDoorsOpenLabel` may not be set. If neither is set, the label will default to "Doors Open", localized. If the doors open field is unset, this label will not be used.',
        default: undefined,
      },
    ),
  ),
  end: t.Optional(
    t.String({
      description:
        'The date/time when the event ends. If the event spans multiple days, it should be the end date/time on the last day. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the venue. For example, if the event occurs at the 20th hour of June 5th, 2018 at the venue, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the venue is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventDateTime"`.',
    }),
  ),
  start: t.Optional(
    t.String({
      description:
        'The date/time when the event starts. If the event spans multiple days, it should be the start date/time on the first day. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the venue. For example, if the event occurs at the 20th hour of June 5th, 2018 at the venue, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the venue is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
    }),
  ),
})

export const EventReservationInfoSchema = t.Object({
  confirmationCode: t.Optional(
    t.String({
      description:
        'The confirmation code of the event reservation. This may also take the form of an "order number", "confirmation number", "reservation number", or other equivalent.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventReservationInfo"`.',
    }),
  ),
})

export const EventSeatSchema = t.Object({
  gate: t.Optional(LocalizedStringSchema),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventSeat"`.',
    }),
  ),
  row: t.Optional(LocalizedStringSchema),
  seat: t.Optional(LocalizedStringSchema),
  section: t.Optional(LocalizedStringSchema),
})

export const ImageModuleDataSchema = t.Object({
  id: t.Optional(
    t.String({
      description:
        'The ID associated with an image module. This field is here to enable ease of management of image modules.',
    }),
  ),
  mainImage: t.Optional(ImageSchema),
})

export const LabelValueSchema = t.Object(
  {
    label: t.Optional(
      t.String({
        description:
          'The label for a specific row and column. Recommended maximum is 15 characters for a two-column layout and 30 characters for a one-column layout.',
      }),
    ),
    localizedLabel: t.Optional(LocalizedStringSchema),
    localizedValue: t.Optional(LocalizedStringSchema),
    value: t.Optional(
      t.String({
        description:
          'The value for a specific row and column. Recommended maximum is 15 characters for a two-column layout and 30 characters for a one-column layout.',
      }),
    ),
  },
  {
    description:
      'A pair of text strings to be displayed in the details view. Note we no longer display LabelValue/LabelValueRow as a table, instead a list of items.',
  },
)

export const LabelValueRowSchema = t.Object({
  columns: t.Optional(
    t.Array(LabelValueSchema, {
      description:
        'A list of labels and values. These will be displayed in a singular column, one after the other, not in multiple columns, despite the field name.',
    }),
  ),
})

export const InfoModuleDataSchema = t.Object({
  labelValueRows: t.Optional(
    t.Array(LabelValueRowSchema, {
      description:
        'A list of collections of labels and values. These will be displayed one after the other in a singular column.',
    }),
  ),
  showLastUpdateTime: t.Optional(t.Boolean()),
})

export const LinksModuleDataSchema = t.Object({
  uris: t.Optional(t.Array(UriSchema, { description: 'The list of URIs.' })),
})

export const LatLongPointSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#latLongPoint"`.',
    }),
  ),
  latitude: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The latitude specified as any value in the range of -90.0 through +90.0, both inclusive. Values outside these bounds will be rejected.',
    }),
  ),
  longitude: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The longitude specified in the range -180.0 through +180.0, both inclusive. Values outside these bounds will be rejected.',
    }),
  ),
})

export const ReviewSchema = t.Object({ comments: t.Optional(t.String()) })

export const SecurityAnimationSchema = t.Object({
  animationType: t.Optional(
    t.UnionEnum(['ANIMATION_UNSPECIFIED', 'FOIL_SHIMMER', 'foilShimmer'], {
      description: 'Type of animation.',
      default: undefined,
    }),
  ),
})

export const TextModuleDataSchema = t.Object(
  {
    body: t.Optional(
      t.String({
        description:
          'The body of the Text Module, which is defined as an uninterrupted string. Recommended maximum length is 500 characters to ensure full string is displayed on smaller screens.',
      }),
    ),
    header: t.Optional(
      t.String({
        description:
          'The header of the Text Module. Recommended maximum length is 35 characters to ensure full string is displayed on smaller screens.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'The ID associated with a text module. This field is here to enable ease of management of text modules.',
      }),
    ),
    localizedBody: t.Optional(LocalizedStringSchema),
    localizedHeader: t.Optional(LocalizedStringSchema),
  },
  {
    description:
      'Data for Text module. All fields are optional. Header will be displayed if available, different types of bodies will be concatenated if they are defined.',
  },
)

export const EventVenueSchema = t.Object({
  address: t.Optional(LocalizedStringSchema),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventVenue"`.',
    }),
  ),
  name: t.Optional(LocalizedStringSchema),
})

export const EventTicketClassSchema = t.Object({
  allowMultipleUsersPerObject: t.Optional(
    t.Boolean({ description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.' }),
  ),
  callbackOptions: t.Optional(CallbackOptionsSchema),
  classTemplateInfo: t.Optional(ClassTemplateInfoSchema),
  confirmationCodeLabel: t.Optional(
    t.UnionEnum(
      [
        'CONFIRMATION_CODE_LABEL_UNSPECIFIED',
        'CONFIRMATION_CODE',
        'confirmationCode',
        'CONFIRMATION_NUMBER',
        'confirmationNumber',
        'ORDER_NUMBER',
        'orderNumber',
        'RESERVATION_NUMBER',
        'reservationNumber',
      ],
      {
        description:
          'The label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
        default: undefined,
      },
    ),
  ),
  countryCode: t.Optional(
    t.String({
      description:
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
    }),
  ),
  customConfirmationCodeLabel: t.Optional(LocalizedStringSchema),
  customGateLabel: t.Optional(LocalizedStringSchema),
  customRowLabel: t.Optional(LocalizedStringSchema),
  customSeatLabel: t.Optional(LocalizedStringSchema),
  customSectionLabel: t.Optional(LocalizedStringSchema),
  dateTime: t.Optional(EventDateTimeSchema),
  enableSmartTap: t.Optional(
    t.Boolean({
      description:
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  eventId: t.Optional(
    t.String({
      description:
        'The ID of the event. This ID should be unique for every event in an account. It is used to group tickets together if the user has saved multiple tickets for the same event. It can be at most 64 characters. If provided, the grouping will be stable. Be wary of unintentional collision to avoid grouping tickets that should not be grouped. If you use only one class per event, you can simply set this to the `classId` (with or without the issuer ID portion). If not provided, the platform will attempt to use other data to group tickets (potentially unstable).',
    }),
  ),
  eventName: t.Optional(LocalizedStringSchema),
  finePrint: t.Optional(LocalizedStringSchema),
  gateLabel: t.Optional(
    t.UnionEnum(
      ['GATE_LABEL_UNSPECIFIED', 'GATE', 'gate', 'DOOR', 'door', 'ENTRANCE', 'entrance'],
      {
        description:
          'The label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
        default: undefined,
      },
    ),
  ),
  heroImage: t.Optional(ImageSchema),
  hexBackgroundColor: t.Optional(
    t.String({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    }),
  ),
  homepageUri: t.Optional(UriSchema),
  id: t.Optional(
    t.String({
      description:
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: t.Optional(
    t.Array(ImageModuleDataSchema, {
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: t.Optional(InfoModuleDataSchema),
  issuerName: t.Optional(
    t.String({
      description:
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketClass"`.',
    }),
  ),
  linksModuleData: t.Optional(LinksModuleDataSchema),
  localizedIssuerName: t.Optional(LocalizedStringSchema),
  locations: t.Optional(
    t.Array(LatLongPointSchema, {
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  logo: t.Optional(ImageSchema),
  messages: t.Optional(
    t.Array(MessageSchema, {
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  multipleDevicesAndHoldersAllowedStatus: t.Optional(
    t.UnionEnum(
      [
        'STATUS_UNSPECIFIED',
        'MULTIPLE_HOLDERS',
        'multipleHolders',
        'ONE_USER_ALL_DEVICES',
        'oneUserAllDevices',
        'ONE_USER_ONE_DEVICE',
        'oneUserOneDevice',
      ],
      {
        description:
          'Identifies whether multiple users and devices will save the same object referencing this class.',
        default: undefined,
      },
    ),
  ),
  redemptionIssuers: t.Optional(
    t.Array(t.String(), {
      description:
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  review: t.Optional(ReviewSchema),
  reviewStatus: t.Optional(
    t.UnionEnum(
      [
        'REVIEW_STATUS_UNSPECIFIED',
        'UNDER_REVIEW',
        'underReview',
        'APPROVED',
        'approved',
        'REJECTED',
        'rejected',
        'DRAFT',
        'draft',
      ],
      {
        description:
          'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
        default: undefined,
      },
    ),
  ),
  rowLabel: t.Optional(
    t.UnionEnum(['ROW_LABEL_UNSPECIFIED', 'ROW', 'row'], {
      description:
        'The label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
      default: undefined,
    }),
  ),
  seatLabel: t.Optional(
    t.UnionEnum(['SEAT_LABEL_UNSPECIFIED', 'SEAT', 'seat'], {
      description:
        'The label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
      default: undefined,
    }),
  ),
  sectionLabel: t.Optional(
    t.UnionEnum(['SECTION_LABEL_UNSPECIFIED', 'SECTION', 'section', 'THEATER', 'theater'], {
      description:
        'The label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
      default: undefined,
    }),
  ),
  securityAnimation: t.Optional(SecurityAnimationSchema),
  textModulesData: t.Optional(
    t.Array(TextModuleDataSchema, {
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  venue: t.Optional(EventVenueSchema),
  version: t.Optional(t.String({ description: 'Deprecated' })),
  viewUnlockRequirement: t.Optional(
    t.UnionEnum(
      ['VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED', 'UNLOCK_NOT_REQUIRED', 'UNLOCK_REQUIRED_TO_VIEW'],
      { description: 'View Unlock Requirement options for the event ticket.', default: undefined },
    ),
  ),
  wordMark: t.Optional(ImageSchema),
})

export const EventTicketClassAddMessageResponseSchema = t.Object({
  resource: t.Optional(EventTicketClassSchema),
})

export const PaginationSchema = t.Object({
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#pagination"`.',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({ description: 'Page token to send to fetch the next page.' }),
  ),
  resultsPerPage: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of results returned in this page.',
    }),
  ),
})

export const EventTicketClassListResponseSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  resources: t.Optional(
    t.Array(EventTicketClassSchema, {
      description: 'Resources corresponding to the list request.',
    }),
  ),
})

export const MoneySchema = t.Object({
  currencyCode: t.Optional(t.String({ description: 'The currency code, such as "USD" or "EUR."' })),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#money"`.',
    }),
  ),
  micros: t.Optional(
    t.String({
      description:
        'The unit of money amount in micros. For example, $1 USD would be represented as 1000000 micros.',
    }),
  ),
})

export const GroupingInfoSchema = t.Object({
  groupingId: t.Optional(
    t.String({
      description:
        'Optional grouping ID for grouping the passes with the same ID visually together. Grouping with different types of passes is allowed.',
    }),
  ),
  sortIndex: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Optional index for sorting the passes when they are grouped with other passes. Passes with lower sort index are shown before passes with higher sort index. If unspecified, the value is assumed to be INT_MAX. For two passes with the same sort index, the sorting behavior is undefined.',
    }),
  ),
})

export const PassConstraintsSchema = t.Object(
  {
    screenshotEligibility: t.Optional(
      t.UnionEnum(['SCREENSHOT_ELIGIBILITY_UNSPECIFIED', 'ELIGIBLE', 'INELIGIBLE'], {
        description: 'The screenshot eligibility for the pass.',
        default: undefined,
      }),
    ),
  },
  { description: 'Container for any constraints that may be placed on passes.' },
)

export const RotatingBarcodeTotpDetailsTotpParametersSchema = t.Object(
  {
    key: t.Optional(
      t.String({
        description:
          'The secret key used for the TOTP value generation, encoded as a Base16 string.',
      }),
    ),
    valueLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The length of the TOTP value in decimal digits.',
      }),
    ),
  },
  {
    description:
      'Configuration for the key and value length. See https://www.rfc-editor.org/rfc/rfc4226#section-5.3',
  },
)

export const RotatingBarcodeTotpDetailsSchema = t.Object(
  {
    algorithm: t.Optional(
      t.UnionEnum(['TOTP_ALGORITHM_UNSPECIFIED', 'TOTP_SHA1'], {
        description: 'The TOTP algorithm used to generate the OTP.',
        default: undefined,
      }),
    ),
    parameters: t.Optional(
      t.Array(RotatingBarcodeTotpDetailsTotpParametersSchema, {
        description:
          'The TOTP parameters for each of the {totp_value_*} substitutions. The TotpParameters at index n is used for the {totp_value_n} substitution.',
      }),
    ),
    periodMillis: t.Optional(
      t.String({
        description: 'The time interval used for the TOTP value generation, in milliseconds.',
      }),
    ),
  },
  {
    description:
      'Configuration for the time-based OTP substitutions. See https://tools.ietf.org/html/rfc6238',
  },
)

export const RotatingBarcodeSchema = t.Object({
  alternateText: t.Optional(
    t.String({
      description:
        'An optional text that will override the default text that shows under the barcode. This field is intended for a human readable equivalent of the barcode value, used when the barcode cannot be scanned.',
    }),
  ),
  renderEncoding: t.Optional(
    t.UnionEnum(['RENDER_ENCODING_UNSPECIFIED', 'UTF_8'], {
      description:
        'The render encoding for the barcode. When specified, barcode is rendered in the given encoding. Otherwise best known encoding is chosen by Google.',
      default: undefined,
    }),
  ),
  showCodeText: t.Optional(LocalizedStringSchema),
  totpDetails: t.Optional(RotatingBarcodeTotpDetailsSchema),
  type: t.Optional(
    t.UnionEnum(
      [
        'BARCODE_TYPE_UNSPECIFIED',
        'AZTEC',
        'aztec',
        'CODE_39',
        'code39',
        'CODE_128',
        'code128',
        'CODABAR',
        'codabar',
        'DATA_MATRIX',
        'dataMatrix',
        'EAN_8',
        'ean8',
        'EAN_13',
        'ean13',
        'EAN13',
        'ITF_14',
        'itf14',
        'PDF_417',
        'pdf417',
        'PDF417',
        'QR_CODE',
        'qrCode',
        'qrcode',
        'UPC_A',
        'upcA',
        'TEXT_ONLY',
        'textOnly',
      ],
      { description: 'The type of this barcode.', default: undefined },
    ),
  ),
  valuePattern: t.Optional(
    t.String({
      description:
        'String encoded barcode value. This string supports the following substitutions: * {totp_value_n}: Replaced with the TOTP value (see TotpDetails.parameters). * {totp_timestamp_millis}: Replaced with the timestamp (millis since epoch) at which the barcode was generated. * {totp_timestamp_seconds}: Replaced with the timestamp (seconds since epoch) at which the barcode was generated.',
    }),
  ),
})

export const EventTicketObjectSchema = t.Object({
  appLinkData: t.Optional(AppLinkDataSchema),
  barcode: t.Optional(BarcodeSchema),
  classId: t.Optional(
    t.String({
      description:
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
    }),
  ),
  classReference: t.Optional(EventTicketClassSchema),
  disableExpirationNotification: t.Optional(
    t.Boolean({
      description:
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
    }),
  ),
  faceValue: t.Optional(MoneySchema),
  groupingInfo: t.Optional(GroupingInfoSchema),
  hasLinkedDevice: t.Optional(
    t.Boolean({
      description:
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
    }),
  ),
  hasUsers: t.Optional(
    t.Boolean({
      description: 'Indicates if the object has users. This field is set by the platform.',
    }),
  ),
  heroImage: t.Optional(ImageSchema),
  hexBackgroundColor: t.Optional(
    t.String({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    }),
  ),
  id: t.Optional(
    t.String({
      description:
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: t.Optional(
    t.Array(ImageModuleDataSchema, {
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: t.Optional(InfoModuleDataSchema),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketObject"`.',
    }),
  ),
  linkedOfferIds: t.Optional(
    t.Array(t.String(), {
      description:
        'A list of offer objects linked to this event ticket. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
    }),
  ),
  linksModuleData: t.Optional(LinksModuleDataSchema),
  locations: t.Optional(
    t.Array(LatLongPointSchema, {
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  messages: t.Optional(
    t.Array(MessageSchema, {
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  passConstraints: t.Optional(PassConstraintsSchema),
  reservationInfo: t.Optional(EventReservationInfoSchema),
  rotatingBarcode: t.Optional(RotatingBarcodeSchema),
  seatInfo: t.Optional(EventSeatSchema),
  smartTapRedemptionValue: t.Optional(
    t.String({
      description:
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
    }),
  ),
  state: t.Optional(
    t.UnionEnum(
      [
        'STATE_UNSPECIFIED',
        'ACTIVE',
        'active',
        'COMPLETED',
        'completed',
        'EXPIRED',
        'expired',
        'INACTIVE',
        'inactive',
      ],
      {
        description:
          'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
        default: undefined,
      },
    ),
  ),
  textModulesData: t.Optional(
    t.Array(TextModuleDataSchema, {
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  ticketHolderName: t.Optional(
    t.String({
      description:
        'Name of the ticket holder, if the ticket is assigned to a person. E.g. "John Doe" or "Jane Doe".',
    }),
  ),
  ticketNumber: t.Optional(
    t.String({
      description:
        "The number of the ticket. This can be a unique identifier across all tickets in an issuer's system, all tickets for the event (e.g. XYZ1234512345), or all tickets in the order (1, 2, 3, etc.).",
    }),
  ),
  ticketType: t.Optional(LocalizedStringSchema),
  validTimeInterval: t.Optional(TimeIntervalSchema),
  version: t.Optional(t.String({ description: 'Deprecated' })),
})

export const EventTicketObjectAddMessageResponseSchema = t.Object({
  resource: t.Optional(EventTicketObjectSchema),
})

export const EventTicketObjectListResponseSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  resources: t.Optional(
    t.Array(EventTicketObjectSchema, {
      description: 'Resources corresponding to the list request.',
    }),
  ),
})

export const ExpiryNotificationSchema = t.Object(
  {
    enableNotification: t.Optional(
      t.Boolean({
        description: 'Indicates if the object needs to have expiry notification enabled.',
      }),
    ),
  },
  {
    description:
      'Indicates that the issuer would like GooglePay to send expiry notifications 2 days prior to the card expiration.',
  },
)

export const FlightCarrierSchema = t.Object({
  airlineAllianceLogo: t.Optional(ImageSchema),
  airlineLogo: t.Optional(ImageSchema),
  airlineName: t.Optional(LocalizedStringSchema),
  carrierIataCode: t.Optional(
    t.String({
      description:
        'Two character IATA airline code of the marketing carrier (as opposed to operating carrier). Exactly one of this or `carrierIcaoCode` needs to be provided for `carrier` and `operatingCarrier`. eg: "LX" for Swiss Air',
    }),
  ),
  carrierIcaoCode: t.Optional(
    t.String({
      description:
        'Three character ICAO airline code of the marketing carrier (as opposed to operating carrier). Exactly one of this or `carrierIataCode` needs to be provided for `carrier` and `operatingCarrier`. eg: "EZY" for Easy Jet',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightCarrier"`.',
    }),
  ),
})

export const FlightHeaderSchema = t.Object({
  carrier: t.Optional(FlightCarrierSchema),
  flightNumber: t.Optional(
    t.String({
      description:
        'The flight number without IATA carrier code. This field should contain only digits. This is a required property of `flightHeader`. eg: "123"',
    }),
  ),
  flightNumberDisplayOverride: t.Optional(
    t.String({
      description:
        'Override value to use for flight number. The default value used for display purposes is carrier + flight_number. If a different value needs to be shown to passengers, use this field to override the default behavior. eg: "XX1234 / YY576"',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightHeader"`.',
    }),
  ),
  operatingCarrier: t.Optional(FlightCarrierSchema),
  operatingFlightNumber: t.Optional(
    t.String({
      description:
        'The flight number used by the operating carrier without IATA carrier code. This field should contain only digits. eg: "234"',
    }),
  ),
})

export const FlightClassSchema = t.Object({
  allowMultipleUsersPerObject: t.Optional(
    t.Boolean({ description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.' }),
  ),
  boardingAndSeatingPolicy: t.Optional(BoardingAndSeatingPolicySchema),
  callbackOptions: t.Optional(CallbackOptionsSchema),
  classTemplateInfo: t.Optional(ClassTemplateInfoSchema),
  countryCode: t.Optional(
    t.String({
      description:
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
    }),
  ),
  destination: t.Optional(AirportInfoSchema),
  enableSmartTap: t.Optional(
    t.Boolean({
      description:
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  flightHeader: t.Optional(FlightHeaderSchema),
  flightStatus: t.Optional(
    t.UnionEnum(
      [
        'FLIGHT_STATUS_UNSPECIFIED',
        'SCHEDULED',
        'scheduled',
        'ACTIVE',
        'active',
        'LANDED',
        'landed',
        'CANCELLED',
        'cancelled',
        'REDIRECTED',
        'redirected',
        'DIVERTED',
        'diverted',
      ],
      {
        description:
          'Status of this flight. If unset, Google will compute status based on data from other sources, such as FlightStats, etc. Note: Google-computed status will not be returned in API responses.',
        default: undefined,
      },
    ),
  ),
  heroImage: t.Optional(ImageSchema),
  hexBackgroundColor: t.Optional(
    t.String({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    }),
  ),
  homepageUri: t.Optional(UriSchema),
  id: t.Optional(
    t.String({
      description:
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: t.Optional(
    t.Array(ImageModuleDataSchema, {
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: t.Optional(InfoModuleDataSchema),
  issuerName: t.Optional(
    t.String({
      description:
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightClass"`.',
    }),
  ),
  languageOverride: t.Optional(
    t.String({
      description:
        'If this field is present, boarding passes served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
    }),
  ),
  linksModuleData: t.Optional(LinksModuleDataSchema),
  localBoardingDateTime: t.Optional(
    t.String({
      description:
        'The boarding time as it would be printed on the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
    }),
  ),
  localEstimatedOrActualArrivalDateTime: t.Optional(
    t.String({
      description:
        'The estimated time the aircraft plans to reach the destination gate (not the runway) or the actual time it reached the gate. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already arrived at the gate. Google will use it to inform the user that the flight has arrived at the gate. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
    }),
  ),
  localEstimatedOrActualDepartureDateTime: t.Optional(
    t.String({
      description:
        'The estimated time the aircraft plans to pull from the gate or the actual time the aircraft already pulled from the gate. Note: This is not the runway time. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already pulled from the gate. Google will use it to inform the user when the flight actually departed. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
    }),
  ),
  localGateClosingDateTime: t.Optional(
    t.String({
      description:
        'The gate closing time as it would be printed on the boarding pass. Do not set this field if you do not want to print it in the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
    }),
  ),
  localScheduledArrivalDateTime: t.Optional(
    t.String({
      description:
        'The scheduled time the aircraft plans to reach the destination gate (not the runway). Note: This field should not change too close to the flight time. For updates to departure times (delays, etc), please set `localEstimatedOrActualArrivalDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
    }),
  ),
  localScheduledDepartureDateTime: t.Optional(
    t.String({
      description:
        'Required. The scheduled date and time when the aircraft is expected to depart the gate (not the runway) Note: This field should not change too close to the departure time. For updates to departure times (delays, etc), please set `localEstimatedOrActualDepartureDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
    }),
  ),
  localizedIssuerName: t.Optional(LocalizedStringSchema),
  locations: t.Optional(
    t.Array(LatLongPointSchema, {
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  messages: t.Optional(
    t.Array(MessageSchema, {
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  multipleDevicesAndHoldersAllowedStatus: t.Optional(
    t.UnionEnum(
      [
        'STATUS_UNSPECIFIED',
        'MULTIPLE_HOLDERS',
        'multipleHolders',
        'ONE_USER_ALL_DEVICES',
        'oneUserAllDevices',
        'ONE_USER_ONE_DEVICE',
        'oneUserOneDevice',
      ],
      {
        description:
          'Identifies whether multiple users and devices will save the same object referencing this class.',
        default: undefined,
      },
    ),
  ),
  origin: t.Optional(AirportInfoSchema),
  redemptionIssuers: t.Optional(
    t.Array(t.String(), {
      description:
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  review: t.Optional(ReviewSchema),
  reviewStatus: t.Optional(
    t.UnionEnum(
      [
        'REVIEW_STATUS_UNSPECIFIED',
        'UNDER_REVIEW',
        'underReview',
        'APPROVED',
        'approved',
        'REJECTED',
        'rejected',
        'DRAFT',
        'draft',
      ],
      {
        description:
          'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
        default: undefined,
      },
    ),
  ),
  securityAnimation: t.Optional(SecurityAnimationSchema),
  textModulesData: t.Optional(
    t.Array(TextModuleDataSchema, {
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  version: t.Optional(t.String({ description: 'Deprecated' })),
  viewUnlockRequirement: t.Optional(
    t.UnionEnum(
      ['VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED', 'UNLOCK_NOT_REQUIRED', 'UNLOCK_REQUIRED_TO_VIEW'],
      { description: 'View Unlock Requirement options for the boarding pass.', default: undefined },
    ),
  ),
  wordMark: t.Optional(ImageSchema),
})

export const FlightClassAddMessageResponseSchema = t.Object({
  resource: t.Optional(FlightClassSchema),
})

export const FlightClassListResponseSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  resources: t.Optional(
    t.Array(FlightClassSchema, { description: 'Resources corresponding to the list request.' }),
  ),
})

export const FrequentFlyerInfoSchema = t.Object({
  frequentFlyerNumber: t.Optional(
    t.String({
      description:
        'Frequent flyer number. Required for each nested object of kind `walletobjects#frequentFlyerInfo`.',
    }),
  ),
  frequentFlyerProgramName: t.Optional(LocalizedStringSchema),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#frequentFlyerInfo"`.',
    }),
  ),
})

export const ReservationInfoSchema = t.Object({
  confirmationCode: t.Optional(
    t.String({
      description:
        'Confirmation code needed to check into this flight. This is the number that the passenger would enter into a kiosk at the airport to look up the flight and print a boarding pass.',
    }),
  ),
  eticketNumber: t.Optional(t.String({ description: 'E-ticket number.' })),
  frequentFlyerInfo: t.Optional(FrequentFlyerInfoSchema),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#reservationInfo"`.',
    }),
  ),
})

export const FlightObjectSchema = t.Object({
  appLinkData: t.Optional(AppLinkDataSchema),
  barcode: t.Optional(BarcodeSchema),
  boardingAndSeatingInfo: t.Optional(BoardingAndSeatingInfoSchema),
  classId: t.Optional(
    t.String({
      description:
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
    }),
  ),
  classReference: t.Optional(FlightClassSchema),
  disableExpirationNotification: t.Optional(
    t.Boolean({
      description:
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for Flights.',
    }),
  ),
  groupingInfo: t.Optional(GroupingInfoSchema),
  hasLinkedDevice: t.Optional(
    t.Boolean({
      description:
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
    }),
  ),
  hasUsers: t.Optional(
    t.Boolean({
      description: 'Indicates if the object has users. This field is set by the platform.',
    }),
  ),
  heroImage: t.Optional(ImageSchema),
  hexBackgroundColor: t.Optional(
    t.String({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    }),
  ),
  id: t.Optional(
    t.String({
      description:
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: t.Optional(
    t.Array(ImageModuleDataSchema, {
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: t.Optional(InfoModuleDataSchema),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightObject"`.',
    }),
  ),
  linksModuleData: t.Optional(LinksModuleDataSchema),
  locations: t.Optional(
    t.Array(LatLongPointSchema, {
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  messages: t.Optional(
    t.Array(MessageSchema, {
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  passConstraints: t.Optional(PassConstraintsSchema),
  passengerName: t.Optional(
    t.String({
      description:
        'Required. Passenger name as it would appear on the boarding pass. eg: "Dave M Gahan" or "Gahan/Dave" or "GAHAN/DAVEM"',
    }),
  ),
  reservationInfo: t.Optional(ReservationInfoSchema),
  rotatingBarcode: t.Optional(RotatingBarcodeSchema),
  securityProgramLogo: t.Optional(ImageSchema),
  smartTapRedemptionValue: t.Optional(
    t.String({
      description:
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
    }),
  ),
  state: t.Optional(
    t.UnionEnum(
      [
        'STATE_UNSPECIFIED',
        'ACTIVE',
        'active',
        'COMPLETED',
        'completed',
        'EXPIRED',
        'expired',
        'INACTIVE',
        'inactive',
      ],
      {
        description:
          'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
        default: undefined,
      },
    ),
  ),
  textModulesData: t.Optional(
    t.Array(TextModuleDataSchema, {
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  validTimeInterval: t.Optional(TimeIntervalSchema),
  version: t.Optional(t.String({ description: 'Deprecated' })),
})

export const FlightObjectAddMessageResponseSchema = t.Object({
  resource: t.Optional(FlightObjectSchema),
})

export const FlightObjectListResponseSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  resources: t.Optional(
    t.Array(FlightObjectSchema, { description: 'Resources corresponding to the list request.' }),
  ),
})

export const GenericClassSchema = t.Object(
  {
    callbackOptions: t.Optional(CallbackOptionsSchema),
    classTemplateInfo: t.Optional(ClassTemplateInfoSchema),
    enableSmartTap: t.Optional(
      t.Boolean({
        description:
          'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Required. The unique identifier for the class. This ID must be unique across all from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
      }),
    ),
    imageModulesData: t.Optional(
      t.Array(ImageModuleDataSchema, {
        description:
          'Image module data. If `imageModulesData` is also defined on the object, both will be displayed. Only one of the image from class and one from object level will be rendered when both set.',
      }),
    ),
    linksModuleData: t.Optional(LinksModuleDataSchema),
    multipleDevicesAndHoldersAllowedStatus: t.Optional(
      t.UnionEnum(
        [
          'STATUS_UNSPECIFIED',
          'MULTIPLE_HOLDERS',
          'multipleHolders',
          'ONE_USER_ALL_DEVICES',
          'oneUserAllDevices',
          'ONE_USER_ONE_DEVICE',
          'oneUserOneDevice',
        ],
        {
          description:
            'Identifies whether multiple users and devices will save the same object referencing this class.',
          default: undefined,
        },
      ),
    ),
    redemptionIssuers: t.Optional(
      t.Array(t.String(), {
        description:
          'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
      }),
    ),
    securityAnimation: t.Optional(SecurityAnimationSchema),
    textModulesData: t.Optional(
      t.Array(TextModuleDataSchema, {
        description:
          'Text module data. If `textModulesData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
      }),
    ),
    viewUnlockRequirement: t.Optional(
      t.UnionEnum(
        ['VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED', 'UNLOCK_NOT_REQUIRED', 'UNLOCK_REQUIRED_TO_VIEW'],
        {
          description: 'View Unlock Requirement options for the generic pass.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Generic Class' },
)

export const GenericClassListResponseSchema = t.Object(
  {
    pagination: t.Optional(PaginationSchema),
    resources: t.Optional(
      t.Array(GenericClassSchema, { description: 'Resources corresponding to the list request.' }),
    ),
  },
  {
    description:
      'List response which contains the list of all generic classes for a given issuer ID.',
  },
)

export const UpcomingNotificationSchema = t.Object(
  {
    enableNotification: t.Optional(
      t.Boolean({
        description: 'Indicates if the object needs to have upcoming notification enabled.',
      }),
    ),
  },
  {
    description:
      'Indicates that the issuer would like GooglePay send an upcoming card validity notification 1 day before card becomes valid/usable.',
  },
)

export const NotificationsSchema = t.Object(
  {
    expiryNotification: t.Optional(ExpiryNotificationSchema),
    upcomingNotification: t.Optional(UpcomingNotificationSchema),
  },
  {
    description:
      'Indicates if the object needs to have notification enabled. We support only one of ExpiryNotification/UpcomingNotification. `expiryNotification` takes precedence over `upcomingNotification`. In other words if `expiryNotification` is set, we ignore the `upcomingNotification` field.',
  },
)

export const GenericObjectSchema = t.Object(
  {
    appLinkData: t.Optional(AppLinkDataSchema),
    barcode: t.Optional(BarcodeSchema),
    cardTitle: t.Optional(LocalizedStringSchema),
    classId: t.Optional(
      t.String({
        description:
          'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you.',
      }),
    ),
    genericType: t.Optional(
      t.Literal('GENERIC_TYPE_UNSPECIFIED', {
        description: 'Specify which `GenericType` the card belongs to. Deprecated.',
      }),
    ),
    groupingInfo: t.Optional(GroupingInfoSchema),
    hasUsers: t.Optional(
      t.Boolean({
        description: 'Indicates if the object has users. This field is set by the platform.',
      }),
    ),
    header: t.Optional(LocalizedStringSchema),
    heroImage: t.Optional(ImageSchema),
    hexBackgroundColor: t.Optional(
      t.String({
        description:
          'The background color for the card. If not set, the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used and if logo is not set, a color would be chosen by Google.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
      }),
    ),
    imageModulesData: t.Optional(
      t.Array(ImageModuleDataSchema, {
        description:
          'Image module data. Only one of the image from class and one from object level will be rendered when both set.',
      }),
    ),
    linksModuleData: t.Optional(LinksModuleDataSchema),
    logo: t.Optional(ImageSchema),
    notifications: t.Optional(NotificationsSchema),
    passConstraints: t.Optional(PassConstraintsSchema),
    rotatingBarcode: t.Optional(RotatingBarcodeSchema),
    smartTapRedemptionValue: t.Optional(
      t.String({
        description:
          'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'ACTIVE',
          'active',
          'COMPLETED',
          'completed',
          'EXPIRED',
          'expired',
          'INACTIVE',
          'inactive',
        ],
        {
          description:
            'The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section. If this is not provided, the object would be considered `ACTIVE`.',
          default: undefined,
        },
      ),
    ),
    subheader: t.Optional(LocalizedStringSchema),
    textModulesData: t.Optional(
      t.Array(TextModuleDataSchema, {
        description:
          'Text module data. If `textModulesData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
      }),
    ),
    validTimeInterval: t.Optional(TimeIntervalSchema),
  },
  { description: 'Generic Object Next ID: 119' },
)

export const GenericObjectListResponseSchema = t.Object(
  {
    pagination: t.Optional(PaginationSchema),
    resources: t.Optional(
      t.Array(GenericObjectSchema, { description: 'Resources corresponding to the list request.' }),
    ),
  },
  {
    description:
      'List response which contains the list of all generic objects for a given issuer ID.',
  },
)

export const GiftCardClassSchema = t.Object({
  allowBarcodeRedemption: t.Optional(
    t.Boolean({
      description:
        'Determines whether the merchant supports gift card redemption using barcode. If true, app displays a barcode for the gift card on the Gift card details screen. If false, a barcode is not displayed.',
    }),
  ),
  allowMultipleUsersPerObject: t.Optional(
    t.Boolean({ description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.' }),
  ),
  callbackOptions: t.Optional(CallbackOptionsSchema),
  cardNumberLabel: t.Optional(
    t.String({ description: 'The label to display for the card number, such as "Card Number".' }),
  ),
  classTemplateInfo: t.Optional(ClassTemplateInfoSchema),
  countryCode: t.Optional(
    t.String({
      description:
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
    }),
  ),
  enableSmartTap: t.Optional(
    t.Boolean({
      description:
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  eventNumberLabel: t.Optional(
    t.String({ description: 'The label to display for event number, such as "Target Event #".' }),
  ),
  heroImage: t.Optional(ImageSchema),
  hexBackgroundColor: t.Optional(
    t.String({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    }),
  ),
  homepageUri: t.Optional(UriSchema),
  id: t.Optional(
    t.String({
      description:
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: t.Optional(
    t.Array(ImageModuleDataSchema, {
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: t.Optional(InfoModuleDataSchema),
  issuerName: t.Optional(
    t.String({
      description:
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardClass"`.',
    }),
  ),
  linksModuleData: t.Optional(LinksModuleDataSchema),
  localizedCardNumberLabel: t.Optional(LocalizedStringSchema),
  localizedEventNumberLabel: t.Optional(LocalizedStringSchema),
  localizedIssuerName: t.Optional(LocalizedStringSchema),
  localizedMerchantName: t.Optional(LocalizedStringSchema),
  localizedPinLabel: t.Optional(LocalizedStringSchema),
  locations: t.Optional(
    t.Array(LatLongPointSchema, {
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  merchantName: t.Optional(
    t.String({
      description:
        'Merchant name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  messages: t.Optional(
    t.Array(MessageSchema, {
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  multipleDevicesAndHoldersAllowedStatus: t.Optional(
    t.UnionEnum(
      [
        'STATUS_UNSPECIFIED',
        'MULTIPLE_HOLDERS',
        'multipleHolders',
        'ONE_USER_ALL_DEVICES',
        'oneUserAllDevices',
        'ONE_USER_ONE_DEVICE',
        'oneUserOneDevice',
      ],
      {
        description:
          'Identifies whether multiple users and devices will save the same object referencing this class.',
        default: undefined,
      },
    ),
  ),
  pinLabel: t.Optional(
    t.String({ description: 'The label to display for the PIN, such as "4-digit PIN".' }),
  ),
  programLogo: t.Optional(ImageSchema),
  redemptionIssuers: t.Optional(
    t.Array(t.String(), {
      description:
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  review: t.Optional(ReviewSchema),
  reviewStatus: t.Optional(
    t.UnionEnum(
      [
        'REVIEW_STATUS_UNSPECIFIED',
        'UNDER_REVIEW',
        'underReview',
        'APPROVED',
        'approved',
        'REJECTED',
        'rejected',
        'DRAFT',
        'draft',
      ],
      {
        description:
          'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
        default: undefined,
      },
    ),
  ),
  securityAnimation: t.Optional(SecurityAnimationSchema),
  textModulesData: t.Optional(
    t.Array(TextModuleDataSchema, {
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  version: t.Optional(t.String({ description: 'Deprecated' })),
  viewUnlockRequirement: t.Optional(
    t.UnionEnum(
      ['VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED', 'UNLOCK_NOT_REQUIRED', 'UNLOCK_REQUIRED_TO_VIEW'],
      { description: 'View Unlock Requirement options for the gift card.', default: undefined },
    ),
  ),
  wordMark: t.Optional(ImageSchema),
})

export const GiftCardClassAddMessageResponseSchema = t.Object({
  resource: t.Optional(GiftCardClassSchema),
})

export const GiftCardClassListResponseSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  resources: t.Optional(
    t.Array(GiftCardClassSchema, { description: 'Resources corresponding to the list request.' }),
  ),
})

export const GiftCardObjectSchema = t.Object({
  appLinkData: t.Optional(AppLinkDataSchema),
  balance: t.Optional(MoneySchema),
  balanceUpdateTime: t.Optional(DateTimeSchema),
  barcode: t.Optional(BarcodeSchema),
  cardNumber: t.Optional(t.String({ description: "Required. The card's number." })),
  classId: t.Optional(
    t.String({
      description:
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
    }),
  ),
  classReference: t.Optional(GiftCardClassSchema),
  disableExpirationNotification: t.Optional(
    t.Boolean({
      description:
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
    }),
  ),
  eventNumber: t.Optional(
    t.String({
      description: "The card's event number, an optional field used by some gift cards.",
    }),
  ),
  groupingInfo: t.Optional(GroupingInfoSchema),
  hasLinkedDevice: t.Optional(
    t.Boolean({
      description:
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
    }),
  ),
  hasUsers: t.Optional(
    t.Boolean({
      description: 'Indicates if the object has users. This field is set by the platform.',
    }),
  ),
  heroImage: t.Optional(ImageSchema),
  id: t.Optional(
    t.String({
      description:
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: t.Optional(
    t.Array(ImageModuleDataSchema, {
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: t.Optional(InfoModuleDataSchema),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardObject"`.',
    }),
  ),
  linksModuleData: t.Optional(LinksModuleDataSchema),
  locations: t.Optional(
    t.Array(LatLongPointSchema, {
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  messages: t.Optional(
    t.Array(MessageSchema, {
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  passConstraints: t.Optional(PassConstraintsSchema),
  pin: t.Optional(t.String({ description: "The card's PIN." })),
  rotatingBarcode: t.Optional(RotatingBarcodeSchema),
  smartTapRedemptionValue: t.Optional(
    t.String({
      description:
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
    }),
  ),
  state: t.Optional(
    t.UnionEnum(
      [
        'STATE_UNSPECIFIED',
        'ACTIVE',
        'active',
        'COMPLETED',
        'completed',
        'EXPIRED',
        'expired',
        'INACTIVE',
        'inactive',
      ],
      {
        description:
          'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
        default: undefined,
      },
    ),
  ),
  textModulesData: t.Optional(
    t.Array(TextModuleDataSchema, {
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  validTimeInterval: t.Optional(TimeIntervalSchema),
  version: t.Optional(t.String({ description: 'Deprecated' })),
})

export const GiftCardObjectAddMessageResponseSchema = t.Object({
  resource: t.Optional(GiftCardObjectSchema),
})

export const GiftCardObjectListResponseSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  resources: t.Optional(
    t.Array(GiftCardObjectSchema, { description: 'Resources corresponding to the list request.' }),
  ),
})

export const IssuerContactInfoSchema = t.Object({
  alertsEmails: t.Optional(
    t.Array(t.String(), { description: 'Email addresses which will receive alerts.' }),
  ),
  email: t.Optional(t.String({ description: 'The primary contact email address.' })),
  name: t.Optional(t.String({ description: 'The primary contact name.' })),
  phone: t.Optional(t.String({ description: 'The primary contact phone number.' })),
})

export const SmartTapMerchantDataSchema = t.Object({
  authenticationKeys: t.Optional(
    t.Array(AuthenticationKeySchema, {
      description:
        'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
    }),
  ),
  smartTapMerchantId: t.Optional(
    t.String({
      description:
        'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
    }),
  ),
})

export const IssuerSchema = t.Object({
  contactInfo: t.Optional(IssuerContactInfoSchema),
  homepageUrl: t.Optional(t.String({ description: "URL for the issuer's home page." })),
  issuerId: t.Optional(
    t.String({
      description:
        'The unique identifier for an issuer account. This is automatically generated when the issuer is inserted.',
    }),
  ),
  name: t.Optional(t.String({ description: 'The account name of the issuer.' })),
  smartTapMerchantData: t.Optional(SmartTapMerchantDataSchema),
})

export const IssuerListResponseSchema = t.Object({
  resources: t.Optional(
    t.Array(IssuerSchema, { description: 'Resources corresponding to the list request.' }),
  ),
})

export const SignUpInfoSchema = t.Object({
  classId: t.Optional(t.String({ description: 'ID of the class the user can sign up for.' })),
})

export const IssuerToUserInfoSchema = t.Object({
  action: t.Optional(
    t.UnionEnum(['ACTION_UNSPECIFIED', 'S2AP', 's2ap', 'SIGN_UP', 'signUp'], {
      default: undefined,
    }),
  ),
  signUpInfo: t.Optional(SignUpInfoSchema),
  url: t.Optional(t.String({ description: 'Currently not used, consider deprecating.' })),
  value: t.Optional(t.String({ description: 'JSON web token for action S2AP.' })),
})

export const LoyaltyClassSchema = t.Object({
  accountIdLabel: t.Optional(
    t.String({
      description:
        'The account ID label, such as "Member ID." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  accountNameLabel: t.Optional(
    t.String({
      description:
        'The account name label, such as "Member Name." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  allowMultipleUsersPerObject: t.Optional(
    t.Boolean({ description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.' }),
  ),
  callbackOptions: t.Optional(CallbackOptionsSchema),
  classTemplateInfo: t.Optional(ClassTemplateInfoSchema),
  countryCode: t.Optional(
    t.String({
      description:
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
    }),
  ),
  discoverableProgram: t.Optional(DiscoverableProgramSchema),
  enableSmartTap: t.Optional(
    t.Boolean({
      description:
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and one of object level `smartTapRedemptionLevel`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  heroImage: t.Optional(ImageSchema),
  hexBackgroundColor: t.Optional(
    t.String({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    }),
  ),
  homepageUri: t.Optional(UriSchema),
  id: t.Optional(
    t.String({
      description:
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: t.Optional(
    t.Array(ImageModuleDataSchema, {
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: t.Optional(InfoModuleDataSchema),
  issuerName: t.Optional(
    t.String({
      description:
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyClass"`.',
    }),
  ),
  linksModuleData: t.Optional(LinksModuleDataSchema),
  localizedAccountIdLabel: t.Optional(LocalizedStringSchema),
  localizedAccountNameLabel: t.Optional(LocalizedStringSchema),
  localizedIssuerName: t.Optional(LocalizedStringSchema),
  localizedProgramName: t.Optional(LocalizedStringSchema),
  localizedRewardsTier: t.Optional(LocalizedStringSchema),
  localizedRewardsTierLabel: t.Optional(LocalizedStringSchema),
  localizedSecondaryRewardsTier: t.Optional(LocalizedStringSchema),
  localizedSecondaryRewardsTierLabel: t.Optional(LocalizedStringSchema),
  locations: t.Optional(
    t.Array(LatLongPointSchema, {
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  messages: t.Optional(
    t.Array(MessageSchema, {
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  multipleDevicesAndHoldersAllowedStatus: t.Optional(
    t.UnionEnum(
      [
        'STATUS_UNSPECIFIED',
        'MULTIPLE_HOLDERS',
        'multipleHolders',
        'ONE_USER_ALL_DEVICES',
        'oneUserAllDevices',
        'ONE_USER_ONE_DEVICE',
        'oneUserOneDevice',
      ],
      {
        description:
          'Identifies whether multiple users and devices will save the same object referencing this class.',
        default: undefined,
      },
    ),
  ),
  programLogo: t.Optional(ImageSchema),
  programName: t.Optional(
    t.String({
      description:
        'Required. The program name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  redemptionIssuers: t.Optional(
    t.Array(t.String(), {
      description:
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and one of object level `smartTapRedemptionValue`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  review: t.Optional(ReviewSchema),
  reviewStatus: t.Optional(
    t.UnionEnum(
      [
        'REVIEW_STATUS_UNSPECIFIED',
        'UNDER_REVIEW',
        'underReview',
        'APPROVED',
        'approved',
        'REJECTED',
        'rejected',
        'DRAFT',
        'draft',
      ],
      {
        description:
          'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
        default: undefined,
      },
    ),
  ),
  rewardsTier: t.Optional(
    t.String({
      description:
        'The rewards tier, such as "Gold" or "Platinum." Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  rewardsTierLabel: t.Optional(
    t.String({
      description:
        'The rewards tier label, such as "Rewards Tier." Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  secondaryRewardsTier: t.Optional(
    t.String({ description: 'The secondary rewards tier, such as "Gold" or "Platinum."' }),
  ),
  secondaryRewardsTierLabel: t.Optional(
    t.String({ description: 'The secondary rewards tier label, such as "Rewards Tier."' }),
  ),
  securityAnimation: t.Optional(SecurityAnimationSchema),
  textModulesData: t.Optional(
    t.Array(TextModuleDataSchema, {
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  version: t.Optional(t.String({ description: 'Deprecated' })),
  viewUnlockRequirement: t.Optional(
    t.UnionEnum(
      ['VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED', 'UNLOCK_NOT_REQUIRED', 'UNLOCK_REQUIRED_TO_VIEW'],
      { description: 'View Unlock Requirement options for the loyalty card.', default: undefined },
    ),
  ),
  wordMark: t.Optional(ImageSchema),
})

export const LoyaltyPointsBalanceSchema = t.Object({
  double: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The double form of a balance. Only one of these subtypes (string, int, double, money) should be populated.',
    }),
  ),
  int: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The integer form of a balance. Only one of these subtypes (string, int, double, money) should be populated.',
    }),
  ),
  money: t.Optional(MoneySchema),
  string: t.Optional(
    t.String({
      description:
        'The string form of a balance. Only one of these subtypes (string, int, double, money) should be populated.',
    }),
  ),
})

export const LoyaltyPointsSchema = t.Object({
  balance: t.Optional(LoyaltyPointsBalanceSchema),
  label: t.Optional(
    t.String({
      description:
        'The loyalty points label, such as "Points". Recommended maximum length is 9 characters.',
    }),
  ),
  localizedLabel: t.Optional(LocalizedStringSchema),
})

export const LoyaltyObjectSchema = t.Object({
  accountId: t.Optional(
    t.String({
      description: 'The loyalty account identifier. Recommended maximum length is 20 characters.',
    }),
  ),
  accountName: t.Optional(
    t.String({
      description:
        'The loyalty account holder name, such as "John Smith." Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  appLinkData: t.Optional(AppLinkDataSchema),
  barcode: t.Optional(BarcodeSchema),
  classId: t.Optional(
    t.String({
      description:
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
    }),
  ),
  classReference: t.Optional(LoyaltyClassSchema),
  disableExpirationNotification: t.Optional(
    t.Boolean({
      description:
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
    }),
  ),
  groupingInfo: t.Optional(GroupingInfoSchema),
  hasLinkedDevice: t.Optional(
    t.Boolean({
      description:
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
    }),
  ),
  hasUsers: t.Optional(
    t.Boolean({
      description: 'Indicates if the object has users. This field is set by the platform.',
    }),
  ),
  heroImage: t.Optional(ImageSchema),
  id: t.Optional(
    t.String({
      description:
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: t.Optional(
    t.Array(ImageModuleDataSchema, {
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: t.Optional(InfoModuleDataSchema),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyObject"`.',
    }),
  ),
  linkedOfferIds: t.Optional(
    t.Array(t.String(), {
      description:
        'A list of offer objects linked to this loyalty card. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
    }),
  ),
  linksModuleData: t.Optional(LinksModuleDataSchema),
  locations: t.Optional(
    t.Array(LatLongPointSchema, {
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  loyaltyPoints: t.Optional(LoyaltyPointsSchema),
  messages: t.Optional(
    t.Array(MessageSchema, {
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  passConstraints: t.Optional(PassConstraintsSchema),
  rotatingBarcode: t.Optional(RotatingBarcodeSchema),
  secondaryLoyaltyPoints: t.Optional(LoyaltyPointsSchema),
  smartTapRedemptionValue: t.Optional(
    t.String({
      description:
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported. If this value is not set but the class level fields `enableSmartTap` and `redemptionIssuers` are set up correctly, the `barcode.value` or the `accountId` fields are used as fallback if present.',
    }),
  ),
  state: t.Optional(
    t.UnionEnum(
      [
        'STATE_UNSPECIFIED',
        'ACTIVE',
        'active',
        'COMPLETED',
        'completed',
        'EXPIRED',
        'expired',
        'INACTIVE',
        'inactive',
      ],
      {
        description:
          'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
        default: undefined,
      },
    ),
  ),
  textModulesData: t.Optional(
    t.Array(TextModuleDataSchema, {
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  validTimeInterval: t.Optional(TimeIntervalSchema),
  version: t.Optional(t.String({ description: 'Deprecated' })),
})

export const OfferClassSchema = t.Object({
  allowMultipleUsersPerObject: t.Optional(
    t.Boolean({ description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.' }),
  ),
  callbackOptions: t.Optional(CallbackOptionsSchema),
  classTemplateInfo: t.Optional(ClassTemplateInfoSchema),
  countryCode: t.Optional(
    t.String({
      description:
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
    }),
  ),
  details: t.Optional(t.String({ description: 'The details of the offer.' })),
  enableSmartTap: t.Optional(
    t.Boolean({
      description:
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  finePrint: t.Optional(
    t.String({
      description:
        'The fine print or terms of the offer, such as "20% off any t-shirt at Adam\'s Apparel."',
    }),
  ),
  helpUri: t.Optional(UriSchema),
  heroImage: t.Optional(ImageSchema),
  hexBackgroundColor: t.Optional(
    t.String({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    }),
  ),
  homepageUri: t.Optional(UriSchema),
  id: t.Optional(
    t.String({
      description:
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: t.Optional(
    t.Array(ImageModuleDataSchema, {
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: t.Optional(InfoModuleDataSchema),
  issuerName: t.Optional(
    t.String({
      description:
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerClass"`.',
    }),
  ),
  linksModuleData: t.Optional(LinksModuleDataSchema),
  localizedDetails: t.Optional(LocalizedStringSchema),
  localizedFinePrint: t.Optional(LocalizedStringSchema),
  localizedIssuerName: t.Optional(LocalizedStringSchema),
  localizedProvider: t.Optional(LocalizedStringSchema),
  localizedShortTitle: t.Optional(LocalizedStringSchema),
  localizedTitle: t.Optional(LocalizedStringSchema),
  locations: t.Optional(
    t.Array(LatLongPointSchema, {
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  messages: t.Optional(
    t.Array(MessageSchema, {
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  multipleDevicesAndHoldersAllowedStatus: t.Optional(
    t.UnionEnum(
      [
        'STATUS_UNSPECIFIED',
        'MULTIPLE_HOLDERS',
        'multipleHolders',
        'ONE_USER_ALL_DEVICES',
        'oneUserAllDevices',
        'ONE_USER_ONE_DEVICE',
        'oneUserOneDevice',
      ],
      {
        description:
          'Identifies whether multiple users and devices will save the same object referencing this class.',
        default: undefined,
      },
    ),
  ),
  provider: t.Optional(
    t.String({
      description:
        'Required. The offer provider (either the aggregator name or merchant name). Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  redemptionChannel: t.Optional(
    t.UnionEnum(
      [
        'REDEMPTION_CHANNEL_UNSPECIFIED',
        'INSTORE',
        'instore',
        'ONLINE',
        'online',
        'BOTH',
        'both',
        'TEMPORARY_PRICE_REDUCTION',
        'temporaryPriceReduction',
      ],
      {
        description: 'Required. The redemption channels applicable to this offer.',
        default: undefined,
      },
    ),
  ),
  redemptionIssuers: t.Optional(
    t.Array(t.String(), {
      description:
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  review: t.Optional(ReviewSchema),
  reviewStatus: t.Optional(
    t.UnionEnum(
      [
        'REVIEW_STATUS_UNSPECIFIED',
        'UNDER_REVIEW',
        'underReview',
        'APPROVED',
        'approved',
        'REJECTED',
        'rejected',
        'DRAFT',
        'draft',
      ],
      {
        description:
          'Required. The status of the class. This field can be set to `draft` or The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
        default: undefined,
      },
    ),
  ),
  securityAnimation: t.Optional(SecurityAnimationSchema),
  shortTitle: t.Optional(
    t.String({
      description:
        'A shortened version of the title of the offer, such as "20% off," shown to users as a quick reference to the offer contents. Recommended maximum length is 20 characters.',
    }),
  ),
  textModulesData: t.Optional(
    t.Array(TextModuleDataSchema, {
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  title: t.Optional(
    t.String({
      description:
        'Required. The title of the offer, such as "20% off any t-shirt." Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  titleImage: t.Optional(ImageSchema),
  version: t.Optional(t.String({ description: 'Deprecated' })),
  viewUnlockRequirement: t.Optional(
    t.UnionEnum(
      ['VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED', 'UNLOCK_NOT_REQUIRED', 'UNLOCK_REQUIRED_TO_VIEW'],
      { description: 'View Unlock Requirement options for the offer.', default: undefined },
    ),
  ),
  wordMark: t.Optional(ImageSchema),
})

export const OfferObjectSchema = t.Object({
  appLinkData: t.Optional(AppLinkDataSchema),
  barcode: t.Optional(BarcodeSchema),
  classId: t.Optional(
    t.String({
      description:
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
    }),
  ),
  classReference: t.Optional(OfferClassSchema),
  disableExpirationNotification: t.Optional(
    t.Boolean({
      description:
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
    }),
  ),
  groupingInfo: t.Optional(GroupingInfoSchema),
  hasLinkedDevice: t.Optional(
    t.Boolean({
      description:
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
    }),
  ),
  hasUsers: t.Optional(
    t.Boolean({
      description: 'Indicates if the object has users. This field is set by the platform.',
    }),
  ),
  heroImage: t.Optional(ImageSchema),
  id: t.Optional(
    t.String({
      description:
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: t.Optional(
    t.Array(ImageModuleDataSchema, {
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: t.Optional(InfoModuleDataSchema),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerObject"`.',
    }),
  ),
  linksModuleData: t.Optional(LinksModuleDataSchema),
  locations: t.Optional(
    t.Array(LatLongPointSchema, {
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  messages: t.Optional(
    t.Array(MessageSchema, {
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  passConstraints: t.Optional(PassConstraintsSchema),
  rotatingBarcode: t.Optional(RotatingBarcodeSchema),
  smartTapRedemptionValue: t.Optional(
    t.String({
      description:
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
    }),
  ),
  state: t.Optional(
    t.UnionEnum(
      [
        'STATE_UNSPECIFIED',
        'ACTIVE',
        'active',
        'COMPLETED',
        'completed',
        'EXPIRED',
        'expired',
        'INACTIVE',
        'inactive',
      ],
      {
        description:
          'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
        default: undefined,
      },
    ),
  ),
  textModulesData: t.Optional(
    t.Array(TextModuleDataSchema, {
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  validTimeInterval: t.Optional(TimeIntervalSchema),
  version: t.Optional(t.String({ description: 'Deprecated' })),
})

export const TransitClassSchema = t.Object({
  activationOptions: t.Optional(ActivationOptionsSchema),
  allowMultipleUsersPerObject: t.Optional(
    t.Boolean({ description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.' }),
  ),
  callbackOptions: t.Optional(CallbackOptionsSchema),
  classTemplateInfo: t.Optional(ClassTemplateInfoSchema),
  countryCode: t.Optional(
    t.String({
      description:
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
    }),
  ),
  customCarriageLabel: t.Optional(LocalizedStringSchema),
  customCoachLabel: t.Optional(LocalizedStringSchema),
  customConcessionCategoryLabel: t.Optional(LocalizedStringSchema),
  customConfirmationCodeLabel: t.Optional(LocalizedStringSchema),
  customDiscountMessageLabel: t.Optional(LocalizedStringSchema),
  customFareClassLabel: t.Optional(LocalizedStringSchema),
  customFareNameLabel: t.Optional(LocalizedStringSchema),
  customOtherRestrictionsLabel: t.Optional(LocalizedStringSchema),
  customPlatformLabel: t.Optional(LocalizedStringSchema),
  customPurchaseFaceValueLabel: t.Optional(LocalizedStringSchema),
  customPurchasePriceLabel: t.Optional(LocalizedStringSchema),
  customPurchaseReceiptNumberLabel: t.Optional(LocalizedStringSchema),
  customRouteRestrictionsDetailsLabel: t.Optional(LocalizedStringSchema),
  customRouteRestrictionsLabel: t.Optional(LocalizedStringSchema),
  customSeatLabel: t.Optional(LocalizedStringSchema),
  customTicketNumberLabel: t.Optional(LocalizedStringSchema),
  customTimeRestrictionsLabel: t.Optional(LocalizedStringSchema),
  customTransitTerminusNameLabel: t.Optional(LocalizedStringSchema),
  customZoneLabel: t.Optional(LocalizedStringSchema),
  enableSingleLegItinerary: t.Optional(
    t.Boolean({
      description:
        'Controls the display of the single-leg itinerary for this class. By default, an itinerary will only display for multi-leg trips.',
    }),
  ),
  enableSmartTap: t.Optional(
    t.Boolean({
      description:
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  heroImage: t.Optional(ImageSchema),
  hexBackgroundColor: t.Optional(
    t.String({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    }),
  ),
  homepageUri: t.Optional(UriSchema),
  id: t.Optional(
    t.String({
      description:
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: t.Optional(
    t.Array(ImageModuleDataSchema, {
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: t.Optional(InfoModuleDataSchema),
  issuerName: t.Optional(
    t.String({
      description:
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  languageOverride: t.Optional(
    t.String({
      description:
        'If this field is present, transit tickets served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
    }),
  ),
  linksModuleData: t.Optional(LinksModuleDataSchema),
  localizedIssuerName: t.Optional(LocalizedStringSchema),
  locations: t.Optional(
    t.Array(LatLongPointSchema, {
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  logo: t.Optional(ImageSchema),
  messages: t.Optional(
    t.Array(MessageSchema, {
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  multipleDevicesAndHoldersAllowedStatus: t.Optional(
    t.UnionEnum(
      [
        'STATUS_UNSPECIFIED',
        'MULTIPLE_HOLDERS',
        'multipleHolders',
        'ONE_USER_ALL_DEVICES',
        'oneUserAllDevices',
        'ONE_USER_ONE_DEVICE',
        'oneUserOneDevice',
      ],
      {
        description:
          'Identifies whether multiple users and devices will save the same object referencing this class.',
        default: undefined,
      },
    ),
  ),
  redemptionIssuers: t.Optional(
    t.Array(t.String(), {
      description:
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  review: t.Optional(ReviewSchema),
  reviewStatus: t.Optional(
    t.UnionEnum(
      [
        'REVIEW_STATUS_UNSPECIFIED',
        'UNDER_REVIEW',
        'underReview',
        'APPROVED',
        'approved',
        'REJECTED',
        'rejected',
        'DRAFT',
        'draft',
      ],
      {
        description:
          'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
        default: undefined,
      },
    ),
  ),
  securityAnimation: t.Optional(SecurityAnimationSchema),
  textModulesData: t.Optional(
    t.Array(TextModuleDataSchema, {
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  transitOperatorName: t.Optional(LocalizedStringSchema),
  transitType: t.Optional(
    t.UnionEnum(
      [
        'TRANSIT_TYPE_UNSPECIFIED',
        'BUS',
        'bus',
        'RAIL',
        'rail',
        'TRAM',
        'tram',
        'FERRY',
        'ferry',
        'OTHER',
        'other',
      ],
      {
        description: 'Required. The type of transit this class represents, such as "bus".',
        default: undefined,
      },
    ),
  ),
  version: t.Optional(t.String({ description: 'Deprecated' })),
  viewUnlockRequirement: t.Optional(
    t.UnionEnum(
      ['VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED', 'UNLOCK_NOT_REQUIRED', 'UNLOCK_REQUIRED_TO_VIEW'],
      {
        description: 'View Unlock Requirement options for the transit ticket.',
        default: undefined,
      },
    ),
  ),
  watermark: t.Optional(ImageSchema),
  wordMark: t.Optional(ImageSchema),
})

export const TicketCostSchema = t.Object({
  discountMessage: t.Optional(LocalizedStringSchema),
  faceValue: t.Optional(MoneySchema),
  purchasePrice: t.Optional(MoneySchema),
})

export const PurchaseDetailsSchema = t.Object({
  accountId: t.Optional(
    t.String({ description: 'ID of the account used to purchase the ticket.' }),
  ),
  confirmationCode: t.Optional(
    t.String({
      description:
        'The confirmation code for the purchase. This may be the same for multiple different tickets and is used to group tickets together.',
    }),
  ),
  purchaseDateTime: t.Optional(
    t.String({
      description:
        'The purchase date/time of the ticket. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. Without offset information, some rich features may not be available.',
    }),
  ),
  purchaseReceiptNumber: t.Optional(
    t.String({
      description:
        'Receipt number/identifier for tracking the ticket purchase via the body that sold the ticket.',
    }),
  ),
  ticketCost: t.Optional(TicketCostSchema),
})

export const TicketSeatSchema = t.Object({
  coach: t.Optional(
    t.String({
      description:
        'The identifier of the train car or coach in which the ticketed seat is located. Eg. "10"',
    }),
  ),
  customFareClass: t.Optional(LocalizedStringSchema),
  fareClass: t.Optional(
    t.UnionEnum(
      ['FARE_CLASS_UNSPECIFIED', 'ECONOMY', 'economy', 'FIRST', 'first', 'BUSINESS', 'business'],
      { description: 'The fare class of the ticketed seat.', default: undefined },
    ),
  ),
  seat: t.Optional(
    t.String({
      description:
        'The identifier of where the ticketed seat is located. Eg. "42". If there is no specific identifier, use `seatAssigment` instead.',
    }),
  ),
  seatAssignment: t.Optional(LocalizedStringSchema),
})

export const TicketLegSchema = t.Object({
  arrivalDateTime: t.Optional(
    t.String({
      description:
        'The date/time of arrival. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the destination station. For example, if the event occurs at the 20th hour of June 5th, 2018 at the destination station, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the destination station is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
    }),
  ),
  carriage: t.Optional(
    t.String({ description: 'The train or ship name/number that the passsenger needs to board.' }),
  ),
  departureDateTime: t.Optional(
    t.String({
      description:
        'The date/time of departure. This is required if there is no validity time interval set on the transit object. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the origin station. For example, if the departure occurs at the 20th hour of June 5th, 2018 at the origin station, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the origin station is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
    }),
  ),
  destinationName: t.Optional(LocalizedStringSchema),
  destinationStationCode: t.Optional(t.String({ description: 'The destination station code.' })),
  fareName: t.Optional(LocalizedStringSchema),
  originName: t.Optional(LocalizedStringSchema),
  originStationCode: t.Optional(
    t.String({
      description:
        'The origin station code. This is required if `destinationStationCode` is present or if `originName` is not present.',
    }),
  ),
  platform: t.Optional(
    t.String({ description: 'The platform or gate where the passenger can board the carriage.' }),
  ),
  ticketSeat: t.Optional(TicketSeatSchema),
  ticketSeats: t.Optional(
    t.Array(TicketSeatSchema, {
      description:
        'The reserved seat for the passenger(s). If only one seat is to be specified then use the `ticketSeat` field instead. Both `ticketSeat` and `ticketSeats` may not be set.',
    }),
  ),
  transitOperatorName: t.Optional(LocalizedStringSchema),
  transitTerminusName: t.Optional(LocalizedStringSchema),
  zone: t.Optional(t.String({ description: 'The zone of boarding within the platform.' })),
})

export const TicketRestrictionsSchema = t.Object({
  otherRestrictions: t.Optional(LocalizedStringSchema),
  routeRestrictions: t.Optional(LocalizedStringSchema),
  routeRestrictionsDetails: t.Optional(LocalizedStringSchema),
  timeRestrictions: t.Optional(LocalizedStringSchema),
})

export const TransitObjectSchema = t.Object({
  activationStatus: t.Optional(ActivationStatusSchema),
  appLinkData: t.Optional(AppLinkDataSchema),
  barcode: t.Optional(BarcodeSchema),
  classId: t.Optional(
    t.String({
      description:
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
    }),
  ),
  classReference: t.Optional(TransitClassSchema),
  concessionCategory: t.Optional(
    t.UnionEnum(
      ['CONCESSION_CATEGORY_UNSPECIFIED', 'ADULT', 'adult', 'CHILD', 'child', 'SENIOR', 'senior'],
      { description: 'The concession category for the ticket.', default: undefined },
    ),
  ),
  customConcessionCategory: t.Optional(LocalizedStringSchema),
  customTicketStatus: t.Optional(LocalizedStringSchema),
  deviceContext: t.Optional(DeviceContextSchema),
  disableExpirationNotification: t.Optional(
    t.Boolean({
      description:
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
    }),
  ),
  groupingInfo: t.Optional(GroupingInfoSchema),
  hasLinkedDevice: t.Optional(
    t.Boolean({
      description:
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
    }),
  ),
  hasUsers: t.Optional(
    t.Boolean({
      description: 'Indicates if the object has users. This field is set by the platform.',
    }),
  ),
  heroImage: t.Optional(ImageSchema),
  hexBackgroundColor: t.Optional(
    t.String({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    }),
  ),
  id: t.Optional(
    t.String({
      description:
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: t.Optional(
    t.Array(ImageModuleDataSchema, {
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: t.Optional(InfoModuleDataSchema),
  linksModuleData: t.Optional(LinksModuleDataSchema),
  locations: t.Optional(
    t.Array(LatLongPointSchema, {
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  messages: t.Optional(
    t.Array(MessageSchema, {
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  passConstraints: t.Optional(PassConstraintsSchema),
  passengerNames: t.Optional(
    t.String({
      description:
        'The name(s) of the passengers the ticket is assigned to. The above `passengerType` field is meant to give Google context on this field.',
    }),
  ),
  passengerType: t.Optional(
    t.UnionEnum(
      [
        'PASSENGER_TYPE_UNSPECIFIED',
        'SINGLE_PASSENGER',
        'singlePassenger',
        'MULTIPLE_PASSENGERS',
        'multiplePassengers',
      ],
      { description: 'The number of passengers.', default: undefined },
    ),
  ),
  purchaseDetails: t.Optional(PurchaseDetailsSchema),
  rotatingBarcode: t.Optional(RotatingBarcodeSchema),
  smartTapRedemptionValue: t.Optional(
    t.String({
      description:
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
    }),
  ),
  state: t.Optional(
    t.UnionEnum(
      [
        'STATE_UNSPECIFIED',
        'ACTIVE',
        'active',
        'COMPLETED',
        'completed',
        'EXPIRED',
        'expired',
        'INACTIVE',
        'inactive',
      ],
      {
        description:
          'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
        default: undefined,
      },
    ),
  ),
  textModulesData: t.Optional(
    t.Array(TextModuleDataSchema, {
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  ticketLeg: t.Optional(TicketLegSchema),
  ticketLegs: t.Optional(
    t.Array(TicketLegSchema, {
      description:
        'Each ticket may contain one or more legs. Each leg contains departure and arrival information along with boarding and seating information. If only one leg is to be specified then use the `ticketLeg` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
    }),
  ),
  ticketNumber: t.Optional(
    t.String({
      description:
        "The number of the ticket. This is a unique identifier for the ticket in the transit operator's system.",
    }),
  ),
  ticketRestrictions: t.Optional(TicketRestrictionsSchema),
  ticketStatus: t.Optional(
    t.UnionEnum(
      [
        'TICKET_STATUS_UNSPECIFIED',
        'USED',
        'used',
        'REFUNDED',
        'refunded',
        'EXCHANGED',
        'exchanged',
      ],
      {
        description:
          'The status of the ticket. For states which affect display, use the `state` field instead.',
        default: undefined,
      },
    ),
  ),
  tripId: t.Optional(
    t.String({
      description:
        'This id is used to group tickets together if the user has saved multiple tickets for the same trip.',
    }),
  ),
  tripType: t.Optional(
    t.UnionEnum(['TRIP_TYPE_UNSPECIFIED', 'ROUND_TRIP', 'roundTrip', 'ONE_WAY', 'oneWay'], {
      description:
        'Required. The type of trip this transit object represents. Used to determine the pass title and/or which symbol to use between the origin and destination.',
      default: undefined,
    }),
  ),
  validTimeInterval: t.Optional(TimeIntervalSchema),
  version: t.Optional(t.String({ description: 'Deprecated' })),
})

export const ResourcesSchema = t.Object({
  eventTicketClasses: t.Optional(t.Array(EventTicketClassSchema)),
  eventTicketObjects: t.Optional(t.Array(EventTicketObjectSchema)),
  flightClasses: t.Optional(t.Array(FlightClassSchema)),
  flightObjects: t.Optional(t.Array(FlightObjectSchema)),
  giftCardClasses: t.Optional(t.Array(GiftCardClassSchema)),
  giftCardObjects: t.Optional(t.Array(GiftCardObjectSchema)),
  loyaltyClasses: t.Optional(t.Array(LoyaltyClassSchema)),
  loyaltyObjects: t.Optional(t.Array(LoyaltyObjectSchema)),
  offerClasses: t.Optional(t.Array(OfferClassSchema)),
  offerObjects: t.Optional(t.Array(OfferObjectSchema)),
  transitClasses: t.Optional(t.Array(TransitClassSchema)),
  transitObjects: t.Optional(t.Array(TransitObjectSchema)),
})

export const JwtInsertResponseSchema = t.Object({
  resources: t.Optional(ResourcesSchema),
  saveUri: t.Optional(
    t.String({
      description:
        'A URI that, when opened, will allow the end user to save the object(s) identified in the JWT to their Google account.',
    }),
  ),
})

export const JwtResourceSchema = t.Object({
  jwt: t.Optional(
    t.String({
      description:
        'A string representing a JWT of the format described at https://developers.google.com/pay/passes/reference/s2w-reference#google-pay-api-for-passes-jwt',
    }),
  ),
})

export const LoyaltyClassAddMessageResponseSchema = t.Object({
  resource: t.Optional(LoyaltyClassSchema),
})

export const LoyaltyClassListResponseSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  resources: t.Optional(
    t.Array(LoyaltyClassSchema, { description: 'Resources corresponding to the list request.' }),
  ),
})

export const LoyaltyObjectAddMessageResponseSchema = t.Object({
  resource: t.Optional(LoyaltyObjectSchema),
})

export const LoyaltyObjectListResponseSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  resources: t.Optional(
    t.Array(LoyaltyObjectSchema, { description: 'Resources corresponding to the list request.' }),
  ),
})

export const MediaSchema = t.Object(
  {
    algorithm: t.Optional(
      t.String({
        description:
          'Deprecated, use one of explicit hash type fields instead. Algorithm used for calculating the hash. As of 2011/01/21, "MD5" is the only possible value for this field. New values may be added at any time.',
      }),
    ),
    bigstoreObjectRef: t.Optional(
      t.String({ format: 'byte', description: 'Use object_id instead.' }),
    ),
    blobRef: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
      }),
    ),
    blobstore2Info: t.Optional(Blobstore2InfoSchema),
    compositeMedia: t.Optional(
      t.Array(CompositeMediaSchema, {
        description:
          'A composite media composed of one or more media objects, set if reference_type is COMPOSITE_MEDIA. The media length field must be set to the sum of the lengths of all composite media objects. Note: All composite media must have length specified.',
      }),
    ),
    contentType: t.Optional(t.String({ description: 'MIME type of the data' })),
    contentTypeInfo: t.Optional(ContentTypeInfoSchema),
    cosmoBinaryReference: t.Optional(
      t.String({
        format: 'byte',
        description:
          "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
      }),
    ),
    crc32cHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'For Scotty Uploads: Scotty-provided hashes for uploads For Scotty Downloads: (WARNING: DO NOT USE WITHOUT PERMISSION FROM THE SCOTTY TEAM.) A Hash provided by the agent to be used to verify the data being downloaded. Currently only supported for inline payloads. Further, only crc32c_hash is currently supported.',
      }),
    ),
    diffChecksumsResponse: t.Optional(DiffChecksumsResponseSchema),
    diffDownloadResponse: t.Optional(DiffDownloadResponseSchema),
    diffUploadRequest: t.Optional(DiffUploadRequestSchema),
    diffUploadResponse: t.Optional(DiffUploadResponseSchema),
    diffVersionResponse: t.Optional(DiffVersionResponseSchema),
    downloadParameters: t.Optional(DownloadParametersSchema),
    filename: t.Optional(t.String({ description: 'Original file name' })),
    hash: t.Optional(
      t.String({
        description:
          'Deprecated, use one of explicit hash type fields instead. These two hash related fields will only be populated on Scotty based media uploads and will contain the content of the hash group in the NotificationRequest: http://cs/#google3/uploader/service/proto/upload_listener.proto&q=class:Hash Hex encoded hash value of the uploaded media.',
      }),
    ),
    hashVerified: t.Optional(
      t.Boolean({
        description:
          "For Scotty uploads only. If a user sends a hash code and the backend has requested that Scotty verify the upload against the client hash, Scotty will perform the check on behalf of the backend and will reject it if the hashes don't match. This is set to true if Scotty performed this verification.",
      }),
    ),
    inline: t.Optional(
      t.String({ format: 'byte', description: 'Media data, set if reference_type is INLINE' }),
    ),
    isPotentialRetry: t.Optional(
      t.Boolean({
        description:
          '|is_potential_retry| is set false only when Scotty is certain that it has not sent the request before. When a client resumes an upload, this field must be set true in agent calls, because Scotty cannot be certain that it has never sent the request before due to potential failure in the session state persistence.',
      }),
    ),
    length: t.Optional(t.String({ description: 'Size of the data, in bytes' })),
    md5Hash: t.Optional(
      t.String({ format: 'byte', description: 'Scotty-provided MD5 hash for an upload.' }),
    ),
    mediaId: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Media id to forward to the operation GetMedia. Can be set if reference_type is GET_MEDIA.',
      }),
    ),
    objectId: t.Optional(ObjectIdSchema),
    path: t.Optional(t.String({ description: 'Path to the data, set if reference_type is PATH' })),
    referenceType: t.Optional(
      t.UnionEnum(
        [
          'PATH',
          'BLOB_REF',
          'INLINE',
          'GET_MEDIA',
          'COMPOSITE_MEDIA',
          'BIGSTORE_REF',
          'DIFF_VERSION_RESPONSE',
          'DIFF_CHECKSUMS_RESPONSE',
          'DIFF_DOWNLOAD_RESPONSE',
          'DIFF_UPLOAD_REQUEST',
          'DIFF_UPLOAD_RESPONSE',
          'COSMO_BINARY_REFERENCE',
          'ARBITRARY_BYTES',
        ],
        { description: 'Describes what the field reference contains.', default: undefined },
      ),
    ),
    sha1Hash: t.Optional(
      t.String({ format: 'byte', description: 'Scotty-provided SHA1 hash for an upload.' }),
    ),
    sha256Hash: t.Optional(
      t.String({ format: 'byte', description: 'Scotty-provided SHA256 hash for an upload.' }),
    ),
    timestamp: t.Optional(
      t.String({
        description:
          'Time at which the media data was last updated, in milliseconds since UNIX epoch',
      }),
    ),
    token: t.Optional(
      t.String({ description: 'A unique fingerprint/version id for the media data' }),
    ),
  },
  { description: 'A reference to data stored on the filesystem, on GFS or in blobstore.' },
)

export const MediaRequestInfoSchema = t.Object(
  {
    currentBytes: t.Optional(
      t.String({ description: 'The number of current bytes uploaded or downloaded.' }),
    ),
    customData: t.Optional(
      t.String({
        description:
          'Data to be copied to backend requests. Custom data is returned to Scotty in the agent_state field, which Scotty will then provide in subsequent upload notifications.',
      }),
    ),
    diffObjectVersion: t.Optional(
      t.String({
        description:
          "Set if the http request info is diff encoded. The value of this field is the version number of the base revision. This is corresponding to Apiary's mediaDiffObjectVersion (//depot/google3/java/com/google/api/server/media/variable/DiffObjectVersionVariable.java). See go/esf-scotty-diff-upload for more information.",
      }),
    ),
    finalStatus: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The existence of the final_status field indicates that this is the last call to the agent for this request_id. http://google3/uploader/agent/scotty_agent.proto?l=737&rcl=347601929',
      }),
    ),
    notificationType: t.Optional(
      t.UnionEnum(['START', 'PROGRESS', 'END', 'RESPONSE_SENT', 'ERROR'], {
        description: 'The type of notification received from Scotty.',
        default: undefined,
      }),
    ),
    requestId: t.Optional(t.String({ description: 'The Scotty request ID.' })),
    totalBytes: t.Optional(t.String({ description: 'The total size of the file.' })),
    totalBytesIsEstimated: t.Optional(
      t.Boolean({ description: 'Whether the total bytes field contains an estimated data.' }),
    ),
  },
  { description: 'Extra information added to operations that support Scotty media requests.' },
)

export const ModifyLinkedOfferObjectsSchema = t.Object({
  addLinkedOfferObjectIds: t.Optional(
    t.Array(t.String(), { description: 'The linked offer object ids to add to the object.' }),
  ),
  removeLinkedOfferObjectIds: t.Optional(
    t.Array(t.String(), { description: 'The linked offer object ids to remove from the object.' }),
  ),
})

export const ModifyLinkedOfferObjectsRequestSchema = t.Object({
  linkedOfferObjectIds: t.Optional(ModifyLinkedOfferObjectsSchema),
})

export const OfferClassAddMessageResponseSchema = t.Object({
  resource: t.Optional(OfferClassSchema),
})

export const OfferClassListResponseSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  resources: t.Optional(
    t.Array(OfferClassSchema, { description: 'Resources corresponding to the list request.' }),
  ),
})

export const OfferObjectAddMessageResponseSchema = t.Object({
  resource: t.Optional(OfferObjectSchema),
})

export const OfferObjectListResponseSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  resources: t.Optional(
    t.Array(OfferObjectSchema, { description: 'Resources corresponding to the list request.' }),
  ),
})

export const PermissionSchema = t.Object({
  emailAddress: t.Optional(
    t.String({
      description:
        'The email address of the user, group, or service account to which this permission refers to.',
    }),
  ),
  role: t.Optional(
    t.UnionEnum(['ROLE_UNSPECIFIED', 'OWNER', 'owner', 'READER', 'reader', 'WRITER', 'writer'], {
      description: 'The role granted by this permission.',
      default: undefined,
    }),
  ),
})

export const PermissionsSchema = t.Object({
  issuerId: t.Optional(
    t.String({ description: 'ID of the issuer the list of permissions refer to.' }),
  ),
  permissions: t.Optional(
    t.Array(PermissionSchema, {
      description: 'The complete list of permissions for the issuer account.',
    }),
  ),
})

export const PrivateTextSchema = t.Object(
  { body: t.Optional(LocalizedStringSchema), header: t.Optional(LocalizedStringSchema) },
  {
    description:
      'Private data for TextModule. This data will be rendered as a TextModule for a pass.',
  },
)

export const PrivateUriSchema = t.Object(
  {
    description: t.Optional(LocalizedStringSchema),
    uri: t.Optional(
      t.String({
        description:
          'The location of a web page, image, or other resource. URIs in the `LinksModuleData` can have different prefixes indicating the type of URI (a link to a web page, a link to a map, a telephone number, or an email address).',
      }),
    ),
  },
  {
    description:
      'Private data for LinkModule. This data will be rendered as the LinkModule for a pass.',
  },
)

export const SmartTapSchema = t.Object({
  id: t.Optional(
    t.String({
      description:
        'The unique identifier for a smart tap. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is the Smart Tap id. The Smart Tap id is a Base64 encoded string which represents the id which was generated by the Google Pay app.',
    }),
  ),
  infos: t.Optional(
    t.Array(IssuerToUserInfoSchema, { description: 'Communication from merchant to user.' }),
  ),
  kind: t.Optional(
    t.String({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#smartTap"`.',
    }),
  ),
  merchantId: t.Optional(
    t.String({ description: 'Smart Tap merchant ID of who engaged in the Smart Tap interaction.' }),
  ),
})

export const TransitClassAddMessageResponseSchema = t.Object({
  resource: t.Optional(TransitClassSchema),
})

export const TransitClassListResponseSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  resources: t.Optional(
    t.Array(TransitClassSchema, { description: 'Resources corresponding to the list request.' }),
  ),
})

export const TransitObjectAddMessageResponseSchema = t.Object({
  resource: t.Optional(TransitObjectSchema),
})

export const TransitObjectListResponseSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  resources: t.Optional(
    t.Array(TransitObjectSchema, { description: 'Resources corresponding to the list request.' }),
  ),
})

export const UploadPrivateDataRequestSchema = t.Object(
  {
    issuerId: t.Optional(t.String({ description: 'The ID of the issuer sending the data.' })),
    text: t.Optional(PrivateTextSchema),
    uri: t.Optional(PrivateUriSchema),
  },
  { description: 'Request for sending user private Text or URI by the Issuer.' },
)

export const UploadPrivateDataResponseSchema = t.Object(
  {
    privateContentId: t.Optional(
      t.String({
        description: 'A 64-bit content id for the private data that was uploaded by the Issuer.',
      }),
    ),
  },
  { description: 'Response for uploading user private data (text or URIs)' },
)

export const UploadPrivateImageRequestSchema = t.Object(
  { blob: t.Optional(MediaSchema), mediaRequestInfo: t.Optional(MediaRequestInfoSchema) },
  { description: "Request to upload user's private images by Issuers to be used in passes." },
)

export const UploadPrivateImageResponseSchema = t.Object(
  {
    privateContentId: t.Optional(
      t.String({
        description: 'A 64-bit content id for the image that was uploaded by the Issuer.',
      }),
    ),
  },
  { description: 'Response for uploading the private image' },
)
