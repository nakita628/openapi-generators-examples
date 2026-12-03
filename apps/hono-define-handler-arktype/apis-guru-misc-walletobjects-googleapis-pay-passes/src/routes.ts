import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ActivationOptionsSchema = type({
  'activationUrl?': type('string').describe(
    'HTTPS URL that supports REST semantics. Would be used for requesting activation from partners for given valuable, triggered by the users.',
  ),
  'allowReactivation?': type('boolean').describe(
    'Flag to allow users to make activation call from different device. This allows client to render the activation button enabled even if the activationStatus is ACTIVATED but the requested device is different than the current device.',
  ),
}).describe('ActivationOptions for the class')

export type ActivationOptions = typeof ActivationOptionsSchema.infer

export const ActivationStatusSchema = type({
  'state?': "'UNKNOWN_STATE' | 'NOT_ACTIVATED' | 'not_activated' | 'ACTIVATED' | 'activated'",
}).describe(
  'The activation status of the object. This field includes activation status if valuable supports activation.',
)

export type ActivationStatus = typeof ActivationStatusSchema.infer

export const DateTimeSchema = type({
  'date?': type('string').describe(
    "An ISO 8601 extended format date/time. Offset may or may not be required (refer to the parent field's documentation). Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the date/time is intended for a physical location in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. Providing an offset makes this an absolute instant in time around the world. The date/time will be adjusted based on the user's time zone. For example, a time of `2018-06-19T18:30:00-04:00` will be 18:30:00 for a user in New York and 15:30:00 for a user in Los Angeles. Omitting the offset makes this a local date/time, representing several instants in time around the world. The date/time will always be in the user's current time zone. For example, a time of `2018-06-19T18:30:00` will be 18:30:00 for a user in New York and also 18:30:00 for a user in Los Angeles. This is useful when the same local date/time should apply to many physical locations across several time zones.",
  ),
})

export type DateTime = typeof DateTimeSchema.infer

export const TimeIntervalSchema = type({
  'end?': DateTimeSchema.describe(
    'End time of the interval. Offset is not required. If an offset is provided and `start` time is set, `start` must also include an offset.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#timeInterval"`.',
  ),
  'start?': DateTimeSchema.describe(
    'Start time of the interval. Offset is not required. If an offset is provided and `end` time is set, `end` must also include an offset.',
  ),
})

export type TimeInterval = typeof TimeIntervalSchema.infer

export const TranslatedStringSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#translatedString"`.',
  ),
  'language?': type('string').describe(
    'Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
  ),
  'value?': type('string').describe('The UTF-8 encoded translated string.'),
})

export type TranslatedString = typeof TranslatedStringSchema.infer

export const LocalizedStringSchema = type({
  'defaultValue?': TranslatedStringSchema.describe(
    'Contains the string to be displayed if no appropriate translation is available.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#localizedString"`.',
  ),
  'translatedValues?': type(TranslatedStringSchema)
    .array()
    .describe('Contains the translations for the string.'),
})

export type LocalizedString = typeof LocalizedStringSchema.infer

export const MessageSchema = type({
  'body?': type('string').describe('The message body.'),
  'displayInterval?': TimeIntervalSchema.describe(
    'The period of time that the message will be displayed to users. You can define both a `startTime` and `endTime` for each message. A message is displayed immediately after a Wallet Object is inserted unless a `startTime` is set. The message will appear in a list of messages indefinitely if `endTime` is not provided.',
  ),
  'header?': type('string').describe('The message header.'),
  'id?': type('string').describe(
    'The ID associated with a message. This field is here to enable ease of management of messages. Notice ID values could possibly duplicate across multiple messages in the same class/instance, and care must be taken to select a reasonable ID for each message.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#walletObjectMessage"`.',
  ),
  'localizedBody?': LocalizedStringSchema.describe('Translated strings for the message body.'),
  'localizedHeader?': LocalizedStringSchema.describe('Translated strings for the message header.'),
  'messageType?': type(
    "'MESSAGE_TYPE_UNSPECIFIED' | 'TEXT' | 'text' | 'EXPIRATION_NOTIFICATION' | 'expirationNotification'",
  ).describe('The type of the message. Currently, this can only be set for offers.'),
}).describe('A message that will be displayed with a Valuable')

export type Message = typeof MessageSchema.infer

export const AddMessageRequestSchema = type({ 'message?': MessageSchema }).describe(
  'Resource used when the AddMessage endpoints are called.',
)

export type AddMessageRequest = typeof AddMessageRequestSchema.infer

export const AirportInfoSchema = type({
  'airportIataCode?': type('string').describe(
    'Three character IATA airport code. This is a required field for `origin` and `destination`. Eg: "SFO"',
  ),
  'airportNameOverride?': LocalizedStringSchema.describe(
    'Optional field that overrides the airport city name defined by IATA. By default, Google takes the `airportIataCode` provided and maps it to the official airport city name defined by IATA. Official IATA airport city names can be found at IATA airport city names website. For example, for the airport IATA code "LTN", IATA website tells us that the corresponding airport city is "London". If this field is not populated, Google would display "London". However, populating this field with a custom name (eg: "London Luton") would override it.',
  ),
  'gate?': type('string').describe('A name of the gate. Eg: "B59" or "59"'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#airportInfo"`.',
  ),
  'terminal?': type('string').describe('Terminal name. Eg: "INTL" or "I"'),
})

export type AirportInfo = typeof AirportInfoSchema.infer

export const ImageUriSchema = type({
  'description?': type('string').describe(
    'Additional information about the image, which is unused and retained only for backward compatibility.',
  ),
  'localizedDescription?': LocalizedStringSchema.describe(
    'Translated strings for the description, which are unused and retained only for backward compatibility.',
  ),
  'uri?': type('string').describe('The location of the image. URIs must have a scheme.'),
})

export type ImageUri = typeof ImageUriSchema.infer

export const ImageSchema = type({
  'contentDescription?': LocalizedStringSchema.describe(
    'Description of the image used for accessibility.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#image"`.',
  ),
  'sourceUri?': ImageUriSchema.describe('The URI for the image.'),
}).describe('Wrapping type for Google hosted images. Next ID: 7')

export type Image = typeof ImageSchema.infer

export const UriSchema = type({
  'description?': type('string').describe(
    "The URI's title appearing in the app as text. Recommended maximum is 20 characters to ensure full string is displayed on smaller screens. Note that in some contexts this text is not used, such as when `description` is part of an image.",
  ),
  'id?': type('string').describe(
    'The ID associated with a uri. This field is here to enable ease of management of uris.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#uri"`.',
  ),
  'localizedDescription?': LocalizedStringSchema.describe(
    'Translated strings for the description. Recommended maximum is 20 characters to ensure full string is displayed on smaller screens.',
  ),
  'uri?': type('string').describe(
    'The location of a web page, image, or other resource. URIs in the `LinksModuleData` module can have different prefixes indicating the type of URI (a link to a web page, a link to a map, a telephone number, or an email address). URIs must have a scheme.',
  ),
})

export type Uri = typeof UriSchema.infer

export const AppLinkDataAppLinkInfoAppTargetSchema = type({ 'targetUri?': UriSchema })

export type AppLinkDataAppLinkInfoAppTarget = typeof AppLinkDataAppLinkInfoAppTargetSchema.infer

export const AppLinkDataAppLinkInfoSchema = type({
  'appLogoImage?': ImageSchema.describe('Optional image to be displayed in the App Link Module'),
  'appTarget?': AppLinkDataAppLinkInfoAppTargetSchema.describe(
    'Url to follow when opening the App Link Module on clients. It will be used by partners to open their webpage or deeplink into their app.',
  ),
  'description?': LocalizedStringSchema.describe(
    'String to be displayed in the description of the App Link Module Required',
  ),
  'title?': LocalizedStringSchema.describe(
    'String to be displayed in the title of the App Link Module Required',
  ),
})

export type AppLinkDataAppLinkInfo = typeof AppLinkDataAppLinkInfoSchema.infer

export const AppLinkDataSchema = type({
  'androidAppLinkInfo?': AppLinkDataAppLinkInfoSchema.describe(
    'Optional information about the partner app link. If included, the app link link module will be rendered on the valuable details on the android client.',
  ),
  'iosAppLinkInfo?': AppLinkDataAppLinkInfoSchema.describe(
    'Optional information about the partner app link. If included, the app link link module will be rendered on the valuable details on the ios client.',
  ),
  'webAppLinkInfo?': AppLinkDataAppLinkInfoSchema.describe(
    'Optional information about the partner app link. If included, the app link link module will be rendered on the valuable details on the web client.',
  ),
})

export type AppLinkData = typeof AppLinkDataSchema.infer

export const AuthenticationKeySchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
  ),
  'publicKeyPem?': type('string').describe(
    'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
  ),
})

export type AuthenticationKey = typeof AuthenticationKeySchema.infer

export const BarcodeSchema = type({
  'alternateText?': type('string').describe(
    'An optional text that will override the default text that shows under the barcode. This field is intended for a human readable equivalent of the barcode value, used when the barcode cannot be scanned.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#barcode"`.',
  ),
  'renderEncoding?': type("'RENDER_ENCODING_UNSPECIFIED' | 'UTF_8'").describe(
    'The render encoding for the barcode. When specified, barcode is rendered in the given encoding. Otherwise best known encoding is chosen by Google.',
  ),
  'showCodeText?': LocalizedStringSchema.describe(
    'Optional text that will be shown when the barcode is hidden behind a click action. This happens in cases where a pass has Smart Tap enabled. If not specified, a default is chosen by Google.',
  ),
  'type?': type
    .enumerated(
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
    )
    .describe('The type of barcode.'),
  'value?': type('string').describe('The value encoded in the barcode.'),
})

export type Barcode = typeof BarcodeSchema.infer

export const FieldReferenceSchema = type({
  'dateFormat?': type(
    "'DATE_FORMAT_UNSPECIFIED' | 'DATE_TIME' | 'dateTime' | 'DATE_ONLY' | 'dateOnly' | 'TIME_ONLY' | 'timeOnly' | 'DATE_TIME_YEAR' | 'dateTimeYear' | 'DATE_YEAR' | 'dateYear' | 'YEAR_MONTH' | 'YEAR_MONTH_DAY'",
  ).describe(
    'Only valid if the `fieldPath` references a date field. Chooses how the date field will be formatted and displayed in the UI.',
  ),
  'fieldPath?': type('string').describe(
    'Path to the field being referenced, prefixed with "object" or "class" and separated with dots. For example, it may be the string "object.purchaseDetails.purchasePrice".',
  ),
}).describe('Reference definition to use with field overrides.')

export type FieldReference = typeof FieldReferenceSchema.infer

export const FieldSelectorSchema = type({
  'fields?': type(FieldReferenceSchema)
    .array()
    .describe(
      'If more than one reference is supplied, then the first one that references a non-empty field will be displayed.',
    ),
}).describe('Custom field selector to use with field overrides.')

export type FieldSelector = typeof FieldSelectorSchema.infer

export const BarcodeSectionDetailSchema = type({
  'fieldSelector?': FieldSelectorSchema.describe(
    'A reference to an existing text-based or image field to display.',
  ),
})

export type BarcodeSectionDetail = typeof BarcodeSectionDetailSchema.infer

export const Blobstore2InfoSchema = type({
  'blobGeneration?': type('string').describe('The blob generation id.'),
  'blobId?': type('string').describe('The blob id, e.g., /blobstore/prod/playground/scotty'),
  'downloadReadHandle?': type('string').describe(
    'Read handle passed from Bigstore -> Scotty for a GCS download. This is a signed, serialized blobstore2.ReadHandle proto which must never be set outside of Bigstore, and is not applicable to non-GCS media downloads.',
  ),
  'readToken?': type('string').describe(
    'The blob read token. Needed to read blobs that have not been replicated. Might not be available until the final call.',
  ),
  'uploadMetadataContainer?': type('string').describe(
    'Metadata passed from Blobstore -> Scotty for a new GCS upload. This is a signed, serialized blobstore2.BlobMetadataContainer proto which must never be consumed outside of Bigstore, and is not applicable to non-GCS media uploads.',
  ),
}).describe('Information to read/write to blobstore2.')

export type Blobstore2Info = typeof Blobstore2InfoSchema.infer

export const BoardingAndSeatingInfoSchema = type({
  'boardingDoor?': type(
    "'BOARDING_DOOR_UNSPECIFIED' | 'FRONT' | 'front' | 'BACK' | 'back'",
  ).describe(
    'Set this field only if this flight boards through more than one door or bridge and you want to explicitly print the door location on the boarding pass. Most airlines route their passengers to the right door or bridge by refering to doors/bridges by the `seatClass`. In those cases `boardingDoor` should not be set.',
  ),
  'boardingGroup?': type('string').describe(
    'The value of boarding group (or zone) this passenger shall board with. eg: "B" The label for this value will be determined by the `boardingPolicy` field in the `flightClass` referenced by this object.',
  ),
  'boardingPosition?': type('string').describe('The value of boarding position. eg: "76"'),
  'boardingPrivilegeImage?': ImageSchema.describe(
    'A small image shown above the boarding barcode. Airlines can use it to communicate any special boarding privileges. In the event the security program logo is also set, this image might be rendered alongside the logo for that security program.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#boardingAndSeatingInfo"`.',
  ),
  'seatAssignment?': LocalizedStringSchema.describe(
    'The passenger\'s seat assignment. To be used when there is no specific identifier to use in `seatNumber`. eg: "assigned at gate"',
  ),
  'seatClass?': type('string').describe(
    'The value of the seat class. eg: "Economy" or "Economy Plus"',
  ),
  'seatNumber?': type('string').describe(
    'The value of passenger seat. If there is no specific identifier, use `seatAssignment` instead. eg: "25A"',
  ),
  'sequenceNumber?': type('string').describe(
    'The sequence number on the boarding pass. This usually matches the sequence in which the passengers checked in. Airline might use the number for manual boarding and bag tags. eg: "49"',
  ),
})

export type BoardingAndSeatingInfo = typeof BoardingAndSeatingInfoSchema.infer

export const BoardingAndSeatingPolicySchema = type({
  'boardingPolicy?': type(
    "'BOARDING_POLICY_UNSPECIFIED' | 'ZONE_BASED' | 'zoneBased' | 'GROUP_BASED' | 'groupBased' | 'BOARDING_POLICY_OTHER' | 'boardingPolicyOther'",
  ).describe(
    'Indicates the policy the airline uses for boarding. If unset, Google will default to `zoneBased`.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#boardingAndSeatingPolicy"`.',
  ),
  'seatClassPolicy?': type(
    "'SEAT_CLASS_POLICY_UNSPECIFIED' | 'CABIN_BASED' | 'cabinBased' | 'CLASS_BASED' | 'classBased' | 'TIER_BASED' | 'tierBased' | 'SEAT_CLASS_POLICY_OTHER' | 'seatClassPolicyOther'",
  ).describe(
    'Seating policy which dictates how we display the seat class. If unset, Google will default to `cabinBased`.',
  ),
})

export type BoardingAndSeatingPolicy = typeof BoardingAndSeatingPolicySchema.infer

export const CallbackOptionsSchema = type({
  'updateRequestUrl?': type('string').describe(
    'URL for the merchant endpoint that would be called to request updates. The URL should be hosted on HTTPS and robots.txt should allow the URL path to be accessible by UserAgent:Google-Valuables. Deprecated.',
  ),
  'url?': type('string').describe(
    'The HTTPS url configured by the merchant. The URL should be hosted on HTTPS and robots.txt should allow the URL path to be accessible by UserAgent:Google-Valuables.',
  ),
})

export type CallbackOptions = typeof CallbackOptionsSchema.infer

export const CardBarcodeSectionDetailsSchema = type({
  'firstBottomDetail?': BarcodeSectionDetailSchema.describe(
    'Optional information to display below the barcode.',
  ),
  'firstTopDetail?': BarcodeSectionDetailSchema.describe(
    'Optional information to display above the barcode. If `secondTopDetail` is defined, this will be displayed to the start side of this detail section.',
  ),
  'secondTopDetail?': BarcodeSectionDetailSchema.describe(
    'Optional second piece of information to display above the barcode. If `firstTopDetail` is defined, this will be displayed to the end side of this detail section.',
  ),
})

export type CardBarcodeSectionDetails = typeof CardBarcodeSectionDetailsSchema.infer

export const TemplateItemSchema = type({
  'firstValue?': FieldSelectorSchema.describe(
    'A reference to a field to display. If both `firstValue` and `secondValue` are populated, they will both appear as one item with a slash between them. For example, values A and B would be shown as "A / B".',
  ),
  'predefinedItem?': type(
    "'PREDEFINED_ITEM_UNSPECIFIED' | 'FREQUENT_FLYER_PROGRAM_NAME_AND_NUMBER' | 'frequentFlyerProgramNameAndNumber' | 'FLIGHT_NUMBER_AND_OPERATING_FLIGHT_NUMBER' | 'flightNumberAndOperatingFlightNumber'",
  ).describe(
    'A predefined item to display. Only one of `firstValue` or `predefinedItem` may be set.',
  ),
  'secondValue?': FieldSelectorSchema.describe(
    'A reference to a field to display. This may only be populated if the `firstValue` field is populated.',
  ),
})

export type TemplateItem = typeof TemplateItemSchema.infer

export const CardRowOneItemSchema = type({
  'item?': TemplateItemSchema.describe(
    'The item to be displayed in the row. This item will be automatically centered.',
  ),
})

export type CardRowOneItem = typeof CardRowOneItemSchema.infer

export const CardRowThreeItemsSchema = type({
  'endItem?': TemplateItemSchema.describe(
    'The item to be displayed at the end of the row. This item will be aligned to the right.',
  ),
  'middleItem?': TemplateItemSchema.describe(
    'The item to be displayed in the middle of the row. This item will be centered between the start and end items.',
  ),
  'startItem?': TemplateItemSchema.describe(
    'The item to be displayed at the start of the row. This item will be aligned to the left.',
  ),
})

export type CardRowThreeItems = typeof CardRowThreeItemsSchema.infer

export const CardRowTwoItemsSchema = type({
  'endItem?': TemplateItemSchema.describe(
    'The item to be displayed at the end of the row. This item will be aligned to the right.',
  ),
  'startItem?': TemplateItemSchema.describe(
    'The item to be displayed at the start of the row. This item will be aligned to the left.',
  ),
})

export type CardRowTwoItems = typeof CardRowTwoItemsSchema.infer

export const CardRowTemplateInfoSchema = type({
  'oneItem?': CardRowOneItemSchema.describe(
    'Template for a row containing one item. Exactly one of "one_item", "two_items", "three_items" must be set.',
  ),
  'threeItems?': CardRowThreeItemsSchema.describe(
    'Template for a row containing three items. Exactly one of "one_item", "two_items", "three_items" must be set.',
  ),
  'twoItems?': CardRowTwoItemsSchema.describe(
    'Template for a row containing two items. Exactly one of "one_item", "two_items", "three_items" must be set.',
  ),
})

export type CardRowTemplateInfo = typeof CardRowTemplateInfoSchema.infer

export const CardTemplateOverrideSchema = type({
  'cardRowTemplateInfos?': type(CardRowTemplateInfoSchema)
    .array()
    .describe(
      'Template information for rows in the card view. At most three rows are allowed to be specified.',
    ),
})

export type CardTemplateOverride = typeof CardTemplateOverrideSchema.infer

export const DetailsItemInfoSchema = type({
  'item?': TemplateItemSchema.describe('The item to be displayed in the details list.'),
})

export type DetailsItemInfo = typeof DetailsItemInfoSchema.infer

export const DetailsTemplateOverrideSchema = type({
  'detailsItemInfos?': type(DetailsItemInfoSchema)
    .array()
    .describe('Information for the "nth" item displayed in the details list.'),
})

export type DetailsTemplateOverride = typeof DetailsTemplateOverrideSchema.infer

export const FirstRowOptionSchema = type({
  'fieldOption?': FieldSelectorSchema.describe(
    'A reference to the field to be displayed in the first row.',
  ),
  'transitOption?':
    "'TRANSIT_OPTION_UNSPECIFIED' | 'ORIGIN_AND_DESTINATION_NAMES' | 'originAndDestinationNames' | 'ORIGIN_AND_DESTINATION_CODES' | 'originAndDestinationCodes' | 'ORIGIN_NAME' | 'originName'",
})

export type FirstRowOption = typeof FirstRowOptionSchema.infer

export const ListTemplateOverrideSchema = type({
  'firstRowOption?': FirstRowOptionSchema.describe(
    'Specifies from a predefined set of options or from a reference to the field what will be displayed in the first row.',
  ),
  'secondRowOption?': FieldSelectorSchema.describe(
    'A reference to the field to be displayed in the second row. This option is only displayed if there are not multiple user objects in a group. If there is a group, the second row will always display a field shared by all objects.',
  ),
  'thirdRowOption?': FieldSelectorSchema.describe(
    'A reference to the field to be displayed in the third row. This option is only displayed if there are not multiple user objects in a group. If there is a group, the third row will always display the number of objects in the group. Eg: "3 passes"',
  ),
})

export type ListTemplateOverride = typeof ListTemplateOverrideSchema.infer

export const ClassTemplateInfoSchema = type({
  'cardBarcodeSectionDetails?': CardBarcodeSectionDetailsSchema.describe(
    'Specifies extra information to be displayed above and below the barcode.',
  ),
  'cardTemplateOverride?': CardTemplateOverrideSchema.describe('Override for the card view.'),
  'detailsTemplateOverride?': DetailsTemplateOverrideSchema.describe(
    'Override for the details view (beneath the card view).',
  ),
  'listTemplateOverride?': ListTemplateOverrideSchema.describe(
    'Override for the passes list view.',
  ),
})

export type ClassTemplateInfo = typeof ClassTemplateInfoSchema.infer

export const ObjectIdSchema = type({
  'bucketName?': type('string').describe('The name of the bucket to which this object belongs.'),
  'generation?': type('string').describe(
    'Generation of the object. Generations are monotonically increasing across writes, allowing them to be be compared to determine which generation is newer. If this is omitted in a request, then you are requesting the live object. See http://go/bigstore-versions',
  ),
  'objectName?': type('string').describe('The name of the object.'),
}).describe(
  'This is a copy of the tech.blob.ObjectId proto, which could not be used directly here due to transitive closure issues with JavaScript support; see http://b/8801763.',
)

export type ObjectId = typeof ObjectIdSchema.infer

export const CompositeMediaSchema = type({
  'blobRef?': type('string').describe(
    'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
  ),
  'blobstore2Info?': Blobstore2InfoSchema.describe(
    'Blobstore v2 info, set if reference_type is BLOBSTORE_REF and it refers to a v2 blob.',
  ),
  'cosmoBinaryReference?': type('string').describe(
    "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
  ),
  'crc32cHash?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'crc32.c hash for the payload.',
  ),
  'inline?': type('string').describe('Media data, set if reference_type is INLINE'),
  'length?': type('string').describe('Size of the data, in bytes'),
  'md5Hash?': type('string').describe('MD5 hash for the payload.'),
  'objectId?': ObjectIdSchema.describe(
    'Reference to a TI Blob, set if reference_type is BIGSTORE_REF.',
  ),
  'path?': type('string').describe('Path to the data, set if reference_type is PATH'),
  'referenceType?': type(
    "'PATH' | 'BLOB_REF' | 'INLINE' | 'BIGSTORE_REF' | 'COSMO_BINARY_REFERENCE'",
  ).describe('Describes what the field reference contains.'),
  'sha1Hash?': type('string').describe('SHA-1 hash for the payload.'),
}).describe(
  'A sequence of media data references representing composite data. Introduced to support Bigstore composite objects. For details, visit http://go/bigstore-composites.',
)

export type CompositeMedia = typeof CompositeMediaSchema.infer

export const ContentTypeInfoSchema = type({
  'bestGuess?': type('string').describe(
    "Scotty's best guess of what the content type of the file is.",
  ),
  'fromBytes?': type('string').describe(
    'The content type of the file derived by looking at specific bytes (i.e. "magic bytes") of the actual file.',
  ),
  'fromFileName?': type('string').describe(
    'The content type of the file derived from the file extension of the original file name used by the client.',
  ),
  'fromHeader?': type('string').describe(
    'The content type of the file as specified in the request headers, multipart headers, or RUPIO start request.',
  ),
  'fromUrlPath?': type('string').describe(
    'The content type of the file derived from the file extension of the URL path. The URL path is assumed to represent a file name (which is typically only true for agents that are providing a REST API).',
  ),
}).describe(
  "Detailed Content-Type information from Scotty. The Content-Type of the media will typically be filled in by the header or Scotty's best_guess, but this extended information provides the backend with more information so that it can make a better decision if needed. This is only used on media upload requests from Scotty.",
)

export type ContentTypeInfo = typeof ContentTypeInfoSchema.infer

export const DeviceContextSchema = type({
  'deviceToken?': type('string').describe(
    "If set, redemption information will only be returned to the given device upon activation of the object. This should not be used as a stable identifier to trace a user's device. It can change across different passes for the same device or even across different activations for the same device. When setting this, callers must also set has_linked_device on the object being activated.",
  ),
}).describe('Device context associated with the object.')

export type DeviceContext = typeof DeviceContextSchema.infer

export const DiffChecksumsResponseSchema = type({
  'checksumsLocation?': CompositeMediaSchema.describe(
    'Exactly one of these fields must be populated. If checksums_location is filled, the server will return the corresponding contents to the user. If object_location is filled, the server will calculate the checksums based on the content there and return that to the user. For details on the format of the checksums, see http://go/scotty-diff-protocol.',
  ),
  'chunkSizeBytes?': type('string').describe(
    'The chunk size of checksums. Must be a multiple of 256KB.',
  ),
  'objectLocation?': CompositeMediaSchema.describe(
    'If set, calculate the checksums based on the contents and return them to the caller.',
  ),
  'objectSizeBytes?': type('string').describe('The total size of the server object.'),
  'objectVersion?': type('string').describe(
    'The object version of the object the checksums are being returned for.',
  ),
}).describe(
  'Backend response for a Diff get checksums response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
)

export type DiffChecksumsResponse = typeof DiffChecksumsResponseSchema.infer

export const DiffDownloadResponseSchema = type({
  'objectLocation?': CompositeMediaSchema.describe('The original object location.'),
}).describe(
  'Backend response for a Diff download response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
)

export type DiffDownloadResponse = typeof DiffDownloadResponseSchema.infer

export const DiffUploadRequestSchema = type({
  'checksumsInfo?': CompositeMediaSchema.describe(
    'The location of the checksums for the new object. Agents must clone the object located here, as the upload server will delete the contents once a response is received. For details on the format of the checksums, see http://go/scotty-diff-protocol.',
  ),
  'objectInfo?': CompositeMediaSchema.describe(
    'The location of the new object. Agents must clone the object located here, as the upload server will delete the contents once a response is received.',
  ),
  'objectVersion?': type('string').describe(
    'The object version of the object that is the base version the incoming diff script will be applied to. This field will always be filled in.',
  ),
}).describe(
  'A Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
)

export type DiffUploadRequest = typeof DiffUploadRequestSchema.infer

export const DiffUploadResponseSchema = type({
  'objectVersion?': type('string').describe(
    'The object version of the object at the server. Must be included in the end notification response. The version in the end notification response must correspond to the new version of the object that is now stored at the server, after the upload.',
  ),
  'originalObject?': CompositeMediaSchema.describe(
    'The location of the original file for a diff upload request. Must be filled in if responding to an upload start notification.',
  ),
}).describe(
  'Backend response for a Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
)

export type DiffUploadResponse = typeof DiffUploadResponseSchema.infer

export const DiffVersionResponseSchema = type({
  'objectSizeBytes?': type('string').describe('The total size of the server object.'),
  'objectVersion?': type('string').describe('The version of the object stored at the server.'),
}).describe(
  'Backend response for a Diff get version response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
)

export type DiffVersionResponse = typeof DiffVersionResponseSchema.infer

export const DiscoverableProgramMerchantSigninInfoSchema = type({
  'signinWebsite?': UriSchema.describe(
    "The URL to direct the user to for the merchant's signin site.",
  ),
}).describe('Information about the merchant hosted signin flow for a program.')

export type DiscoverableProgramMerchantSigninInfo =
  typeof DiscoverableProgramMerchantSigninInfoSchema.infer

export const DiscoverableProgramMerchantSignupInfoSchema = type({
  'signupSharedDatas?': type(
    "'SHARED_DATA_TYPE_UNSPECIFIED' | 'FIRST_NAME' | 'LAST_NAME' | 'STREET_ADDRESS' | 'ADDRESS_LINE_1' | 'ADDRESS_LINE_2' | 'ADDRESS_LINE_3' | 'CITY' | 'STATE' | 'ZIPCODE' | 'COUNTRY' | 'EMAIL' | 'PHONE'",
  )
    .array()
    .describe(
      " User data that is sent in a POST request to the signup website URL. This information is encoded and then shared so that the merchant's website can prefill fields used to enroll the user for the discoverable program.",
    ),
  'signupWebsite?': UriSchema.describe(
    "The URL to direct the user to for the merchant's signup site.",
  ),
}).describe('Information about the merchant hosted signup flow for a program.')

export type DiscoverableProgramMerchantSignupInfo =
  typeof DiscoverableProgramMerchantSignupInfoSchema.infer

export const DiscoverableProgramSchema = type({
  'merchantSigninInfo?': DiscoverableProgramMerchantSigninInfoSchema.describe(
    'Information about the ability to signin and add a valuable for this program through a merchant site. Used when MERCHANT_HOSTED_SIGNIN is enabled.',
  ),
  'merchantSignupInfo?': DiscoverableProgramMerchantSignupInfoSchema.describe(
    'Information about the ability to signup and add a valuable for this program through a merchant site. Used when MERCHANT_HOSTED_SIGNUP is enabled.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'TRUSTED_TESTERS' | 'trustedTesters' | 'LIVE' | 'live' | 'DISABLED' | 'disabled'",
  ).describe('Visibility state of the discoverable program.'),
}).describe(
  'Information about how a class may be discovered and instantiated from within the Android Pay app. This is done by searching for a loyalty or gift card program and scanning or manually entering.',
)

export type DiscoverableProgram = typeof DiscoverableProgramSchema.infer

export const DownloadParametersSchema = type({
  'allowGzipCompression?': type('boolean').describe(
    "A boolean to be returned in the response to Scotty. Allows/disallows gzip encoding of the payload content when the server thinks it's advantageous (hence, does not guarantee compression) which allows Scotty to GZip the response to the client.",
  ),
  'ignoreRange?': type('boolean').describe(
    'Determining whether or not Apiary should skip the inclusion of any Content-Range header on its response to Scotty.',
  ),
}).describe('Parameters specific to media downloads.')

export type DownloadParameters = typeof DownloadParametersSchema.infer

export const EventDateTimeSchema = type({
  'customDoorsOpenLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the doors open value (`doorsOpen`) on the card detail view. This should only be used if the default "Doors Open" label or one of the `doorsOpenLabel` options is not sufficient. Both `doorsOpenLabel` and `customDoorsOpenLabel` may not be set. If neither is set, the label will default to "Doors Open", localized. If the doors open field is unset, this label will not be used.',
  ),
  'doorsOpen?': type('string').describe(
    'The date/time when the doors open at the venue. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the venue. For example, if the event occurs at the 20th hour of June 5th, 2018 at the venue, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the venue is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
  ),
  'doorsOpenLabel?': type(
    "'DOORS_OPEN_LABEL_UNSPECIFIED' | 'DOORS_OPEN' | 'doorsOpen' | 'GATES_OPEN' | 'gatesOpen'",
  ).describe(
    'The label to use for the doors open value (`doorsOpen`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `doorsOpenLabel` and `customDoorsOpenLabel` may not be set. If neither is set, the label will default to "Doors Open", localized. If the doors open field is unset, this label will not be used.',
  ),
  'end?': type('string').describe(
    'The date/time when the event ends. If the event spans multiple days, it should be the end date/time on the last day. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the venue. For example, if the event occurs at the 20th hour of June 5th, 2018 at the venue, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the venue is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventDateTime"`.',
  ),
  'start?': type('string').describe(
    'The date/time when the event starts. If the event spans multiple days, it should be the start date/time on the first day. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the venue. For example, if the event occurs at the 20th hour of June 5th, 2018 at the venue, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the venue is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
  ),
})

export type EventDateTime = typeof EventDateTimeSchema.infer

export const EventReservationInfoSchema = type({
  'confirmationCode?': type('string').describe(
    'The confirmation code of the event reservation. This may also take the form of an "order number", "confirmation number", "reservation number", or other equivalent.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventReservationInfo"`.',
  ),
})

export type EventReservationInfo = typeof EventReservationInfoSchema.infer

export const EventSeatSchema = type({
  'gate?': LocalizedStringSchema.describe(
    'The gate the ticket holder should enter to get to their seat, such as "A" or "West". This field is localizable so you may translate words or use different alphabets for the characters in an identifier.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventSeat"`.',
  ),
  'row?': LocalizedStringSchema.describe(
    'The row of the seat, such as "1", E", "BB", or "A5". This field is localizable so you may translate words or use different alphabets for the characters in an identifier.',
  ),
  'seat?': LocalizedStringSchema.describe(
    'The seat number, such as "1", "2", "3", or any other seat identifier. This field is localizable so you may translate words or use different alphabets for the characters in an identifier.',
  ),
  'section?': LocalizedStringSchema.describe(
    'The section of the seat, such as "121". This field is localizable so you may translate words or use different alphabets for the characters in an identifier.',
  ),
})

export type EventSeat = typeof EventSeatSchema.infer

export const ImageModuleDataSchema = type({
  'id?': type('string').describe(
    'The ID associated with an image module. This field is here to enable ease of management of image modules.',
  ),
  'mainImage?': ImageSchema.describe('A 100% width image.'),
})

export type ImageModuleData = typeof ImageModuleDataSchema.infer

export const LabelValueSchema = type({
  'label?': type('string').describe(
    'The label for a specific row and column. Recommended maximum is 15 characters for a two-column layout and 30 characters for a one-column layout.',
  ),
  'localizedLabel?': LocalizedStringSchema.describe(
    'Translated strings for the label. Recommended maximum is 15 characters for a two-column layout and 30 characters for a one-column layout.',
  ),
  'localizedValue?': LocalizedStringSchema.describe(
    'Translated strings for the value. Recommended maximum is 15 characters for a two-column layout and 30 characters for a one-column layout.',
  ),
  'value?': type('string').describe(
    'The value for a specific row and column. Recommended maximum is 15 characters for a two-column layout and 30 characters for a one-column layout.',
  ),
}).describe(
  'A pair of text strings to be displayed in the details view. Note we no longer display LabelValue/LabelValueRow as a table, instead a list of items.',
)

export type LabelValue = typeof LabelValueSchema.infer

export const LabelValueRowSchema = type({
  'columns?': type(LabelValueSchema)
    .array()
    .describe(
      'A list of labels and values. These will be displayed in a singular column, one after the other, not in multiple columns, despite the field name.',
    ),
})

export type LabelValueRow = typeof LabelValueRowSchema.infer

export const InfoModuleDataSchema = type({
  'labelValueRows?': type(LabelValueRowSchema)
    .array()
    .describe(
      'A list of collections of labels and values. These will be displayed one after the other in a singular column.',
    ),
  'showLastUpdateTime?': 'boolean',
})

export type InfoModuleData = typeof InfoModuleDataSchema.infer

export const LinksModuleDataSchema = type({
  'uris?': type(UriSchema).array().describe('The list of URIs.'),
})

export type LinksModuleData = typeof LinksModuleDataSchema.infer

export const LatLongPointSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#latLongPoint"`.',
  ),
  'latitude?': type('number').describe(
    'The latitude specified as any value in the range of -90.0 through +90.0, both inclusive. Values outside these bounds will be rejected.',
  ),
  'longitude?': type('number').describe(
    'The longitude specified in the range -180.0 through +180.0, both inclusive. Values outside these bounds will be rejected.',
  ),
})

export type LatLongPoint = typeof LatLongPointSchema.infer

export const ReviewSchema = type({ 'comments?': 'string' })

export type Review = typeof ReviewSchema.infer

export const SecurityAnimationSchema = type({
  'animationType?': type("'ANIMATION_UNSPECIFIED' | 'FOIL_SHIMMER' | 'foilShimmer'").describe(
    'Type of animation.',
  ),
})

export type SecurityAnimation = typeof SecurityAnimationSchema.infer

export const TextModuleDataSchema = type({
  'body?': type('string').describe(
    'The body of the Text Module, which is defined as an uninterrupted string. Recommended maximum length is 500 characters to ensure full string is displayed on smaller screens.',
  ),
  'header?': type('string').describe(
    'The header of the Text Module. Recommended maximum length is 35 characters to ensure full string is displayed on smaller screens.',
  ),
  'id?': type('string').describe(
    'The ID associated with a text module. This field is here to enable ease of management of text modules.',
  ),
  'localizedBody?': LocalizedStringSchema.describe(
    'Translated strings for the body. Recommended maximum length is 500 characters to ensure full string is displayed on smaller screens.',
  ),
  'localizedHeader?': LocalizedStringSchema.describe(
    'Translated strings for the header. Recommended maximum length is 35 characters to ensure full string is displayed on smaller screens.',
  ),
}).describe(
  'Data for Text module. All fields are optional. Header will be displayed if available, different types of bodies will be concatenated if they are defined.',
)

export type TextModuleData = typeof TextModuleDataSchema.infer

export const EventVenueSchema = type({
  'address?': LocalizedStringSchema.describe(
    'The address of the venue, such as "24 Willie Mays Plaza\\nSan Francisco, CA 94107". Address lines are separated by line feed (`\\n`) characters. This is required.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventVenue"`.',
  ),
  'name?': LocalizedStringSchema.describe(
    'The name of the venue, such as "AT&T Park". This is required.',
  ),
})

export type EventVenue = typeof EventVenueSchema.infer

export const EventTicketClassSchema = type({
  'allowMultipleUsersPerObject?': type('boolean').describe(
    'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
  ),
  'callbackOptions?': CallbackOptionsSchema.describe(
    'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
  ),
  'classTemplateInfo?': ClassTemplateInfoSchema.describe(
    'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
  ),
  'confirmationCodeLabel?': type(
    "'CONFIRMATION_CODE_LABEL_UNSPECIFIED' | 'CONFIRMATION_CODE' | 'confirmationCode' | 'CONFIRMATION_NUMBER' | 'confirmationNumber' | 'ORDER_NUMBER' | 'orderNumber' | 'RESERVATION_NUMBER' | 'reservationNumber'",
  ).describe(
    'The label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
  ),
  'countryCode?': type('string').describe(
    "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
  ),
  'customConfirmationCodeLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. This should only be used if the default "Confirmation Code" label or one of the `confirmationCodeLabel` options is not sufficient. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
  ),
  'customGateLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. This should only be used if the default "Gate" label or one of the `gateLabel` options is not sufficient. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
  ),
  'customRowLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. This should only be used if the default "Row" label or one of the `rowLabel` options is not sufficient. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
  ),
  'customSeatLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. This should only be used if the default "Seat" label or one of the `seatLabel` options is not sufficient. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
  ),
  'customSectionLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. This should only be used if the default "Section" label or one of the `sectionLabel` options is not sufficient. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
  ),
  'dateTime?': EventDateTimeSchema.describe('The date & time information of the event.'),
  'enableSmartTap?': type('boolean').describe(
    'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
  ),
  'eventId?': type('string').describe(
    'The ID of the event. This ID should be unique for every event in an account. It is used to group tickets together if the user has saved multiple tickets for the same event. It can be at most 64 characters. If provided, the grouping will be stable. Be wary of unintentional collision to avoid grouping tickets that should not be grouped. If you use only one class per event, you can simply set this to the `classId` (with or without the issuer ID portion). If not provided, the platform will attempt to use other data to group tickets (potentially unstable).',
  ),
  'eventName?': LocalizedStringSchema.describe(
    'Required. The name of the event, such as "LA Dodgers at SF Giants".',
  ),
  'finePrint?': LocalizedStringSchema.describe(
    'The fine print, terms, or conditions of the ticket.',
  ),
  'gateLabel?': type(
    "'GATE_LABEL_UNSPECIFIED' | 'GATE' | 'gate' | 'DOOR' | 'door' | 'ENTRANCE' | 'entrance'",
  ).describe(
    'The label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
  ),
  'heroImage?': ImageSchema.describe(
    'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
  ),
  'hexBackgroundColor?': type('string').describe(
    'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
  ),
  'homepageUri?': UriSchema.describe(
    "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
  ),
  'id?': type('string').describe(
    "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
  ),
  'imageModulesData?': type(ImageModuleDataSchema)
    .array()
    .describe(
      'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    ),
  'infoModuleData?': InfoModuleDataSchema.describe('Deprecated. Use textModulesData instead.'),
  'issuerName?': type('string').describe(
    'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketClass"`.',
  ),
  'linksModuleData?': LinksModuleDataSchema.describe(
    'Links module data. If links module data is also defined on the object, both will be displayed.',
  ),
  'localizedIssuerName?': LocalizedStringSchema.describe(
    'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
  ),
  'locations?': type(LatLongPointSchema)
    .array()
    .describe('Note: This field is currently not supported to trigger geo notifications.'),
  'logo?': ImageSchema.describe(
    'The logo image of the ticket. This image is displayed in the card detail view of the app.',
  ),
  'messages?': type(MessageSchema)
    .array()
    .describe(
      'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    ),
  'multipleDevicesAndHoldersAllowedStatus?': type(
    "'STATUS_UNSPECIFIED' | 'MULTIPLE_HOLDERS' | 'multipleHolders' | 'ONE_USER_ALL_DEVICES' | 'oneUserAllDevices' | 'ONE_USER_ONE_DEVICE' | 'oneUserOneDevice'",
  ).describe(
    'Identifies whether multiple users and devices will save the same object referencing this class.',
  ),
  'redemptionIssuers?': type('string[]').describe(
    'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
  ),
  'review?': ReviewSchema.describe(
    'The review comments set by the platform when a class is marked `approved` or `rejected`.',
  ),
  'reviewStatus?': type(
    "'REVIEW_STATUS_UNSPECIFIED' | 'UNDER_REVIEW' | 'underReview' | 'APPROVED' | 'approved' | 'REJECTED' | 'rejected' | 'DRAFT' | 'draft'",
  ).describe(
    'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
  ),
  'rowLabel?': type("'ROW_LABEL_UNSPECIFIED' | 'ROW' | 'row'").describe(
    'The label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
  ),
  'seatLabel?': type("'SEAT_LABEL_UNSPECIFIED' | 'SEAT' | 'seat'").describe(
    'The label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
  ),
  'sectionLabel?': type(
    "'SECTION_LABEL_UNSPECIFIED' | 'SECTION' | 'section' | 'THEATER' | 'theater'",
  ).describe(
    'The label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
  ),
  'securityAnimation?': SecurityAnimationSchema.describe(
    'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
  ),
  'textModulesData?': type(TextModuleDataSchema)
    .array()
    .describe(
      'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    ),
  'venue?': EventVenueSchema.describe('Event venue details.'),
  'version?': type('string').describe('Deprecated'),
  'viewUnlockRequirement?': type(
    "'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED' | 'UNLOCK_NOT_REQUIRED' | 'UNLOCK_REQUIRED_TO_VIEW'",
  ).describe('View Unlock Requirement options for the event ticket.'),
  'wordMark?': ImageSchema.describe('Deprecated.'),
})

export type EventTicketClass = typeof EventTicketClassSchema.infer

export const EventTicketClassAddMessageResponseSchema = type({
  'resource?': EventTicketClassSchema.describe('The updated EventTicketClass resource.'),
})

export type EventTicketClassAddMessageResponse =
  typeof EventTicketClassAddMessageResponseSchema.infer

export const PaginationSchema = type({
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#pagination"`.',
  ),
  'nextPageToken?': type('string').describe('Page token to send to fetch the next page.'),
  'resultsPerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of results returned in this page.',
  ),
})

export type Pagination = typeof PaginationSchema.infer

export const EventTicketClassListResponseSchema = type({
  'pagination?': PaginationSchema.describe('Pagination of the response.'),
  'resources?': type(EventTicketClassSchema)
    .array()
    .describe('Resources corresponding to the list request.'),
})

export type EventTicketClassListResponse = typeof EventTicketClassListResponseSchema.infer

export const MoneySchema = type({
  'currencyCode?': type('string').describe('The currency code, such as "USD" or "EUR."'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#money"`.',
  ),
  'micros?': type('string').describe(
    'The unit of money amount in micros. For example, $1 USD would be represented as 1000000 micros.',
  ),
})

export type Money = typeof MoneySchema.infer

export const GroupingInfoSchema = type({
  'groupingId?': type('string').describe(
    'Optional grouping ID for grouping the passes with the same ID visually together. Grouping with different types of passes is allowed.',
  ),
  'sortIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional index for sorting the passes when they are grouped with other passes. Passes with lower sort index are shown before passes with higher sort index. If unspecified, the value is assumed to be INT_MAX. For two passes with the same sort index, the sorting behavior is undefined.',
  ),
})

export type GroupingInfo = typeof GroupingInfoSchema.infer

export const PassConstraintsSchema = type({
  'screenshotEligibility?': type(
    "'SCREENSHOT_ELIGIBILITY_UNSPECIFIED' | 'ELIGIBLE' | 'INELIGIBLE'",
  ).describe('The screenshot eligibility for the pass.'),
}).describe('Container for any constraints that may be placed on passes.')

export type PassConstraints = typeof PassConstraintsSchema.infer

export const RotatingBarcodeTotpDetailsTotpParametersSchema = type({
  'key?': type('string').describe(
    'The secret key used for the TOTP value generation, encoded as a Base16 string.',
  ),
  'valueLength?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The length of the TOTP value in decimal digits.',
  ),
}).describe(
  'Configuration for the key and value length. See https://www.rfc-editor.org/rfc/rfc4226#section-5.3',
)

export type RotatingBarcodeTotpDetailsTotpParameters =
  typeof RotatingBarcodeTotpDetailsTotpParametersSchema.infer

export const RotatingBarcodeTotpDetailsSchema = type({
  'algorithm?': type("'TOTP_ALGORITHM_UNSPECIFIED' | 'TOTP_SHA1'").describe(
    'The TOTP algorithm used to generate the OTP.',
  ),
  'parameters?': type(RotatingBarcodeTotpDetailsTotpParametersSchema)
    .array()
    .describe(
      'The TOTP parameters for each of the {totp_value_*} substitutions. The TotpParameters at index n is used for the {totp_value_n} substitution.',
    ),
  'periodMillis?': type('string').describe(
    'The time interval used for the TOTP value generation, in milliseconds.',
  ),
}).describe(
  'Configuration for the time-based OTP substitutions. See https://tools.ietf.org/html/rfc6238',
)

export type RotatingBarcodeTotpDetails = typeof RotatingBarcodeTotpDetailsSchema.infer

export const RotatingBarcodeSchema = type({
  'alternateText?': type('string').describe(
    'An optional text that will override the default text that shows under the barcode. This field is intended for a human readable equivalent of the barcode value, used when the barcode cannot be scanned.',
  ),
  'renderEncoding?': type("'RENDER_ENCODING_UNSPECIFIED' | 'UTF_8'").describe(
    'The render encoding for the barcode. When specified, barcode is rendered in the given encoding. Otherwise best known encoding is chosen by Google.',
  ),
  'showCodeText?': LocalizedStringSchema.describe(
    'Optional text that will be shown when the barcode is hidden behind a click action. This happens in cases where a pass has Smart Tap enabled. If not specified, a default is chosen by Google.',
  ),
  'totpDetails?': RotatingBarcodeTotpDetailsSchema.describe(
    'Details used to evaluate the {totp_value_n} substitutions.',
  ),
  'type?': type
    .enumerated(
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
    )
    .describe('The type of this barcode.'),
  'valuePattern?': type('string').describe(
    'String encoded barcode value. This string supports the following substitutions: * {totp_value_n}: Replaced with the TOTP value (see TotpDetails.parameters). * {totp_timestamp_millis}: Replaced with the timestamp (millis since epoch) at which the barcode was generated. * {totp_timestamp_seconds}: Replaced with the timestamp (seconds since epoch) at which the barcode was generated.',
  ),
})

export type RotatingBarcode = typeof RotatingBarcodeSchema.infer

export const EventTicketObjectSchema = type({
  'appLinkData?': AppLinkDataSchema.describe('Optional information about the partner app link.'),
  'barcode?': BarcodeSchema.describe('The barcode type and value.'),
  'classId?': type('string').describe(
    'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
  ),
  'classReference?': EventTicketClassSchema.describe(
    'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
  ),
  'disableExpirationNotification?': type('boolean').describe(
    'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
  ),
  'faceValue?': MoneySchema.describe(
    'The face value of the ticket, matching what would be printed on a physical version of the ticket.',
  ),
  'groupingInfo?': GroupingInfoSchema.describe(
    'Information that controls how passes are grouped together.',
  ),
  'hasLinkedDevice?': type('boolean').describe(
    'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
  ),
  'hasUsers?': type('boolean').describe(
    'Indicates if the object has users. This field is set by the platform.',
  ),
  'heroImage?': ImageSchema.describe(
    'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
  ),
  'hexBackgroundColor?': type('string').describe(
    'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
  ),
  'id?': type('string').describe(
    "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
  ),
  'imageModulesData?': type(ImageModuleDataSchema)
    .array()
    .describe(
      'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    ),
  'infoModuleData?': InfoModuleDataSchema.describe('Deprecated. Use textModulesData instead.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketObject"`.',
  ),
  'linkedOfferIds?': type('string[]').describe(
    'A list of offer objects linked to this event ticket. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
  ),
  'linksModuleData?': LinksModuleDataSchema.describe(
    'Links module data. If links module data is also defined on the class, both will be displayed.',
  ),
  'locations?': type(LatLongPointSchema)
    .array()
    .describe('Note: This field is currently not supported to trigger geo notifications.'),
  'messages?': type(MessageSchema)
    .array()
    .describe(
      'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    ),
  'passConstraints?': PassConstraintsSchema.describe('Pass constraints for the object.'),
  'reservationInfo?': EventReservationInfoSchema.describe(
    'Reservation details for this ticket. This is expected to be shared amongst all tickets that were purchased in the same order.',
  ),
  'rotatingBarcode?': RotatingBarcodeSchema.describe('The rotating barcode type and value.'),
  'seatInfo?': EventSeatSchema.describe('Seating details for this ticket.'),
  'smartTapRedemptionValue?': type('string').describe(
    'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'ACTIVE' | 'active' | 'COMPLETED' | 'completed' | 'EXPIRED' | 'expired' | 'INACTIVE' | 'inactive'",
  ).describe(
    'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
  ),
  'textModulesData?': type(TextModuleDataSchema)
    .array()
    .describe(
      'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    ),
  'ticketHolderName?': type('string').describe(
    'Name of the ticket holder, if the ticket is assigned to a person. E.g. "John Doe" or "Jane Doe".',
  ),
  'ticketNumber?': type('string').describe(
    "The number of the ticket. This can be a unique identifier across all tickets in an issuer's system, all tickets for the event (e.g. XYZ1234512345), or all tickets in the order (1, 2, 3, etc.).",
  ),
  'ticketType?': LocalizedStringSchema.describe(
    'The type of the ticket, such as "Adult" or "Child", or "VIP" or "Standard".',
  ),
  'validTimeInterval?': TimeIntervalSchema.describe(
    "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
  ),
  'version?': type('string').describe('Deprecated'),
})

export type EventTicketObject = typeof EventTicketObjectSchema.infer

export const EventTicketObjectAddMessageResponseSchema = type({
  'resource?': EventTicketObjectSchema.describe('The updated EventTicketObject resource.'),
})

export type EventTicketObjectAddMessageResponse =
  typeof EventTicketObjectAddMessageResponseSchema.infer

export const EventTicketObjectListResponseSchema = type({
  'pagination?': PaginationSchema.describe('Pagination of the response.'),
  'resources?': type(EventTicketObjectSchema)
    .array()
    .describe('Resources corresponding to the list request.'),
})

export type EventTicketObjectListResponse = typeof EventTicketObjectListResponseSchema.infer

export const ExpiryNotificationSchema = type({
  'enableNotification?': type('boolean').describe(
    'Indicates if the object needs to have expiry notification enabled.',
  ),
}).describe(
  'Indicates that the issuer would like GooglePay to send expiry notifications 2 days prior to the card expiration.',
)

export type ExpiryNotification = typeof ExpiryNotificationSchema.infer

export const FlightCarrierSchema = type({
  'airlineAllianceLogo?': ImageSchema.describe(
    'A logo for the airline alliance, displayed above the QR code that the passenger scans to board.',
  ),
  'airlineLogo?': ImageSchema.describe(
    'A logo for the airline described by carrierIataCode and localizedAirlineName. This logo will be rendered at the top of the detailed card view.',
  ),
  'airlineName?': LocalizedStringSchema.describe(
    'A localized name of the airline specified by carrierIataCode. If unset, `issuer_name` or `localized_issuer_name` from `FlightClass` will be used for display purposes. eg: "Swiss Air" for "LX"',
  ),
  'carrierIataCode?': type('string').describe(
    'Two character IATA airline code of the marketing carrier (as opposed to operating carrier). Exactly one of this or `carrierIcaoCode` needs to be provided for `carrier` and `operatingCarrier`. eg: "LX" for Swiss Air',
  ),
  'carrierIcaoCode?': type('string').describe(
    'Three character ICAO airline code of the marketing carrier (as opposed to operating carrier). Exactly one of this or `carrierIataCode` needs to be provided for `carrier` and `operatingCarrier`. eg: "EZY" for Easy Jet',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightCarrier"`.',
  ),
})

export type FlightCarrier = typeof FlightCarrierSchema.infer

export const FlightHeaderSchema = type({
  'carrier?': FlightCarrierSchema.describe(
    'Information about airline carrier. This is a required property of `flightHeader`.',
  ),
  'flightNumber?': type('string').describe(
    'The flight number without IATA carrier code. This field should contain only digits. This is a required property of `flightHeader`. eg: "123"',
  ),
  'flightNumberDisplayOverride?': type('string').describe(
    'Override value to use for flight number. The default value used for display purposes is carrier + flight_number. If a different value needs to be shown to passengers, use this field to override the default behavior. eg: "XX1234 / YY576"',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightHeader"`.',
  ),
  'operatingCarrier?': FlightCarrierSchema.describe('Information about operating airline carrier.'),
  'operatingFlightNumber?': type('string').describe(
    'The flight number used by the operating carrier without IATA carrier code. This field should contain only digits. eg: "234"',
  ),
})

export type FlightHeader = typeof FlightHeaderSchema.infer

export const FlightClassSchema = type({
  'allowMultipleUsersPerObject?': type('boolean').describe(
    'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
  ),
  'boardingAndSeatingPolicy?': BoardingAndSeatingPolicySchema.describe(
    'Policies for boarding and seating. These will inform which labels will be shown to users.',
  ),
  'callbackOptions?': CallbackOptionsSchema.describe(
    'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
  ),
  'classTemplateInfo?': ClassTemplateInfoSchema.describe(
    'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
  ),
  'countryCode?': type('string').describe(
    "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
  ),
  'destination?': AirportInfoSchema.describe('Required. Destination airport.'),
  'enableSmartTap?': type('boolean').describe(
    'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
  ),
  'flightHeader?': FlightHeaderSchema.describe(
    'Required. Information about the flight carrier and number.',
  ),
  'flightStatus?': type(
    "'FLIGHT_STATUS_UNSPECIFIED' | 'SCHEDULED' | 'scheduled' | 'ACTIVE' | 'active' | 'LANDED' | 'landed' | 'CANCELLED' | 'cancelled' | 'REDIRECTED' | 'redirected' | 'DIVERTED' | 'diverted'",
  ).describe(
    'Status of this flight. If unset, Google will compute status based on data from other sources, such as FlightStats, etc. Note: Google-computed status will not be returned in API responses.',
  ),
  'heroImage?': ImageSchema.describe(
    'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
  ),
  'hexBackgroundColor?': type('string').describe(
    'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
  ),
  'homepageUri?': UriSchema.describe(
    "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
  ),
  'id?': type('string').describe(
    "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
  ),
  'imageModulesData?': type(ImageModuleDataSchema)
    .array()
    .describe(
      'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    ),
  'infoModuleData?': InfoModuleDataSchema.describe('Deprecated. Use textModulesData instead.'),
  'issuerName?': type('string').describe(
    'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightClass"`.',
  ),
  'languageOverride?': type('string').describe(
    'If this field is present, boarding passes served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
  ),
  'linksModuleData?': LinksModuleDataSchema.describe(
    'Links module data. If links module data is also defined on the object, both will be displayed.',
  ),
  'localBoardingDateTime?': type('string').describe(
    'The boarding time as it would be printed on the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
  ),
  'localEstimatedOrActualArrivalDateTime?': type('string').describe(
    'The estimated time the aircraft plans to reach the destination gate (not the runway) or the actual time it reached the gate. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already arrived at the gate. Google will use it to inform the user that the flight has arrived at the gate. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
  ),
  'localEstimatedOrActualDepartureDateTime?': type('string').describe(
    'The estimated time the aircraft plans to pull from the gate or the actual time the aircraft already pulled from the gate. Note: This is not the runway time. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already pulled from the gate. Google will use it to inform the user when the flight actually departed. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
  ),
  'localGateClosingDateTime?': type('string').describe(
    'The gate closing time as it would be printed on the boarding pass. Do not set this field if you do not want to print it in the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
  ),
  'localScheduledArrivalDateTime?': type('string').describe(
    'The scheduled time the aircraft plans to reach the destination gate (not the runway). Note: This field should not change too close to the flight time. For updates to departure times (delays, etc), please set `localEstimatedOrActualArrivalDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
  ),
  'localScheduledDepartureDateTime?': type('string').describe(
    'Required. The scheduled date and time when the aircraft is expected to depart the gate (not the runway) Note: This field should not change too close to the departure time. For updates to departure times (delays, etc), please set `localEstimatedOrActualDepartureDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
  ),
  'localizedIssuerName?': LocalizedStringSchema.describe(
    'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
  ),
  'locations?': type(LatLongPointSchema)
    .array()
    .describe('Note: This field is currently not supported to trigger geo notifications.'),
  'messages?': type(MessageSchema)
    .array()
    .describe(
      'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    ),
  'multipleDevicesAndHoldersAllowedStatus?': type(
    "'STATUS_UNSPECIFIED' | 'MULTIPLE_HOLDERS' | 'multipleHolders' | 'ONE_USER_ALL_DEVICES' | 'oneUserAllDevices' | 'ONE_USER_ONE_DEVICE' | 'oneUserOneDevice'",
  ).describe(
    'Identifies whether multiple users and devices will save the same object referencing this class.',
  ),
  'origin?': AirportInfoSchema.describe('Required. Origin airport.'),
  'redemptionIssuers?': type('string[]').describe(
    'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
  ),
  'review?': ReviewSchema.describe(
    'The review comments set by the platform when a class is marked `approved` or `rejected`.',
  ),
  'reviewStatus?': type(
    "'REVIEW_STATUS_UNSPECIFIED' | 'UNDER_REVIEW' | 'underReview' | 'APPROVED' | 'approved' | 'REJECTED' | 'rejected' | 'DRAFT' | 'draft'",
  ).describe(
    'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
  ),
  'securityAnimation?': SecurityAnimationSchema.describe(
    'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
  ),
  'textModulesData?': type(TextModuleDataSchema)
    .array()
    .describe(
      'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    ),
  'version?': type('string').describe('Deprecated'),
  'viewUnlockRequirement?': type(
    "'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED' | 'UNLOCK_NOT_REQUIRED' | 'UNLOCK_REQUIRED_TO_VIEW'",
  ).describe('View Unlock Requirement options for the boarding pass.'),
  'wordMark?': ImageSchema.describe('Deprecated.'),
})

export type FlightClass = typeof FlightClassSchema.infer

export const FlightClassAddMessageResponseSchema = type({
  'resource?': FlightClassSchema.describe('The updated FlightClass resource.'),
})

export type FlightClassAddMessageResponse = typeof FlightClassAddMessageResponseSchema.infer

export const FlightClassListResponseSchema = type({
  'pagination?': PaginationSchema.describe('Pagination of the response.'),
  'resources?': type(FlightClassSchema)
    .array()
    .describe('Resources corresponding to the list request.'),
})

export type FlightClassListResponse = typeof FlightClassListResponseSchema.infer

export const FrequentFlyerInfoSchema = type({
  'frequentFlyerNumber?': type('string').describe(
    'Frequent flyer number. Required for each nested object of kind `walletobjects#frequentFlyerInfo`.',
  ),
  'frequentFlyerProgramName?': LocalizedStringSchema.describe(
    'Frequent flyer program name. eg: "Lufthansa Miles & More"',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#frequentFlyerInfo"`.',
  ),
})

export type FrequentFlyerInfo = typeof FrequentFlyerInfoSchema.infer

export const ReservationInfoSchema = type({
  'confirmationCode?': type('string').describe(
    'Confirmation code needed to check into this flight. This is the number that the passenger would enter into a kiosk at the airport to look up the flight and print a boarding pass.',
  ),
  'eticketNumber?': type('string').describe('E-ticket number.'),
  'frequentFlyerInfo?': FrequentFlyerInfoSchema.describe('Frequent flyer membership information.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#reservationInfo"`.',
  ),
})

export type ReservationInfo = typeof ReservationInfoSchema.infer

export const FlightObjectSchema = type({
  'appLinkData?': AppLinkDataSchema.describe('Optional information about the partner app link.'),
  'barcode?': BarcodeSchema.describe('The barcode type and value.'),
  'boardingAndSeatingInfo?': BoardingAndSeatingInfoSchema.describe(
    'Passenger specific information about boarding and seating.',
  ),
  'classId?': type('string').describe(
    'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
  ),
  'classReference?': FlightClassSchema.describe(
    'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
  ),
  'disableExpirationNotification?': type('boolean').describe(
    'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for Flights.',
  ),
  'groupingInfo?': GroupingInfoSchema.describe(
    'Information that controls how passes are grouped together.',
  ),
  'hasLinkedDevice?': type('boolean').describe(
    'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
  ),
  'hasUsers?': type('boolean').describe(
    'Indicates if the object has users. This field is set by the platform.',
  ),
  'heroImage?': ImageSchema.describe(
    'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
  ),
  'hexBackgroundColor?': type('string').describe(
    'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
  ),
  'id?': type('string').describe(
    "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
  ),
  'imageModulesData?': type(ImageModuleDataSchema)
    .array()
    .describe(
      'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    ),
  'infoModuleData?': InfoModuleDataSchema.describe('Deprecated. Use textModulesData instead.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightObject"`.',
  ),
  'linksModuleData?': LinksModuleDataSchema.describe(
    'Links module data. If links module data is also defined on the class, both will be displayed.',
  ),
  'locations?': type(LatLongPointSchema)
    .array()
    .describe('Note: This field is currently not supported to trigger geo notifications.'),
  'messages?': type(MessageSchema)
    .array()
    .describe(
      'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    ),
  'passConstraints?': PassConstraintsSchema.describe('Pass constraints for the object.'),
  'passengerName?': type('string').describe(
    'Required. Passenger name as it would appear on the boarding pass. eg: "Dave M Gahan" or "Gahan/Dave" or "GAHAN/DAVEM"',
  ),
  'reservationInfo?': ReservationInfoSchema.describe(
    'Required. Information about flight reservation.',
  ),
  'rotatingBarcode?': RotatingBarcodeSchema.describe('The rotating barcode type and value.'),
  'securityProgramLogo?': ImageSchema.describe(
    'An image for the security program that applies to the passenger.',
  ),
  'smartTapRedemptionValue?': type('string').describe(
    'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'ACTIVE' | 'active' | 'COMPLETED' | 'completed' | 'EXPIRED' | 'expired' | 'INACTIVE' | 'inactive'",
  ).describe(
    'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
  ),
  'textModulesData?': type(TextModuleDataSchema)
    .array()
    .describe(
      'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    ),
  'validTimeInterval?': TimeIntervalSchema.describe(
    "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
  ),
  'version?': type('string').describe('Deprecated'),
})

export type FlightObject = typeof FlightObjectSchema.infer

export const FlightObjectAddMessageResponseSchema = type({
  'resource?': FlightObjectSchema.describe('The updated FlightObject resource.'),
})

export type FlightObjectAddMessageResponse = typeof FlightObjectAddMessageResponseSchema.infer

export const FlightObjectListResponseSchema = type({
  'pagination?': PaginationSchema.describe('Pagination of the response.'),
  'resources?': type(FlightObjectSchema)
    .array()
    .describe('Resources corresponding to the list request.'),
})

export type FlightObjectListResponse = typeof FlightObjectListResponseSchema.infer

export const GenericClassSchema = type({
  'callbackOptions?': CallbackOptionsSchema.describe(
    'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
  ),
  'classTemplateInfo?': ClassTemplateInfoSchema.describe(
    'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
  ),
  'enableSmartTap?': type('boolean').describe(
    'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
  ),
  'id?': type('string').describe(
    'Required. The unique identifier for the class. This ID must be unique across all from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
  ),
  'imageModulesData?': type(ImageModuleDataSchema)
    .array()
    .describe(
      'Image module data. If `imageModulesData` is also defined on the object, both will be displayed. Only one of the image from class and one from object level will be rendered when both set.',
    ),
  'linksModuleData?': LinksModuleDataSchema.describe(
    'Links module data. If `linksModuleData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
  ),
  'multipleDevicesAndHoldersAllowedStatus?': type(
    "'STATUS_UNSPECIFIED' | 'MULTIPLE_HOLDERS' | 'multipleHolders' | 'ONE_USER_ALL_DEVICES' | 'oneUserAllDevices' | 'ONE_USER_ONE_DEVICE' | 'oneUserOneDevice'",
  ).describe(
    'Identifies whether multiple users and devices will save the same object referencing this class.',
  ),
  'redemptionIssuers?': type('string[]').describe(
    'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
  ),
  'securityAnimation?': SecurityAnimationSchema.describe(
    'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
  ),
  'textModulesData?': type(TextModuleDataSchema)
    .array()
    .describe(
      'Text module data. If `textModulesData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
    ),
  'viewUnlockRequirement?': type(
    "'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED' | 'UNLOCK_NOT_REQUIRED' | 'UNLOCK_REQUIRED_TO_VIEW'",
  ).describe('View Unlock Requirement options for the generic pass.'),
}).describe('Generic Class')

export type GenericClass = typeof GenericClassSchema.infer

export const GenericClassListResponseSchema = type({
  'pagination?': PaginationSchema.describe('Pagination of the response.'),
  'resources?': type(GenericClassSchema)
    .array()
    .describe('Resources corresponding to the list request.'),
}).describe('List response which contains the list of all generic classes for a given issuer ID.')

export type GenericClassListResponse = typeof GenericClassListResponseSchema.infer

export const UpcomingNotificationSchema = type({
  'enableNotification?': type('boolean').describe(
    'Indicates if the object needs to have upcoming notification enabled.',
  ),
}).describe(
  'Indicates that the issuer would like GooglePay send an upcoming card validity notification 1 day before card becomes valid/usable.',
)

export type UpcomingNotification = typeof UpcomingNotificationSchema.infer

export const NotificationsSchema = type({
  'expiryNotification?': ExpiryNotificationSchema.describe(
    'A notification would be triggered at a specific time before the card expires.',
  ),
  'upcomingNotification?': UpcomingNotificationSchema.describe(
    'A notification would be triggered at a specific time before the card becomes usable.',
  ),
}).describe(
  'Indicates if the object needs to have notification enabled. We support only one of ExpiryNotification/UpcomingNotification. `expiryNotification` takes precedence over `upcomingNotification`. In other words if `expiryNotification` is set, we ignore the `upcomingNotification` field.',
)

export type Notifications = typeof NotificationsSchema.infer

export const GenericObjectSchema = type({
  'appLinkData?': AppLinkDataSchema.describe(
    'Information about the partner app link. The maximum number of these fields displayed is 10.',
  ),
  'barcode?': BarcodeSchema.describe(
    'The barcode type and value. If pass does not have a barcode, we can allow the issuer to set Barcode.alternate_text and display just that.',
  ),
  'cardTitle?': LocalizedStringSchema.describe(
    'Required. The header of the pass. This is usually the Business name such as "XXX Gym", "AAA Insurance". This field is required and appears in the header row at the very top of the pass.',
  ),
  'classId?': type('string').describe(
    'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you.',
  ),
  'genericType?': type("'GENERIC_TYPE_UNSPECIFIED'").describe(
    'Specify which `GenericType` the card belongs to. Deprecated.',
  ),
  'groupingInfo?': GroupingInfoSchema.describe(
    'Information that controls how passes are grouped together.',
  ),
  'hasUsers?': type('boolean').describe(
    'Indicates if the object has users. This field is set by the platform.',
  ),
  'header?': LocalizedStringSchema.describe(
    'Required. The title of the pass, such as "50% off coupon" or "Library card" or "Voucher". This field is required and appears in the title row of the pass detail view.',
  ),
  'heroImage?': ImageSchema.describe(
    'Banner image displayed on the front of the card if present. The image will be displayed at 100% width.',
  ),
  'hexBackgroundColor?': type('string').describe(
    'The background color for the card. If not set, the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used and if logo is not set, a color would be chosen by Google.',
  ),
  'id?': type('string').describe(
    'Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
  ),
  'imageModulesData?': type(ImageModuleDataSchema)
    .array()
    .describe(
      'Image module data. Only one of the image from class and one from object level will be rendered when both set.',
    ),
  'linksModuleData?': LinksModuleDataSchema.describe(
    'Links module data. If `linksModuleData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
  ),
  'logo?': ImageSchema.describe(
    'The logo image of the pass. This image is displayed in the card detail view in upper left, and also on the list/thumbnail view. If the logo is not present, the first letter of `cardTitle` would be shown as logo.',
  ),
  'notifications?': NotificationsSchema.describe(
    'The notification settings that are enabled for this object.',
  ),
  'passConstraints?': PassConstraintsSchema.describe('Pass constraints for the object.'),
  'rotatingBarcode?': RotatingBarcodeSchema.describe('The rotating barcode settings/details.'),
  'smartTapRedemptionValue?': type('string').describe(
    'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'ACTIVE' | 'active' | 'COMPLETED' | 'completed' | 'EXPIRED' | 'expired' | 'INACTIVE' | 'inactive'",
  ).describe(
    'The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section. If this is not provided, the object would be considered `ACTIVE`.',
  ),
  'subheader?': LocalizedStringSchema.describe(
    'The title label of the pass, such as location where this pass can be used. Appears right above the title in the title row in the pass detail view.',
  ),
  'textModulesData?': type(TextModuleDataSchema)
    .array()
    .describe(
      'Text module data. If `textModulesData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
    ),
  'validTimeInterval?': TimeIntervalSchema.describe(
    "The time period this object will be considered valid or usable. When the time period is passed, the object will be considered expired, which will affect the rendering on user's devices.",
  ),
}).describe('Generic Object Next ID: 119')

export type GenericObject = typeof GenericObjectSchema.infer

export const GenericObjectListResponseSchema = type({
  'pagination?': PaginationSchema.describe('Pagination of the response.'),
  'resources?': type(GenericObjectSchema)
    .array()
    .describe('Resources corresponding to the list request.'),
}).describe('List response which contains the list of all generic objects for a given issuer ID.')

export type GenericObjectListResponse = typeof GenericObjectListResponseSchema.infer

export const GiftCardClassSchema = type({
  'allowBarcodeRedemption?': type('boolean').describe(
    'Determines whether the merchant supports gift card redemption using barcode. If true, app displays a barcode for the gift card on the Gift card details screen. If false, a barcode is not displayed.',
  ),
  'allowMultipleUsersPerObject?': type('boolean').describe(
    'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
  ),
  'callbackOptions?': CallbackOptionsSchema.describe(
    'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
  ),
  'cardNumberLabel?': type('string').describe(
    'The label to display for the card number, such as "Card Number".',
  ),
  'classTemplateInfo?': ClassTemplateInfoSchema.describe(
    'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
  ),
  'countryCode?': type('string').describe(
    "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
  ),
  'enableSmartTap?': type('boolean').describe(
    'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
  ),
  'eventNumberLabel?': type('string').describe(
    'The label to display for event number, such as "Target Event #".',
  ),
  'heroImage?': ImageSchema.describe(
    'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
  ),
  'hexBackgroundColor?': type('string').describe(
    'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
  ),
  'homepageUri?': UriSchema.describe(
    "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
  ),
  'id?': type('string').describe(
    "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
  ),
  'imageModulesData?': type(ImageModuleDataSchema)
    .array()
    .describe(
      'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    ),
  'infoModuleData?': InfoModuleDataSchema.describe('Deprecated. Use textModulesData instead.'),
  'issuerName?': type('string').describe(
    'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardClass"`.',
  ),
  'linksModuleData?': LinksModuleDataSchema.describe(
    'Links module data. If links module data is also defined on the object, both will be displayed.',
  ),
  'localizedCardNumberLabel?': LocalizedStringSchema.describe(
    'Translated strings for the card_number_label.',
  ),
  'localizedEventNumberLabel?': LocalizedStringSchema.describe(
    'Translated strings for the event_number_label.',
  ),
  'localizedIssuerName?': LocalizedStringSchema.describe(
    'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
  ),
  'localizedMerchantName?': LocalizedStringSchema.describe(
    'Translated strings for the merchant_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
  ),
  'localizedPinLabel?': LocalizedStringSchema.describe('Translated strings for the pin_label.'),
  'locations?': type(LatLongPointSchema)
    .array()
    .describe('Note: This field is currently not supported to trigger geo notifications.'),
  'merchantName?': type('string').describe(
    'Merchant name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
  ),
  'messages?': type(MessageSchema)
    .array()
    .describe(
      'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    ),
  'multipleDevicesAndHoldersAllowedStatus?': type(
    "'STATUS_UNSPECIFIED' | 'MULTIPLE_HOLDERS' | 'multipleHolders' | 'ONE_USER_ALL_DEVICES' | 'oneUserAllDevices' | 'ONE_USER_ONE_DEVICE' | 'oneUserOneDevice'",
  ).describe(
    'Identifies whether multiple users and devices will save the same object referencing this class.',
  ),
  'pinLabel?': type('string').describe('The label to display for the PIN, such as "4-digit PIN".'),
  'programLogo?': ImageSchema.describe(
    'The logo of the gift card program or company. This logo is displayed in both the details and list views of the app.',
  ),
  'redemptionIssuers?': type('string[]').describe(
    'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
  ),
  'review?': ReviewSchema.describe(
    'The review comments set by the platform when a class is marked `approved` or `rejected`.',
  ),
  'reviewStatus?': type(
    "'REVIEW_STATUS_UNSPECIFIED' | 'UNDER_REVIEW' | 'underReview' | 'APPROVED' | 'approved' | 'REJECTED' | 'rejected' | 'DRAFT' | 'draft'",
  ).describe(
    'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
  ),
  'securityAnimation?': SecurityAnimationSchema.describe(
    'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
  ),
  'textModulesData?': type(TextModuleDataSchema)
    .array()
    .describe(
      'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    ),
  'version?': type('string').describe('Deprecated'),
  'viewUnlockRequirement?': type(
    "'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED' | 'UNLOCK_NOT_REQUIRED' | 'UNLOCK_REQUIRED_TO_VIEW'",
  ).describe('View Unlock Requirement options for the gift card.'),
  'wordMark?': ImageSchema.describe('Deprecated.'),
})

export type GiftCardClass = typeof GiftCardClassSchema.infer

export const GiftCardClassAddMessageResponseSchema = type({
  'resource?': GiftCardClassSchema.describe('The updated GiftCardClass resource.'),
})

export type GiftCardClassAddMessageResponse = typeof GiftCardClassAddMessageResponseSchema.infer

export const GiftCardClassListResponseSchema = type({
  'pagination?': PaginationSchema.describe('Pagination of the response.'),
  'resources?': type(GiftCardClassSchema)
    .array()
    .describe('Resources corresponding to the list request.'),
})

export type GiftCardClassListResponse = typeof GiftCardClassListResponseSchema.infer

export const GiftCardObjectSchema = type({
  'appLinkData?': AppLinkDataSchema.describe('Optional information about the partner app link.'),
  'balance?': MoneySchema.describe("The card's monetary balance."),
  'balanceUpdateTime?': DateTimeSchema.describe(
    'The date and time when the balance was last updated. Offset is required. If balance is updated and this property is not provided, system will default to the current time.',
  ),
  'barcode?': BarcodeSchema.describe('The barcode type and value.'),
  'cardNumber?': type('string').describe("Required. The card's number."),
  'classId?': type('string').describe(
    'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
  ),
  'classReference?': GiftCardClassSchema.describe(
    'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
  ),
  'disableExpirationNotification?': type('boolean').describe(
    'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
  ),
  'eventNumber?': type('string').describe(
    "The card's event number, an optional field used by some gift cards.",
  ),
  'groupingInfo?': GroupingInfoSchema.describe(
    'Information that controls how passes are grouped together.',
  ),
  'hasLinkedDevice?': type('boolean').describe(
    'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
  ),
  'hasUsers?': type('boolean').describe(
    'Indicates if the object has users. This field is set by the platform.',
  ),
  'heroImage?': ImageSchema.describe(
    'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
  ),
  'id?': type('string').describe(
    "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
  ),
  'imageModulesData?': type(ImageModuleDataSchema)
    .array()
    .describe(
      'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    ),
  'infoModuleData?': InfoModuleDataSchema.describe('Deprecated. Use textModulesData instead.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardObject"`.',
  ),
  'linksModuleData?': LinksModuleDataSchema.describe(
    'Links module data. If links module data is also defined on the class, both will be displayed.',
  ),
  'locations?': type(LatLongPointSchema)
    .array()
    .describe('Note: This field is currently not supported to trigger geo notifications.'),
  'messages?': type(MessageSchema)
    .array()
    .describe(
      'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    ),
  'passConstraints?': PassConstraintsSchema.describe('Pass constraints for the object.'),
  'pin?': type('string').describe("The card's PIN."),
  'rotatingBarcode?': RotatingBarcodeSchema.describe('The rotating barcode type and value.'),
  'smartTapRedemptionValue?': type('string').describe(
    'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'ACTIVE' | 'active' | 'COMPLETED' | 'completed' | 'EXPIRED' | 'expired' | 'INACTIVE' | 'inactive'",
  ).describe(
    'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
  ),
  'textModulesData?': type(TextModuleDataSchema)
    .array()
    .describe(
      'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    ),
  'validTimeInterval?': TimeIntervalSchema.describe(
    "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
  ),
  'version?': type('string').describe('Deprecated'),
})

export type GiftCardObject = typeof GiftCardObjectSchema.infer

export const GiftCardObjectAddMessageResponseSchema = type({
  'resource?': GiftCardObjectSchema.describe('The updated GiftCardObject resource.'),
})

export type GiftCardObjectAddMessageResponse = typeof GiftCardObjectAddMessageResponseSchema.infer

export const GiftCardObjectListResponseSchema = type({
  'pagination?': PaginationSchema.describe('Pagination of the response.'),
  'resources?': type(GiftCardObjectSchema)
    .array()
    .describe('Resources corresponding to the list request.'),
})

export type GiftCardObjectListResponse = typeof GiftCardObjectListResponseSchema.infer

export const IssuerContactInfoSchema = type({
  'alertsEmails?': type('string[]').describe('Email addresses which will receive alerts.'),
  'email?': type('string').describe('The primary contact email address.'),
  'name?': type('string').describe('The primary contact name.'),
  'phone?': type('string').describe('The primary contact phone number.'),
})

export type IssuerContactInfo = typeof IssuerContactInfoSchema.infer

export const SmartTapMerchantDataSchema = type({
  'authenticationKeys?': type(AuthenticationKeySchema)
    .array()
    .describe(
      'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
    ),
  'smartTapMerchantId?': type('string').describe(
    'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
  ),
})

export type SmartTapMerchantData = typeof SmartTapMerchantDataSchema.infer

export const IssuerSchema = type({
  'contactInfo?': IssuerContactInfoSchema.describe('Issuer contact information.'),
  'homepageUrl?': type('string').describe("URL for the issuer's home page."),
  'issuerId?': type('string').describe(
    'The unique identifier for an issuer account. This is automatically generated when the issuer is inserted.',
  ),
  'name?': type('string').describe('The account name of the issuer.'),
  'smartTapMerchantData?': SmartTapMerchantDataSchema.describe(
    'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
  ),
})

export type Issuer = typeof IssuerSchema.infer

export const IssuerListResponseSchema = type({
  'resources?': type(IssuerSchema).array().describe('Resources corresponding to the list request.'),
})

export type IssuerListResponse = typeof IssuerListResponseSchema.infer

export const SignUpInfoSchema = type({
  'classId?': type('string').describe('ID of the class the user can sign up for.'),
})

export type SignUpInfo = typeof SignUpInfoSchema.infer

export const IssuerToUserInfoSchema = type({
  'action?': "'ACTION_UNSPECIFIED' | 'S2AP' | 's2ap' | 'SIGN_UP' | 'signUp'",
  'signUpInfo?': SignUpInfoSchema,
  'url?': type('string').describe('Currently not used, consider deprecating.'),
  'value?': type('string').describe('JSON web token for action S2AP.'),
})

export type IssuerToUserInfo = typeof IssuerToUserInfoSchema.infer

export const LoyaltyClassSchema = type({
  'accountIdLabel?': type('string').describe(
    'The account ID label, such as "Member ID." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
  ),
  'accountNameLabel?': type('string').describe(
    'The account name label, such as "Member Name." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
  ),
  'allowMultipleUsersPerObject?': type('boolean').describe(
    'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
  ),
  'callbackOptions?': CallbackOptionsSchema.describe(
    'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
  ),
  'classTemplateInfo?': ClassTemplateInfoSchema.describe(
    'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
  ),
  'countryCode?': type('string').describe(
    "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
  ),
  'discoverableProgram?': DiscoverableProgramSchema.describe(
    'Information about how the class may be discovered and instantiated from within the Google Pay app.',
  ),
  'enableSmartTap?': type('boolean').describe(
    'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and one of object level `smartTapRedemptionLevel`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
  ),
  'heroImage?': ImageSchema.describe(
    'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
  ),
  'hexBackgroundColor?': type('string').describe(
    'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
  ),
  'homepageUri?': UriSchema.describe(
    "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
  ),
  'id?': type('string').describe(
    "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
  ),
  'imageModulesData?': type(ImageModuleDataSchema)
    .array()
    .describe(
      'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    ),
  'infoModuleData?': InfoModuleDataSchema.describe('Deprecated. Use textModulesData instead.'),
  'issuerName?': type('string').describe(
    'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyClass"`.',
  ),
  'linksModuleData?': LinksModuleDataSchema.describe(
    'Links module data. If links module data is also defined on the object, both will be displayed.',
  ),
  'localizedAccountIdLabel?': LocalizedStringSchema.describe(
    'Translated strings for the account_id_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
  ),
  'localizedAccountNameLabel?': LocalizedStringSchema.describe(
    'Translated strings for the account_name_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
  ),
  'localizedIssuerName?': LocalizedStringSchema.describe(
    'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
  ),
  'localizedProgramName?': LocalizedStringSchema.describe(
    'Translated strings for the program_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
  ),
  'localizedRewardsTier?': LocalizedStringSchema.describe(
    'Translated strings for the rewards_tier. Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
  ),
  'localizedRewardsTierLabel?': LocalizedStringSchema.describe(
    'Translated strings for the rewards_tier_label. Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
  ),
  'localizedSecondaryRewardsTier?': LocalizedStringSchema.describe(
    'Translated strings for the secondary_rewards_tier.',
  ),
  'localizedSecondaryRewardsTierLabel?': LocalizedStringSchema.describe(
    'Translated strings for the secondary_rewards_tier_label.',
  ),
  'locations?': type(LatLongPointSchema)
    .array()
    .describe('Note: This field is currently not supported to trigger geo notifications.'),
  'messages?': type(MessageSchema)
    .array()
    .describe(
      'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    ),
  'multipleDevicesAndHoldersAllowedStatus?': type(
    "'STATUS_UNSPECIFIED' | 'MULTIPLE_HOLDERS' | 'multipleHolders' | 'ONE_USER_ALL_DEVICES' | 'oneUserAllDevices' | 'ONE_USER_ONE_DEVICE' | 'oneUserOneDevice'",
  ).describe(
    'Identifies whether multiple users and devices will save the same object referencing this class.',
  ),
  'programLogo?': ImageSchema.describe(
    'Required. The logo of the loyalty program or company. This logo is displayed in both the details and list views of the app.',
  ),
  'programName?': type('string').describe(
    'Required. The program name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
  ),
  'redemptionIssuers?': type('string[]').describe(
    'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and one of object level `smartTapRedemptionValue`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
  ),
  'review?': ReviewSchema.describe(
    'The review comments set by the platform when a class is marked `approved` or `rejected`.',
  ),
  'reviewStatus?': type(
    "'REVIEW_STATUS_UNSPECIFIED' | 'UNDER_REVIEW' | 'underReview' | 'APPROVED' | 'approved' | 'REJECTED' | 'rejected' | 'DRAFT' | 'draft'",
  ).describe(
    'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
  ),
  'rewardsTier?': type('string').describe(
    'The rewards tier, such as "Gold" or "Platinum." Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
  ),
  'rewardsTierLabel?': type('string').describe(
    'The rewards tier label, such as "Rewards Tier." Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
  ),
  'secondaryRewardsTier?': type('string').describe(
    'The secondary rewards tier, such as "Gold" or "Platinum."',
  ),
  'secondaryRewardsTierLabel?': type('string').describe(
    'The secondary rewards tier label, such as "Rewards Tier."',
  ),
  'securityAnimation?': SecurityAnimationSchema.describe(
    'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
  ),
  'textModulesData?': type(TextModuleDataSchema)
    .array()
    .describe(
      'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    ),
  'version?': type('string').describe('Deprecated'),
  'viewUnlockRequirement?': type(
    "'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED' | 'UNLOCK_NOT_REQUIRED' | 'UNLOCK_REQUIRED_TO_VIEW'",
  ).describe('View Unlock Requirement options for the loyalty card.'),
  'wordMark?': ImageSchema.describe('Deprecated.'),
})

export type LoyaltyClass = typeof LoyaltyClassSchema.infer

export const LoyaltyPointsBalanceSchema = type({
  'double?': type('number').describe(
    'The double form of a balance. Only one of these subtypes (string, int, double, money) should be populated.',
  ),
  'int?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The integer form of a balance. Only one of these subtypes (string, int, double, money) should be populated.',
  ),
  'money?': MoneySchema.describe(
    'The money form of a balance. Only one of these subtypes (string, int, double, money) should be populated.',
  ),
  'string?': type('string').describe(
    'The string form of a balance. Only one of these subtypes (string, int, double, money) should be populated.',
  ),
})

export type LoyaltyPointsBalance = typeof LoyaltyPointsBalanceSchema.infer

export const LoyaltyPointsSchema = type({
  'balance?': LoyaltyPointsBalanceSchema.describe(
    'The account holder\'s loyalty point balance, such as "500" or "$10.00". Recommended maximum length is 7 characters. This is a required field of `loyaltyPoints` and `secondaryLoyaltyPoints`.',
  ),
  'label?': type('string').describe(
    'The loyalty points label, such as "Points". Recommended maximum length is 9 characters.',
  ),
  'localizedLabel?': LocalizedStringSchema.describe(
    'Translated strings for the label. Recommended maximum length is 9 characters.',
  ),
})

export type LoyaltyPoints = typeof LoyaltyPointsSchema.infer

export const LoyaltyObjectSchema = type({
  'accountId?': type('string').describe(
    'The loyalty account identifier. Recommended maximum length is 20 characters.',
  ),
  'accountName?': type('string').describe(
    'The loyalty account holder name, such as "John Smith." Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
  ),
  'appLinkData?': AppLinkDataSchema.describe('Optional information about the partner app link.'),
  'barcode?': BarcodeSchema.describe('The barcode type and value.'),
  'classId?': type('string').describe(
    'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
  ),
  'classReference?': LoyaltyClassSchema.describe(
    'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
  ),
  'disableExpirationNotification?': type('boolean').describe(
    'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
  ),
  'groupingInfo?': GroupingInfoSchema.describe(
    'Information that controls how passes are grouped together.',
  ),
  'hasLinkedDevice?': type('boolean').describe(
    'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
  ),
  'hasUsers?': type('boolean').describe(
    'Indicates if the object has users. This field is set by the platform.',
  ),
  'heroImage?': ImageSchema.describe(
    'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
  ),
  'id?': type('string').describe(
    "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
  ),
  'imageModulesData?': type(ImageModuleDataSchema)
    .array()
    .describe(
      'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    ),
  'infoModuleData?': InfoModuleDataSchema.describe('Deprecated. Use textModulesData instead.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyObject"`.',
  ),
  'linkedOfferIds?': type('string[]').describe(
    'A list of offer objects linked to this loyalty card. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
  ),
  'linksModuleData?': LinksModuleDataSchema.describe(
    'Links module data. If links module data is also defined on the class, both will be displayed.',
  ),
  'locations?': type(LatLongPointSchema)
    .array()
    .describe('Note: This field is currently not supported to trigger geo notifications.'),
  'loyaltyPoints?': LoyaltyPointsSchema.describe(
    'The loyalty reward points label, balance, and type.',
  ),
  'messages?': type(MessageSchema)
    .array()
    .describe(
      'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    ),
  'passConstraints?': PassConstraintsSchema.describe('Pass constraints for the object.'),
  'rotatingBarcode?': RotatingBarcodeSchema.describe('The rotating barcode type and value.'),
  'secondaryLoyaltyPoints?': LoyaltyPointsSchema.describe(
    'The secondary loyalty reward points label, balance, and type. Shown in addition to the primary loyalty points.',
  ),
  'smartTapRedemptionValue?': type('string').describe(
    'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported. If this value is not set but the class level fields `enableSmartTap` and `redemptionIssuers` are set up correctly, the `barcode.value` or the `accountId` fields are used as fallback if present.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'ACTIVE' | 'active' | 'COMPLETED' | 'completed' | 'EXPIRED' | 'expired' | 'INACTIVE' | 'inactive'",
  ).describe(
    'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
  ),
  'textModulesData?': type(TextModuleDataSchema)
    .array()
    .describe(
      'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    ),
  'validTimeInterval?': TimeIntervalSchema.describe(
    "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
  ),
  'version?': type('string').describe('Deprecated'),
})

export type LoyaltyObject = typeof LoyaltyObjectSchema.infer

export const OfferClassSchema = type({
  'allowMultipleUsersPerObject?': type('boolean').describe(
    'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
  ),
  'callbackOptions?': CallbackOptionsSchema.describe(
    'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
  ),
  'classTemplateInfo?': ClassTemplateInfoSchema.describe(
    'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
  ),
  'countryCode?': type('string').describe(
    "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
  ),
  'details?': type('string').describe('The details of the offer.'),
  'enableSmartTap?': type('boolean').describe(
    'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
  ),
  'finePrint?': type('string').describe(
    'The fine print or terms of the offer, such as "20% off any t-shirt at Adam\'s Apparel."',
  ),
  'helpUri?': UriSchema.describe(
    'The help link for the offer, such as `http://myownpersonaldomain.com/help`',
  ),
  'heroImage?': ImageSchema.describe(
    'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
  ),
  'hexBackgroundColor?': type('string').describe(
    'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
  ),
  'homepageUri?': UriSchema.describe(
    "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
  ),
  'id?': type('string').describe(
    "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
  ),
  'imageModulesData?': type(ImageModuleDataSchema)
    .array()
    .describe(
      'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    ),
  'infoModuleData?': InfoModuleDataSchema.describe('Deprecated. Use textModulesData instead.'),
  'issuerName?': type('string').describe(
    'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
  ),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerClass"`.',
  ),
  'linksModuleData?': LinksModuleDataSchema.describe(
    'Links module data. If links module data is also defined on the object, both will be displayed.',
  ),
  'localizedDetails?': LocalizedStringSchema.describe('Translated strings for the details.'),
  'localizedFinePrint?': LocalizedStringSchema.describe('Translated strings for the fine_print.'),
  'localizedIssuerName?': LocalizedStringSchema.describe(
    'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
  ),
  'localizedProvider?': LocalizedStringSchema.describe(
    'Translated strings for the provider. Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
  ),
  'localizedShortTitle?': LocalizedStringSchema.describe(
    'Translated strings for the short title. Recommended maximum length is 20 characters.',
  ),
  'localizedTitle?': LocalizedStringSchema.describe(
    'Translated strings for the title. Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
  ),
  'locations?': type(LatLongPointSchema)
    .array()
    .describe('Note: This field is currently not supported to trigger geo notifications.'),
  'messages?': type(MessageSchema)
    .array()
    .describe(
      'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    ),
  'multipleDevicesAndHoldersAllowedStatus?': type(
    "'STATUS_UNSPECIFIED' | 'MULTIPLE_HOLDERS' | 'multipleHolders' | 'ONE_USER_ALL_DEVICES' | 'oneUserAllDevices' | 'ONE_USER_ONE_DEVICE' | 'oneUserOneDevice'",
  ).describe(
    'Identifies whether multiple users and devices will save the same object referencing this class.',
  ),
  'provider?': type('string').describe(
    'Required. The offer provider (either the aggregator name or merchant name). Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
  ),
  'redemptionChannel?': type(
    "'REDEMPTION_CHANNEL_UNSPECIFIED' | 'INSTORE' | 'instore' | 'ONLINE' | 'online' | 'BOTH' | 'both' | 'TEMPORARY_PRICE_REDUCTION' | 'temporaryPriceReduction'",
  ).describe('Required. The redemption channels applicable to this offer.'),
  'redemptionIssuers?': type('string[]').describe(
    'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
  ),
  'review?': ReviewSchema.describe(
    'The review comments set by the platform when a class is marked `approved` or `rejected`.',
  ),
  'reviewStatus?': type(
    "'REVIEW_STATUS_UNSPECIFIED' | 'UNDER_REVIEW' | 'underReview' | 'APPROVED' | 'approved' | 'REJECTED' | 'rejected' | 'DRAFT' | 'draft'",
  ).describe(
    'Required. The status of the class. This field can be set to `draft` or The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
  ),
  'securityAnimation?': SecurityAnimationSchema.describe(
    'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
  ),
  'shortTitle?': type('string').describe(
    'A shortened version of the title of the offer, such as "20% off," shown to users as a quick reference to the offer contents. Recommended maximum length is 20 characters.',
  ),
  'textModulesData?': type(TextModuleDataSchema)
    .array()
    .describe(
      'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    ),
  'title?': type('string').describe(
    'Required. The title of the offer, such as "20% off any t-shirt." Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
  ),
  'titleImage?': ImageSchema.describe(
    'The title image of the offer. This image is displayed in both the details and list views of the app.',
  ),
  'version?': type('string').describe('Deprecated'),
  'viewUnlockRequirement?': type(
    "'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED' | 'UNLOCK_NOT_REQUIRED' | 'UNLOCK_REQUIRED_TO_VIEW'",
  ).describe('View Unlock Requirement options for the offer.'),
  'wordMark?': ImageSchema.describe('Deprecated.'),
})

export type OfferClass = typeof OfferClassSchema.infer

export const OfferObjectSchema = type({
  'appLinkData?': AppLinkDataSchema.describe('Optional information about the partner app link.'),
  'barcode?': BarcodeSchema.describe('The barcode type and value.'),
  'classId?': type('string').describe(
    'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
  ),
  'classReference?': OfferClassSchema.describe(
    'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
  ),
  'disableExpirationNotification?': type('boolean').describe(
    'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
  ),
  'groupingInfo?': GroupingInfoSchema.describe(
    'Information that controls how passes are grouped together.',
  ),
  'hasLinkedDevice?': type('boolean').describe(
    'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
  ),
  'hasUsers?': type('boolean').describe(
    'Indicates if the object has users. This field is set by the platform.',
  ),
  'heroImage?': ImageSchema.describe(
    'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
  ),
  'id?': type('string').describe(
    "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
  ),
  'imageModulesData?': type(ImageModuleDataSchema)
    .array()
    .describe(
      'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    ),
  'infoModuleData?': InfoModuleDataSchema.describe('Deprecated. Use textModulesData instead.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerObject"`.',
  ),
  'linksModuleData?': LinksModuleDataSchema.describe(
    'Links module data. If links module data is also defined on the class, both will be displayed.',
  ),
  'locations?': type(LatLongPointSchema)
    .array()
    .describe('Note: This field is currently not supported to trigger geo notifications.'),
  'messages?': type(MessageSchema)
    .array()
    .describe(
      'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    ),
  'passConstraints?': PassConstraintsSchema.describe('Pass constraints for the object.'),
  'rotatingBarcode?': RotatingBarcodeSchema.describe('The rotating barcode type and value.'),
  'smartTapRedemptionValue?': type('string').describe(
    'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'ACTIVE' | 'active' | 'COMPLETED' | 'completed' | 'EXPIRED' | 'expired' | 'INACTIVE' | 'inactive'",
  ).describe(
    'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
  ),
  'textModulesData?': type(TextModuleDataSchema)
    .array()
    .describe(
      'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    ),
  'validTimeInterval?': TimeIntervalSchema.describe(
    "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
  ),
  'version?': type('string').describe('Deprecated'),
})

export type OfferObject = typeof OfferObjectSchema.infer

export const TransitClassSchema = type({
  'activationOptions?': ActivationOptionsSchema.describe(
    'Activation options for an activatable ticket.',
  ),
  'allowMultipleUsersPerObject?': type('boolean').describe(
    'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
  ),
  'callbackOptions?': CallbackOptionsSchema.describe(
    'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
  ),
  'classTemplateInfo?': ClassTemplateInfoSchema.describe(
    'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
  ),
  'countryCode?': type('string').describe(
    "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
  ),
  'customCarriageLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the carriage value (`transitObject.ticketLeg.carriage`).',
  ),
  'customCoachLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the coach value (`transitObject.ticketLeg.ticketSeat.coach`).',
  ),
  'customConcessionCategoryLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the transit concession category value (`transitObject.concessionCategory`).',
  ),
  'customConfirmationCodeLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the confirmation code value (`transitObject.purchaseDetails.confirmationCode`).',
  ),
  'customDiscountMessageLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the transit discount message value (`transitObject.purchaseDetails.ticketCost.discountMessage`).',
  ),
  'customFareClassLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the fare class value (`transitObject.ticketLeg.ticketSeat.fareClass`).',
  ),
  'customFareNameLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the transit fare name value (`transitObject.ticketLeg.fareName`).',
  ),
  'customOtherRestrictionsLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the other restrictions value (`transitObject.ticketRestrictions.otherRestrictions`).',
  ),
  'customPlatformLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the boarding platform value (`transitObject.ticketLeg.platform`).',
  ),
  'customPurchaseFaceValueLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the purchase face value (`transitObject.purchaseDetails.ticketCost.faceValue`).',
  ),
  'customPurchasePriceLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the purchase price value (`transitObject.purchaseDetails.ticketCost.purchasePrice`).',
  ),
  'customPurchaseReceiptNumberLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the purchase receipt number value (`transitObject.purchaseDetails.purchaseReceiptNumber`).',
  ),
  'customRouteRestrictionsDetailsLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the route restrictions details value (`transitObject.ticketRestrictions.routeRestrictionsDetails`).',
  ),
  'customRouteRestrictionsLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the route restrictions value (`transitObject.ticketRestrictions.routeRestrictions`).',
  ),
  'customSeatLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the seat location value (`transitObject.ticketLeg.ticketSeat.seat`).',
  ),
  'customTicketNumberLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the ticket number value (`transitObject.ticketNumber`).',
  ),
  'customTimeRestrictionsLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the time restrictions details value (`transitObject.ticketRestrictions.timeRestrictions`).',
  ),
  'customTransitTerminusNameLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the transit terminus name value (`transitObject.ticketLeg.transitTerminusName`).',
  ),
  'customZoneLabel?': LocalizedStringSchema.describe(
    'A custom label to use for the boarding zone value (`transitObject.ticketLeg.zone`).',
  ),
  'enableSingleLegItinerary?': type('boolean').describe(
    'Controls the display of the single-leg itinerary for this class. By default, an itinerary will only display for multi-leg trips.',
  ),
  'enableSmartTap?': type('boolean').describe(
    'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
  ),
  'heroImage?': ImageSchema.describe(
    'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
  ),
  'hexBackgroundColor?': type('string').describe(
    'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
  ),
  'homepageUri?': UriSchema.describe(
    "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
  ),
  'id?': type('string').describe(
    "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
  ),
  'imageModulesData?': type(ImageModuleDataSchema)
    .array()
    .describe(
      'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    ),
  'infoModuleData?': InfoModuleDataSchema.describe('Deprecated. Use textModulesData instead.'),
  'issuerName?': type('string').describe(
    'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
  ),
  'languageOverride?': type('string').describe(
    'If this field is present, transit tickets served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
  ),
  'linksModuleData?': LinksModuleDataSchema.describe(
    'Links module data. If links module data is also defined on the object, both will be displayed.',
  ),
  'localizedIssuerName?': LocalizedStringSchema.describe(
    'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
  ),
  'locations?': type(LatLongPointSchema)
    .array()
    .describe('Note: This field is currently not supported to trigger geo notifications.'),
  'logo?': ImageSchema.describe(
    'Required. The logo image of the ticket. This image is displayed in the card detail view of the app.',
  ),
  'messages?': type(MessageSchema)
    .array()
    .describe(
      'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    ),
  'multipleDevicesAndHoldersAllowedStatus?': type(
    "'STATUS_UNSPECIFIED' | 'MULTIPLE_HOLDERS' | 'multipleHolders' | 'ONE_USER_ALL_DEVICES' | 'oneUserAllDevices' | 'ONE_USER_ONE_DEVICE' | 'oneUserOneDevice'",
  ).describe(
    'Identifies whether multiple users and devices will save the same object referencing this class.',
  ),
  'redemptionIssuers?': type('string[]').describe(
    'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
  ),
  'review?': ReviewSchema.describe(
    'The review comments set by the platform when a class is marked `approved` or `rejected`.',
  ),
  'reviewStatus?': type(
    "'REVIEW_STATUS_UNSPECIFIED' | 'UNDER_REVIEW' | 'underReview' | 'APPROVED' | 'approved' | 'REJECTED' | 'rejected' | 'DRAFT' | 'draft'",
  ).describe(
    'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
  ),
  'securityAnimation?': SecurityAnimationSchema.describe(
    'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
  ),
  'textModulesData?': type(TextModuleDataSchema)
    .array()
    .describe(
      'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    ),
  'transitOperatorName?': LocalizedStringSchema.describe('The name of the transit operator.'),
  'transitType?': type(
    "'TRANSIT_TYPE_UNSPECIFIED' | 'BUS' | 'bus' | 'RAIL' | 'rail' | 'TRAM' | 'tram' | 'FERRY' | 'ferry' | 'OTHER' | 'other'",
  ).describe('Required. The type of transit this class represents, such as "bus".'),
  'version?': type('string').describe('Deprecated'),
  'viewUnlockRequirement?': type(
    "'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED' | 'UNLOCK_NOT_REQUIRED' | 'UNLOCK_REQUIRED_TO_VIEW'",
  ).describe('View Unlock Requirement options for the transit ticket.'),
  'watermark?': ImageSchema.describe("Watermark image to display on the user's device."),
  'wordMark?': ImageSchema.describe('Deprecated.'),
})

export type TransitClass = typeof TransitClassSchema.infer

export const TicketCostSchema = type({
  'discountMessage?': LocalizedStringSchema.describe(
    'A message describing any kind of discount that was applied.',
  ),
  'faceValue?': MoneySchema.describe('The face value of the ticket.'),
  'purchasePrice?': MoneySchema.describe(
    'The actual purchase price of the ticket, after tax and/or discounts.',
  ),
})

export type TicketCost = typeof TicketCostSchema.infer

export const PurchaseDetailsSchema = type({
  'accountId?': type('string').describe('ID of the account used to purchase the ticket.'),
  'confirmationCode?': type('string').describe(
    'The confirmation code for the purchase. This may be the same for multiple different tickets and is used to group tickets together.',
  ),
  'purchaseDateTime?': type('string').describe(
    'The purchase date/time of the ticket. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. Without offset information, some rich features may not be available.',
  ),
  'purchaseReceiptNumber?': type('string').describe(
    'Receipt number/identifier for tracking the ticket purchase via the body that sold the ticket.',
  ),
  'ticketCost?': TicketCostSchema.describe('The cost of the ticket.'),
})

export type PurchaseDetails = typeof PurchaseDetailsSchema.infer

export const TicketSeatSchema = type({
  'coach?': type('string').describe(
    'The identifier of the train car or coach in which the ticketed seat is located. Eg. "10"',
  ),
  'customFareClass?': LocalizedStringSchema.describe(
    'A custome fare class to be used if no `fareClass` applies. Both `fareClass` and `customFareClass` may not be set.',
  ),
  'fareClass?': type(
    "'FARE_CLASS_UNSPECIFIED' | 'ECONOMY' | 'economy' | 'FIRST' | 'first' | 'BUSINESS' | 'business'",
  ).describe('The fare class of the ticketed seat.'),
  'seat?': type('string').describe(
    'The identifier of where the ticketed seat is located. Eg. "42". If there is no specific identifier, use `seatAssigment` instead.',
  ),
  'seatAssignment?': LocalizedStringSchema.describe(
    'The passenger\'s seat assignment. Eg. "no specific seat". To be used when there is no specific identifier to use in `seat`.',
  ),
})

export type TicketSeat = typeof TicketSeatSchema.infer

export const TicketLegSchema = type({
  'arrivalDateTime?': type('string').describe(
    'The date/time of arrival. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the destination station. For example, if the event occurs at the 20th hour of June 5th, 2018 at the destination station, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the destination station is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
  ),
  'carriage?': type('string').describe(
    'The train or ship name/number that the passsenger needs to board.',
  ),
  'departureDateTime?': type('string').describe(
    'The date/time of departure. This is required if there is no validity time interval set on the transit object. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the origin station. For example, if the departure occurs at the 20th hour of June 5th, 2018 at the origin station, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the origin station is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
  ),
  'destinationName?': LocalizedStringSchema.describe('The destination name.'),
  'destinationStationCode?': type('string').describe('The destination station code.'),
  'fareName?': LocalizedStringSchema.describe(
    'Short description/name of the fare for this leg of travel. Eg "Anytime Single Use".',
  ),
  'originName?': LocalizedStringSchema.describe(
    'The name of the origin station. This is required if `desinationName` is present or if `originStationCode` is not present.',
  ),
  'originStationCode?': type('string').describe(
    'The origin station code. This is required if `destinationStationCode` is present or if `originName` is not present.',
  ),
  'platform?': type('string').describe(
    'The platform or gate where the passenger can board the carriage.',
  ),
  'ticketSeat?': TicketSeatSchema.describe(
    'The reserved seat for the passenger(s). If more than one seat is to be specified then use the `ticketSeats` field instead. Both `ticketSeat` and `ticketSeats` may not be set.',
  ),
  'ticketSeats?': type(TicketSeatSchema)
    .array()
    .describe(
      'The reserved seat for the passenger(s). If only one seat is to be specified then use the `ticketSeat` field instead. Both `ticketSeat` and `ticketSeats` may not be set.',
    ),
  'transitOperatorName?': LocalizedStringSchema.describe(
    'The name of the transit operator that is operating this leg of a trip.',
  ),
  'transitTerminusName?': LocalizedStringSchema.describe(
    'Terminus station or destination of the train/bus/etc.',
  ),
  'zone?': type('string').describe('The zone of boarding within the platform.'),
})

export type TicketLeg = typeof TicketLegSchema.infer

export const TicketRestrictionsSchema = type({
  'otherRestrictions?': LocalizedStringSchema.describe(
    'Extra restrictions that don\'t fall under the "route" or "time" categories.',
  ),
  'routeRestrictions?': LocalizedStringSchema.describe(
    'Restrictions about routes that may be taken. For example, this may be the string "Reserved CrossCountry trains only".',
  ),
  'routeRestrictionsDetails?': LocalizedStringSchema.describe(
    'More details about the above `routeRestrictions`.',
  ),
  'timeRestrictions?': LocalizedStringSchema.describe(
    'Restrictions about times this ticket may be used.',
  ),
})

export type TicketRestrictions = typeof TicketRestrictionsSchema.infer

export const TransitObjectSchema = type({
  'activationStatus?': ActivationStatusSchema.describe(
    'The activation status for the object. Required if the class has `activationOptions` set.',
  ),
  'appLinkData?': AppLinkDataSchema.describe('Optional information about the partner app link.'),
  'barcode?': BarcodeSchema.describe('The barcode type and value.'),
  'classId?': type('string').describe(
    'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
  ),
  'classReference?': TransitClassSchema.describe(
    'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
  ),
  'concessionCategory?': type(
    "'CONCESSION_CATEGORY_UNSPECIFIED' | 'ADULT' | 'adult' | 'CHILD' | 'child' | 'SENIOR' | 'senior'",
  ).describe('The concession category for the ticket.'),
  'customConcessionCategory?': LocalizedStringSchema.describe(
    'A custom concession category to use when `concessionCategory` does not provide the right option. Both `concessionCategory` and `customConcessionCategory` may not be set.',
  ),
  'customTicketStatus?': LocalizedStringSchema.describe(
    'A custom status to use for the ticket status value when `ticketStatus` does not provide the right option. Both `ticketStatus` and `customTicketStatus` may not be set.',
  ),
  'deviceContext?': DeviceContextSchema.describe('Device context associated with the object.'),
  'disableExpirationNotification?': type('boolean').describe(
    'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
  ),
  'groupingInfo?': GroupingInfoSchema.describe(
    'Information that controls how passes are grouped together.',
  ),
  'hasLinkedDevice?': type('boolean').describe(
    'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
  ),
  'hasUsers?': type('boolean').describe(
    'Indicates if the object has users. This field is set by the platform.',
  ),
  'heroImage?': ImageSchema.describe(
    'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
  ),
  'hexBackgroundColor?': type('string').describe(
    'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
  ),
  'id?': type('string').describe(
    "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
  ),
  'imageModulesData?': type(ImageModuleDataSchema)
    .array()
    .describe(
      'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    ),
  'infoModuleData?': InfoModuleDataSchema.describe('Deprecated. Use textModulesData instead.'),
  'linksModuleData?': LinksModuleDataSchema.describe(
    'Links module data. If links module data is also defined on the class, both will be displayed.',
  ),
  'locations?': type(LatLongPointSchema)
    .array()
    .describe('Note: This field is currently not supported to trigger geo notifications.'),
  'messages?': type(MessageSchema)
    .array()
    .describe(
      'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    ),
  'passConstraints?': PassConstraintsSchema.describe('Pass constraints for the object.'),
  'passengerNames?': type('string').describe(
    'The name(s) of the passengers the ticket is assigned to. The above `passengerType` field is meant to give Google context on this field.',
  ),
  'passengerType?': type(
    "'PASSENGER_TYPE_UNSPECIFIED' | 'SINGLE_PASSENGER' | 'singlePassenger' | 'MULTIPLE_PASSENGERS' | 'multiplePassengers'",
  ).describe('The number of passengers.'),
  'purchaseDetails?': PurchaseDetailsSchema.describe('Purchase details for this ticket.'),
  'rotatingBarcode?': RotatingBarcodeSchema.describe('The rotating barcode type and value.'),
  'smartTapRedemptionValue?': type('string').describe(
    'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
  ),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'ACTIVE' | 'active' | 'COMPLETED' | 'completed' | 'EXPIRED' | 'expired' | 'INACTIVE' | 'inactive'",
  ).describe(
    'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
  ),
  'textModulesData?': type(TextModuleDataSchema)
    .array()
    .describe(
      'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    ),
  'ticketLeg?': TicketLegSchema.describe(
    'A single ticket leg contains departure and arrival information along with boarding and seating information. If more than one leg is to be specified then use the `ticketLegs` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
  ),
  'ticketLegs?': type(TicketLegSchema)
    .array()
    .describe(
      'Each ticket may contain one or more legs. Each leg contains departure and arrival information along with boarding and seating information. If only one leg is to be specified then use the `ticketLeg` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
    ),
  'ticketNumber?': type('string').describe(
    "The number of the ticket. This is a unique identifier for the ticket in the transit operator's system.",
  ),
  'ticketRestrictions?': TicketRestrictionsSchema.describe(
    'Information about what kind of restrictions there are on using this ticket. For example, which days of the week it must be used, or which routes are allowed to be taken.',
  ),
  'ticketStatus?': type(
    "'TICKET_STATUS_UNSPECIFIED' | 'USED' | 'used' | 'REFUNDED' | 'refunded' | 'EXCHANGED' | 'exchanged'",
  ).describe(
    'The status of the ticket. For states which affect display, use the `state` field instead.',
  ),
  'tripId?': type('string').describe(
    'This id is used to group tickets together if the user has saved multiple tickets for the same trip.',
  ),
  'tripType?': type(
    "'TRIP_TYPE_UNSPECIFIED' | 'ROUND_TRIP' | 'roundTrip' | 'ONE_WAY' | 'oneWay'",
  ).describe(
    'Required. The type of trip this transit object represents. Used to determine the pass title and/or which symbol to use between the origin and destination.',
  ),
  'validTimeInterval?': TimeIntervalSchema.describe(
    "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
  ),
  'version?': type('string').describe('Deprecated'),
})

export type TransitObject = typeof TransitObjectSchema.infer

export const ResourcesSchema = type({
  'eventTicketClasses?': type(EventTicketClassSchema).array(),
  'eventTicketObjects?': type(EventTicketObjectSchema).array(),
  'flightClasses?': type(FlightClassSchema).array(),
  'flightObjects?': type(FlightObjectSchema).array(),
  'giftCardClasses?': type(GiftCardClassSchema).array(),
  'giftCardObjects?': type(GiftCardObjectSchema).array(),
  'loyaltyClasses?': type(LoyaltyClassSchema).array(),
  'loyaltyObjects?': type(LoyaltyObjectSchema).array(),
  'offerClasses?': type(OfferClassSchema).array(),
  'offerObjects?': type(OfferObjectSchema).array(),
  'transitClasses?': type(TransitClassSchema).array(),
  'transitObjects?': type(TransitObjectSchema).array(),
})

export type Resources = typeof ResourcesSchema.infer

export const JwtInsertResponseSchema = type({
  'resources?': ResourcesSchema.describe(
    'Data that corresponds to the ids of the provided classes and objects in the JWT. resources will only include the non-empty arrays (i.e. if the JWT only includes eventTicketObjects, then that is the only field that will be present in resources).',
  ),
  'saveUri?': type('string').describe(
    'A URI that, when opened, will allow the end user to save the object(s) identified in the JWT to their Google account.',
  ),
})

export type JwtInsertResponse = typeof JwtInsertResponseSchema.infer

export const JwtResourceSchema = type({
  'jwt?': type('string').describe(
    'A string representing a JWT of the format described at https://developers.google.com/pay/passes/reference/s2w-reference#google-pay-api-for-passes-jwt',
  ),
})

export type JwtResource = typeof JwtResourceSchema.infer

export const LoyaltyClassAddMessageResponseSchema = type({
  'resource?': LoyaltyClassSchema.describe('The updated LoyaltyClass resource.'),
})

export type LoyaltyClassAddMessageResponse = typeof LoyaltyClassAddMessageResponseSchema.infer

export const LoyaltyClassListResponseSchema = type({
  'pagination?': PaginationSchema.describe('Pagination of the response.'),
  'resources?': type(LoyaltyClassSchema)
    .array()
    .describe('Resources corresponding to the list request.'),
})

export type LoyaltyClassListResponse = typeof LoyaltyClassListResponseSchema.infer

export const LoyaltyObjectAddMessageResponseSchema = type({
  'resource?': LoyaltyObjectSchema.describe('The updated LoyaltyObject resource.'),
})

export type LoyaltyObjectAddMessageResponse = typeof LoyaltyObjectAddMessageResponseSchema.infer

export const LoyaltyObjectListResponseSchema = type({
  'pagination?': PaginationSchema.describe('Pagination of the response.'),
  'resources?': type(LoyaltyObjectSchema)
    .array()
    .describe('Resources corresponding to the list request.'),
})

export type LoyaltyObjectListResponse = typeof LoyaltyObjectListResponseSchema.infer

export const MediaSchema = type({
  'algorithm?': type('string').describe(
    'Deprecated, use one of explicit hash type fields instead. Algorithm used for calculating the hash. As of 2011/01/21, "MD5" is the only possible value for this field. New values may be added at any time.',
  ),
  'bigstoreObjectRef?': type('string').describe('Use object_id instead.'),
  'blobRef?': type('string').describe(
    'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
  ),
  'blobstore2Info?': Blobstore2InfoSchema.describe(
    'Blobstore v2 info, set if reference_type is BLOBSTORE_REF and it refers to a v2 blob.',
  ),
  'compositeMedia?': type(CompositeMediaSchema)
    .array()
    .describe(
      'A composite media composed of one or more media objects, set if reference_type is COMPOSITE_MEDIA. The media length field must be set to the sum of the lengths of all composite media objects. Note: All composite media must have length specified.',
    ),
  'contentType?': type('string').describe('MIME type of the data'),
  'contentTypeInfo?': ContentTypeInfoSchema.describe(
    'Extended content type information provided for Scotty uploads.',
  ),
  'cosmoBinaryReference?': type('string').describe(
    "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
  ),
  'crc32cHash?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'For Scotty Uploads: Scotty-provided hashes for uploads For Scotty Downloads: (WARNING: DO NOT USE WITHOUT PERMISSION FROM THE SCOTTY TEAM.) A Hash provided by the agent to be used to verify the data being downloaded. Currently only supported for inline payloads. Further, only crc32c_hash is currently supported.',
  ),
  'diffChecksumsResponse?': DiffChecksumsResponseSchema.describe(
    'Set if reference_type is DIFF_CHECKSUMS_RESPONSE.',
  ),
  'diffDownloadResponse?': DiffDownloadResponseSchema.describe(
    'Set if reference_type is DIFF_DOWNLOAD_RESPONSE.',
  ),
  'diffUploadRequest?': DiffUploadRequestSchema.describe(
    'Set if reference_type is DIFF_UPLOAD_REQUEST.',
  ),
  'diffUploadResponse?': DiffUploadResponseSchema.describe(
    'Set if reference_type is DIFF_UPLOAD_RESPONSE.',
  ),
  'diffVersionResponse?': DiffVersionResponseSchema.describe(
    'Set if reference_type is DIFF_VERSION_RESPONSE.',
  ),
  'downloadParameters?': DownloadParametersSchema.describe('Parameters for a media download.'),
  'filename?': type('string').describe('Original file name'),
  'hash?': type('string').describe(
    'Deprecated, use one of explicit hash type fields instead. These two hash related fields will only be populated on Scotty based media uploads and will contain the content of the hash group in the NotificationRequest: http://cs/#google3/uploader/service/proto/upload_listener.proto&q=class:Hash Hex encoded hash value of the uploaded media.',
  ),
  'hashVerified?': type('boolean').describe(
    "For Scotty uploads only. If a user sends a hash code and the backend has requested that Scotty verify the upload against the client hash, Scotty will perform the check on behalf of the backend and will reject it if the hashes don't match. This is set to true if Scotty performed this verification.",
  ),
  'inline?': type('string').describe('Media data, set if reference_type is INLINE'),
  'isPotentialRetry?': type('boolean').describe(
    '|is_potential_retry| is set false only when Scotty is certain that it has not sent the request before. When a client resumes an upload, this field must be set true in agent calls, because Scotty cannot be certain that it has never sent the request before due to potential failure in the session state persistence.',
  ),
  'length?': type('string').describe('Size of the data, in bytes'),
  'md5Hash?': type('string').describe('Scotty-provided MD5 hash for an upload.'),
  'mediaId?': type('string').describe(
    'Media id to forward to the operation GetMedia. Can be set if reference_type is GET_MEDIA.',
  ),
  'objectId?': ObjectIdSchema.describe(
    'Reference to a TI Blob, set if reference_type is BIGSTORE_REF.',
  ),
  'path?': type('string').describe('Path to the data, set if reference_type is PATH'),
  'referenceType?': type(
    "'PATH' | 'BLOB_REF' | 'INLINE' | 'GET_MEDIA' | 'COMPOSITE_MEDIA' | 'BIGSTORE_REF' | 'DIFF_VERSION_RESPONSE' | 'DIFF_CHECKSUMS_RESPONSE' | 'DIFF_DOWNLOAD_RESPONSE' | 'DIFF_UPLOAD_REQUEST' | 'DIFF_UPLOAD_RESPONSE' | 'COSMO_BINARY_REFERENCE' | 'ARBITRARY_BYTES'",
  ).describe('Describes what the field reference contains.'),
  'sha1Hash?': type('string').describe('Scotty-provided SHA1 hash for an upload.'),
  'sha256Hash?': type('string').describe('Scotty-provided SHA256 hash for an upload.'),
  'timestamp?': type('string').describe(
    'Time at which the media data was last updated, in milliseconds since UNIX epoch',
  ),
  'token?': type('string').describe('A unique fingerprint/version id for the media data'),
}).describe('A reference to data stored on the filesystem, on GFS or in blobstore.')

export type Media = typeof MediaSchema.infer

export const MediaRequestInfoSchema = type({
  'currentBytes?': type('string').describe('The number of current bytes uploaded or downloaded.'),
  'customData?': type('string').describe(
    'Data to be copied to backend requests. Custom data is returned to Scotty in the agent_state field, which Scotty will then provide in subsequent upload notifications.',
  ),
  'diffObjectVersion?': type('string').describe(
    "Set if the http request info is diff encoded. The value of this field is the version number of the base revision. This is corresponding to Apiary's mediaDiffObjectVersion (//depot/google3/java/com/google/api/server/media/variable/DiffObjectVersionVariable.java). See go/esf-scotty-diff-upload for more information.",
  ),
  'finalStatus?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The existence of the final_status field indicates that this is the last call to the agent for this request_id. http://google3/uploader/agent/scotty_agent.proto?l=737&rcl=347601929',
  ),
  'notificationType?': type("'START' | 'PROGRESS' | 'END' | 'RESPONSE_SENT' | 'ERROR'").describe(
    'The type of notification received from Scotty.',
  ),
  'requestId?': type('string').describe('The Scotty request ID.'),
  'totalBytes?': type('string').describe('The total size of the file.'),
  'totalBytesIsEstimated?': type('boolean').describe(
    'Whether the total bytes field contains an estimated data.',
  ),
}).describe('Extra information added to operations that support Scotty media requests.')

export type MediaRequestInfo = typeof MediaRequestInfoSchema.infer

export const ModifyLinkedOfferObjectsSchema = type({
  'addLinkedOfferObjectIds?': type('string[]').describe(
    'The linked offer object ids to add to the object.',
  ),
  'removeLinkedOfferObjectIds?': type('string[]').describe(
    'The linked offer object ids to remove from the object.',
  ),
})

export type ModifyLinkedOfferObjects = typeof ModifyLinkedOfferObjectsSchema.infer

export const ModifyLinkedOfferObjectsRequestSchema = type({
  'linkedOfferObjectIds?': ModifyLinkedOfferObjectsSchema.describe(
    'The linked offer object ids to add or remove from the object.',
  ),
})

export type ModifyLinkedOfferObjectsRequest = typeof ModifyLinkedOfferObjectsRequestSchema.infer

export const OfferClassAddMessageResponseSchema = type({
  'resource?': OfferClassSchema.describe('The updated OfferClass resource.'),
})

export type OfferClassAddMessageResponse = typeof OfferClassAddMessageResponseSchema.infer

export const OfferClassListResponseSchema = type({
  'pagination?': PaginationSchema.describe('Pagination of the response.'),
  'resources?': type(OfferClassSchema)
    .array()
    .describe('Resources corresponding to the list request.'),
})

export type OfferClassListResponse = typeof OfferClassListResponseSchema.infer

export const OfferObjectAddMessageResponseSchema = type({
  'resource?': OfferObjectSchema.describe('The updated OfferObject resource.'),
})

export type OfferObjectAddMessageResponse = typeof OfferObjectAddMessageResponseSchema.infer

export const OfferObjectListResponseSchema = type({
  'pagination?': PaginationSchema.describe('Pagination of the response.'),
  'resources?': type(OfferObjectSchema)
    .array()
    .describe('Resources corresponding to the list request.'),
})

export type OfferObjectListResponse = typeof OfferObjectListResponseSchema.infer

export const PermissionSchema = type({
  'emailAddress?': type('string').describe(
    'The email address of the user, group, or service account to which this permission refers to.',
  ),
  'role?': type(
    "'ROLE_UNSPECIFIED' | 'OWNER' | 'owner' | 'READER' | 'reader' | 'WRITER' | 'writer'",
  ).describe('The role granted by this permission.'),
})

export type Permission = typeof PermissionSchema.infer

export const PermissionsSchema = type({
  'issuerId?': type('string').describe('ID of the issuer the list of permissions refer to.'),
  'permissions?': type(PermissionSchema)
    .array()
    .describe('The complete list of permissions for the issuer account.'),
})

export type Permissions = typeof PermissionsSchema.infer

export const PrivateTextSchema = type({
  'body?': LocalizedStringSchema.describe('Translated strings for the body.'),
  'header?': LocalizedStringSchema.describe('Translated strings for the header.'),
}).describe('Private data for TextModule. This data will be rendered as a TextModule for a pass.')

export type PrivateText = typeof PrivateTextSchema.infer

export const PrivateUriSchema = type({
  'description?': LocalizedStringSchema.describe(
    "The URI's title appearing in the app as text and its translated strings. Recommended maximum is 20 characters to ensure the full string is displayed on smaller screens.",
  ),
  'uri?': type('string').describe(
    'The location of a web page, image, or other resource. URIs in the `LinksModuleData` can have different prefixes indicating the type of URI (a link to a web page, a link to a map, a telephone number, or an email address).',
  ),
}).describe('Private data for LinkModule. This data will be rendered as the LinkModule for a pass.')

export type PrivateUri = typeof PrivateUriSchema.infer

export const SmartTapSchema = type({
  'id?': type('string').describe(
    'The unique identifier for a smart tap. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is the Smart Tap id. The Smart Tap id is a Base64 encoded string which represents the id which was generated by the Google Pay app.',
  ),
  'infos?': type(IssuerToUserInfoSchema).array().describe('Communication from merchant to user.'),
  'kind?': type('string').describe(
    'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#smartTap"`.',
  ),
  'merchantId?': type('string').describe(
    'Smart Tap merchant ID of who engaged in the Smart Tap interaction.',
  ),
})

export type SmartTap = typeof SmartTapSchema.infer

export const TransitClassAddMessageResponseSchema = type({
  'resource?': TransitClassSchema.describe('The updated TransitClass resource.'),
})

export type TransitClassAddMessageResponse = typeof TransitClassAddMessageResponseSchema.infer

export const TransitClassListResponseSchema = type({
  'pagination?': PaginationSchema.describe('Pagination of the response.'),
  'resources?': type(TransitClassSchema)
    .array()
    .describe('Resources corresponding to the list request.'),
})

export type TransitClassListResponse = typeof TransitClassListResponseSchema.infer

export const TransitObjectAddMessageResponseSchema = type({
  'resource?': TransitObjectSchema.describe('The updated TransitObject resource.'),
})

export type TransitObjectAddMessageResponse = typeof TransitObjectAddMessageResponseSchema.infer

export const TransitObjectListResponseSchema = type({
  'pagination?': PaginationSchema.describe('Pagination of the response.'),
  'resources?': type(TransitObjectSchema)
    .array()
    .describe('Resources corresponding to the list request.'),
})

export type TransitObjectListResponse = typeof TransitObjectListResponseSchema.infer

export const UploadPrivateDataRequestSchema = type({
  'issuerId?': type('string').describe('The ID of the issuer sending the data.'),
  'text?': PrivateTextSchema.describe('Private text data of the user.'),
  'uri?': PrivateUriSchema.describe('Private URIs of the user.'),
}).describe('Request for sending user private Text or URI by the Issuer.')

export type UploadPrivateDataRequest = typeof UploadPrivateDataRequestSchema.infer

export const UploadPrivateDataResponseSchema = type({
  'privateContentId?': type('string').describe(
    'A 64-bit content id for the private data that was uploaded by the Issuer.',
  ),
}).describe('Response for uploading user private data (text or URIs)')

export type UploadPrivateDataResponse = typeof UploadPrivateDataResponseSchema.infer

export const UploadPrivateImageRequestSchema = type({
  'blob?': MediaSchema.describe('A reference to the image payload that was uploaded by Scotty.'),
  'mediaRequestInfo?': MediaRequestInfoSchema.describe(
    'Extra information about the uploaded media.',
  ),
}).describe("Request to upload user's private images by Issuers to be used in passes.")

export type UploadPrivateImageRequest = typeof UploadPrivateImageRequestSchema.infer

export const UploadPrivateImageResponseSchema = type({
  'privateContentId?': type('string').describe(
    'A 64-bit content id for the image that was uploaded by the Issuer.',
  ),
}).describe('Response for uploading the private image')

export type UploadPrivateImageResponse = typeof UploadPrivateImageResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'issuerId?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'token?': 'string',
    })['~standard'],
  },
  response: { '~standard': EventTicketClassListResponseSchema['~standard'] },
})

export const postWalletobjectsV1EventTicketClassHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': EventTicketClassSchema['~standard'] },
  response: { '~standard': EventTicketClassSchema['~standard'] },
})

export const getWalletobjectsV1EventTicketClassResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EventTicketClassSchema['~standard'] },
})

export const putWalletobjectsV1EventTicketClassResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': EventTicketClassSchema['~standard'] },
  response: { '~standard': EventTicketClassSchema['~standard'] },
})

export const patchWalletobjectsV1EventTicketClassResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': EventTicketClassSchema['~standard'] },
  response: { '~standard': EventTicketClassSchema['~standard'] },
})

export const postWalletobjectsV1EventTicketClassResourceIdAddMessageHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AddMessageRequestSchema['~standard'] },
  response: { '~standard': EventTicketClassAddMessageResponseSchema['~standard'] },
})

export const getWalletobjectsV1EventTicketObjectHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'classId?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'token?': 'string',
    })['~standard'],
  },
  response: { '~standard': EventTicketObjectListResponseSchema['~standard'] },
})

export const postWalletobjectsV1EventTicketObjectHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': EventTicketObjectSchema['~standard'] },
  response: { '~standard': EventTicketObjectSchema['~standard'] },
})

export const getWalletobjectsV1EventTicketObjectResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EventTicketObjectSchema['~standard'] },
})

export const putWalletobjectsV1EventTicketObjectResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': EventTicketObjectSchema['~standard'] },
  response: { '~standard': EventTicketObjectSchema['~standard'] },
})

export const patchWalletobjectsV1EventTicketObjectResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': EventTicketObjectSchema['~standard'] },
  response: { '~standard': EventTicketObjectSchema['~standard'] },
})

export const postWalletobjectsV1EventTicketObjectResourceIdAddMessageHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AddMessageRequestSchema['~standard'] },
  response: { '~standard': EventTicketObjectAddMessageResponseSchema['~standard'] },
})

export const postWalletobjectsV1EventTicketObjectResourceIdModifyLinkedOfferObjectsHandler =
  defineHandler({
    param: { '~standard': type({ resourceId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    json: { '~standard': ModifyLinkedOfferObjectsRequestSchema['~standard'] },
    response: { '~standard': EventTicketObjectSchema['~standard'] },
  })

export const getWalletobjectsV1FlightClassHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'issuerId?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'token?': 'string',
    })['~standard'],
  },
  response: { '~standard': FlightClassListResponseSchema['~standard'] },
})

export const postWalletobjectsV1FlightClassHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': FlightClassSchema['~standard'] },
  response: { '~standard': FlightClassSchema['~standard'] },
})

export const getWalletobjectsV1FlightClassResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': FlightClassSchema['~standard'] },
})

export const putWalletobjectsV1FlightClassResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': FlightClassSchema['~standard'] },
  response: { '~standard': FlightClassSchema['~standard'] },
})

export const patchWalletobjectsV1FlightClassResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': FlightClassSchema['~standard'] },
  response: { '~standard': FlightClassSchema['~standard'] },
})

export const postWalletobjectsV1FlightClassResourceIdAddMessageHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AddMessageRequestSchema['~standard'] },
  response: { '~standard': FlightClassAddMessageResponseSchema['~standard'] },
})

export const getWalletobjectsV1FlightObjectHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'classId?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'token?': 'string',
    })['~standard'],
  },
  response: { '~standard': FlightObjectListResponseSchema['~standard'] },
})

export const postWalletobjectsV1FlightObjectHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': FlightObjectSchema['~standard'] },
  response: { '~standard': FlightObjectSchema['~standard'] },
})

export const getWalletobjectsV1FlightObjectResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': FlightObjectSchema['~standard'] },
})

export const putWalletobjectsV1FlightObjectResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': FlightObjectSchema['~standard'] },
  response: { '~standard': FlightObjectSchema['~standard'] },
})

export const patchWalletobjectsV1FlightObjectResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': FlightObjectSchema['~standard'] },
  response: { '~standard': FlightObjectSchema['~standard'] },
})

export const postWalletobjectsV1FlightObjectResourceIdAddMessageHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AddMessageRequestSchema['~standard'] },
  response: { '~standard': FlightObjectAddMessageResponseSchema['~standard'] },
})

export const getWalletobjectsV1GenericClassHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'issuerId?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'token?': 'string',
    })['~standard'],
  },
  response: { '~standard': GenericClassListResponseSchema['~standard'] },
})

export const postWalletobjectsV1GenericClassHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GenericClassSchema['~standard'] },
  response: { '~standard': GenericClassSchema['~standard'] },
})

export const getWalletobjectsV1GenericClassResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GenericClassSchema['~standard'] },
})

export const putWalletobjectsV1GenericClassResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GenericClassSchema['~standard'] },
  response: { '~standard': GenericClassSchema['~standard'] },
})

export const patchWalletobjectsV1GenericClassResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GenericClassSchema['~standard'] },
  response: { '~standard': GenericClassSchema['~standard'] },
})

export const getWalletobjectsV1GenericObjectHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'classId?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'token?': 'string',
    })['~standard'],
  },
  response: { '~standard': GenericObjectListResponseSchema['~standard'] },
})

export const postWalletobjectsV1GenericObjectHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GenericObjectSchema['~standard'] },
  response: { '~standard': GenericObjectSchema['~standard'] },
})

export const getWalletobjectsV1GenericObjectResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GenericObjectSchema['~standard'] },
})

export const putWalletobjectsV1GenericObjectResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GenericObjectSchema['~standard'] },
  response: { '~standard': GenericObjectSchema['~standard'] },
})

export const patchWalletobjectsV1GenericObjectResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GenericObjectSchema['~standard'] },
  response: { '~standard': GenericObjectSchema['~standard'] },
})

export const getWalletobjectsV1GiftCardClassHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'issuerId?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'token?': 'string',
    })['~standard'],
  },
  response: { '~standard': GiftCardClassListResponseSchema['~standard'] },
})

export const postWalletobjectsV1GiftCardClassHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GiftCardClassSchema['~standard'] },
  response: { '~standard': GiftCardClassSchema['~standard'] },
})

export const getWalletobjectsV1GiftCardClassResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GiftCardClassSchema['~standard'] },
})

export const putWalletobjectsV1GiftCardClassResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GiftCardClassSchema['~standard'] },
  response: { '~standard': GiftCardClassSchema['~standard'] },
})

export const patchWalletobjectsV1GiftCardClassResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GiftCardClassSchema['~standard'] },
  response: { '~standard': GiftCardClassSchema['~standard'] },
})

export const postWalletobjectsV1GiftCardClassResourceIdAddMessageHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AddMessageRequestSchema['~standard'] },
  response: { '~standard': GiftCardClassAddMessageResponseSchema['~standard'] },
})

export const getWalletobjectsV1GiftCardObjectHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'classId?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'token?': 'string',
    })['~standard'],
  },
  response: { '~standard': GiftCardObjectListResponseSchema['~standard'] },
})

export const postWalletobjectsV1GiftCardObjectHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GiftCardObjectSchema['~standard'] },
  response: { '~standard': GiftCardObjectSchema['~standard'] },
})

export const getWalletobjectsV1GiftCardObjectResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GiftCardObjectSchema['~standard'] },
})

export const putWalletobjectsV1GiftCardObjectResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GiftCardObjectSchema['~standard'] },
  response: { '~standard': GiftCardObjectSchema['~standard'] },
})

export const patchWalletobjectsV1GiftCardObjectResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GiftCardObjectSchema['~standard'] },
  response: { '~standard': GiftCardObjectSchema['~standard'] },
})

export const postWalletobjectsV1GiftCardObjectResourceIdAddMessageHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AddMessageRequestSchema['~standard'] },
  response: { '~standard': GiftCardObjectAddMessageResponseSchema['~standard'] },
})

export const getWalletobjectsV1IssuerHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': IssuerListResponseSchema['~standard'] },
})

export const postWalletobjectsV1IssuerHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': IssuerSchema['~standard'] },
  response: { '~standard': IssuerSchema['~standard'] },
})

export const getWalletobjectsV1IssuerResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': IssuerSchema['~standard'] },
})

export const putWalletobjectsV1IssuerResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': IssuerSchema['~standard'] },
  response: { '~standard': IssuerSchema['~standard'] },
})

export const patchWalletobjectsV1IssuerResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': IssuerSchema['~standard'] },
  response: { '~standard': IssuerSchema['~standard'] },
})

export const postWalletobjectsV1JwtHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': JwtResourceSchema['~standard'] },
  response: { '~standard': JwtInsertResponseSchema['~standard'] },
})

export const getWalletobjectsV1LoyaltyClassHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'issuerId?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'token?': 'string',
    })['~standard'],
  },
  response: { '~standard': LoyaltyClassListResponseSchema['~standard'] },
})

export const postWalletobjectsV1LoyaltyClassHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': LoyaltyClassSchema['~standard'] },
  response: { '~standard': LoyaltyClassSchema['~standard'] },
})

export const getWalletobjectsV1LoyaltyClassResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': LoyaltyClassSchema['~standard'] },
})

export const putWalletobjectsV1LoyaltyClassResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': LoyaltyClassSchema['~standard'] },
  response: { '~standard': LoyaltyClassSchema['~standard'] },
})

export const patchWalletobjectsV1LoyaltyClassResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': LoyaltyClassSchema['~standard'] },
  response: { '~standard': LoyaltyClassSchema['~standard'] },
})

export const postWalletobjectsV1LoyaltyClassResourceIdAddMessageHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AddMessageRequestSchema['~standard'] },
  response: { '~standard': LoyaltyClassAddMessageResponseSchema['~standard'] },
})

export const getWalletobjectsV1LoyaltyObjectHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'classId?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'token?': 'string',
    })['~standard'],
  },
  response: { '~standard': LoyaltyObjectListResponseSchema['~standard'] },
})

export const postWalletobjectsV1LoyaltyObjectHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': LoyaltyObjectSchema['~standard'] },
  response: { '~standard': LoyaltyObjectSchema['~standard'] },
})

export const getWalletobjectsV1LoyaltyObjectResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': LoyaltyObjectSchema['~standard'] },
})

export const putWalletobjectsV1LoyaltyObjectResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': LoyaltyObjectSchema['~standard'] },
  response: { '~standard': LoyaltyObjectSchema['~standard'] },
})

export const patchWalletobjectsV1LoyaltyObjectResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': LoyaltyObjectSchema['~standard'] },
  response: { '~standard': LoyaltyObjectSchema['~standard'] },
})

export const postWalletobjectsV1LoyaltyObjectResourceIdAddMessageHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AddMessageRequestSchema['~standard'] },
  response: { '~standard': LoyaltyObjectAddMessageResponseSchema['~standard'] },
})

export const postWalletobjectsV1LoyaltyObjectResourceIdModifyLinkedOfferObjectsHandler =
  defineHandler({
    param: { '~standard': type({ resourceId: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      })['~standard'],
    },
    json: { '~standard': ModifyLinkedOfferObjectsRequestSchema['~standard'] },
    response: { '~standard': LoyaltyObjectSchema['~standard'] },
  })

export const getWalletobjectsV1OfferClassHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'issuerId?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'token?': 'string',
    })['~standard'],
  },
  response: { '~standard': OfferClassListResponseSchema['~standard'] },
})

export const postWalletobjectsV1OfferClassHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OfferClassSchema['~standard'] },
  response: { '~standard': OfferClassSchema['~standard'] },
})

export const getWalletobjectsV1OfferClassResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OfferClassSchema['~standard'] },
})

export const putWalletobjectsV1OfferClassResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OfferClassSchema['~standard'] },
  response: { '~standard': OfferClassSchema['~standard'] },
})

export const patchWalletobjectsV1OfferClassResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OfferClassSchema['~standard'] },
  response: { '~standard': OfferClassSchema['~standard'] },
})

export const postWalletobjectsV1OfferClassResourceIdAddMessageHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AddMessageRequestSchema['~standard'] },
  response: { '~standard': OfferClassAddMessageResponseSchema['~standard'] },
})

export const getWalletobjectsV1OfferObjectHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'classId?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'token?': 'string',
    })['~standard'],
  },
  response: { '~standard': OfferObjectListResponseSchema['~standard'] },
})

export const postWalletobjectsV1OfferObjectHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OfferObjectSchema['~standard'] },
  response: { '~standard': OfferObjectSchema['~standard'] },
})

export const getWalletobjectsV1OfferObjectResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': OfferObjectSchema['~standard'] },
})

export const putWalletobjectsV1OfferObjectResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OfferObjectSchema['~standard'] },
  response: { '~standard': OfferObjectSchema['~standard'] },
})

export const patchWalletobjectsV1OfferObjectResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': OfferObjectSchema['~standard'] },
  response: { '~standard': OfferObjectSchema['~standard'] },
})

export const postWalletobjectsV1OfferObjectResourceIdAddMessageHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AddMessageRequestSchema['~standard'] },
  response: { '~standard': OfferObjectAddMessageResponseSchema['~standard'] },
})

export const getWalletobjectsV1PermissionsResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': PermissionsSchema['~standard'] },
})

export const putWalletobjectsV1PermissionsResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': PermissionsSchema['~standard'] },
  response: { '~standard': PermissionsSchema['~standard'] },
})

export const postWalletobjectsV1PrivateContentUploadPrivateDataHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': UploadPrivateDataRequestSchema['~standard'] },
  response: { '~standard': UploadPrivateDataResponseSchema['~standard'] },
})

export const postWalletobjectsV1PrivateContentIssuerIdUploadPrivateImageHandler = defineHandler({
  param: { '~standard': type({ issuerId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': UploadPrivateImageResponseSchema['~standard'] },
})

export const postWalletobjectsV1SmartTapHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SmartTapSchema['~standard'] },
  response: { '~standard': SmartTapSchema['~standard'] },
})

export const getWalletobjectsV1TransitClassHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'issuerId?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'token?': 'string',
    })['~standard'],
  },
  response: { '~standard': TransitClassListResponseSchema['~standard'] },
})

export const postWalletobjectsV1TransitClassHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TransitClassSchema['~standard'] },
  response: { '~standard': TransitClassSchema['~standard'] },
})

export const getWalletobjectsV1TransitClassResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': TransitClassSchema['~standard'] },
})

export const putWalletobjectsV1TransitClassResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TransitClassSchema['~standard'] },
  response: { '~standard': TransitClassSchema['~standard'] },
})

export const patchWalletobjectsV1TransitClassResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TransitClassSchema['~standard'] },
  response: { '~standard': TransitClassSchema['~standard'] },
})

export const postWalletobjectsV1TransitClassResourceIdAddMessageHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AddMessageRequestSchema['~standard'] },
  response: { '~standard': TransitClassAddMessageResponseSchema['~standard'] },
})

export const getWalletobjectsV1TransitObjectHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'classId?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'token?': 'string',
    })['~standard'],
  },
  response: { '~standard': TransitObjectListResponseSchema['~standard'] },
})

export const postWalletobjectsV1TransitObjectHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TransitObjectSchema['~standard'] },
  response: { '~standard': TransitObjectSchema['~standard'] },
})

export const getWalletobjectsV1TransitObjectResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': TransitObjectSchema['~standard'] },
})

export const putWalletobjectsV1TransitObjectResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TransitObjectSchema['~standard'] },
  response: { '~standard': TransitObjectSchema['~standard'] },
})

export const patchWalletobjectsV1TransitObjectResourceIdHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': TransitObjectSchema['~standard'] },
  response: { '~standard': TransitObjectSchema['~standard'] },
})

export const postWalletobjectsV1TransitObjectResourceIdAddMessageHandler = defineHandler({
  param: { '~standard': type({ resourceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AddMessageRequestSchema['~standard'] },
  response: { '~standard': TransitObjectAddMessageResponseSchema['~standard'] },
})
