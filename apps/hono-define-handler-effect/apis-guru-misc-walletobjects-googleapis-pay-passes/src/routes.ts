import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ActivationOptionsSchema = Schema.Struct({
  activationUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'HTTPS URL that supports REST semantics. Would be used for requesting activation from partners for given valuable, triggered by the users.',
    }),
  ),
  allowReactivation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Flag to allow users to make activation call from different device. This allows client to render the activation button enabled even if the activationStatus is ACTIVATED but the requested device is different than the current device.',
    }),
  ),
}).annotate({ description: 'ActivationOptions for the class' })

export type ActivationOptions = Schema.Schema.Type<typeof ActivationOptionsSchema>

export const ActivationStatusSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.Literals(['UNKNOWN_STATE', 'NOT_ACTIVATED', 'not_activated', 'ACTIVATED', 'activated']),
  ),
}).annotate({
  description:
    'The activation status of the object. This field includes activation status if valuable supports activation.',
})

export type ActivationStatus = Schema.Schema.Type<typeof ActivationStatusSchema>

export const DateTimeSchema = Schema.Struct({
  date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An ISO 8601 extended format date/time. Offset may or may not be required (refer to the parent field's documentation). Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the date/time is intended for a physical location in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. Providing an offset makes this an absolute instant in time around the world. The date/time will be adjusted based on the user's time zone. For example, a time of `2018-06-19T18:30:00-04:00` will be 18:30:00 for a user in New York and 15:30:00 for a user in Los Angeles. Omitting the offset makes this a local date/time, representing several instants in time around the world. The date/time will always be in the user's current time zone. For example, a time of `2018-06-19T18:30:00` will be 18:30:00 for a user in New York and also 18:30:00 for a user in Los Angeles. This is useful when the same local date/time should apply to many physical locations across several time zones.",
    }),
  ),
})

export type DateTime = Schema.Schema.Type<typeof DateTimeSchema>

export const TimeIntervalSchema = Schema.Struct({
  end: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'End time of the interval. Offset is not required. If an offset is provided and `start` time is set, `start` must also include an offset.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#timeInterval"`.',
    }),
  ),
  start: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'Start time of the interval. Offset is not required. If an offset is provided and `end` time is set, `end` must also include an offset.',
    }),
  ),
})

export type TimeInterval = Schema.Schema.Type<typeof TimeIntervalSchema>

export const TranslatedStringSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#translatedString"`.',
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The UTF-8 encoded translated string.' }),
  ),
})

export type TranslatedString = Schema.Schema.Type<typeof TranslatedStringSchema>

export const LocalizedStringSchema = Schema.Struct({
  defaultValue: Schema.optionalKey(
    TranslatedStringSchema.annotate({
      description:
        'Contains the string to be displayed if no appropriate translation is available.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#localizedString"`.',
    }),
  ),
  translatedValues: Schema.optionalKey(
    Schema.Array(TranslatedStringSchema).annotate({
      description: 'Contains the translations for the string.',
    }),
  ),
})

export type LocalizedString = Schema.Schema.Type<typeof LocalizedStringSchema>

export const MessageSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String.annotate({ description: 'The message body.' })),
  displayInterval: Schema.optionalKey(
    TimeIntervalSchema.annotate({
      description:
        'The period of time that the message will be displayed to users. You can define both a `startTime` and `endTime` for each message. A message is displayed immediately after a Wallet Object is inserted unless a `startTime` is set. The message will appear in a list of messages indefinitely if `endTime` is not provided.',
    }),
  ),
  header: Schema.optionalKey(Schema.String.annotate({ description: 'The message header.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID associated with a message. This field is here to enable ease of management of messages. Notice ID values could possibly duplicate across multiple messages in the same class/instance, and care must be taken to select a reasonable ID for each message.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#walletObjectMessage"`.',
    }),
  ),
  localizedBody: Schema.optionalKey(
    LocalizedStringSchema.annotate({ description: 'Translated strings for the message body.' }),
  ),
  localizedHeader: Schema.optionalKey(
    LocalizedStringSchema.annotate({ description: 'Translated strings for the message header.' }),
  ),
  messageType: Schema.optionalKey(
    Schema.Literals([
      'MESSAGE_TYPE_UNSPECIFIED',
      'TEXT',
      'text',
      'EXPIRATION_NOTIFICATION',
      'expirationNotification',
    ]).annotate({
      description: 'The type of the message. Currently, this can only be set for offers.',
    }),
  ),
}).annotate({ description: 'A message that will be displayed with a Valuable' })

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const AddMessageRequestSchema = Schema.Struct({
  message: Schema.optionalKey(MessageSchema),
}).annotate({ description: 'Resource used when the AddMessage endpoints are called.' })

export type AddMessageRequest = Schema.Schema.Type<typeof AddMessageRequestSchema>

export const AirportInfoSchema = Schema.Struct({
  airportIataCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Three character IATA airport code. This is a required field for `origin` and `destination`. Eg: "SFO"',
    }),
  ),
  airportNameOverride: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Optional field that overrides the airport city name defined by IATA. By default, Google takes the `airportIataCode` provided and maps it to the official airport city name defined by IATA. Official IATA airport city names can be found at IATA airport city names website. For example, for the airport IATA code "LTN", IATA website tells us that the corresponding airport city is "London". If this field is not populated, Google would display "London". However, populating this field with a custom name (eg: "London Luton") would override it.',
    }),
  ),
  gate: Schema.optionalKey(
    Schema.String.annotate({ description: 'A name of the gate. Eg: "B59" or "59"' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#airportInfo"`.',
    }),
  ),
  terminal: Schema.optionalKey(
    Schema.String.annotate({ description: 'Terminal name. Eg: "INTL" or "I"' }),
  ),
})

export type AirportInfo = Schema.Schema.Type<typeof AirportInfoSchema>

export const ImageUriSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional information about the image, which is unused and retained only for backward compatibility.',
    }),
  ),
  localizedDescription: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Translated strings for the description, which are unused and retained only for backward compatibility.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The location of the image. URIs must have a scheme.' }),
  ),
})

export type ImageUri = Schema.Schema.Type<typeof ImageUriSchema>

export const ImageSchema = Schema.Struct({
  contentDescription: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description: 'Description of the image used for accessibility.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#image"`.',
    }),
  ),
  sourceUri: Schema.optionalKey(ImageUriSchema.annotate({ description: 'The URI for the image.' })),
}).annotate({ description: 'Wrapping type for Google hosted images. Next ID: 7' })

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const UriSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URI's title appearing in the app as text. Recommended maximum is 20 characters to ensure full string is displayed on smaller screens. Note that in some contexts this text is not used, such as when `description` is part of an image.",
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID associated with a uri. This field is here to enable ease of management of uris.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#uri"`.',
    }),
  ),
  localizedDescription: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Translated strings for the description. Recommended maximum is 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The location of a web page, image, or other resource. URIs in the `LinksModuleData` module can have different prefixes indicating the type of URI (a link to a web page, a link to a map, a telephone number, or an email address). URIs must have a scheme.',
    }),
  ),
})

export type Uri = Schema.Schema.Type<typeof UriSchema>

export const AppLinkDataAppLinkInfoAppTargetSchema = Schema.Struct({
  targetUri: Schema.optionalKey(UriSchema),
})

export type AppLinkDataAppLinkInfoAppTarget = Schema.Schema.Type<
  typeof AppLinkDataAppLinkInfoAppTargetSchema
>

export const AppLinkDataAppLinkInfoSchema = Schema.Struct({
  appLogoImage: Schema.optionalKey(
    ImageSchema.annotate({ description: 'Optional image to be displayed in the App Link Module' }),
  ),
  appTarget: Schema.optionalKey(
    AppLinkDataAppLinkInfoAppTargetSchema.annotate({
      description:
        'Url to follow when opening the App Link Module on clients. It will be used by partners to open their webpage or deeplink into their app.',
    }),
  ),
  description: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description: 'String to be displayed in the description of the App Link Module Required',
    }),
  ),
  title: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description: 'String to be displayed in the title of the App Link Module Required',
    }),
  ),
})

export type AppLinkDataAppLinkInfo = Schema.Schema.Type<typeof AppLinkDataAppLinkInfoSchema>

export const AppLinkDataSchema = Schema.Struct({
  androidAppLinkInfo: Schema.optionalKey(
    AppLinkDataAppLinkInfoSchema.annotate({
      description:
        'Optional information about the partner app link. If included, the app link link module will be rendered on the valuable details on the android client.',
    }),
  ),
  iosAppLinkInfo: Schema.optionalKey(
    AppLinkDataAppLinkInfoSchema.annotate({
      description:
        'Optional information about the partner app link. If included, the app link link module will be rendered on the valuable details on the ios client.',
    }),
  ),
  webAppLinkInfo: Schema.optionalKey(
    AppLinkDataAppLinkInfoSchema.annotate({
      description:
        'Optional information about the partner app link. If included, the app link link module will be rendered on the valuable details on the web client.',
    }),
  ),
})

export type AppLinkData = Schema.Schema.Type<typeof AppLinkDataSchema>

export const AuthenticationKeySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
    }),
  ),
  publicKeyPem: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
    }),
  ),
})

export type AuthenticationKey = Schema.Schema.Type<typeof AuthenticationKeySchema>

export const BarcodeSchema = Schema.Struct({
  alternateText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional text that will override the default text that shows under the barcode. This field is intended for a human readable equivalent of the barcode value, used when the barcode cannot be scanned.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#barcode"`.',
    }),
  ),
  renderEncoding: Schema.optionalKey(
    Schema.Literals(['RENDER_ENCODING_UNSPECIFIED', 'UTF_8']).annotate({
      description:
        'The render encoding for the barcode. When specified, barcode is rendered in the given encoding. Otherwise best known encoding is chosen by Google.',
    }),
  ),
  showCodeText: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Optional text that will be shown when the barcode is hidden behind a click action. This happens in cases where a pass has Smart Tap enabled. If not specified, a default is chosen by Google.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The type of barcode.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value encoded in the barcode.' }),
  ),
})

export type Barcode = Schema.Schema.Type<typeof BarcodeSchema>

export const FieldReferenceSchema = Schema.Struct({
  dateFormat: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Only valid if the `fieldPath` references a date field. Chooses how the date field will be formatted and displayed in the UI.',
    }),
  ),
  fieldPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Path to the field being referenced, prefixed with "object" or "class" and separated with dots. For example, it may be the string "object.purchaseDetails.purchasePrice".',
    }),
  ),
}).annotate({ description: 'Reference definition to use with field overrides.' })

export type FieldReference = Schema.Schema.Type<typeof FieldReferenceSchema>

export const FieldSelectorSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Array(FieldReferenceSchema).annotate({
      description:
        'If more than one reference is supplied, then the first one that references a non-empty field will be displayed.',
    }),
  ),
}).annotate({ description: 'Custom field selector to use with field overrides.' })

export type FieldSelector = Schema.Schema.Type<typeof FieldSelectorSchema>

export const BarcodeSectionDetailSchema = Schema.Struct({
  fieldSelector: Schema.optionalKey(
    FieldSelectorSchema.annotate({
      description: 'A reference to an existing text-based or image field to display.',
    }),
  ),
})

export type BarcodeSectionDetail = Schema.Schema.Type<typeof BarcodeSectionDetailSchema>

export const Blobstore2InfoSchema = Schema.Struct({
  blobGeneration: Schema.optionalKey(
    Schema.String.annotate({ description: 'The blob generation id.' }),
  ),
  blobId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The blob id, e.g., /blobstore/prod/playground/scotty' }),
  ),
  downloadReadHandle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Read handle passed from Bigstore -> Scotty for a GCS download. This is a signed, serialized blobstore2.ReadHandle proto which must never be set outside of Bigstore, and is not applicable to non-GCS media downloads.',
    }),
  ),
  readToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The blob read token. Needed to read blobs that have not been replicated. Might not be available until the final call.',
    }),
  ),
  uploadMetadataContainer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Metadata passed from Blobstore -> Scotty for a new GCS upload. This is a signed, serialized blobstore2.BlobMetadataContainer proto which must never be consumed outside of Bigstore, and is not applicable to non-GCS media uploads.',
    }),
  ),
}).annotate({ description: 'Information to read/write to blobstore2.' })

export type Blobstore2Info = Schema.Schema.Type<typeof Blobstore2InfoSchema>

export const BoardingAndSeatingInfoSchema = Schema.Struct({
  boardingDoor: Schema.optionalKey(
    Schema.Literals(['BOARDING_DOOR_UNSPECIFIED', 'FRONT', 'front', 'BACK', 'back']).annotate({
      description:
        'Set this field only if this flight boards through more than one door or bridge and you want to explicitly print the door location on the boarding pass. Most airlines route their passengers to the right door or bridge by refering to doors/bridges by the `seatClass`. In those cases `boardingDoor` should not be set.',
    }),
  ),
  boardingGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of boarding group (or zone) this passenger shall board with. eg: "B" The label for this value will be determined by the `boardingPolicy` field in the `flightClass` referenced by this object.',
    }),
  ),
  boardingPosition: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value of boarding position. eg: "76"' }),
  ),
  boardingPrivilegeImage: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'A small image shown above the boarding barcode. Airlines can use it to communicate any special boarding privileges. In the event the security program logo is also set, this image might be rendered alongside the logo for that security program.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#boardingAndSeatingInfo"`.',
    }),
  ),
  seatAssignment: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'The passenger\'s seat assignment. To be used when there is no specific identifier to use in `seatNumber`. eg: "assigned at gate"',
    }),
  ),
  seatClass: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value of the seat class. eg: "Economy" or "Economy Plus"',
    }),
  ),
  seatNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value of passenger seat. If there is no specific identifier, use `seatAssignment` instead. eg: "25A"',
    }),
  ),
  sequenceNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sequence number on the boarding pass. This usually matches the sequence in which the passengers checked in. Airline might use the number for manual boarding and bag tags. eg: "49"',
    }),
  ),
})

export type BoardingAndSeatingInfo = Schema.Schema.Type<typeof BoardingAndSeatingInfoSchema>

export const BoardingAndSeatingPolicySchema = Schema.Struct({
  boardingPolicy: Schema.optionalKey(
    Schema.Literals([
      'BOARDING_POLICY_UNSPECIFIED',
      'ZONE_BASED',
      'zoneBased',
      'GROUP_BASED',
      'groupBased',
      'BOARDING_POLICY_OTHER',
      'boardingPolicyOther',
    ]).annotate({
      description:
        'Indicates the policy the airline uses for boarding. If unset, Google will default to `zoneBased`.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#boardingAndSeatingPolicy"`.',
    }),
  ),
  seatClassPolicy: Schema.optionalKey(
    Schema.Literals([
      'SEAT_CLASS_POLICY_UNSPECIFIED',
      'CABIN_BASED',
      'cabinBased',
      'CLASS_BASED',
      'classBased',
      'TIER_BASED',
      'tierBased',
      'SEAT_CLASS_POLICY_OTHER',
      'seatClassPolicyOther',
    ]).annotate({
      description:
        'Seating policy which dictates how we display the seat class. If unset, Google will default to `cabinBased`.',
    }),
  ),
})

export type BoardingAndSeatingPolicy = Schema.Schema.Type<typeof BoardingAndSeatingPolicySchema>

export const CallbackOptionsSchema = Schema.Struct({
  updateRequestUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL for the merchant endpoint that would be called to request updates. The URL should be hosted on HTTPS and robots.txt should allow the URL path to be accessible by UserAgent:Google-Valuables. Deprecated.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The HTTPS url configured by the merchant. The URL should be hosted on HTTPS and robots.txt should allow the URL path to be accessible by UserAgent:Google-Valuables.',
    }),
  ),
})

export type CallbackOptions = Schema.Schema.Type<typeof CallbackOptionsSchema>

export const CardBarcodeSectionDetailsSchema = Schema.Struct({
  firstBottomDetail: Schema.optionalKey(
    BarcodeSectionDetailSchema.annotate({
      description: 'Optional information to display below the barcode.',
    }),
  ),
  firstTopDetail: Schema.optionalKey(
    BarcodeSectionDetailSchema.annotate({
      description:
        'Optional information to display above the barcode. If `secondTopDetail` is defined, this will be displayed to the start side of this detail section.',
    }),
  ),
  secondTopDetail: Schema.optionalKey(
    BarcodeSectionDetailSchema.annotate({
      description:
        'Optional second piece of information to display above the barcode. If `firstTopDetail` is defined, this will be displayed to the end side of this detail section.',
    }),
  ),
})

export type CardBarcodeSectionDetails = Schema.Schema.Type<typeof CardBarcodeSectionDetailsSchema>

export const TemplateItemSchema = Schema.Struct({
  firstValue: Schema.optionalKey(
    FieldSelectorSchema.annotate({
      description:
        'A reference to a field to display. If both `firstValue` and `secondValue` are populated, they will both appear as one item with a slash between them. For example, values A and B would be shown as "A / B".',
    }),
  ),
  predefinedItem: Schema.optionalKey(
    Schema.Literals([
      'PREDEFINED_ITEM_UNSPECIFIED',
      'FREQUENT_FLYER_PROGRAM_NAME_AND_NUMBER',
      'frequentFlyerProgramNameAndNumber',
      'FLIGHT_NUMBER_AND_OPERATING_FLIGHT_NUMBER',
      'flightNumberAndOperatingFlightNumber',
    ]).annotate({
      description:
        'A predefined item to display. Only one of `firstValue` or `predefinedItem` may be set.',
    }),
  ),
  secondValue: Schema.optionalKey(
    FieldSelectorSchema.annotate({
      description:
        'A reference to a field to display. This may only be populated if the `firstValue` field is populated.',
    }),
  ),
})

export type TemplateItem = Schema.Schema.Type<typeof TemplateItemSchema>

export const CardRowOneItemSchema = Schema.Struct({
  item: Schema.optionalKey(
    TemplateItemSchema.annotate({
      description: 'The item to be displayed in the row. This item will be automatically centered.',
    }),
  ),
})

export type CardRowOneItem = Schema.Schema.Type<typeof CardRowOneItemSchema>

export const CardRowThreeItemsSchema = Schema.Struct({
  endItem: Schema.optionalKey(
    TemplateItemSchema.annotate({
      description:
        'The item to be displayed at the end of the row. This item will be aligned to the right.',
    }),
  ),
  middleItem: Schema.optionalKey(
    TemplateItemSchema.annotate({
      description:
        'The item to be displayed in the middle of the row. This item will be centered between the start and end items.',
    }),
  ),
  startItem: Schema.optionalKey(
    TemplateItemSchema.annotate({
      description:
        'The item to be displayed at the start of the row. This item will be aligned to the left.',
    }),
  ),
})

export type CardRowThreeItems = Schema.Schema.Type<typeof CardRowThreeItemsSchema>

export const CardRowTwoItemsSchema = Schema.Struct({
  endItem: Schema.optionalKey(
    TemplateItemSchema.annotate({
      description:
        'The item to be displayed at the end of the row. This item will be aligned to the right.',
    }),
  ),
  startItem: Schema.optionalKey(
    TemplateItemSchema.annotate({
      description:
        'The item to be displayed at the start of the row. This item will be aligned to the left.',
    }),
  ),
})

export type CardRowTwoItems = Schema.Schema.Type<typeof CardRowTwoItemsSchema>

export const CardRowTemplateInfoSchema = Schema.Struct({
  oneItem: Schema.optionalKey(
    CardRowOneItemSchema.annotate({
      description:
        'Template for a row containing one item. Exactly one of "one_item", "two_items", "three_items" must be set.',
    }),
  ),
  threeItems: Schema.optionalKey(
    CardRowThreeItemsSchema.annotate({
      description:
        'Template for a row containing three items. Exactly one of "one_item", "two_items", "three_items" must be set.',
    }),
  ),
  twoItems: Schema.optionalKey(
    CardRowTwoItemsSchema.annotate({
      description:
        'Template for a row containing two items. Exactly one of "one_item", "two_items", "three_items" must be set.',
    }),
  ),
})

export type CardRowTemplateInfo = Schema.Schema.Type<typeof CardRowTemplateInfoSchema>

export const CardTemplateOverrideSchema = Schema.Struct({
  cardRowTemplateInfos: Schema.optionalKey(
    Schema.Array(CardRowTemplateInfoSchema).annotate({
      description:
        'Template information for rows in the card view. At most three rows are allowed to be specified.',
    }),
  ),
})

export type CardTemplateOverride = Schema.Schema.Type<typeof CardTemplateOverrideSchema>

export const DetailsItemInfoSchema = Schema.Struct({
  item: Schema.optionalKey(
    TemplateItemSchema.annotate({ description: 'The item to be displayed in the details list.' }),
  ),
})

export type DetailsItemInfo = Schema.Schema.Type<typeof DetailsItemInfoSchema>

export const DetailsTemplateOverrideSchema = Schema.Struct({
  detailsItemInfos: Schema.optionalKey(
    Schema.Array(DetailsItemInfoSchema).annotate({
      description: 'Information for the "nth" item displayed in the details list.',
    }),
  ),
})

export type DetailsTemplateOverride = Schema.Schema.Type<typeof DetailsTemplateOverrideSchema>

export const FirstRowOptionSchema = Schema.Struct({
  fieldOption: Schema.optionalKey(
    FieldSelectorSchema.annotate({
      description: 'A reference to the field to be displayed in the first row.',
    }),
  ),
  transitOption: Schema.optionalKey(
    Schema.Literals([
      'TRANSIT_OPTION_UNSPECIFIED',
      'ORIGIN_AND_DESTINATION_NAMES',
      'originAndDestinationNames',
      'ORIGIN_AND_DESTINATION_CODES',
      'originAndDestinationCodes',
      'ORIGIN_NAME',
      'originName',
    ]),
  ),
})

export type FirstRowOption = Schema.Schema.Type<typeof FirstRowOptionSchema>

export const ListTemplateOverrideSchema = Schema.Struct({
  firstRowOption: Schema.optionalKey(
    FirstRowOptionSchema.annotate({
      description:
        'Specifies from a predefined set of options or from a reference to the field what will be displayed in the first row.',
    }),
  ),
  secondRowOption: Schema.optionalKey(
    FieldSelectorSchema.annotate({
      description:
        'A reference to the field to be displayed in the second row. This option is only displayed if there are not multiple user objects in a group. If there is a group, the second row will always display a field shared by all objects.',
    }),
  ),
  thirdRowOption: Schema.optionalKey(
    FieldSelectorSchema.annotate({
      description:
        'A reference to the field to be displayed in the third row. This option is only displayed if there are not multiple user objects in a group. If there is a group, the third row will always display the number of objects in the group. Eg: "3 passes"',
    }),
  ),
})

export type ListTemplateOverride = Schema.Schema.Type<typeof ListTemplateOverrideSchema>

export const ClassTemplateInfoSchema = Schema.Struct({
  cardBarcodeSectionDetails: Schema.optionalKey(
    CardBarcodeSectionDetailsSchema.annotate({
      description: 'Specifies extra information to be displayed above and below the barcode.',
    }),
  ),
  cardTemplateOverride: Schema.optionalKey(
    CardTemplateOverrideSchema.annotate({ description: 'Override for the card view.' }),
  ),
  detailsTemplateOverride: Schema.optionalKey(
    DetailsTemplateOverrideSchema.annotate({
      description: 'Override for the details view (beneath the card view).',
    }),
  ),
  listTemplateOverride: Schema.optionalKey(
    ListTemplateOverrideSchema.annotate({ description: 'Override for the passes list view.' }),
  ),
})

export type ClassTemplateInfo = Schema.Schema.Type<typeof ClassTemplateInfoSchema>

export const ObjectIdSchema = Schema.Struct({
  bucketName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the bucket to which this object belongs.' }),
  ),
  generation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Generation of the object. Generations are monotonically increasing across writes, allowing them to be be compared to determine which generation is newer. If this is omitted in a request, then you are requesting the live object. See http://go/bigstore-versions',
    }),
  ),
  objectName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the object.' }),
  ),
}).annotate({
  description:
    'This is a copy of the tech.blob.ObjectId proto, which could not be used directly here due to transitive closure issues with JavaScript support; see http://b/8801763.',
})

export type ObjectId = Schema.Schema.Type<typeof ObjectIdSchema>

export const CompositeMediaSchema = Schema.Struct({
  blobRef: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
    }),
  ),
  blobstore2Info: Schema.optionalKey(
    Blobstore2InfoSchema.annotate({
      description:
        'Blobstore v2 info, set if reference_type is BLOBSTORE_REF and it refers to a v2 blob.',
    }),
  ),
  cosmoBinaryReference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
    }),
  ),
  crc32cHash: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'crc32.c hash for the payload.',
    }),
  ),
  inline: Schema.optionalKey(
    Schema.String.annotate({ description: 'Media data, set if reference_type is INLINE' }),
  ),
  length: Schema.optionalKey(Schema.String.annotate({ description: 'Size of the data, in bytes' })),
  md5Hash: Schema.optionalKey(Schema.String.annotate({ description: 'MD5 hash for the payload.' })),
  objectId: Schema.optionalKey(
    ObjectIdSchema.annotate({
      description: 'Reference to a TI Blob, set if reference_type is BIGSTORE_REF.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path to the data, set if reference_type is PATH' }),
  ),
  referenceType: Schema.optionalKey(
    Schema.Literals([
      'PATH',
      'BLOB_REF',
      'INLINE',
      'BIGSTORE_REF',
      'COSMO_BINARY_REFERENCE',
    ]).annotate({ description: 'Describes what the field reference contains.' }),
  ),
  sha1Hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'SHA-1 hash for the payload.' }),
  ),
}).annotate({
  description:
    'A sequence of media data references representing composite data. Introduced to support Bigstore composite objects. For details, visit http://go/bigstore-composites.',
})

export type CompositeMedia = Schema.Schema.Type<typeof CompositeMediaSchema>

export const ContentTypeInfoSchema = Schema.Struct({
  bestGuess: Schema.optionalKey(
    Schema.String.annotate({
      description: "Scotty's best guess of what the content type of the file is.",
    }),
  ),
  fromBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The content type of the file derived by looking at specific bytes (i.e. "magic bytes") of the actual file.',
    }),
  ),
  fromFileName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The content type of the file derived from the file extension of the original file name used by the client.',
    }),
  ),
  fromHeader: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The content type of the file as specified in the request headers, multipart headers, or RUPIO start request.',
    }),
  ),
  fromUrlPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The content type of the file derived from the file extension of the URL path. The URL path is assumed to represent a file name (which is typically only true for agents that are providing a REST API).',
    }),
  ),
}).annotate({
  description:
    "Detailed Content-Type information from Scotty. The Content-Type of the media will typically be filled in by the header or Scotty's best_guess, but this extended information provides the backend with more information so that it can make a better decision if needed. This is only used on media upload requests from Scotty.",
})

export type ContentTypeInfo = Schema.Schema.Type<typeof ContentTypeInfoSchema>

export const DeviceContextSchema = Schema.Struct({
  deviceToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If set, redemption information will only be returned to the given device upon activation of the object. This should not be used as a stable identifier to trace a user's device. It can change across different passes for the same device or even across different activations for the same device. When setting this, callers must also set has_linked_device on the object being activated.",
    }),
  ),
}).annotate({ description: 'Device context associated with the object.' })

export type DeviceContext = Schema.Schema.Type<typeof DeviceContextSchema>

export const DiffChecksumsResponseSchema = Schema.Struct({
  checksumsLocation: Schema.optionalKey(
    CompositeMediaSchema.annotate({
      description:
        'Exactly one of these fields must be populated. If checksums_location is filled, the server will return the corresponding contents to the user. If object_location is filled, the server will calculate the checksums based on the content there and return that to the user. For details on the format of the checksums, see http://go/scotty-diff-protocol.',
    }),
  ),
  chunkSizeBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The chunk size of checksums. Must be a multiple of 256KB.',
    }),
  ),
  objectLocation: Schema.optionalKey(
    CompositeMediaSchema.annotate({
      description:
        'If set, calculate the checksums based on the contents and return them to the caller.',
    }),
  ),
  objectSizeBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'The total size of the server object.' }),
  ),
  objectVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object version of the object the checksums are being returned for.',
    }),
  ),
}).annotate({
  description:
    'Backend response for a Diff get checksums response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
})

export type DiffChecksumsResponse = Schema.Schema.Type<typeof DiffChecksumsResponseSchema>

export const DiffDownloadResponseSchema = Schema.Struct({
  objectLocation: Schema.optionalKey(
    CompositeMediaSchema.annotate({ description: 'The original object location.' }),
  ),
}).annotate({
  description:
    'Backend response for a Diff download response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
})

export type DiffDownloadResponse = Schema.Schema.Type<typeof DiffDownloadResponseSchema>

export const DiffUploadRequestSchema = Schema.Struct({
  checksumsInfo: Schema.optionalKey(
    CompositeMediaSchema.annotate({
      description:
        'The location of the checksums for the new object. Agents must clone the object located here, as the upload server will delete the contents once a response is received. For details on the format of the checksums, see http://go/scotty-diff-protocol.',
    }),
  ),
  objectInfo: Schema.optionalKey(
    CompositeMediaSchema.annotate({
      description:
        'The location of the new object. Agents must clone the object located here, as the upload server will delete the contents once a response is received.',
    }),
  ),
  objectVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The object version of the object that is the base version the incoming diff script will be applied to. This field will always be filled in.',
    }),
  ),
}).annotate({
  description:
    'A Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
})

export type DiffUploadRequest = Schema.Schema.Type<typeof DiffUploadRequestSchema>

export const DiffUploadResponseSchema = Schema.Struct({
  objectVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The object version of the object at the server. Must be included in the end notification response. The version in the end notification response must correspond to the new version of the object that is now stored at the server, after the upload.',
    }),
  ),
  originalObject: Schema.optionalKey(
    CompositeMediaSchema.annotate({
      description:
        'The location of the original file for a diff upload request. Must be filled in if responding to an upload start notification.',
    }),
  ),
}).annotate({
  description:
    'Backend response for a Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
})

export type DiffUploadResponse = Schema.Schema.Type<typeof DiffUploadResponseSchema>

export const DiffVersionResponseSchema = Schema.Struct({
  objectSizeBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'The total size of the server object.' }),
  ),
  objectVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The version of the object stored at the server.' }),
  ),
}).annotate({
  description:
    'Backend response for a Diff get version response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
})

export type DiffVersionResponse = Schema.Schema.Type<typeof DiffVersionResponseSchema>

export const DiscoverableProgramMerchantSigninInfoSchema = Schema.Struct({
  signinWebsite: Schema.optionalKey(
    UriSchema.annotate({
      description: "The URL to direct the user to for the merchant's signin site.",
    }),
  ),
}).annotate({ description: 'Information about the merchant hosted signin flow for a program.' })

export type DiscoverableProgramMerchantSigninInfo = Schema.Schema.Type<
  typeof DiscoverableProgramMerchantSigninInfoSchema
>

export const DiscoverableProgramMerchantSignupInfoSchema = Schema.Struct({
  signupSharedDatas: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]),
    ).annotate({
      description:
        " User data that is sent in a POST request to the signup website URL. This information is encoded and then shared so that the merchant's website can prefill fields used to enroll the user for the discoverable program.",
    }),
  ),
  signupWebsite: Schema.optionalKey(
    UriSchema.annotate({
      description: "The URL to direct the user to for the merchant's signup site.",
    }),
  ),
}).annotate({ description: 'Information about the merchant hosted signup flow for a program.' })

export type DiscoverableProgramMerchantSignupInfo = Schema.Schema.Type<
  typeof DiscoverableProgramMerchantSignupInfoSchema
>

export const DiscoverableProgramSchema = Schema.Struct({
  merchantSigninInfo: Schema.optionalKey(
    DiscoverableProgramMerchantSigninInfoSchema.annotate({
      description:
        'Information about the ability to signin and add a valuable for this program through a merchant site. Used when MERCHANT_HOSTED_SIGNIN is enabled.',
    }),
  ),
  merchantSignupInfo: Schema.optionalKey(
    DiscoverableProgramMerchantSignupInfoSchema.annotate({
      description:
        'Information about the ability to signup and add a valuable for this program through a merchant site. Used when MERCHANT_HOSTED_SIGNUP is enabled.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'TRUSTED_TESTERS',
      'trustedTesters',
      'LIVE',
      'live',
      'DISABLED',
      'disabled',
    ]).annotate({ description: 'Visibility state of the discoverable program.' }),
  ),
}).annotate({
  description:
    'Information about how a class may be discovered and instantiated from within the Android Pay app. This is done by searching for a loyalty or gift card program and scanning or manually entering.',
})

export type DiscoverableProgram = Schema.Schema.Type<typeof DiscoverableProgramSchema>

export const DownloadParametersSchema = Schema.Struct({
  allowGzipCompression: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A boolean to be returned in the response to Scotty. Allows/disallows gzip encoding of the payload content when the server thinks it's advantageous (hence, does not guarantee compression) which allows Scotty to GZip the response to the client.",
    }),
  ),
  ignoreRange: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determining whether or not Apiary should skip the inclusion of any Content-Range header on its response to Scotty.',
    }),
  ),
}).annotate({ description: 'Parameters specific to media downloads.' })

export type DownloadParameters = Schema.Schema.Type<typeof DownloadParametersSchema>

export const EventDateTimeSchema = Schema.Struct({
  customDoorsOpenLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the doors open value (`doorsOpen`) on the card detail view. This should only be used if the default "Doors Open" label or one of the `doorsOpenLabel` options is not sufficient. Both `doorsOpenLabel` and `customDoorsOpenLabel` may not be set. If neither is set, the label will default to "Doors Open", localized. If the doors open field is unset, this label will not be used.',
    }),
  ),
  doorsOpen: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date/time when the doors open at the venue. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the venue. For example, if the event occurs at the 20th hour of June 5th, 2018 at the venue, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the venue is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
    }),
  ),
  doorsOpenLabel: Schema.optionalKey(
    Schema.Literals([
      'DOORS_OPEN_LABEL_UNSPECIFIED',
      'DOORS_OPEN',
      'doorsOpen',
      'GATES_OPEN',
      'gatesOpen',
    ]).annotate({
      description:
        'The label to use for the doors open value (`doorsOpen`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `doorsOpenLabel` and `customDoorsOpenLabel` may not be set. If neither is set, the label will default to "Doors Open", localized. If the doors open field is unset, this label will not be used.',
    }),
  ),
  end: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date/time when the event ends. If the event spans multiple days, it should be the end date/time on the last day. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the venue. For example, if the event occurs at the 20th hour of June 5th, 2018 at the venue, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the venue is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventDateTime"`.',
    }),
  ),
  start: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date/time when the event starts. If the event spans multiple days, it should be the start date/time on the first day. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the venue. For example, if the event occurs at the 20th hour of June 5th, 2018 at the venue, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the venue is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
    }),
  ),
})

export type EventDateTime = Schema.Schema.Type<typeof EventDateTimeSchema>

export const EventReservationInfoSchema = Schema.Struct({
  confirmationCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The confirmation code of the event reservation. This may also take the form of an "order number", "confirmation number", "reservation number", or other equivalent.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventReservationInfo"`.',
    }),
  ),
})

export type EventReservationInfo = Schema.Schema.Type<typeof EventReservationInfoSchema>

export const EventSeatSchema = Schema.Struct({
  gate: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'The gate the ticket holder should enter to get to their seat, such as "A" or "West". This field is localizable so you may translate words or use different alphabets for the characters in an identifier.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventSeat"`.',
    }),
  ),
  row: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'The row of the seat, such as "1", E", "BB", or "A5". This field is localizable so you may translate words or use different alphabets for the characters in an identifier.',
    }),
  ),
  seat: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'The seat number, such as "1", "2", "3", or any other seat identifier. This field is localizable so you may translate words or use different alphabets for the characters in an identifier.',
    }),
  ),
  section: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'The section of the seat, such as "121". This field is localizable so you may translate words or use different alphabets for the characters in an identifier.',
    }),
  ),
})

export type EventSeat = Schema.Schema.Type<typeof EventSeatSchema>

export const ImageModuleDataSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID associated with an image module. This field is here to enable ease of management of image modules.',
    }),
  ),
  mainImage: Schema.optionalKey(ImageSchema.annotate({ description: 'A 100% width image.' })),
})

export type ImageModuleData = Schema.Schema.Type<typeof ImageModuleDataSchema>

export const LabelValueSchema = Schema.Struct({
  label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The label for a specific row and column. Recommended maximum is 15 characters for a two-column layout and 30 characters for a one-column layout.',
    }),
  ),
  localizedLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Translated strings for the label. Recommended maximum is 15 characters for a two-column layout and 30 characters for a one-column layout.',
    }),
  ),
  localizedValue: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Translated strings for the value. Recommended maximum is 15 characters for a two-column layout and 30 characters for a one-column layout.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value for a specific row and column. Recommended maximum is 15 characters for a two-column layout and 30 characters for a one-column layout.',
    }),
  ),
}).annotate({
  description:
    'A pair of text strings to be displayed in the details view. Note we no longer display LabelValue/LabelValueRow as a table, instead a list of items.',
})

export type LabelValue = Schema.Schema.Type<typeof LabelValueSchema>

export const LabelValueRowSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Array(LabelValueSchema).annotate({
      description:
        'A list of labels and values. These will be displayed in a singular column, one after the other, not in multiple columns, despite the field name.',
    }),
  ),
})

export type LabelValueRow = Schema.Schema.Type<typeof LabelValueRowSchema>

export const InfoModuleDataSchema = Schema.Struct({
  labelValueRows: Schema.optionalKey(
    Schema.Array(LabelValueRowSchema).annotate({
      description:
        'A list of collections of labels and values. These will be displayed one after the other in a singular column.',
    }),
  ),
  showLastUpdateTime: Schema.optionalKey(Schema.Boolean),
})

export type InfoModuleData = Schema.Schema.Type<typeof InfoModuleDataSchema>

export const LinksModuleDataSchema = Schema.Struct({
  uris: Schema.optionalKey(Schema.Array(UriSchema).annotate({ description: 'The list of URIs.' })),
})

export type LinksModuleData = Schema.Schema.Type<typeof LinksModuleDataSchema>

export const LatLongPointSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#latLongPoint"`.',
    }),
  ),
  latitude: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The latitude specified as any value in the range of -90.0 through +90.0, both inclusive. Values outside these bounds will be rejected.',
    }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The longitude specified in the range -180.0 through +180.0, both inclusive. Values outside these bounds will be rejected.',
    }),
  ),
})

export type LatLongPoint = Schema.Schema.Type<typeof LatLongPointSchema>

export const ReviewSchema = Schema.Struct({ comments: Schema.optionalKey(Schema.String) })

export type Review = Schema.Schema.Type<typeof ReviewSchema>

export const SecurityAnimationSchema = Schema.Struct({
  animationType: Schema.optionalKey(
    Schema.Literals(['ANIMATION_UNSPECIFIED', 'FOIL_SHIMMER', 'foilShimmer']).annotate({
      description: 'Type of animation.',
    }),
  ),
})

export type SecurityAnimation = Schema.Schema.Type<typeof SecurityAnimationSchema>

export const TextModuleDataSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The body of the Text Module, which is defined as an uninterrupted string. Recommended maximum length is 500 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  header: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The header of the Text Module. Recommended maximum length is 35 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID associated with a text module. This field is here to enable ease of management of text modules.',
    }),
  ),
  localizedBody: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Translated strings for the body. Recommended maximum length is 500 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  localizedHeader: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Translated strings for the header. Recommended maximum length is 35 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
}).annotate({
  description:
    'Data for Text module. All fields are optional. Header will be displayed if available, different types of bodies will be concatenated if they are defined.',
})

export type TextModuleData = Schema.Schema.Type<typeof TextModuleDataSchema>

export const EventVenueSchema = Schema.Struct({
  address: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'The address of the venue, such as "24 Willie Mays Plaza\\nSan Francisco, CA 94107". Address lines are separated by line feed (`\\n`) characters. This is required.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventVenue"`.',
    }),
  ),
  name: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description: 'The name of the venue, such as "AT&T Park". This is required.',
    }),
  ),
})

export type EventVenue = Schema.Schema.Type<typeof EventVenueSchema>

export const EventTicketClassSchema = Schema.Struct({
  allowMultipleUsersPerObject: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
    }),
  ),
  callbackOptions: Schema.optionalKey(
    CallbackOptionsSchema.annotate({
      description:
        'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
    }),
  ),
  classTemplateInfo: Schema.optionalKey(
    ClassTemplateInfoSchema.annotate({
      description:
        'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
    }),
  ),
  confirmationCodeLabel: Schema.optionalKey(
    Schema.Literals([
      'CONFIRMATION_CODE_LABEL_UNSPECIFIED',
      'CONFIRMATION_CODE',
      'confirmationCode',
      'CONFIRMATION_NUMBER',
      'confirmationNumber',
      'ORDER_NUMBER',
      'orderNumber',
      'RESERVATION_NUMBER',
      'reservationNumber',
    ]).annotate({
      description:
        'The label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
    }),
  ),
  customConfirmationCodeLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. This should only be used if the default "Confirmation Code" label or one of the `confirmationCodeLabel` options is not sufficient. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
    }),
  ),
  customGateLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. This should only be used if the default "Gate" label or one of the `gateLabel` options is not sufficient. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
    }),
  ),
  customRowLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. This should only be used if the default "Row" label or one of the `rowLabel` options is not sufficient. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
    }),
  ),
  customSeatLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. This should only be used if the default "Seat" label or one of the `seatLabel` options is not sufficient. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
    }),
  ),
  customSectionLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. This should only be used if the default "Section" label or one of the `sectionLabel` options is not sufficient. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
    }),
  ),
  dateTime: Schema.optionalKey(
    EventDateTimeSchema.annotate({ description: 'The date & time information of the event.' }),
  ),
  enableSmartTap: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the event. This ID should be unique for every event in an account. It is used to group tickets together if the user has saved multiple tickets for the same event. It can be at most 64 characters. If provided, the grouping will be stable. Be wary of unintentional collision to avoid grouping tickets that should not be grouped. If you use only one class per event, you can simply set this to the `classId` (with or without the issuer ID portion). If not provided, the platform will attempt to use other data to group tickets (potentially unstable).',
    }),
  ),
  eventName: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description: 'Required. The name of the event, such as "LA Dodgers at SF Giants".',
    }),
  ),
  finePrint: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description: 'The fine print, terms, or conditions of the ticket.',
    }),
  ),
  gateLabel: Schema.optionalKey(
    Schema.Literals([
      'GATE_LABEL_UNSPECIFIED',
      'GATE',
      'gate',
      'DOOR',
      'door',
      'ENTRANCE',
      'entrance',
    ]).annotate({
      description:
        'The label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
    }),
  ),
  heroImage: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
    }),
  ),
  hexBackgroundColor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    }),
  ),
  homepageUri: Schema.optionalKey(
    UriSchema.annotate({
      description:
        "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: Schema.optionalKey(
    Schema.Array(ImageModuleDataSchema).annotate({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: Schema.optionalKey(
    InfoModuleDataSchema.annotate({ description: 'Deprecated. Use textModulesData instead.' }),
  ),
  issuerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketClass"`.',
    }),
  ),
  linksModuleData: Schema.optionalKey(
    LinksModuleDataSchema.annotate({
      description:
        'Links module data. If links module data is also defined on the object, both will be displayed.',
    }),
  ),
  localizedIssuerName: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(LatLongPointSchema).annotate({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  logo: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'The logo image of the ticket. This image is displayed in the card detail view of the app.',
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(MessageSchema).annotate({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
    Schema.Literals([
      'STATUS_UNSPECIFIED',
      'MULTIPLE_HOLDERS',
      'multipleHolders',
      'ONE_USER_ALL_DEVICES',
      'oneUserAllDevices',
      'ONE_USER_ONE_DEVICE',
      'oneUserOneDevice',
    ]).annotate({
      description:
        'Identifies whether multiple users and devices will save the same object referencing this class.',
    }),
  ),
  redemptionIssuers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  review: Schema.optionalKey(
    ReviewSchema.annotate({
      description:
        'The review comments set by the platform when a class is marked `approved` or `rejected`.',
    }),
  ),
  reviewStatus: Schema.optionalKey(
    Schema.Literals([
      'REVIEW_STATUS_UNSPECIFIED',
      'UNDER_REVIEW',
      'underReview',
      'APPROVED',
      'approved',
      'REJECTED',
      'rejected',
      'DRAFT',
      'draft',
    ]).annotate({
      description:
        'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
    }),
  ),
  rowLabel: Schema.optionalKey(
    Schema.Literals(['ROW_LABEL_UNSPECIFIED', 'ROW', 'row']).annotate({
      description:
        'The label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
    }),
  ),
  seatLabel: Schema.optionalKey(
    Schema.Literals(['SEAT_LABEL_UNSPECIFIED', 'SEAT', 'seat']).annotate({
      description:
        'The label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
    }),
  ),
  sectionLabel: Schema.optionalKey(
    Schema.Literals([
      'SECTION_LABEL_UNSPECIFIED',
      'SECTION',
      'section',
      'THEATER',
      'theater',
    ]).annotate({
      description:
        'The label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
    }),
  ),
  securityAnimation: Schema.optionalKey(
    SecurityAnimationSchema.annotate({
      description:
        'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
    }),
  ),
  textModulesData: Schema.optionalKey(
    Schema.Array(TextModuleDataSchema).annotate({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  venue: Schema.optionalKey(EventVenueSchema.annotate({ description: 'Event venue details.' })),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
  viewUnlockRequirement: Schema.optionalKey(
    Schema.Literals([
      'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
      'UNLOCK_NOT_REQUIRED',
      'UNLOCK_REQUIRED_TO_VIEW',
    ]).annotate({ description: 'View Unlock Requirement options for the event ticket.' }),
  ),
  wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
})

export type EventTicketClass = Schema.Schema.Type<typeof EventTicketClassSchema>

export const EventTicketClassAddMessageResponseSchema = Schema.Struct({
  resource: Schema.optionalKey(
    EventTicketClassSchema.annotate({ description: 'The updated EventTicketClass resource.' }),
  ),
})

export type EventTicketClassAddMessageResponse = Schema.Schema.Type<
  typeof EventTicketClassAddMessageResponseSchema
>

export const PaginationSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#pagination"`.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Page token to send to fetch the next page.' }),
  ),
  resultsPerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of results returned in this page.',
    }),
  ),
})

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const EventTicketClassListResponseSchema = Schema.Struct({
  pagination: Schema.optionalKey(
    PaginationSchema.annotate({ description: 'Pagination of the response.' }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(EventTicketClassSchema).annotate({
      description: 'Resources corresponding to the list request.',
    }),
  ),
})

export type EventTicketClassListResponse = Schema.Schema.Type<
  typeof EventTicketClassListResponseSchema
>

export const MoneySchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The currency code, such as "USD" or "EUR."' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#money"`.',
    }),
  ),
  micros: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unit of money amount in micros. For example, $1 USD would be represented as 1000000 micros.',
    }),
  ),
})

export type Money = Schema.Schema.Type<typeof MoneySchema>

export const GroupingInfoSchema = Schema.Struct({
  groupingId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional grouping ID for grouping the passes with the same ID visually together. Grouping with different types of passes is allowed.',
    }),
  ),
  sortIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional index for sorting the passes when they are grouped with other passes. Passes with lower sort index are shown before passes with higher sort index. If unspecified, the value is assumed to be INT_MAX. For two passes with the same sort index, the sorting behavior is undefined.',
    }),
  ),
})

export type GroupingInfo = Schema.Schema.Type<typeof GroupingInfoSchema>

export const PassConstraintsSchema = Schema.Struct({
  screenshotEligibility: Schema.optionalKey(
    Schema.Literals(['SCREENSHOT_ELIGIBILITY_UNSPECIFIED', 'ELIGIBLE', 'INELIGIBLE']).annotate({
      description: 'The screenshot eligibility for the pass.',
    }),
  ),
}).annotate({ description: 'Container for any constraints that may be placed on passes.' })

export type PassConstraints = Schema.Schema.Type<typeof PassConstraintsSchema>

export const RotatingBarcodeTotpDetailsTotpParametersSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The secret key used for the TOTP value generation, encoded as a Base16 string.',
    }),
  ),
  valueLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The length of the TOTP value in decimal digits.',
    }),
  ),
}).annotate({
  description:
    'Configuration for the key and value length. See https://www.rfc-editor.org/rfc/rfc4226#section-5.3',
})

export type RotatingBarcodeTotpDetailsTotpParameters = Schema.Schema.Type<
  typeof RotatingBarcodeTotpDetailsTotpParametersSchema
>

export const RotatingBarcodeTotpDetailsSchema = Schema.Struct({
  algorithm: Schema.optionalKey(
    Schema.Literals(['TOTP_ALGORITHM_UNSPECIFIED', 'TOTP_SHA1']).annotate({
      description: 'The TOTP algorithm used to generate the OTP.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(RotatingBarcodeTotpDetailsTotpParametersSchema).annotate({
      description:
        'The TOTP parameters for each of the {totp_value_*} substitutions. The TotpParameters at index n is used for the {totp_value_n} substitution.',
    }),
  ),
  periodMillis: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time interval used for the TOTP value generation, in milliseconds.',
    }),
  ),
}).annotate({
  description:
    'Configuration for the time-based OTP substitutions. See https://tools.ietf.org/html/rfc6238',
})

export type RotatingBarcodeTotpDetails = Schema.Schema.Type<typeof RotatingBarcodeTotpDetailsSchema>

export const RotatingBarcodeSchema = Schema.Struct({
  alternateText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional text that will override the default text that shows under the barcode. This field is intended for a human readable equivalent of the barcode value, used when the barcode cannot be scanned.',
    }),
  ),
  renderEncoding: Schema.optionalKey(
    Schema.Literals(['RENDER_ENCODING_UNSPECIFIED', 'UTF_8']).annotate({
      description:
        'The render encoding for the barcode. When specified, barcode is rendered in the given encoding. Otherwise best known encoding is chosen by Google.',
    }),
  ),
  showCodeText: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Optional text that will be shown when the barcode is hidden behind a click action. This happens in cases where a pass has Smart Tap enabled. If not specified, a default is chosen by Google.',
    }),
  ),
  totpDetails: Schema.optionalKey(
    RotatingBarcodeTotpDetailsSchema.annotate({
      description: 'Details used to evaluate the {totp_value_n} substitutions.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The type of this barcode.' }),
  ),
  valuePattern: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'String encoded barcode value. This string supports the following substitutions: * {totp_value_n}: Replaced with the TOTP value (see TotpDetails.parameters). * {totp_timestamp_millis}: Replaced with the timestamp (millis since epoch) at which the barcode was generated. * {totp_timestamp_seconds}: Replaced with the timestamp (seconds since epoch) at which the barcode was generated.',
    }),
  ),
})

export type RotatingBarcode = Schema.Schema.Type<typeof RotatingBarcodeSchema>

export const EventTicketObjectSchema = Schema.Struct({
  appLinkData: Schema.optionalKey(
    AppLinkDataSchema.annotate({ description: 'Optional information about the partner app link.' }),
  ),
  barcode: Schema.optionalKey(
    BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
  ),
  classId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
    }),
  ),
  classReference: Schema.optionalKey(
    EventTicketClassSchema.annotate({
      description:
        'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
    }),
  ),
  disableExpirationNotification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
    }),
  ),
  faceValue: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'The face value of the ticket, matching what would be printed on a physical version of the ticket.',
    }),
  ),
  groupingInfo: Schema.optionalKey(
    GroupingInfoSchema.annotate({
      description: 'Information that controls how passes are grouped together.',
    }),
  ),
  hasLinkedDevice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
    }),
  ),
  hasUsers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the object has users. This field is set by the platform.',
    }),
  ),
  heroImage: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
    }),
  ),
  hexBackgroundColor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: Schema.optionalKey(
    Schema.Array(ImageModuleDataSchema).annotate({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: Schema.optionalKey(
    InfoModuleDataSchema.annotate({ description: 'Deprecated. Use textModulesData instead.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketObject"`.',
    }),
  ),
  linkedOfferIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of offer objects linked to this event ticket. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
    }),
  ),
  linksModuleData: Schema.optionalKey(
    LinksModuleDataSchema.annotate({
      description:
        'Links module data. If links module data is also defined on the class, both will be displayed.',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(LatLongPointSchema).annotate({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(MessageSchema).annotate({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  passConstraints: Schema.optionalKey(
    PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
  ),
  reservationInfo: Schema.optionalKey(
    EventReservationInfoSchema.annotate({
      description:
        'Reservation details for this ticket. This is expected to be shared amongst all tickets that were purchased in the same order.',
    }),
  ),
  rotatingBarcode: Schema.optionalKey(
    RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
  ),
  seatInfo: Schema.optionalKey(
    EventSeatSchema.annotate({ description: 'Seating details for this ticket.' }),
  ),
  smartTapRedemptionValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'active',
      'COMPLETED',
      'completed',
      'EXPIRED',
      'expired',
      'INACTIVE',
      'inactive',
    ]).annotate({
      description:
        'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
    }),
  ),
  textModulesData: Schema.optionalKey(
    Schema.Array(TextModuleDataSchema).annotate({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  ticketHolderName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the ticket holder, if the ticket is assigned to a person. E.g. "John Doe" or "Jane Doe".',
    }),
  ),
  ticketNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The number of the ticket. This can be a unique identifier across all tickets in an issuer's system, all tickets for the event (e.g. XYZ1234512345), or all tickets in the order (1, 2, 3, etc.).",
    }),
  ),
  ticketType: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description: 'The type of the ticket, such as "Adult" or "Child", or "VIP" or "Standard".',
    }),
  ),
  validTimeInterval: Schema.optionalKey(
    TimeIntervalSchema.annotate({
      description:
        "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
})

export type EventTicketObject = Schema.Schema.Type<typeof EventTicketObjectSchema>

export const EventTicketObjectAddMessageResponseSchema = Schema.Struct({
  resource: Schema.optionalKey(
    EventTicketObjectSchema.annotate({ description: 'The updated EventTicketObject resource.' }),
  ),
})

export type EventTicketObjectAddMessageResponse = Schema.Schema.Type<
  typeof EventTicketObjectAddMessageResponseSchema
>

export const EventTicketObjectListResponseSchema = Schema.Struct({
  pagination: Schema.optionalKey(
    PaginationSchema.annotate({ description: 'Pagination of the response.' }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(EventTicketObjectSchema).annotate({
      description: 'Resources corresponding to the list request.',
    }),
  ),
})

export type EventTicketObjectListResponse = Schema.Schema.Type<
  typeof EventTicketObjectListResponseSchema
>

export const ExpiryNotificationSchema = Schema.Struct({
  enableNotification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the object needs to have expiry notification enabled.',
    }),
  ),
}).annotate({
  description:
    'Indicates that the issuer would like GooglePay to send expiry notifications 2 days prior to the card expiration.',
})

export type ExpiryNotification = Schema.Schema.Type<typeof ExpiryNotificationSchema>

export const FlightCarrierSchema = Schema.Struct({
  airlineAllianceLogo: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'A logo for the airline alliance, displayed above the QR code that the passenger scans to board.',
    }),
  ),
  airlineLogo: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'A logo for the airline described by carrierIataCode and localizedAirlineName. This logo will be rendered at the top of the detailed card view.',
    }),
  ),
  airlineName: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A localized name of the airline specified by carrierIataCode. If unset, `issuer_name` or `localized_issuer_name` from `FlightClass` will be used for display purposes. eg: "Swiss Air" for "LX"',
    }),
  ),
  carrierIataCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Two character IATA airline code of the marketing carrier (as opposed to operating carrier). Exactly one of this or `carrierIcaoCode` needs to be provided for `carrier` and `operatingCarrier`. eg: "LX" for Swiss Air',
    }),
  ),
  carrierIcaoCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Three character ICAO airline code of the marketing carrier (as opposed to operating carrier). Exactly one of this or `carrierIataCode` needs to be provided for `carrier` and `operatingCarrier`. eg: "EZY" for Easy Jet',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightCarrier"`.',
    }),
  ),
})

export type FlightCarrier = Schema.Schema.Type<typeof FlightCarrierSchema>

export const FlightHeaderSchema = Schema.Struct({
  carrier: Schema.optionalKey(
    FlightCarrierSchema.annotate({
      description:
        'Information about airline carrier. This is a required property of `flightHeader`.',
    }),
  ),
  flightNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The flight number without IATA carrier code. This field should contain only digits. This is a required property of `flightHeader`. eg: "123"',
    }),
  ),
  flightNumberDisplayOverride: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Override value to use for flight number. The default value used for display purposes is carrier + flight_number. If a different value needs to be shown to passengers, use this field to override the default behavior. eg: "XX1234 / YY576"',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightHeader"`.',
    }),
  ),
  operatingCarrier: Schema.optionalKey(
    FlightCarrierSchema.annotate({ description: 'Information about operating airline carrier.' }),
  ),
  operatingFlightNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The flight number used by the operating carrier without IATA carrier code. This field should contain only digits. eg: "234"',
    }),
  ),
})

export type FlightHeader = Schema.Schema.Type<typeof FlightHeaderSchema>

export const FlightClassSchema = Schema.Struct({
  allowMultipleUsersPerObject: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
    }),
  ),
  boardingAndSeatingPolicy: Schema.optionalKey(
    BoardingAndSeatingPolicySchema.annotate({
      description:
        'Policies for boarding and seating. These will inform which labels will be shown to users.',
    }),
  ),
  callbackOptions: Schema.optionalKey(
    CallbackOptionsSchema.annotate({
      description:
        'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
    }),
  ),
  classTemplateInfo: Schema.optionalKey(
    ClassTemplateInfoSchema.annotate({
      description:
        'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
    }),
  ),
  destination: Schema.optionalKey(
    AirportInfoSchema.annotate({ description: 'Required. Destination airport.' }),
  ),
  enableSmartTap: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  flightHeader: Schema.optionalKey(
    FlightHeaderSchema.annotate({
      description: 'Required. Information about the flight carrier and number.',
    }),
  ),
  flightStatus: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Status of this flight. If unset, Google will compute status based on data from other sources, such as FlightStats, etc. Note: Google-computed status will not be returned in API responses.',
    }),
  ),
  heroImage: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
    }),
  ),
  hexBackgroundColor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    }),
  ),
  homepageUri: Schema.optionalKey(
    UriSchema.annotate({
      description:
        "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: Schema.optionalKey(
    Schema.Array(ImageModuleDataSchema).annotate({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: Schema.optionalKey(
    InfoModuleDataSchema.annotate({ description: 'Deprecated. Use textModulesData instead.' }),
  ),
  issuerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightClass"`.',
    }),
  ),
  languageOverride: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If this field is present, boarding passes served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
    }),
  ),
  linksModuleData: Schema.optionalKey(
    LinksModuleDataSchema.annotate({
      description:
        'Links module data. If links module data is also defined on the object, both will be displayed.',
    }),
  ),
  localBoardingDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The boarding time as it would be printed on the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
    }),
  ),
  localEstimatedOrActualArrivalDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The estimated time the aircraft plans to reach the destination gate (not the runway) or the actual time it reached the gate. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already arrived at the gate. Google will use it to inform the user that the flight has arrived at the gate. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
    }),
  ),
  localEstimatedOrActualDepartureDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The estimated time the aircraft plans to pull from the gate or the actual time the aircraft already pulled from the gate. Note: This is not the runway time. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already pulled from the gate. Google will use it to inform the user when the flight actually departed. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
    }),
  ),
  localGateClosingDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The gate closing time as it would be printed on the boarding pass. Do not set this field if you do not want to print it in the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
    }),
  ),
  localScheduledArrivalDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The scheduled time the aircraft plans to reach the destination gate (not the runway). Note: This field should not change too close to the flight time. For updates to departure times (delays, etc), please set `localEstimatedOrActualArrivalDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
    }),
  ),
  localScheduledDepartureDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The scheduled date and time when the aircraft is expected to depart the gate (not the runway) Note: This field should not change too close to the departure time. For updates to departure times (delays, etc), please set `localEstimatedOrActualDepartureDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
    }),
  ),
  localizedIssuerName: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(LatLongPointSchema).annotate({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(MessageSchema).annotate({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
    Schema.Literals([
      'STATUS_UNSPECIFIED',
      'MULTIPLE_HOLDERS',
      'multipleHolders',
      'ONE_USER_ALL_DEVICES',
      'oneUserAllDevices',
      'ONE_USER_ONE_DEVICE',
      'oneUserOneDevice',
    ]).annotate({
      description:
        'Identifies whether multiple users and devices will save the same object referencing this class.',
    }),
  ),
  origin: Schema.optionalKey(
    AirportInfoSchema.annotate({ description: 'Required. Origin airport.' }),
  ),
  redemptionIssuers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  review: Schema.optionalKey(
    ReviewSchema.annotate({
      description:
        'The review comments set by the platform when a class is marked `approved` or `rejected`.',
    }),
  ),
  reviewStatus: Schema.optionalKey(
    Schema.Literals([
      'REVIEW_STATUS_UNSPECIFIED',
      'UNDER_REVIEW',
      'underReview',
      'APPROVED',
      'approved',
      'REJECTED',
      'rejected',
      'DRAFT',
      'draft',
    ]).annotate({
      description:
        'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
    }),
  ),
  securityAnimation: Schema.optionalKey(
    SecurityAnimationSchema.annotate({
      description:
        'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
    }),
  ),
  textModulesData: Schema.optionalKey(
    Schema.Array(TextModuleDataSchema).annotate({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
  viewUnlockRequirement: Schema.optionalKey(
    Schema.Literals([
      'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
      'UNLOCK_NOT_REQUIRED',
      'UNLOCK_REQUIRED_TO_VIEW',
    ]).annotate({ description: 'View Unlock Requirement options for the boarding pass.' }),
  ),
  wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
})

export type FlightClass = Schema.Schema.Type<typeof FlightClassSchema>

export const FlightClassAddMessageResponseSchema = Schema.Struct({
  resource: Schema.optionalKey(
    FlightClassSchema.annotate({ description: 'The updated FlightClass resource.' }),
  ),
})

export type FlightClassAddMessageResponse = Schema.Schema.Type<
  typeof FlightClassAddMessageResponseSchema
>

export const FlightClassListResponseSchema = Schema.Struct({
  pagination: Schema.optionalKey(
    PaginationSchema.annotate({ description: 'Pagination of the response.' }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(FlightClassSchema).annotate({
      description: 'Resources corresponding to the list request.',
    }),
  ),
})

export type FlightClassListResponse = Schema.Schema.Type<typeof FlightClassListResponseSchema>

export const FrequentFlyerInfoSchema = Schema.Struct({
  frequentFlyerNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Frequent flyer number. Required for each nested object of kind `walletobjects#frequentFlyerInfo`.',
    }),
  ),
  frequentFlyerProgramName: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description: 'Frequent flyer program name. eg: "Lufthansa Miles & More"',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#frequentFlyerInfo"`.',
    }),
  ),
})

export type FrequentFlyerInfo = Schema.Schema.Type<typeof FrequentFlyerInfoSchema>

export const ReservationInfoSchema = Schema.Struct({
  confirmationCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Confirmation code needed to check into this flight. This is the number that the passenger would enter into a kiosk at the airport to look up the flight and print a boarding pass.',
    }),
  ),
  eticketNumber: Schema.optionalKey(Schema.String.annotate({ description: 'E-ticket number.' })),
  frequentFlyerInfo: Schema.optionalKey(
    FrequentFlyerInfoSchema.annotate({ description: 'Frequent flyer membership information.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#reservationInfo"`.',
    }),
  ),
})

export type ReservationInfo = Schema.Schema.Type<typeof ReservationInfoSchema>

export const FlightObjectSchema = Schema.Struct({
  appLinkData: Schema.optionalKey(
    AppLinkDataSchema.annotate({ description: 'Optional information about the partner app link.' }),
  ),
  barcode: Schema.optionalKey(
    BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
  ),
  boardingAndSeatingInfo: Schema.optionalKey(
    BoardingAndSeatingInfoSchema.annotate({
      description: 'Passenger specific information about boarding and seating.',
    }),
  ),
  classId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
    }),
  ),
  classReference: Schema.optionalKey(
    FlightClassSchema.annotate({
      description:
        'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
    }),
  ),
  disableExpirationNotification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for Flights.',
    }),
  ),
  groupingInfo: Schema.optionalKey(
    GroupingInfoSchema.annotate({
      description: 'Information that controls how passes are grouped together.',
    }),
  ),
  hasLinkedDevice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
    }),
  ),
  hasUsers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the object has users. This field is set by the platform.',
    }),
  ),
  heroImage: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
    }),
  ),
  hexBackgroundColor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: Schema.optionalKey(
    Schema.Array(ImageModuleDataSchema).annotate({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: Schema.optionalKey(
    InfoModuleDataSchema.annotate({ description: 'Deprecated. Use textModulesData instead.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightObject"`.',
    }),
  ),
  linksModuleData: Schema.optionalKey(
    LinksModuleDataSchema.annotate({
      description:
        'Links module data. If links module data is also defined on the class, both will be displayed.',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(LatLongPointSchema).annotate({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(MessageSchema).annotate({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  passConstraints: Schema.optionalKey(
    PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
  ),
  passengerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Passenger name as it would appear on the boarding pass. eg: "Dave M Gahan" or "Gahan/Dave" or "GAHAN/DAVEM"',
    }),
  ),
  reservationInfo: Schema.optionalKey(
    ReservationInfoSchema.annotate({
      description: 'Required. Information about flight reservation.',
    }),
  ),
  rotatingBarcode: Schema.optionalKey(
    RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
  ),
  securityProgramLogo: Schema.optionalKey(
    ImageSchema.annotate({
      description: 'An image for the security program that applies to the passenger.',
    }),
  ),
  smartTapRedemptionValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'active',
      'COMPLETED',
      'completed',
      'EXPIRED',
      'expired',
      'INACTIVE',
      'inactive',
    ]).annotate({
      description:
        'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
    }),
  ),
  textModulesData: Schema.optionalKey(
    Schema.Array(TextModuleDataSchema).annotate({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  validTimeInterval: Schema.optionalKey(
    TimeIntervalSchema.annotate({
      description:
        "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
})

export type FlightObject = Schema.Schema.Type<typeof FlightObjectSchema>

export const FlightObjectAddMessageResponseSchema = Schema.Struct({
  resource: Schema.optionalKey(
    FlightObjectSchema.annotate({ description: 'The updated FlightObject resource.' }),
  ),
})

export type FlightObjectAddMessageResponse = Schema.Schema.Type<
  typeof FlightObjectAddMessageResponseSchema
>

export const FlightObjectListResponseSchema = Schema.Struct({
  pagination: Schema.optionalKey(
    PaginationSchema.annotate({ description: 'Pagination of the response.' }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(FlightObjectSchema).annotate({
      description: 'Resources corresponding to the list request.',
    }),
  ),
})

export type FlightObjectListResponse = Schema.Schema.Type<typeof FlightObjectListResponseSchema>

export const GenericClassSchema = Schema.Struct({
  callbackOptions: Schema.optionalKey(
    CallbackOptionsSchema.annotate({
      description:
        'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
    }),
  ),
  classTemplateInfo: Schema.optionalKey(
    ClassTemplateInfoSchema.annotate({
      description:
        'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
    }),
  ),
  enableSmartTap: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The unique identifier for the class. This ID must be unique across all from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
    }),
  ),
  imageModulesData: Schema.optionalKey(
    Schema.Array(ImageModuleDataSchema).annotate({
      description:
        'Image module data. If `imageModulesData` is also defined on the object, both will be displayed. Only one of the image from class and one from object level will be rendered when both set.',
    }),
  ),
  linksModuleData: Schema.optionalKey(
    LinksModuleDataSchema.annotate({
      description:
        'Links module data. If `linksModuleData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
    }),
  ),
  multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
    Schema.Literals([
      'STATUS_UNSPECIFIED',
      'MULTIPLE_HOLDERS',
      'multipleHolders',
      'ONE_USER_ALL_DEVICES',
      'oneUserAllDevices',
      'ONE_USER_ONE_DEVICE',
      'oneUserOneDevice',
    ]).annotate({
      description:
        'Identifies whether multiple users and devices will save the same object referencing this class.',
    }),
  ),
  redemptionIssuers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  securityAnimation: Schema.optionalKey(
    SecurityAnimationSchema.annotate({
      description:
        'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
    }),
  ),
  textModulesData: Schema.optionalKey(
    Schema.Array(TextModuleDataSchema).annotate({
      description:
        'Text module data. If `textModulesData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
    }),
  ),
  viewUnlockRequirement: Schema.optionalKey(
    Schema.Literals([
      'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
      'UNLOCK_NOT_REQUIRED',
      'UNLOCK_REQUIRED_TO_VIEW',
    ]).annotate({ description: 'View Unlock Requirement options for the generic pass.' }),
  ),
}).annotate({ description: 'Generic Class' })

export type GenericClass = Schema.Schema.Type<typeof GenericClassSchema>

export const GenericClassListResponseSchema = Schema.Struct({
  pagination: Schema.optionalKey(
    PaginationSchema.annotate({ description: 'Pagination of the response.' }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(GenericClassSchema).annotate({
      description: 'Resources corresponding to the list request.',
    }),
  ),
}).annotate({
  description:
    'List response which contains the list of all generic classes for a given issuer ID.',
})

export type GenericClassListResponse = Schema.Schema.Type<typeof GenericClassListResponseSchema>

export const UpcomingNotificationSchema = Schema.Struct({
  enableNotification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the object needs to have upcoming notification enabled.',
    }),
  ),
}).annotate({
  description:
    'Indicates that the issuer would like GooglePay send an upcoming card validity notification 1 day before card becomes valid/usable.',
})

export type UpcomingNotification = Schema.Schema.Type<typeof UpcomingNotificationSchema>

export const NotificationsSchema = Schema.Struct({
  expiryNotification: Schema.optionalKey(
    ExpiryNotificationSchema.annotate({
      description: 'A notification would be triggered at a specific time before the card expires.',
    }),
  ),
  upcomingNotification: Schema.optionalKey(
    UpcomingNotificationSchema.annotate({
      description:
        'A notification would be triggered at a specific time before the card becomes usable.',
    }),
  ),
}).annotate({
  description:
    'Indicates if the object needs to have notification enabled. We support only one of ExpiryNotification/UpcomingNotification. `expiryNotification` takes precedence over `upcomingNotification`. In other words if `expiryNotification` is set, we ignore the `upcomingNotification` field.',
})

export type Notifications = Schema.Schema.Type<typeof NotificationsSchema>

export const GenericObjectSchema = Schema.Struct({
  appLinkData: Schema.optionalKey(
    AppLinkDataSchema.annotate({
      description:
        'Information about the partner app link. The maximum number of these fields displayed is 10.',
    }),
  ),
  barcode: Schema.optionalKey(
    BarcodeSchema.annotate({
      description:
        'The barcode type and value. If pass does not have a barcode, we can allow the issuer to set Barcode.alternate_text and display just that.',
    }),
  ),
  cardTitle: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Required. The header of the pass. This is usually the Business name such as "XXX Gym", "AAA Insurance". This field is required and appears in the header row at the very top of the pass.',
    }),
  ),
  classId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you.',
    }),
  ),
  genericType: Schema.optionalKey(
    Schema.Literal('GENERIC_TYPE_UNSPECIFIED').annotate({
      description: 'Specify which `GenericType` the card belongs to. Deprecated.',
    }),
  ),
  groupingInfo: Schema.optionalKey(
    GroupingInfoSchema.annotate({
      description: 'Information that controls how passes are grouped together.',
    }),
  ),
  hasUsers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the object has users. This field is set by the platform.',
    }),
  ),
  header: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Required. The title of the pass, such as "50% off coupon" or "Library card" or "Voucher". This field is required and appears in the title row of the pass detail view.',
    }),
  ),
  heroImage: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'Banner image displayed on the front of the card if present. The image will be displayed at 100% width.',
    }),
  ),
  hexBackgroundColor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The background color for the card. If not set, the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used and if logo is not set, a color would be chosen by Google.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
    }),
  ),
  imageModulesData: Schema.optionalKey(
    Schema.Array(ImageModuleDataSchema).annotate({
      description:
        'Image module data. Only one of the image from class and one from object level will be rendered when both set.',
    }),
  ),
  linksModuleData: Schema.optionalKey(
    LinksModuleDataSchema.annotate({
      description:
        'Links module data. If `linksModuleData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
    }),
  ),
  logo: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'The logo image of the pass. This image is displayed in the card detail view in upper left, and also on the list/thumbnail view. If the logo is not present, the first letter of `cardTitle` would be shown as logo.',
    }),
  ),
  notifications: Schema.optionalKey(
    NotificationsSchema.annotate({
      description: 'The notification settings that are enabled for this object.',
    }),
  ),
  passConstraints: Schema.optionalKey(
    PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
  ),
  rotatingBarcode: Schema.optionalKey(
    RotatingBarcodeSchema.annotate({ description: 'The rotating barcode settings/details.' }),
  ),
  smartTapRedemptionValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'active',
      'COMPLETED',
      'completed',
      'EXPIRED',
      'expired',
      'INACTIVE',
      'inactive',
    ]).annotate({
      description:
        'The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section. If this is not provided, the object would be considered `ACTIVE`.',
    }),
  ),
  subheader: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'The title label of the pass, such as location where this pass can be used. Appears right above the title in the title row in the pass detail view.',
    }),
  ),
  textModulesData: Schema.optionalKey(
    Schema.Array(TextModuleDataSchema).annotate({
      description:
        'Text module data. If `textModulesData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
    }),
  ),
  validTimeInterval: Schema.optionalKey(
    TimeIntervalSchema.annotate({
      description:
        "The time period this object will be considered valid or usable. When the time period is passed, the object will be considered expired, which will affect the rendering on user's devices.",
    }),
  ),
}).annotate({ description: 'Generic Object Next ID: 119' })

export type GenericObject = Schema.Schema.Type<typeof GenericObjectSchema>

export const GenericObjectListResponseSchema = Schema.Struct({
  pagination: Schema.optionalKey(
    PaginationSchema.annotate({ description: 'Pagination of the response.' }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(GenericObjectSchema).annotate({
      description: 'Resources corresponding to the list request.',
    }),
  ),
}).annotate({
  description:
    'List response which contains the list of all generic objects for a given issuer ID.',
})

export type GenericObjectListResponse = Schema.Schema.Type<typeof GenericObjectListResponseSchema>

export const GiftCardClassSchema = Schema.Struct({
  allowBarcodeRedemption: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines whether the merchant supports gift card redemption using barcode. If true, app displays a barcode for the gift card on the Gift card details screen. If false, a barcode is not displayed.',
    }),
  ),
  allowMultipleUsersPerObject: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
    }),
  ),
  callbackOptions: Schema.optionalKey(
    CallbackOptionsSchema.annotate({
      description:
        'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
    }),
  ),
  cardNumberLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The label to display for the card number, such as "Card Number".',
    }),
  ),
  classTemplateInfo: Schema.optionalKey(
    ClassTemplateInfoSchema.annotate({
      description:
        'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
    }),
  ),
  enableSmartTap: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  eventNumberLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The label to display for event number, such as "Target Event #".',
    }),
  ),
  heroImage: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
    }),
  ),
  hexBackgroundColor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    }),
  ),
  homepageUri: Schema.optionalKey(
    UriSchema.annotate({
      description:
        "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: Schema.optionalKey(
    Schema.Array(ImageModuleDataSchema).annotate({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: Schema.optionalKey(
    InfoModuleDataSchema.annotate({ description: 'Deprecated. Use textModulesData instead.' }),
  ),
  issuerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardClass"`.',
    }),
  ),
  linksModuleData: Schema.optionalKey(
    LinksModuleDataSchema.annotate({
      description:
        'Links module data. If links module data is also defined on the object, both will be displayed.',
    }),
  ),
  localizedCardNumberLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description: 'Translated strings for the card_number_label.',
    }),
  ),
  localizedEventNumberLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description: 'Translated strings for the event_number_label.',
    }),
  ),
  localizedIssuerName: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  localizedMerchantName: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Translated strings for the merchant_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  localizedPinLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({ description: 'Translated strings for the pin_label.' }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(LatLongPointSchema).annotate({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  merchantName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Merchant name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(MessageSchema).annotate({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
    Schema.Literals([
      'STATUS_UNSPECIFIED',
      'MULTIPLE_HOLDERS',
      'multipleHolders',
      'ONE_USER_ALL_DEVICES',
      'oneUserAllDevices',
      'ONE_USER_ONE_DEVICE',
      'oneUserOneDevice',
    ]).annotate({
      description:
        'Identifies whether multiple users and devices will save the same object referencing this class.',
    }),
  ),
  pinLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The label to display for the PIN, such as "4-digit PIN".',
    }),
  ),
  programLogo: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'The logo of the gift card program or company. This logo is displayed in both the details and list views of the app.',
    }),
  ),
  redemptionIssuers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  review: Schema.optionalKey(
    ReviewSchema.annotate({
      description:
        'The review comments set by the platform when a class is marked `approved` or `rejected`.',
    }),
  ),
  reviewStatus: Schema.optionalKey(
    Schema.Literals([
      'REVIEW_STATUS_UNSPECIFIED',
      'UNDER_REVIEW',
      'underReview',
      'APPROVED',
      'approved',
      'REJECTED',
      'rejected',
      'DRAFT',
      'draft',
    ]).annotate({
      description:
        'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
    }),
  ),
  securityAnimation: Schema.optionalKey(
    SecurityAnimationSchema.annotate({
      description:
        'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
    }),
  ),
  textModulesData: Schema.optionalKey(
    Schema.Array(TextModuleDataSchema).annotate({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
  viewUnlockRequirement: Schema.optionalKey(
    Schema.Literals([
      'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
      'UNLOCK_NOT_REQUIRED',
      'UNLOCK_REQUIRED_TO_VIEW',
    ]).annotate({ description: 'View Unlock Requirement options for the gift card.' }),
  ),
  wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
})

export type GiftCardClass = Schema.Schema.Type<typeof GiftCardClassSchema>

export const GiftCardClassAddMessageResponseSchema = Schema.Struct({
  resource: Schema.optionalKey(
    GiftCardClassSchema.annotate({ description: 'The updated GiftCardClass resource.' }),
  ),
})

export type GiftCardClassAddMessageResponse = Schema.Schema.Type<
  typeof GiftCardClassAddMessageResponseSchema
>

export const GiftCardClassListResponseSchema = Schema.Struct({
  pagination: Schema.optionalKey(
    PaginationSchema.annotate({ description: 'Pagination of the response.' }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(GiftCardClassSchema).annotate({
      description: 'Resources corresponding to the list request.',
    }),
  ),
})

export type GiftCardClassListResponse = Schema.Schema.Type<typeof GiftCardClassListResponseSchema>

export const GiftCardObjectSchema = Schema.Struct({
  appLinkData: Schema.optionalKey(
    AppLinkDataSchema.annotate({ description: 'Optional information about the partner app link.' }),
  ),
  balance: Schema.optionalKey(
    MoneySchema.annotate({ description: "The card's monetary balance." }),
  ),
  balanceUpdateTime: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The date and time when the balance was last updated. Offset is required. If balance is updated and this property is not provided, system will default to the current time.',
    }),
  ),
  barcode: Schema.optionalKey(
    BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
  ),
  cardNumber: Schema.optionalKey(
    Schema.String.annotate({ description: "Required. The card's number." }),
  ),
  classId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
    }),
  ),
  classReference: Schema.optionalKey(
    GiftCardClassSchema.annotate({
      description:
        'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
    }),
  ),
  disableExpirationNotification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
    }),
  ),
  eventNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: "The card's event number, an optional field used by some gift cards.",
    }),
  ),
  groupingInfo: Schema.optionalKey(
    GroupingInfoSchema.annotate({
      description: 'Information that controls how passes are grouped together.',
    }),
  ),
  hasLinkedDevice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
    }),
  ),
  hasUsers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the object has users. This field is set by the platform.',
    }),
  ),
  heroImage: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: Schema.optionalKey(
    Schema.Array(ImageModuleDataSchema).annotate({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: Schema.optionalKey(
    InfoModuleDataSchema.annotate({ description: 'Deprecated. Use textModulesData instead.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardObject"`.',
    }),
  ),
  linksModuleData: Schema.optionalKey(
    LinksModuleDataSchema.annotate({
      description:
        'Links module data. If links module data is also defined on the class, both will be displayed.',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(LatLongPointSchema).annotate({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(MessageSchema).annotate({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  passConstraints: Schema.optionalKey(
    PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
  ),
  pin: Schema.optionalKey(Schema.String.annotate({ description: "The card's PIN." })),
  rotatingBarcode: Schema.optionalKey(
    RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
  ),
  smartTapRedemptionValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'active',
      'COMPLETED',
      'completed',
      'EXPIRED',
      'expired',
      'INACTIVE',
      'inactive',
    ]).annotate({
      description:
        'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
    }),
  ),
  textModulesData: Schema.optionalKey(
    Schema.Array(TextModuleDataSchema).annotate({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  validTimeInterval: Schema.optionalKey(
    TimeIntervalSchema.annotate({
      description:
        "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
})

export type GiftCardObject = Schema.Schema.Type<typeof GiftCardObjectSchema>

export const GiftCardObjectAddMessageResponseSchema = Schema.Struct({
  resource: Schema.optionalKey(
    GiftCardObjectSchema.annotate({ description: 'The updated GiftCardObject resource.' }),
  ),
})

export type GiftCardObjectAddMessageResponse = Schema.Schema.Type<
  typeof GiftCardObjectAddMessageResponseSchema
>

export const GiftCardObjectListResponseSchema = Schema.Struct({
  pagination: Schema.optionalKey(
    PaginationSchema.annotate({ description: 'Pagination of the response.' }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(GiftCardObjectSchema).annotate({
      description: 'Resources corresponding to the list request.',
    }),
  ),
})

export type GiftCardObjectListResponse = Schema.Schema.Type<typeof GiftCardObjectListResponseSchema>

export const IssuerContactInfoSchema = Schema.Struct({
  alertsEmails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Email addresses which will receive alerts.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The primary contact email address.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The primary contact name.' })),
  phone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The primary contact phone number.' }),
  ),
})

export type IssuerContactInfo = Schema.Schema.Type<typeof IssuerContactInfoSchema>

export const SmartTapMerchantDataSchema = Schema.Struct({
  authenticationKeys: Schema.optionalKey(
    Schema.Array(AuthenticationKeySchema).annotate({
      description:
        'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
    }),
  ),
  smartTapMerchantId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
    }),
  ),
})

export type SmartTapMerchantData = Schema.Schema.Type<typeof SmartTapMerchantDataSchema>

export const IssuerSchema = Schema.Struct({
  contactInfo: Schema.optionalKey(
    IssuerContactInfoSchema.annotate({ description: 'Issuer contact information.' }),
  ),
  homepageUrl: Schema.optionalKey(
    Schema.String.annotate({ description: "URL for the issuer's home page." }),
  ),
  issuerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier for an issuer account. This is automatically generated when the issuer is inserted.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The account name of the issuer.' }),
  ),
  smartTapMerchantData: Schema.optionalKey(
    SmartTapMerchantDataSchema.annotate({
      description:
        'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
    }),
  ),
})

export type Issuer = Schema.Schema.Type<typeof IssuerSchema>

export const IssuerListResponseSchema = Schema.Struct({
  resources: Schema.optionalKey(
    Schema.Array(IssuerSchema).annotate({
      description: 'Resources corresponding to the list request.',
    }),
  ),
})

export type IssuerListResponse = Schema.Schema.Type<typeof IssuerListResponseSchema>

export const SignUpInfoSchema = Schema.Struct({
  classId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the class the user can sign up for.' }),
  ),
})

export type SignUpInfo = Schema.Schema.Type<typeof SignUpInfoSchema>

export const IssuerToUserInfoSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Literals(['ACTION_UNSPECIFIED', 'S2AP', 's2ap', 'SIGN_UP', 'signUp']),
  ),
  signUpInfo: Schema.optionalKey(SignUpInfoSchema),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Currently not used, consider deprecating.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'JSON web token for action S2AP.' }),
  ),
})

export type IssuerToUserInfo = Schema.Schema.Type<typeof IssuerToUserInfoSchema>

export const LoyaltyClassSchema = Schema.Struct({
  accountIdLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The account ID label, such as "Member ID." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  accountNameLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The account name label, such as "Member Name." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  allowMultipleUsersPerObject: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
    }),
  ),
  callbackOptions: Schema.optionalKey(
    CallbackOptionsSchema.annotate({
      description:
        'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
    }),
  ),
  classTemplateInfo: Schema.optionalKey(
    ClassTemplateInfoSchema.annotate({
      description:
        'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
    }),
  ),
  discoverableProgram: Schema.optionalKey(
    DiscoverableProgramSchema.annotate({
      description:
        'Information about how the class may be discovered and instantiated from within the Google Pay app.',
    }),
  ),
  enableSmartTap: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and one of object level `smartTapRedemptionLevel`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  heroImage: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
    }),
  ),
  hexBackgroundColor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    }),
  ),
  homepageUri: Schema.optionalKey(
    UriSchema.annotate({
      description:
        "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: Schema.optionalKey(
    Schema.Array(ImageModuleDataSchema).annotate({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: Schema.optionalKey(
    InfoModuleDataSchema.annotate({ description: 'Deprecated. Use textModulesData instead.' }),
  ),
  issuerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyClass"`.',
    }),
  ),
  linksModuleData: Schema.optionalKey(
    LinksModuleDataSchema.annotate({
      description:
        'Links module data. If links module data is also defined on the object, both will be displayed.',
    }),
  ),
  localizedAccountIdLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Translated strings for the account_id_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  localizedAccountNameLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Translated strings for the account_name_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  localizedIssuerName: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  localizedProgramName: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Translated strings for the program_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  localizedRewardsTier: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Translated strings for the rewards_tier. Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  localizedRewardsTierLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Translated strings for the rewards_tier_label. Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  localizedSecondaryRewardsTier: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description: 'Translated strings for the secondary_rewards_tier.',
    }),
  ),
  localizedSecondaryRewardsTierLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description: 'Translated strings for the secondary_rewards_tier_label.',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(LatLongPointSchema).annotate({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(MessageSchema).annotate({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
    Schema.Literals([
      'STATUS_UNSPECIFIED',
      'MULTIPLE_HOLDERS',
      'multipleHolders',
      'ONE_USER_ALL_DEVICES',
      'oneUserAllDevices',
      'ONE_USER_ONE_DEVICE',
      'oneUserOneDevice',
    ]).annotate({
      description:
        'Identifies whether multiple users and devices will save the same object referencing this class.',
    }),
  ),
  programLogo: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'Required. The logo of the loyalty program or company. This logo is displayed in both the details and list views of the app.',
    }),
  ),
  programName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The program name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  redemptionIssuers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and one of object level `smartTapRedemptionValue`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  review: Schema.optionalKey(
    ReviewSchema.annotate({
      description:
        'The review comments set by the platform when a class is marked `approved` or `rejected`.',
    }),
  ),
  reviewStatus: Schema.optionalKey(
    Schema.Literals([
      'REVIEW_STATUS_UNSPECIFIED',
      'UNDER_REVIEW',
      'underReview',
      'APPROVED',
      'approved',
      'REJECTED',
      'rejected',
      'DRAFT',
      'draft',
    ]).annotate({
      description:
        'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
    }),
  ),
  rewardsTier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The rewards tier, such as "Gold" or "Platinum." Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  rewardsTierLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The rewards tier label, such as "Rewards Tier." Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  secondaryRewardsTier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The secondary rewards tier, such as "Gold" or "Platinum."',
    }),
  ),
  secondaryRewardsTierLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The secondary rewards tier label, such as "Rewards Tier."',
    }),
  ),
  securityAnimation: Schema.optionalKey(
    SecurityAnimationSchema.annotate({
      description:
        'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
    }),
  ),
  textModulesData: Schema.optionalKey(
    Schema.Array(TextModuleDataSchema).annotate({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
  viewUnlockRequirement: Schema.optionalKey(
    Schema.Literals([
      'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
      'UNLOCK_NOT_REQUIRED',
      'UNLOCK_REQUIRED_TO_VIEW',
    ]).annotate({ description: 'View Unlock Requirement options for the loyalty card.' }),
  ),
  wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
})

export type LoyaltyClass = Schema.Schema.Type<typeof LoyaltyClassSchema>

export const LoyaltyPointsBalanceSchema = Schema.Struct({
  double: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The double form of a balance. Only one of these subtypes (string, int, double, money) should be populated.',
    }),
  ),
  int: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The integer form of a balance. Only one of these subtypes (string, int, double, money) should be populated.',
    }),
  ),
  money: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'The money form of a balance. Only one of these subtypes (string, int, double, money) should be populated.',
    }),
  ),
  string: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The string form of a balance. Only one of these subtypes (string, int, double, money) should be populated.',
    }),
  ),
})

export type LoyaltyPointsBalance = Schema.Schema.Type<typeof LoyaltyPointsBalanceSchema>

export const LoyaltyPointsSchema = Schema.Struct({
  balance: Schema.optionalKey(
    LoyaltyPointsBalanceSchema.annotate({
      description:
        'The account holder\'s loyalty point balance, such as "500" or "$10.00". Recommended maximum length is 7 characters. This is a required field of `loyaltyPoints` and `secondaryLoyaltyPoints`.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The loyalty points label, such as "Points". Recommended maximum length is 9 characters.',
    }),
  ),
  localizedLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description: 'Translated strings for the label. Recommended maximum length is 9 characters.',
    }),
  ),
})

export type LoyaltyPoints = Schema.Schema.Type<typeof LoyaltyPointsSchema>

export const LoyaltyObjectSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The loyalty account identifier. Recommended maximum length is 20 characters.',
    }),
  ),
  accountName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The loyalty account holder name, such as "John Smith." Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  appLinkData: Schema.optionalKey(
    AppLinkDataSchema.annotate({ description: 'Optional information about the partner app link.' }),
  ),
  barcode: Schema.optionalKey(
    BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
  ),
  classId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
    }),
  ),
  classReference: Schema.optionalKey(
    LoyaltyClassSchema.annotate({
      description:
        'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
    }),
  ),
  disableExpirationNotification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
    }),
  ),
  groupingInfo: Schema.optionalKey(
    GroupingInfoSchema.annotate({
      description: 'Information that controls how passes are grouped together.',
    }),
  ),
  hasLinkedDevice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
    }),
  ),
  hasUsers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the object has users. This field is set by the platform.',
    }),
  ),
  heroImage: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: Schema.optionalKey(
    Schema.Array(ImageModuleDataSchema).annotate({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: Schema.optionalKey(
    InfoModuleDataSchema.annotate({ description: 'Deprecated. Use textModulesData instead.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyObject"`.',
    }),
  ),
  linkedOfferIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of offer objects linked to this loyalty card. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
    }),
  ),
  linksModuleData: Schema.optionalKey(
    LinksModuleDataSchema.annotate({
      description:
        'Links module data. If links module data is also defined on the class, both will be displayed.',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(LatLongPointSchema).annotate({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  loyaltyPoints: Schema.optionalKey(
    LoyaltyPointsSchema.annotate({
      description: 'The loyalty reward points label, balance, and type.',
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(MessageSchema).annotate({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  passConstraints: Schema.optionalKey(
    PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
  ),
  rotatingBarcode: Schema.optionalKey(
    RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
  ),
  secondaryLoyaltyPoints: Schema.optionalKey(
    LoyaltyPointsSchema.annotate({
      description:
        'The secondary loyalty reward points label, balance, and type. Shown in addition to the primary loyalty points.',
    }),
  ),
  smartTapRedemptionValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported. If this value is not set but the class level fields `enableSmartTap` and `redemptionIssuers` are set up correctly, the `barcode.value` or the `accountId` fields are used as fallback if present.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'active',
      'COMPLETED',
      'completed',
      'EXPIRED',
      'expired',
      'INACTIVE',
      'inactive',
    ]).annotate({
      description:
        'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
    }),
  ),
  textModulesData: Schema.optionalKey(
    Schema.Array(TextModuleDataSchema).annotate({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  validTimeInterval: Schema.optionalKey(
    TimeIntervalSchema.annotate({
      description:
        "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
})

export type LoyaltyObject = Schema.Schema.Type<typeof LoyaltyObjectSchema>

export const OfferClassSchema = Schema.Struct({
  allowMultipleUsersPerObject: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
    }),
  ),
  callbackOptions: Schema.optionalKey(
    CallbackOptionsSchema.annotate({
      description:
        'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
    }),
  ),
  classTemplateInfo: Schema.optionalKey(
    ClassTemplateInfoSchema.annotate({
      description:
        'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
    }),
  ),
  details: Schema.optionalKey(Schema.String.annotate({ description: 'The details of the offer.' })),
  enableSmartTap: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  finePrint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fine print or terms of the offer, such as "20% off any t-shirt at Adam\'s Apparel."',
    }),
  ),
  helpUri: Schema.optionalKey(
    UriSchema.annotate({
      description: 'The help link for the offer, such as `http://myownpersonaldomain.com/help`',
    }),
  ),
  heroImage: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
    }),
  ),
  hexBackgroundColor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    }),
  ),
  homepageUri: Schema.optionalKey(
    UriSchema.annotate({
      description:
        "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: Schema.optionalKey(
    Schema.Array(ImageModuleDataSchema).annotate({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: Schema.optionalKey(
    InfoModuleDataSchema.annotate({ description: 'Deprecated. Use textModulesData instead.' }),
  ),
  issuerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerClass"`.',
    }),
  ),
  linksModuleData: Schema.optionalKey(
    LinksModuleDataSchema.annotate({
      description:
        'Links module data. If links module data is also defined on the object, both will be displayed.',
    }),
  ),
  localizedDetails: Schema.optionalKey(
    LocalizedStringSchema.annotate({ description: 'Translated strings for the details.' }),
  ),
  localizedFinePrint: Schema.optionalKey(
    LocalizedStringSchema.annotate({ description: 'Translated strings for the fine_print.' }),
  ),
  localizedIssuerName: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  localizedProvider: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Translated strings for the provider. Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  localizedShortTitle: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Translated strings for the short title. Recommended maximum length is 20 characters.',
    }),
  ),
  localizedTitle: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Translated strings for the title. Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(LatLongPointSchema).annotate({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(MessageSchema).annotate({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
    Schema.Literals([
      'STATUS_UNSPECIFIED',
      'MULTIPLE_HOLDERS',
      'multipleHolders',
      'ONE_USER_ALL_DEVICES',
      'oneUserAllDevices',
      'ONE_USER_ONE_DEVICE',
      'oneUserOneDevice',
    ]).annotate({
      description:
        'Identifies whether multiple users and devices will save the same object referencing this class.',
    }),
  ),
  provider: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The offer provider (either the aggregator name or merchant name). Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  redemptionChannel: Schema.optionalKey(
    Schema.Literals([
      'REDEMPTION_CHANNEL_UNSPECIFIED',
      'INSTORE',
      'instore',
      'ONLINE',
      'online',
      'BOTH',
      'both',
      'TEMPORARY_PRICE_REDUCTION',
      'temporaryPriceReduction',
    ]).annotate({ description: 'Required. The redemption channels applicable to this offer.' }),
  ),
  redemptionIssuers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  review: Schema.optionalKey(
    ReviewSchema.annotate({
      description:
        'The review comments set by the platform when a class is marked `approved` or `rejected`.',
    }),
  ),
  reviewStatus: Schema.optionalKey(
    Schema.Literals([
      'REVIEW_STATUS_UNSPECIFIED',
      'UNDER_REVIEW',
      'underReview',
      'APPROVED',
      'approved',
      'REJECTED',
      'rejected',
      'DRAFT',
      'draft',
    ]).annotate({
      description:
        'Required. The status of the class. This field can be set to `draft` or The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
    }),
  ),
  securityAnimation: Schema.optionalKey(
    SecurityAnimationSchema.annotate({
      description:
        'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
    }),
  ),
  shortTitle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A shortened version of the title of the offer, such as "20% off," shown to users as a quick reference to the offer contents. Recommended maximum length is 20 characters.',
    }),
  ),
  textModulesData: Schema.optionalKey(
    Schema.Array(TextModuleDataSchema).annotate({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The title of the offer, such as "20% off any t-shirt." Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  titleImage: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'The title image of the offer. This image is displayed in both the details and list views of the app.',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
  viewUnlockRequirement: Schema.optionalKey(
    Schema.Literals([
      'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
      'UNLOCK_NOT_REQUIRED',
      'UNLOCK_REQUIRED_TO_VIEW',
    ]).annotate({ description: 'View Unlock Requirement options for the offer.' }),
  ),
  wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
})

export type OfferClass = Schema.Schema.Type<typeof OfferClassSchema>

export const OfferObjectSchema = Schema.Struct({
  appLinkData: Schema.optionalKey(
    AppLinkDataSchema.annotate({ description: 'Optional information about the partner app link.' }),
  ),
  barcode: Schema.optionalKey(
    BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
  ),
  classId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
    }),
  ),
  classReference: Schema.optionalKey(
    OfferClassSchema.annotate({
      description:
        'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
    }),
  ),
  disableExpirationNotification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
    }),
  ),
  groupingInfo: Schema.optionalKey(
    GroupingInfoSchema.annotate({
      description: 'Information that controls how passes are grouped together.',
    }),
  ),
  hasLinkedDevice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
    }),
  ),
  hasUsers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the object has users. This field is set by the platform.',
    }),
  ),
  heroImage: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: Schema.optionalKey(
    Schema.Array(ImageModuleDataSchema).annotate({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: Schema.optionalKey(
    InfoModuleDataSchema.annotate({ description: 'Deprecated. Use textModulesData instead.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerObject"`.',
    }),
  ),
  linksModuleData: Schema.optionalKey(
    LinksModuleDataSchema.annotate({
      description:
        'Links module data. If links module data is also defined on the class, both will be displayed.',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(LatLongPointSchema).annotate({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(MessageSchema).annotate({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  passConstraints: Schema.optionalKey(
    PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
  ),
  rotatingBarcode: Schema.optionalKey(
    RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
  ),
  smartTapRedemptionValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'active',
      'COMPLETED',
      'completed',
      'EXPIRED',
      'expired',
      'INACTIVE',
      'inactive',
    ]).annotate({
      description:
        'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
    }),
  ),
  textModulesData: Schema.optionalKey(
    Schema.Array(TextModuleDataSchema).annotate({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  validTimeInterval: Schema.optionalKey(
    TimeIntervalSchema.annotate({
      description:
        "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
})

export type OfferObject = Schema.Schema.Type<typeof OfferObjectSchema>

export const TransitClassSchema = Schema.Struct({
  activationOptions: Schema.optionalKey(
    ActivationOptionsSchema.annotate({
      description: 'Activation options for an activatable ticket.',
    }),
  ),
  allowMultipleUsersPerObject: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
    }),
  ),
  callbackOptions: Schema.optionalKey(
    CallbackOptionsSchema.annotate({
      description:
        'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
    }),
  ),
  classTemplateInfo: Schema.optionalKey(
    ClassTemplateInfoSchema.annotate({
      description:
        'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
    }),
  ),
  customCarriageLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the carriage value (`transitObject.ticketLeg.carriage`).',
    }),
  ),
  customCoachLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the coach value (`transitObject.ticketLeg.ticketSeat.coach`).',
    }),
  ),
  customConcessionCategoryLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the transit concession category value (`transitObject.concessionCategory`).',
    }),
  ),
  customConfirmationCodeLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the confirmation code value (`transitObject.purchaseDetails.confirmationCode`).',
    }),
  ),
  customDiscountMessageLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the transit discount message value (`transitObject.purchaseDetails.ticketCost.discountMessage`).',
    }),
  ),
  customFareClassLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the fare class value (`transitObject.ticketLeg.ticketSeat.fareClass`).',
    }),
  ),
  customFareNameLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the transit fare name value (`transitObject.ticketLeg.fareName`).',
    }),
  ),
  customOtherRestrictionsLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the other restrictions value (`transitObject.ticketRestrictions.otherRestrictions`).',
    }),
  ),
  customPlatformLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the boarding platform value (`transitObject.ticketLeg.platform`).',
    }),
  ),
  customPurchaseFaceValueLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the purchase face value (`transitObject.purchaseDetails.ticketCost.faceValue`).',
    }),
  ),
  customPurchasePriceLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the purchase price value (`transitObject.purchaseDetails.ticketCost.purchasePrice`).',
    }),
  ),
  customPurchaseReceiptNumberLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the purchase receipt number value (`transitObject.purchaseDetails.purchaseReceiptNumber`).',
    }),
  ),
  customRouteRestrictionsDetailsLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the route restrictions details value (`transitObject.ticketRestrictions.routeRestrictionsDetails`).',
    }),
  ),
  customRouteRestrictionsLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the route restrictions value (`transitObject.ticketRestrictions.routeRestrictions`).',
    }),
  ),
  customSeatLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the seat location value (`transitObject.ticketLeg.ticketSeat.seat`).',
    }),
  ),
  customTicketNumberLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the ticket number value (`transitObject.ticketNumber`).',
    }),
  ),
  customTimeRestrictionsLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the time restrictions details value (`transitObject.ticketRestrictions.timeRestrictions`).',
    }),
  ),
  customTransitTerminusNameLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the transit terminus name value (`transitObject.ticketLeg.transitTerminusName`).',
    }),
  ),
  customZoneLabel: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom label to use for the boarding zone value (`transitObject.ticketLeg.zone`).',
    }),
  ),
  enableSingleLegItinerary: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Controls the display of the single-leg itinerary for this class. By default, an itinerary will only display for multi-leg trips.',
    }),
  ),
  enableSmartTap: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  heroImage: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
    }),
  ),
  hexBackgroundColor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    }),
  ),
  homepageUri: Schema.optionalKey(
    UriSchema.annotate({
      description:
        "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: Schema.optionalKey(
    Schema.Array(ImageModuleDataSchema).annotate({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: Schema.optionalKey(
    InfoModuleDataSchema.annotate({ description: 'Deprecated. Use textModulesData instead.' }),
  ),
  issuerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  languageOverride: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If this field is present, transit tickets served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
    }),
  ),
  linksModuleData: Schema.optionalKey(
    LinksModuleDataSchema.annotate({
      description:
        'Links module data. If links module data is also defined on the object, both will be displayed.',
    }),
  ),
  localizedIssuerName: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(LatLongPointSchema).annotate({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  logo: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'Required. The logo image of the ticket. This image is displayed in the card detail view of the app.',
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(MessageSchema).annotate({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  multipleDevicesAndHoldersAllowedStatus: Schema.optionalKey(
    Schema.Literals([
      'STATUS_UNSPECIFIED',
      'MULTIPLE_HOLDERS',
      'multipleHolders',
      'ONE_USER_ALL_DEVICES',
      'oneUserAllDevices',
      'ONE_USER_ONE_DEVICE',
      'oneUserOneDevice',
    ]).annotate({
      description:
        'Identifies whether multiple users and devices will save the same object referencing this class.',
    }),
  ),
  redemptionIssuers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    }),
  ),
  review: Schema.optionalKey(
    ReviewSchema.annotate({
      description:
        'The review comments set by the platform when a class is marked `approved` or `rejected`.',
    }),
  ),
  reviewStatus: Schema.optionalKey(
    Schema.Literals([
      'REVIEW_STATUS_UNSPECIFIED',
      'UNDER_REVIEW',
      'underReview',
      'APPROVED',
      'approved',
      'REJECTED',
      'rejected',
      'DRAFT',
      'draft',
    ]).annotate({
      description:
        'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
    }),
  ),
  securityAnimation: Schema.optionalKey(
    SecurityAnimationSchema.annotate({
      description:
        'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
    }),
  ),
  textModulesData: Schema.optionalKey(
    Schema.Array(TextModuleDataSchema).annotate({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  transitOperatorName: Schema.optionalKey(
    LocalizedStringSchema.annotate({ description: 'The name of the transit operator.' }),
  ),
  transitType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Required. The type of transit this class represents, such as "bus".',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
  viewUnlockRequirement: Schema.optionalKey(
    Schema.Literals([
      'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
      'UNLOCK_NOT_REQUIRED',
      'UNLOCK_REQUIRED_TO_VIEW',
    ]).annotate({ description: 'View Unlock Requirement options for the transit ticket.' }),
  ),
  watermark: Schema.optionalKey(
    ImageSchema.annotate({ description: "Watermark image to display on the user's device." }),
  ),
  wordMark: Schema.optionalKey(ImageSchema.annotate({ description: 'Deprecated.' })),
})

export type TransitClass = Schema.Schema.Type<typeof TransitClassSchema>

export const TicketCostSchema = Schema.Struct({
  discountMessage: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description: 'A message describing any kind of discount that was applied.',
    }),
  ),
  faceValue: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The face value of the ticket.' }),
  ),
  purchasePrice: Schema.optionalKey(
    MoneySchema.annotate({
      description: 'The actual purchase price of the ticket, after tax and/or discounts.',
    }),
  ),
})

export type TicketCost = Schema.Schema.Type<typeof TicketCostSchema>

export const PurchaseDetailsSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the account used to purchase the ticket.' }),
  ),
  confirmationCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The confirmation code for the purchase. This may be the same for multiple different tickets and is used to group tickets together.',
    }),
  ),
  purchaseDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The purchase date/time of the ticket. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. Without offset information, some rich features may not be available.',
    }),
  ),
  purchaseReceiptNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Receipt number/identifier for tracking the ticket purchase via the body that sold the ticket.',
    }),
  ),
  ticketCost: Schema.optionalKey(
    TicketCostSchema.annotate({ description: 'The cost of the ticket.' }),
  ),
})

export type PurchaseDetails = Schema.Schema.Type<typeof PurchaseDetailsSchema>

export const TicketSeatSchema = Schema.Struct({
  coach: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier of the train car or coach in which the ticketed seat is located. Eg. "10"',
    }),
  ),
  customFareClass: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custome fare class to be used if no `fareClass` applies. Both `fareClass` and `customFareClass` may not be set.',
    }),
  ),
  fareClass: Schema.optionalKey(
    Schema.Literals([
      'FARE_CLASS_UNSPECIFIED',
      'ECONOMY',
      'economy',
      'FIRST',
      'first',
      'BUSINESS',
      'business',
    ]).annotate({ description: 'The fare class of the ticketed seat.' }),
  ),
  seat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier of where the ticketed seat is located. Eg. "42". If there is no specific identifier, use `seatAssigment` instead.',
    }),
  ),
  seatAssignment: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'The passenger\'s seat assignment. Eg. "no specific seat". To be used when there is no specific identifier to use in `seat`.',
    }),
  ),
})

export type TicketSeat = Schema.Schema.Type<typeof TicketSeatSchema>

export const TicketLegSchema = Schema.Struct({
  arrivalDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date/time of arrival. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the destination station. For example, if the event occurs at the 20th hour of June 5th, 2018 at the destination station, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the destination station is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
    }),
  ),
  carriage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The train or ship name/number that the passsenger needs to board.',
    }),
  ),
  departureDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date/time of departure. This is required if there is no validity time interval set on the transit object. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the origin station. For example, if the departure occurs at the 20th hour of June 5th, 2018 at the origin station, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the origin station is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
    }),
  ),
  destinationName: Schema.optionalKey(
    LocalizedStringSchema.annotate({ description: 'The destination name.' }),
  ),
  destinationStationCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The destination station code.' }),
  ),
  fareName: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Short description/name of the fare for this leg of travel. Eg "Anytime Single Use".',
    }),
  ),
  originName: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'The name of the origin station. This is required if `desinationName` is present or if `originStationCode` is not present.',
    }),
  ),
  originStationCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The origin station code. This is required if `destinationStationCode` is present or if `originName` is not present.',
    }),
  ),
  platform: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The platform or gate where the passenger can board the carriage.',
    }),
  ),
  ticketSeat: Schema.optionalKey(
    TicketSeatSchema.annotate({
      description:
        'The reserved seat for the passenger(s). If more than one seat is to be specified then use the `ticketSeats` field instead. Both `ticketSeat` and `ticketSeats` may not be set.',
    }),
  ),
  ticketSeats: Schema.optionalKey(
    Schema.Array(TicketSeatSchema).annotate({
      description:
        'The reserved seat for the passenger(s). If only one seat is to be specified then use the `ticketSeat` field instead. Both `ticketSeat` and `ticketSeats` may not be set.',
    }),
  ),
  transitOperatorName: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description: 'The name of the transit operator that is operating this leg of a trip.',
    }),
  ),
  transitTerminusName: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description: 'Terminus station or destination of the train/bus/etc.',
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The zone of boarding within the platform.' }),
  ),
})

export type TicketLeg = Schema.Schema.Type<typeof TicketLegSchema>

export const TicketRestrictionsSchema = Schema.Struct({
  otherRestrictions: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description: 'Extra restrictions that don\'t fall under the "route" or "time" categories.',
    }),
  ),
  routeRestrictions: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'Restrictions about routes that may be taken. For example, this may be the string "Reserved CrossCountry trains only".',
    }),
  ),
  routeRestrictionsDetails: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description: 'More details about the above `routeRestrictions`.',
    }),
  ),
  timeRestrictions: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description: 'Restrictions about times this ticket may be used.',
    }),
  ),
})

export type TicketRestrictions = Schema.Schema.Type<typeof TicketRestrictionsSchema>

export const TransitObjectSchema = Schema.Struct({
  activationStatus: Schema.optionalKey(
    ActivationStatusSchema.annotate({
      description:
        'The activation status for the object. Required if the class has `activationOptions` set.',
    }),
  ),
  appLinkData: Schema.optionalKey(
    AppLinkDataSchema.annotate({ description: 'Optional information about the partner app link.' }),
  ),
  barcode: Schema.optionalKey(
    BarcodeSchema.annotate({ description: 'The barcode type and value.' }),
  ),
  classId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
    }),
  ),
  classReference: Schema.optionalKey(
    TransitClassSchema.annotate({
      description:
        'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
    }),
  ),
  concessionCategory: Schema.optionalKey(
    Schema.Literals([
      'CONCESSION_CATEGORY_UNSPECIFIED',
      'ADULT',
      'adult',
      'CHILD',
      'child',
      'SENIOR',
      'senior',
    ]).annotate({ description: 'The concession category for the ticket.' }),
  ),
  customConcessionCategory: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom concession category to use when `concessionCategory` does not provide the right option. Both `concessionCategory` and `customConcessionCategory` may not be set.',
    }),
  ),
  customTicketStatus: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        'A custom status to use for the ticket status value when `ticketStatus` does not provide the right option. Both `ticketStatus` and `customTicketStatus` may not be set.',
    }),
  ),
  deviceContext: Schema.optionalKey(
    DeviceContextSchema.annotate({ description: 'Device context associated with the object.' }),
  ),
  disableExpirationNotification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
    }),
  ),
  groupingInfo: Schema.optionalKey(
    GroupingInfoSchema.annotate({
      description: 'Information that controls how passes are grouped together.',
    }),
  ),
  hasLinkedDevice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
    }),
  ),
  hasUsers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the object has users. This field is set by the platform.',
    }),
  ),
  heroImage: Schema.optionalKey(
    ImageSchema.annotate({
      description:
        'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
    }),
  ),
  hexBackgroundColor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    }),
  ),
  imageModulesData: Schema.optionalKey(
    Schema.Array(ImageModuleDataSchema).annotate({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    }),
  ),
  infoModuleData: Schema.optionalKey(
    InfoModuleDataSchema.annotate({ description: 'Deprecated. Use textModulesData instead.' }),
  ),
  linksModuleData: Schema.optionalKey(
    LinksModuleDataSchema.annotate({
      description:
        'Links module data. If links module data is also defined on the class, both will be displayed.',
    }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(LatLongPointSchema).annotate({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(MessageSchema).annotate({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    }),
  ),
  passConstraints: Schema.optionalKey(
    PassConstraintsSchema.annotate({ description: 'Pass constraints for the object.' }),
  ),
  passengerNames: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name(s) of the passengers the ticket is assigned to. The above `passengerType` field is meant to give Google context on this field.',
    }),
  ),
  passengerType: Schema.optionalKey(
    Schema.Literals([
      'PASSENGER_TYPE_UNSPECIFIED',
      'SINGLE_PASSENGER',
      'singlePassenger',
      'MULTIPLE_PASSENGERS',
      'multiplePassengers',
    ]).annotate({ description: 'The number of passengers.' }),
  ),
  purchaseDetails: Schema.optionalKey(
    PurchaseDetailsSchema.annotate({ description: 'Purchase details for this ticket.' }),
  ),
  rotatingBarcode: Schema.optionalKey(
    RotatingBarcodeSchema.annotate({ description: 'The rotating barcode type and value.' }),
  ),
  smartTapRedemptionValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'active',
      'COMPLETED',
      'completed',
      'EXPIRED',
      'expired',
      'INACTIVE',
      'inactive',
    ]).annotate({
      description:
        'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
    }),
  ),
  textModulesData: Schema.optionalKey(
    Schema.Array(TextModuleDataSchema).annotate({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    }),
  ),
  ticketLeg: Schema.optionalKey(
    TicketLegSchema.annotate({
      description:
        'A single ticket leg contains departure and arrival information along with boarding and seating information. If more than one leg is to be specified then use the `ticketLegs` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
    }),
  ),
  ticketLegs: Schema.optionalKey(
    Schema.Array(TicketLegSchema).annotate({
      description:
        'Each ticket may contain one or more legs. Each leg contains departure and arrival information along with boarding and seating information. If only one leg is to be specified then use the `ticketLeg` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
    }),
  ),
  ticketNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The number of the ticket. This is a unique identifier for the ticket in the transit operator's system.",
    }),
  ),
  ticketRestrictions: Schema.optionalKey(
    TicketRestrictionsSchema.annotate({
      description:
        'Information about what kind of restrictions there are on using this ticket. For example, which days of the week it must be used, or which routes are allowed to be taken.',
    }),
  ),
  ticketStatus: Schema.optionalKey(
    Schema.Literals([
      'TICKET_STATUS_UNSPECIFIED',
      'USED',
      'used',
      'REFUNDED',
      'refunded',
      'EXCHANGED',
      'exchanged',
    ]).annotate({
      description:
        'The status of the ticket. For states which affect display, use the `state` field instead.',
    }),
  ),
  tripId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This id is used to group tickets together if the user has saved multiple tickets for the same trip.',
    }),
  ),
  tripType: Schema.optionalKey(
    Schema.Literals([
      'TRIP_TYPE_UNSPECIFIED',
      'ROUND_TRIP',
      'roundTrip',
      'ONE_WAY',
      'oneWay',
    ]).annotate({
      description:
        'Required. The type of trip this transit object represents. Used to determine the pass title and/or which symbol to use between the origin and destination.',
    }),
  ),
  validTimeInterval: Schema.optionalKey(
    TimeIntervalSchema.annotate({
      description:
        "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated' })),
})

export type TransitObject = Schema.Schema.Type<typeof TransitObjectSchema>

export const ResourcesSchema = Schema.Struct({
  eventTicketClasses: Schema.optionalKey(Schema.Array(EventTicketClassSchema)),
  eventTicketObjects: Schema.optionalKey(Schema.Array(EventTicketObjectSchema)),
  flightClasses: Schema.optionalKey(Schema.Array(FlightClassSchema)),
  flightObjects: Schema.optionalKey(Schema.Array(FlightObjectSchema)),
  giftCardClasses: Schema.optionalKey(Schema.Array(GiftCardClassSchema)),
  giftCardObjects: Schema.optionalKey(Schema.Array(GiftCardObjectSchema)),
  loyaltyClasses: Schema.optionalKey(Schema.Array(LoyaltyClassSchema)),
  loyaltyObjects: Schema.optionalKey(Schema.Array(LoyaltyObjectSchema)),
  offerClasses: Schema.optionalKey(Schema.Array(OfferClassSchema)),
  offerObjects: Schema.optionalKey(Schema.Array(OfferObjectSchema)),
  transitClasses: Schema.optionalKey(Schema.Array(TransitClassSchema)),
  transitObjects: Schema.optionalKey(Schema.Array(TransitObjectSchema)),
})

export type Resources = Schema.Schema.Type<typeof ResourcesSchema>

export const JwtInsertResponseSchema = Schema.Struct({
  resources: Schema.optionalKey(
    ResourcesSchema.annotate({
      description:
        'Data that corresponds to the ids of the provided classes and objects in the JWT. resources will only include the non-empty arrays (i.e. if the JWT only includes eventTicketObjects, then that is the only field that will be present in resources).',
    }),
  ),
  saveUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URI that, when opened, will allow the end user to save the object(s) identified in the JWT to their Google account.',
    }),
  ),
})

export type JwtInsertResponse = Schema.Schema.Type<typeof JwtInsertResponseSchema>

export const JwtResourceSchema = Schema.Struct({
  jwt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing a JWT of the format described at https://developers.google.com/pay/passes/reference/s2w-reference#google-pay-api-for-passes-jwt',
    }),
  ),
})

export type JwtResource = Schema.Schema.Type<typeof JwtResourceSchema>

export const LoyaltyClassAddMessageResponseSchema = Schema.Struct({
  resource: Schema.optionalKey(
    LoyaltyClassSchema.annotate({ description: 'The updated LoyaltyClass resource.' }),
  ),
})

export type LoyaltyClassAddMessageResponse = Schema.Schema.Type<
  typeof LoyaltyClassAddMessageResponseSchema
>

export const LoyaltyClassListResponseSchema = Schema.Struct({
  pagination: Schema.optionalKey(
    PaginationSchema.annotate({ description: 'Pagination of the response.' }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(LoyaltyClassSchema).annotate({
      description: 'Resources corresponding to the list request.',
    }),
  ),
})

export type LoyaltyClassListResponse = Schema.Schema.Type<typeof LoyaltyClassListResponseSchema>

export const LoyaltyObjectAddMessageResponseSchema = Schema.Struct({
  resource: Schema.optionalKey(
    LoyaltyObjectSchema.annotate({ description: 'The updated LoyaltyObject resource.' }),
  ),
})

export type LoyaltyObjectAddMessageResponse = Schema.Schema.Type<
  typeof LoyaltyObjectAddMessageResponseSchema
>

export const LoyaltyObjectListResponseSchema = Schema.Struct({
  pagination: Schema.optionalKey(
    PaginationSchema.annotate({ description: 'Pagination of the response.' }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(LoyaltyObjectSchema).annotate({
      description: 'Resources corresponding to the list request.',
    }),
  ),
})

export type LoyaltyObjectListResponse = Schema.Schema.Type<typeof LoyaltyObjectListResponseSchema>

export const MediaSchema = Schema.Struct({
  algorithm: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated, use one of explicit hash type fields instead. Algorithm used for calculating the hash. As of 2011/01/21, "MD5" is the only possible value for this field. New values may be added at any time.',
    }),
  ),
  bigstoreObjectRef: Schema.optionalKey(
    Schema.String.annotate({ description: 'Use object_id instead.' }),
  ),
  blobRef: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
    }),
  ),
  blobstore2Info: Schema.optionalKey(
    Blobstore2InfoSchema.annotate({
      description:
        'Blobstore v2 info, set if reference_type is BLOBSTORE_REF and it refers to a v2 blob.',
    }),
  ),
  compositeMedia: Schema.optionalKey(
    Schema.Array(CompositeMediaSchema).annotate({
      description:
        'A composite media composed of one or more media objects, set if reference_type is COMPOSITE_MEDIA. The media length field must be set to the sum of the lengths of all composite media objects. Note: All composite media must have length specified.',
    }),
  ),
  contentType: Schema.optionalKey(Schema.String.annotate({ description: 'MIME type of the data' })),
  contentTypeInfo: Schema.optionalKey(
    ContentTypeInfoSchema.annotate({
      description: 'Extended content type information provided for Scotty uploads.',
    }),
  ),
  cosmoBinaryReference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
    }),
  ),
  crc32cHash: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'For Scotty Uploads: Scotty-provided hashes for uploads For Scotty Downloads: (WARNING: DO NOT USE WITHOUT PERMISSION FROM THE SCOTTY TEAM.) A Hash provided by the agent to be used to verify the data being downloaded. Currently only supported for inline payloads. Further, only crc32c_hash is currently supported.',
    }),
  ),
  diffChecksumsResponse: Schema.optionalKey(
    DiffChecksumsResponseSchema.annotate({
      description: 'Set if reference_type is DIFF_CHECKSUMS_RESPONSE.',
    }),
  ),
  diffDownloadResponse: Schema.optionalKey(
    DiffDownloadResponseSchema.annotate({
      description: 'Set if reference_type is DIFF_DOWNLOAD_RESPONSE.',
    }),
  ),
  diffUploadRequest: Schema.optionalKey(
    DiffUploadRequestSchema.annotate({
      description: 'Set if reference_type is DIFF_UPLOAD_REQUEST.',
    }),
  ),
  diffUploadResponse: Schema.optionalKey(
    DiffUploadResponseSchema.annotate({
      description: 'Set if reference_type is DIFF_UPLOAD_RESPONSE.',
    }),
  ),
  diffVersionResponse: Schema.optionalKey(
    DiffVersionResponseSchema.annotate({
      description: 'Set if reference_type is DIFF_VERSION_RESPONSE.',
    }),
  ),
  downloadParameters: Schema.optionalKey(
    DownloadParametersSchema.annotate({ description: 'Parameters for a media download.' }),
  ),
  filename: Schema.optionalKey(Schema.String.annotate({ description: 'Original file name' })),
  hash: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated, use one of explicit hash type fields instead. These two hash related fields will only be populated on Scotty based media uploads and will contain the content of the hash group in the NotificationRequest: http://cs/#google3/uploader/service/proto/upload_listener.proto&q=class:Hash Hex encoded hash value of the uploaded media.',
    }),
  ),
  hashVerified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "For Scotty uploads only. If a user sends a hash code and the backend has requested that Scotty verify the upload against the client hash, Scotty will perform the check on behalf of the backend and will reject it if the hashes don't match. This is set to true if Scotty performed this verification.",
    }),
  ),
  inline: Schema.optionalKey(
    Schema.String.annotate({ description: 'Media data, set if reference_type is INLINE' }),
  ),
  isPotentialRetry: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '|is_potential_retry| is set false only when Scotty is certain that it has not sent the request before. When a client resumes an upload, this field must be set true in agent calls, because Scotty cannot be certain that it has never sent the request before due to potential failure in the session state persistence.',
    }),
  ),
  length: Schema.optionalKey(Schema.String.annotate({ description: 'Size of the data, in bytes' })),
  md5Hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'Scotty-provided MD5 hash for an upload.' }),
  ),
  mediaId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Media id to forward to the operation GetMedia. Can be set if reference_type is GET_MEDIA.',
    }),
  ),
  objectId: Schema.optionalKey(
    ObjectIdSchema.annotate({
      description: 'Reference to a TI Blob, set if reference_type is BIGSTORE_REF.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path to the data, set if reference_type is PATH' }),
  ),
  referenceType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Describes what the field reference contains.' }),
  ),
  sha1Hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'Scotty-provided SHA1 hash for an upload.' }),
  ),
  sha256Hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'Scotty-provided SHA256 hash for an upload.' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time at which the media data was last updated, in milliseconds since UNIX epoch',
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique fingerprint/version id for the media data' }),
  ),
}).annotate({
  description: 'A reference to data stored on the filesystem, on GFS or in blobstore.',
})

export type Media = Schema.Schema.Type<typeof MediaSchema>

export const MediaRequestInfoSchema = Schema.Struct({
  currentBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of current bytes uploaded or downloaded.' }),
  ),
  customData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Data to be copied to backend requests. Custom data is returned to Scotty in the agent_state field, which Scotty will then provide in subsequent upload notifications.',
    }),
  ),
  diffObjectVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Set if the http request info is diff encoded. The value of this field is the version number of the base revision. This is corresponding to Apiary's mediaDiffObjectVersion (//depot/google3/java/com/google/api/server/media/variable/DiffObjectVersionVariable.java). See go/esf-scotty-diff-upload for more information.",
    }),
  ),
  finalStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The existence of the final_status field indicates that this is the last call to the agent for this request_id. http://google3/uploader/agent/scotty_agent.proto?l=737&rcl=347601929',
    }),
  ),
  notificationType: Schema.optionalKey(
    Schema.Literals(['START', 'PROGRESS', 'END', 'RESPONSE_SENT', 'ERROR']).annotate({
      description: 'The type of notification received from Scotty.',
    }),
  ),
  requestId: Schema.optionalKey(Schema.String.annotate({ description: 'The Scotty request ID.' })),
  totalBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'The total size of the file.' }),
  ),
  totalBytesIsEstimated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the total bytes field contains an estimated data.',
    }),
  ),
}).annotate({
  description: 'Extra information added to operations that support Scotty media requests.',
})

export type MediaRequestInfo = Schema.Schema.Type<typeof MediaRequestInfoSchema>

export const ModifyLinkedOfferObjectsSchema = Schema.Struct({
  addLinkedOfferObjectIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The linked offer object ids to add to the object.',
    }),
  ),
  removeLinkedOfferObjectIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The linked offer object ids to remove from the object.',
    }),
  ),
})

export type ModifyLinkedOfferObjects = Schema.Schema.Type<typeof ModifyLinkedOfferObjectsSchema>

export const ModifyLinkedOfferObjectsRequestSchema = Schema.Struct({
  linkedOfferObjectIds: Schema.optionalKey(
    ModifyLinkedOfferObjectsSchema.annotate({
      description: 'The linked offer object ids to add or remove from the object.',
    }),
  ),
})

export type ModifyLinkedOfferObjectsRequest = Schema.Schema.Type<
  typeof ModifyLinkedOfferObjectsRequestSchema
>

export const OfferClassAddMessageResponseSchema = Schema.Struct({
  resource: Schema.optionalKey(
    OfferClassSchema.annotate({ description: 'The updated OfferClass resource.' }),
  ),
})

export type OfferClassAddMessageResponse = Schema.Schema.Type<
  typeof OfferClassAddMessageResponseSchema
>

export const OfferClassListResponseSchema = Schema.Struct({
  pagination: Schema.optionalKey(
    PaginationSchema.annotate({ description: 'Pagination of the response.' }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(OfferClassSchema).annotate({
      description: 'Resources corresponding to the list request.',
    }),
  ),
})

export type OfferClassListResponse = Schema.Schema.Type<typeof OfferClassListResponseSchema>

export const OfferObjectAddMessageResponseSchema = Schema.Struct({
  resource: Schema.optionalKey(
    OfferObjectSchema.annotate({ description: 'The updated OfferObject resource.' }),
  ),
})

export type OfferObjectAddMessageResponse = Schema.Schema.Type<
  typeof OfferObjectAddMessageResponseSchema
>

export const OfferObjectListResponseSchema = Schema.Struct({
  pagination: Schema.optionalKey(
    PaginationSchema.annotate({ description: 'Pagination of the response.' }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(OfferObjectSchema).annotate({
      description: 'Resources corresponding to the list request.',
    }),
  ),
})

export type OfferObjectListResponse = Schema.Schema.Type<typeof OfferObjectListResponseSchema>

export const PermissionSchema = Schema.Struct({
  emailAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email address of the user, group, or service account to which this permission refers to.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.Literals([
      'ROLE_UNSPECIFIED',
      'OWNER',
      'owner',
      'READER',
      'reader',
      'WRITER',
      'writer',
    ]).annotate({ description: 'The role granted by this permission.' }),
  ),
})

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

export const PermissionsSchema = Schema.Struct({
  issuerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the issuer the list of permissions refer to.' }),
  ),
  permissions: Schema.optionalKey(
    Schema.Array(PermissionSchema).annotate({
      description: 'The complete list of permissions for the issuer account.',
    }),
  ),
})

export type Permissions = Schema.Schema.Type<typeof PermissionsSchema>

export const PrivateTextSchema = Schema.Struct({
  body: Schema.optionalKey(
    LocalizedStringSchema.annotate({ description: 'Translated strings for the body.' }),
  ),
  header: Schema.optionalKey(
    LocalizedStringSchema.annotate({ description: 'Translated strings for the header.' }),
  ),
}).annotate({
  description:
    'Private data for TextModule. This data will be rendered as a TextModule for a pass.',
})

export type PrivateText = Schema.Schema.Type<typeof PrivateTextSchema>

export const PrivateUriSchema = Schema.Struct({
  description: Schema.optionalKey(
    LocalizedStringSchema.annotate({
      description:
        "The URI's title appearing in the app as text and its translated strings. Recommended maximum is 20 characters to ensure the full string is displayed on smaller screens.",
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The location of a web page, image, or other resource. URIs in the `LinksModuleData` can have different prefixes indicating the type of URI (a link to a web page, a link to a map, a telephone number, or an email address).',
    }),
  ),
}).annotate({
  description:
    'Private data for LinkModule. This data will be rendered as the LinkModule for a pass.',
})

export type PrivateUri = Schema.Schema.Type<typeof PrivateUriSchema>

export const SmartTapSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier for a smart tap. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is the Smart Tap id. The Smart Tap id is a Base64 encoded string which represents the id which was generated by the Google Pay app.',
    }),
  ),
  infos: Schema.optionalKey(
    Schema.Array(IssuerToUserInfoSchema).annotate({
      description: 'Communication from merchant to user.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#smartTap"`.',
    }),
  ),
  merchantId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Smart Tap merchant ID of who engaged in the Smart Tap interaction.',
    }),
  ),
})

export type SmartTap = Schema.Schema.Type<typeof SmartTapSchema>

export const TransitClassAddMessageResponseSchema = Schema.Struct({
  resource: Schema.optionalKey(
    TransitClassSchema.annotate({ description: 'The updated TransitClass resource.' }),
  ),
})

export type TransitClassAddMessageResponse = Schema.Schema.Type<
  typeof TransitClassAddMessageResponseSchema
>

export const TransitClassListResponseSchema = Schema.Struct({
  pagination: Schema.optionalKey(
    PaginationSchema.annotate({ description: 'Pagination of the response.' }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(TransitClassSchema).annotate({
      description: 'Resources corresponding to the list request.',
    }),
  ),
})

export type TransitClassListResponse = Schema.Schema.Type<typeof TransitClassListResponseSchema>

export const TransitObjectAddMessageResponseSchema = Schema.Struct({
  resource: Schema.optionalKey(
    TransitObjectSchema.annotate({ description: 'The updated TransitObject resource.' }),
  ),
})

export type TransitObjectAddMessageResponse = Schema.Schema.Type<
  typeof TransitObjectAddMessageResponseSchema
>

export const TransitObjectListResponseSchema = Schema.Struct({
  pagination: Schema.optionalKey(
    PaginationSchema.annotate({ description: 'Pagination of the response.' }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(TransitObjectSchema).annotate({
      description: 'Resources corresponding to the list request.',
    }),
  ),
})

export type TransitObjectListResponse = Schema.Schema.Type<typeof TransitObjectListResponseSchema>

export const UploadPrivateDataRequestSchema = Schema.Struct({
  issuerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the issuer sending the data.' }),
  ),
  text: Schema.optionalKey(
    PrivateTextSchema.annotate({ description: 'Private text data of the user.' }),
  ),
  uri: Schema.optionalKey(PrivateUriSchema.annotate({ description: 'Private URIs of the user.' })),
}).annotate({ description: 'Request for sending user private Text or URI by the Issuer.' })

export type UploadPrivateDataRequest = Schema.Schema.Type<typeof UploadPrivateDataRequestSchema>

export const UploadPrivateDataResponseSchema = Schema.Struct({
  privateContentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A 64-bit content id for the private data that was uploaded by the Issuer.',
    }),
  ),
}).annotate({ description: 'Response for uploading user private data (text or URIs)' })

export type UploadPrivateDataResponse = Schema.Schema.Type<typeof UploadPrivateDataResponseSchema>

export const UploadPrivateImageRequestSchema = Schema.Struct({
  blob: Schema.optionalKey(
    MediaSchema.annotate({
      description: 'A reference to the image payload that was uploaded by Scotty.',
    }),
  ),
  mediaRequestInfo: Schema.optionalKey(
    MediaRequestInfoSchema.annotate({ description: 'Extra information about the uploaded media.' }),
  ),
}).annotate({
  description: "Request to upload user's private images by Issuers to be used in passes.",
})

export type UploadPrivateImageRequest = Schema.Schema.Type<typeof UploadPrivateImageRequestSchema>

export const UploadPrivateImageResponseSchema = Schema.Struct({
  privateContentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A 64-bit content id for the image that was uploaded by the Issuer.',
    }),
  ),
}).annotate({ description: 'Response for uploading the private image' })

export type UploadPrivateImageResponse = Schema.Schema.Type<typeof UploadPrivateImageResponseSchema>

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
      scopes: {
        'https://www.googleapis.com/auth/wallet_object.issuer':
          'Private Service: https://www.googleapis.com/auth/wallet_object.issuer',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/wallet_object.issuer':
          'Private Service: https://www.googleapis.com/auth/wallet_object.issuer',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getWalletobjectsV1EventTicketClassHandler = defineHandler({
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
      issuerId: Schema.optionalKey(Schema.String),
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
          .check(Schema.isInt()),
      ),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventTicketClassListResponseSchema),
})

export const postWalletobjectsV1EventTicketClassHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(EventTicketClassSchema),
  response: Schema.toStandardSchemaV1(EventTicketClassSchema),
})

export const getWalletobjectsV1EventTicketClassResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(EventTicketClassSchema),
})

export const putWalletobjectsV1EventTicketClassResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(EventTicketClassSchema),
  response: Schema.toStandardSchemaV1(EventTicketClassSchema),
})

export const patchWalletobjectsV1EventTicketClassResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(EventTicketClassSchema),
  response: Schema.toStandardSchemaV1(EventTicketClassSchema),
})

export const postWalletobjectsV1EventTicketClassResourceIdAddMessageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(AddMessageRequestSchema),
  response: Schema.toStandardSchemaV1(EventTicketClassAddMessageResponseSchema),
})

export const getWalletobjectsV1EventTicketObjectHandler = defineHandler({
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
      classId: Schema.optionalKey(Schema.String),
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
          .check(Schema.isInt()),
      ),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventTicketObjectListResponseSchema),
})

export const postWalletobjectsV1EventTicketObjectHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(EventTicketObjectSchema),
  response: Schema.toStandardSchemaV1(EventTicketObjectSchema),
})

export const getWalletobjectsV1EventTicketObjectResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(EventTicketObjectSchema),
})

export const putWalletobjectsV1EventTicketObjectResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(EventTicketObjectSchema),
  response: Schema.toStandardSchemaV1(EventTicketObjectSchema),
})

export const patchWalletobjectsV1EventTicketObjectResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(EventTicketObjectSchema),
  response: Schema.toStandardSchemaV1(EventTicketObjectSchema),
})

export const postWalletobjectsV1EventTicketObjectResourceIdAddMessageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(AddMessageRequestSchema),
  response: Schema.toStandardSchemaV1(EventTicketObjectAddMessageResponseSchema),
})

export const postWalletobjectsV1EventTicketObjectResourceIdModifyLinkedOfferObjectsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
    json: Schema.toStandardSchemaV1(ModifyLinkedOfferObjectsRequestSchema),
    response: Schema.toStandardSchemaV1(EventTicketObjectSchema),
  })

export const getWalletobjectsV1FlightClassHandler = defineHandler({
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
      issuerId: Schema.optionalKey(Schema.String),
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
          .check(Schema.isInt()),
      ),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FlightClassListResponseSchema),
})

export const postWalletobjectsV1FlightClassHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(FlightClassSchema),
  response: Schema.toStandardSchemaV1(FlightClassSchema),
})

export const getWalletobjectsV1FlightClassResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(FlightClassSchema),
})

export const putWalletobjectsV1FlightClassResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(FlightClassSchema),
  response: Schema.toStandardSchemaV1(FlightClassSchema),
})

export const patchWalletobjectsV1FlightClassResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(FlightClassSchema),
  response: Schema.toStandardSchemaV1(FlightClassSchema),
})

export const postWalletobjectsV1FlightClassResourceIdAddMessageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(AddMessageRequestSchema),
  response: Schema.toStandardSchemaV1(FlightClassAddMessageResponseSchema),
})

export const getWalletobjectsV1FlightObjectHandler = defineHandler({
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
      classId: Schema.optionalKey(Schema.String),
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
          .check(Schema.isInt()),
      ),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FlightObjectListResponseSchema),
})

export const postWalletobjectsV1FlightObjectHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(FlightObjectSchema),
  response: Schema.toStandardSchemaV1(FlightObjectSchema),
})

export const getWalletobjectsV1FlightObjectResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(FlightObjectSchema),
})

export const putWalletobjectsV1FlightObjectResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(FlightObjectSchema),
  response: Schema.toStandardSchemaV1(FlightObjectSchema),
})

export const patchWalletobjectsV1FlightObjectResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(FlightObjectSchema),
  response: Schema.toStandardSchemaV1(FlightObjectSchema),
})

export const postWalletobjectsV1FlightObjectResourceIdAddMessageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(AddMessageRequestSchema),
  response: Schema.toStandardSchemaV1(FlightObjectAddMessageResponseSchema),
})

export const getWalletobjectsV1GenericClassHandler = defineHandler({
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
      issuerId: Schema.optionalKey(Schema.String),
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
          .check(Schema.isInt()),
      ),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GenericClassListResponseSchema),
})

export const postWalletobjectsV1GenericClassHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GenericClassSchema),
  response: Schema.toStandardSchemaV1(GenericClassSchema),
})

export const getWalletobjectsV1GenericClassResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(GenericClassSchema),
})

export const putWalletobjectsV1GenericClassResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GenericClassSchema),
  response: Schema.toStandardSchemaV1(GenericClassSchema),
})

export const patchWalletobjectsV1GenericClassResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GenericClassSchema),
  response: Schema.toStandardSchemaV1(GenericClassSchema),
})

export const getWalletobjectsV1GenericObjectHandler = defineHandler({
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
      classId: Schema.optionalKey(Schema.String),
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
          .check(Schema.isInt()),
      ),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GenericObjectListResponseSchema),
})

export const postWalletobjectsV1GenericObjectHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GenericObjectSchema),
  response: Schema.toStandardSchemaV1(GenericObjectSchema),
})

export const getWalletobjectsV1GenericObjectResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(GenericObjectSchema),
})

export const putWalletobjectsV1GenericObjectResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GenericObjectSchema),
  response: Schema.toStandardSchemaV1(GenericObjectSchema),
})

export const patchWalletobjectsV1GenericObjectResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GenericObjectSchema),
  response: Schema.toStandardSchemaV1(GenericObjectSchema),
})

export const getWalletobjectsV1GiftCardClassHandler = defineHandler({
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
      issuerId: Schema.optionalKey(Schema.String),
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
          .check(Schema.isInt()),
      ),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GiftCardClassListResponseSchema),
})

export const postWalletobjectsV1GiftCardClassHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GiftCardClassSchema),
  response: Schema.toStandardSchemaV1(GiftCardClassSchema),
})

export const getWalletobjectsV1GiftCardClassResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(GiftCardClassSchema),
})

export const putWalletobjectsV1GiftCardClassResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GiftCardClassSchema),
  response: Schema.toStandardSchemaV1(GiftCardClassSchema),
})

export const patchWalletobjectsV1GiftCardClassResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GiftCardClassSchema),
  response: Schema.toStandardSchemaV1(GiftCardClassSchema),
})

export const postWalletobjectsV1GiftCardClassResourceIdAddMessageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(AddMessageRequestSchema),
  response: Schema.toStandardSchemaV1(GiftCardClassAddMessageResponseSchema),
})

export const getWalletobjectsV1GiftCardObjectHandler = defineHandler({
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
      classId: Schema.optionalKey(Schema.String),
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
          .check(Schema.isInt()),
      ),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GiftCardObjectListResponseSchema),
})

export const postWalletobjectsV1GiftCardObjectHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(GiftCardObjectSchema),
  response: Schema.toStandardSchemaV1(GiftCardObjectSchema),
})

export const getWalletobjectsV1GiftCardObjectResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(GiftCardObjectSchema),
})

export const putWalletobjectsV1GiftCardObjectResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GiftCardObjectSchema),
  response: Schema.toStandardSchemaV1(GiftCardObjectSchema),
})

export const patchWalletobjectsV1GiftCardObjectResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(GiftCardObjectSchema),
  response: Schema.toStandardSchemaV1(GiftCardObjectSchema),
})

export const postWalletobjectsV1GiftCardObjectResourceIdAddMessageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(AddMessageRequestSchema),
  response: Schema.toStandardSchemaV1(GiftCardObjectAddMessageResponseSchema),
})

export const getWalletobjectsV1IssuerHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(IssuerListResponseSchema),
})

export const postWalletobjectsV1IssuerHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(IssuerSchema),
  response: Schema.toStandardSchemaV1(IssuerSchema),
})

export const getWalletobjectsV1IssuerResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(IssuerSchema),
})

export const putWalletobjectsV1IssuerResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(IssuerSchema),
  response: Schema.toStandardSchemaV1(IssuerSchema),
})

export const patchWalletobjectsV1IssuerResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(IssuerSchema),
  response: Schema.toStandardSchemaV1(IssuerSchema),
})

export const postWalletobjectsV1JwtHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(JwtResourceSchema),
  response: Schema.toStandardSchemaV1(JwtInsertResponseSchema),
})

export const getWalletobjectsV1LoyaltyClassHandler = defineHandler({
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
      issuerId: Schema.optionalKey(Schema.String),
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
          .check(Schema.isInt()),
      ),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LoyaltyClassListResponseSchema),
})

export const postWalletobjectsV1LoyaltyClassHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(LoyaltyClassSchema),
  response: Schema.toStandardSchemaV1(LoyaltyClassSchema),
})

export const getWalletobjectsV1LoyaltyClassResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(LoyaltyClassSchema),
})

export const putWalletobjectsV1LoyaltyClassResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(LoyaltyClassSchema),
  response: Schema.toStandardSchemaV1(LoyaltyClassSchema),
})

export const patchWalletobjectsV1LoyaltyClassResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(LoyaltyClassSchema),
  response: Schema.toStandardSchemaV1(LoyaltyClassSchema),
})

export const postWalletobjectsV1LoyaltyClassResourceIdAddMessageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(AddMessageRequestSchema),
  response: Schema.toStandardSchemaV1(LoyaltyClassAddMessageResponseSchema),
})

export const getWalletobjectsV1LoyaltyObjectHandler = defineHandler({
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
      classId: Schema.optionalKey(Schema.String),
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
          .check(Schema.isInt()),
      ),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LoyaltyObjectListResponseSchema),
})

export const postWalletobjectsV1LoyaltyObjectHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(LoyaltyObjectSchema),
  response: Schema.toStandardSchemaV1(LoyaltyObjectSchema),
})

export const getWalletobjectsV1LoyaltyObjectResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(LoyaltyObjectSchema),
})

export const putWalletobjectsV1LoyaltyObjectResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(LoyaltyObjectSchema),
  response: Schema.toStandardSchemaV1(LoyaltyObjectSchema),
})

export const patchWalletobjectsV1LoyaltyObjectResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(LoyaltyObjectSchema),
  response: Schema.toStandardSchemaV1(LoyaltyObjectSchema),
})

export const postWalletobjectsV1LoyaltyObjectResourceIdAddMessageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(AddMessageRequestSchema),
  response: Schema.toStandardSchemaV1(LoyaltyObjectAddMessageResponseSchema),
})

export const postWalletobjectsV1LoyaltyObjectResourceIdModifyLinkedOfferObjectsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
    json: Schema.toStandardSchemaV1(ModifyLinkedOfferObjectsRequestSchema),
    response: Schema.toStandardSchemaV1(LoyaltyObjectSchema),
  })

export const getWalletobjectsV1OfferClassHandler = defineHandler({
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
      issuerId: Schema.optionalKey(Schema.String),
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
          .check(Schema.isInt()),
      ),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OfferClassListResponseSchema),
})

export const postWalletobjectsV1OfferClassHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(OfferClassSchema),
  response: Schema.toStandardSchemaV1(OfferClassSchema),
})

export const getWalletobjectsV1OfferClassResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(OfferClassSchema),
})

export const putWalletobjectsV1OfferClassResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(OfferClassSchema),
  response: Schema.toStandardSchemaV1(OfferClassSchema),
})

export const patchWalletobjectsV1OfferClassResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(OfferClassSchema),
  response: Schema.toStandardSchemaV1(OfferClassSchema),
})

export const postWalletobjectsV1OfferClassResourceIdAddMessageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(AddMessageRequestSchema),
  response: Schema.toStandardSchemaV1(OfferClassAddMessageResponseSchema),
})

export const getWalletobjectsV1OfferObjectHandler = defineHandler({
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
      classId: Schema.optionalKey(Schema.String),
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
          .check(Schema.isInt()),
      ),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OfferObjectListResponseSchema),
})

export const postWalletobjectsV1OfferObjectHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(OfferObjectSchema),
  response: Schema.toStandardSchemaV1(OfferObjectSchema),
})

export const getWalletobjectsV1OfferObjectResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(OfferObjectSchema),
})

export const putWalletobjectsV1OfferObjectResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(OfferObjectSchema),
  response: Schema.toStandardSchemaV1(OfferObjectSchema),
})

export const patchWalletobjectsV1OfferObjectResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(OfferObjectSchema),
  response: Schema.toStandardSchemaV1(OfferObjectSchema),
})

export const postWalletobjectsV1OfferObjectResourceIdAddMessageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(AddMessageRequestSchema),
  response: Schema.toStandardSchemaV1(OfferObjectAddMessageResponseSchema),
})

export const getWalletobjectsV1PermissionsResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(PermissionsSchema),
})

export const putWalletobjectsV1PermissionsResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(PermissionsSchema),
  response: Schema.toStandardSchemaV1(PermissionsSchema),
})

export const postWalletobjectsV1PrivateContentUploadPrivateDataHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(UploadPrivateDataRequestSchema),
  response: Schema.toStandardSchemaV1(UploadPrivateDataResponseSchema),
})

export const postWalletobjectsV1PrivateContentIssuerIdUploadPrivateImageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ issuerId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(UploadPrivateImageResponseSchema),
})

export const postWalletobjectsV1SmartTapHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(SmartTapSchema),
  response: Schema.toStandardSchemaV1(SmartTapSchema),
})

export const getWalletobjectsV1TransitClassHandler = defineHandler({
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
      issuerId: Schema.optionalKey(Schema.String),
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
          .check(Schema.isInt()),
      ),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TransitClassListResponseSchema),
})

export const postWalletobjectsV1TransitClassHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(TransitClassSchema),
  response: Schema.toStandardSchemaV1(TransitClassSchema),
})

export const getWalletobjectsV1TransitClassResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(TransitClassSchema),
})

export const putWalletobjectsV1TransitClassResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(TransitClassSchema),
  response: Schema.toStandardSchemaV1(TransitClassSchema),
})

export const patchWalletobjectsV1TransitClassResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(TransitClassSchema),
  response: Schema.toStandardSchemaV1(TransitClassSchema),
})

export const postWalletobjectsV1TransitClassResourceIdAddMessageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(AddMessageRequestSchema),
  response: Schema.toStandardSchemaV1(TransitClassAddMessageResponseSchema),
})

export const getWalletobjectsV1TransitObjectHandler = defineHandler({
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
      classId: Schema.optionalKey(Schema.String),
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
          .check(Schema.isInt()),
      ),
      token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TransitObjectListResponseSchema),
})

export const postWalletobjectsV1TransitObjectHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(TransitObjectSchema),
  response: Schema.toStandardSchemaV1(TransitObjectSchema),
})

export const getWalletobjectsV1TransitObjectResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  response: Schema.toStandardSchemaV1(TransitObjectSchema),
})

export const putWalletobjectsV1TransitObjectResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(TransitObjectSchema),
  response: Schema.toStandardSchemaV1(TransitObjectSchema),
})

export const patchWalletobjectsV1TransitObjectResourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(TransitObjectSchema),
  response: Schema.toStandardSchemaV1(TransitObjectSchema),
})

export const postWalletobjectsV1TransitObjectResourceIdAddMessageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })),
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
  json: Schema.toStandardSchemaV1(AddMessageRequestSchema),
  response: Schema.toStandardSchemaV1(TransitObjectAddMessageResponseSchema),
})
