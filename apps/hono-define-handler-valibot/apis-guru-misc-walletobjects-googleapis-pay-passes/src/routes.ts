import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActivationOptionsSchema = v.pipe(
  v.partial(
    v.object({
      activationUrl: v.pipe(
        v.string(),
        v.description(
          'HTTPS URL that supports REST semantics. Would be used for requesting activation from partners for given valuable, triggered by the users.',
        ),
      ),
      allowReactivation: v.pipe(
        v.boolean(),
        v.description(
          'Flag to allow users to make activation call from different device. This allows client to render the activation button enabled even if the activationStatus is ACTIVATED but the requested device is different than the current device.',
        ),
      ),
    }),
  ),
  v.description('ActivationOptions for the class'),
)

export type ActivationOptions = v.InferOutput<typeof ActivationOptionsSchema>

export const ActivationStatusSchema = v.pipe(
  v.partial(
    v.object({
      state: v.picklist([
        'UNKNOWN_STATE',
        'NOT_ACTIVATED',
        'not_activated',
        'ACTIVATED',
        'activated',
      ]),
    }),
  ),
  v.description(
    'The activation status of the object. This field includes activation status if valuable supports activation.',
  ),
)

export type ActivationStatus = v.InferOutput<typeof ActivationStatusSchema>

export const DateTimeSchema = v.partial(
  v.object({
    date: v.pipe(
      v.string(),
      v.description(
        "An ISO 8601 extended format date/time. Offset may or may not be required (refer to the parent field's documentation). Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the date/time is intended for a physical location in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. Providing an offset makes this an absolute instant in time around the world. The date/time will be adjusted based on the user's time zone. For example, a time of `2018-06-19T18:30:00-04:00` will be 18:30:00 for a user in New York and 15:30:00 for a user in Los Angeles. Omitting the offset makes this a local date/time, representing several instants in time around the world. The date/time will always be in the user's current time zone. For example, a time of `2018-06-19T18:30:00` will be 18:30:00 for a user in New York and also 18:30:00 for a user in Los Angeles. This is useful when the same local date/time should apply to many physical locations across several time zones.",
      ),
    ),
  }),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const TimeIntervalSchema = v.partial(
  v.object({
    end: v.pipe(
      DateTimeSchema,
      v.description(
        'End time of the interval. Offset is not required. If an offset is provided and `start` time is set, `start` must also include an offset.',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#timeInterval"`.',
      ),
    ),
    start: v.pipe(
      DateTimeSchema,
      v.description(
        'Start time of the interval. Offset is not required. If an offset is provided and `end` time is set, `end` must also include an offset.',
      ),
    ),
  }),
)

export type TimeInterval = v.InferOutput<typeof TimeIntervalSchema>

export const TranslatedStringSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#translatedString"`.',
      ),
    ),
    language: v.pipe(
      v.string(),
      v.description(
        'Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
      ),
    ),
    value: v.pipe(v.string(), v.description('The UTF-8 encoded translated string.')),
  }),
)

export type TranslatedString = v.InferOutput<typeof TranslatedStringSchema>

export const LocalizedStringSchema = v.partial(
  v.object({
    defaultValue: v.pipe(
      TranslatedStringSchema,
      v.description(
        'Contains the string to be displayed if no appropriate translation is available.',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#localizedString"`.',
      ),
    ),
    translatedValues: v.pipe(
      v.array(TranslatedStringSchema),
      v.description('Contains the translations for the string.'),
    ),
  }),
)

export type LocalizedString = v.InferOutput<typeof LocalizedStringSchema>

export const MessageSchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(v.string(), v.description('The message body.')),
      displayInterval: v.pipe(
        TimeIntervalSchema,
        v.description(
          'The period of time that the message will be displayed to users. You can define both a `startTime` and `endTime` for each message. A message is displayed immediately after a Wallet Object is inserted unless a `startTime` is set. The message will appear in a list of messages indefinitely if `endTime` is not provided.',
        ),
      ),
      header: v.pipe(v.string(), v.description('The message header.')),
      id: v.pipe(
        v.string(),
        v.description(
          'The ID associated with a message. This field is here to enable ease of management of messages. Notice ID values could possibly duplicate across multiple messages in the same class/instance, and care must be taken to select a reasonable ID for each message.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#walletObjectMessage"`.',
        ),
      ),
      localizedBody: v.pipe(
        LocalizedStringSchema,
        v.description('Translated strings for the message body.'),
      ),
      localizedHeader: v.pipe(
        LocalizedStringSchema,
        v.description('Translated strings for the message header.'),
      ),
      messageType: v.pipe(
        v.picklist([
          'MESSAGE_TYPE_UNSPECIFIED',
          'TEXT',
          'text',
          'EXPIRATION_NOTIFICATION',
          'expirationNotification',
        ]),
        v.description('The type of the message. Currently, this can only be set for offers.'),
      ),
    }),
  ),
  v.description('A message that will be displayed with a Valuable'),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const AddMessageRequestSchema = v.pipe(
  v.partial(v.object({ message: MessageSchema })),
  v.description('Resource used when the AddMessage endpoints are called.'),
)

export type AddMessageRequest = v.InferOutput<typeof AddMessageRequestSchema>

export const AirportInfoSchema = v.partial(
  v.object({
    airportIataCode: v.pipe(
      v.string(),
      v.description(
        'Three character IATA airport code. This is a required field for `origin` and `destination`. Eg: "SFO"',
      ),
    ),
    airportNameOverride: v.pipe(
      LocalizedStringSchema,
      v.description(
        'Optional field that overrides the airport city name defined by IATA. By default, Google takes the `airportIataCode` provided and maps it to the official airport city name defined by IATA. Official IATA airport city names can be found at IATA airport city names website. For example, for the airport IATA code "LTN", IATA website tells us that the corresponding airport city is "London". If this field is not populated, Google would display "London". However, populating this field with a custom name (eg: "London Luton") would override it.',
      ),
    ),
    gate: v.pipe(v.string(), v.description('A name of the gate. Eg: "B59" or "59"')),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#airportInfo"`.',
      ),
    ),
    terminal: v.pipe(v.string(), v.description('Terminal name. Eg: "INTL" or "I"')),
  }),
)

export type AirportInfo = v.InferOutput<typeof AirportInfoSchema>

export const ImageUriSchema = v.partial(
  v.object({
    description: v.pipe(
      v.string(),
      v.description(
        'Additional information about the image, which is unused and retained only for backward compatibility.',
      ),
    ),
    localizedDescription: v.pipe(
      LocalizedStringSchema,
      v.description(
        'Translated strings for the description, which are unused and retained only for backward compatibility.',
      ),
    ),
    uri: v.pipe(v.string(), v.description('The location of the image. URIs must have a scheme.')),
  }),
)

export type ImageUri = v.InferOutput<typeof ImageUriSchema>

export const ImageSchema = v.pipe(
  v.partial(
    v.object({
      contentDescription: v.pipe(
        LocalizedStringSchema,
        v.description('Description of the image used for accessibility.'),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#image"`.',
        ),
      ),
      sourceUri: v.pipe(ImageUriSchema, v.description('The URI for the image.')),
    }),
  ),
  v.description('Wrapping type for Google hosted images. Next ID: 7'),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const UriSchema = v.partial(
  v.object({
    description: v.pipe(
      v.string(),
      v.description(
        "The URI's title appearing in the app as text. Recommended maximum is 20 characters to ensure full string is displayed on smaller screens. Note that in some contexts this text is not used, such as when `description` is part of an image.",
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'The ID associated with a uri. This field is here to enable ease of management of uris.',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#uri"`.',
      ),
    ),
    localizedDescription: v.pipe(
      LocalizedStringSchema,
      v.description(
        'Translated strings for the description. Recommended maximum is 20 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    uri: v.pipe(
      v.string(),
      v.description(
        'The location of a web page, image, or other resource. URIs in the `LinksModuleData` module can have different prefixes indicating the type of URI (a link to a web page, a link to a map, a telephone number, or an email address). URIs must have a scheme.',
      ),
    ),
  }),
)

export type Uri = v.InferOutput<typeof UriSchema>

export const AppLinkDataAppLinkInfoAppTargetSchema = v.partial(v.object({ targetUri: UriSchema }))

export type AppLinkDataAppLinkInfoAppTarget = v.InferOutput<
  typeof AppLinkDataAppLinkInfoAppTargetSchema
>

export const AppLinkDataAppLinkInfoSchema = v.partial(
  v.object({
    appLogoImage: v.pipe(
      ImageSchema,
      v.description('Optional image to be displayed in the App Link Module'),
    ),
    appTarget: v.pipe(
      AppLinkDataAppLinkInfoAppTargetSchema,
      v.description(
        'Url to follow when opening the App Link Module on clients. It will be used by partners to open their webpage or deeplink into their app.',
      ),
    ),
    description: v.pipe(
      LocalizedStringSchema,
      v.description('String to be displayed in the description of the App Link Module Required'),
    ),
    title: v.pipe(
      LocalizedStringSchema,
      v.description('String to be displayed in the title of the App Link Module Required'),
    ),
  }),
)

export type AppLinkDataAppLinkInfo = v.InferOutput<typeof AppLinkDataAppLinkInfoSchema>

export const AppLinkDataSchema = v.partial(
  v.object({
    androidAppLinkInfo: v.pipe(
      AppLinkDataAppLinkInfoSchema,
      v.description(
        'Optional information about the partner app link. If included, the app link link module will be rendered on the valuable details on the android client.',
      ),
    ),
    iosAppLinkInfo: v.pipe(
      AppLinkDataAppLinkInfoSchema,
      v.description(
        'Optional information about the partner app link. If included, the app link link module will be rendered on the valuable details on the ios client.',
      ),
    ),
    webAppLinkInfo: v.pipe(
      AppLinkDataAppLinkInfoSchema,
      v.description(
        'Optional information about the partner app link. If included, the app link link module will be rendered on the valuable details on the web client.',
      ),
    ),
  }),
)

export type AppLinkData = v.InferOutput<typeof AppLinkDataSchema>

export const AuthenticationKeySchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
      ),
    ),
    publicKeyPem: v.pipe(
      v.string(),
      v.description(
        'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
      ),
    ),
  }),
)

export type AuthenticationKey = v.InferOutput<typeof AuthenticationKeySchema>

export const BarcodeSchema = v.partial(
  v.object({
    alternateText: v.pipe(
      v.string(),
      v.description(
        'An optional text that will override the default text that shows under the barcode. This field is intended for a human readable equivalent of the barcode value, used when the barcode cannot be scanned.',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#barcode"`.',
      ),
    ),
    renderEncoding: v.pipe(
      v.picklist(['RENDER_ENCODING_UNSPECIFIED', 'UTF_8']),
      v.description(
        'The render encoding for the barcode. When specified, barcode is rendered in the given encoding. Otherwise best known encoding is chosen by Google.',
      ),
    ),
    showCodeText: v.pipe(
      LocalizedStringSchema,
      v.description(
        'Optional text that will be shown when the barcode is hidden behind a click action. This happens in cases where a pass has Smart Tap enabled. If not specified, a default is chosen by Google.',
      ),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description('The type of barcode.'),
    ),
    value: v.pipe(v.string(), v.description('The value encoded in the barcode.')),
  }),
)

export type Barcode = v.InferOutput<typeof BarcodeSchema>

export const FieldReferenceSchema = v.pipe(
  v.partial(
    v.object({
      dateFormat: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Only valid if the `fieldPath` references a date field. Chooses how the date field will be formatted and displayed in the UI.',
        ),
      ),
      fieldPath: v.pipe(
        v.string(),
        v.description(
          'Path to the field being referenced, prefixed with "object" or "class" and separated with dots. For example, it may be the string "object.purchaseDetails.purchasePrice".',
        ),
      ),
    }),
  ),
  v.description('Reference definition to use with field overrides.'),
)

export type FieldReference = v.InferOutput<typeof FieldReferenceSchema>

export const FieldSelectorSchema = v.pipe(
  v.partial(
    v.object({
      fields: v.pipe(
        v.array(FieldReferenceSchema),
        v.description(
          'If more than one reference is supplied, then the first one that references a non-empty field will be displayed.',
        ),
      ),
    }),
  ),
  v.description('Custom field selector to use with field overrides.'),
)

export type FieldSelector = v.InferOutput<typeof FieldSelectorSchema>

export const BarcodeSectionDetailSchema = v.partial(
  v.object({
    fieldSelector: v.pipe(
      FieldSelectorSchema,
      v.description('A reference to an existing text-based or image field to display.'),
    ),
  }),
)

export type BarcodeSectionDetail = v.InferOutput<typeof BarcodeSectionDetailSchema>

export const Blobstore2InfoSchema = v.pipe(
  v.partial(
    v.object({
      blobGeneration: v.pipe(v.string(), v.description('The blob generation id.')),
      blobId: v.pipe(
        v.string(),
        v.description('The blob id, e.g., /blobstore/prod/playground/scotty'),
      ),
      downloadReadHandle: v.pipe(
        v.string(),
        v.description(
          'Read handle passed from Bigstore -> Scotty for a GCS download. This is a signed, serialized blobstore2.ReadHandle proto which must never be set outside of Bigstore, and is not applicable to non-GCS media downloads.',
        ),
      ),
      readToken: v.pipe(
        v.string(),
        v.description(
          'The blob read token. Needed to read blobs that have not been replicated. Might not be available until the final call.',
        ),
      ),
      uploadMetadataContainer: v.pipe(
        v.string(),
        v.description(
          'Metadata passed from Blobstore -> Scotty for a new GCS upload. This is a signed, serialized blobstore2.BlobMetadataContainer proto which must never be consumed outside of Bigstore, and is not applicable to non-GCS media uploads.',
        ),
      ),
    }),
  ),
  v.description('Information to read/write to blobstore2.'),
)

export type Blobstore2Info = v.InferOutput<typeof Blobstore2InfoSchema>

export const BoardingAndSeatingInfoSchema = v.partial(
  v.object({
    boardingDoor: v.pipe(
      v.picklist(['BOARDING_DOOR_UNSPECIFIED', 'FRONT', 'front', 'BACK', 'back']),
      v.description(
        'Set this field only if this flight boards through more than one door or bridge and you want to explicitly print the door location on the boarding pass. Most airlines route their passengers to the right door or bridge by refering to doors/bridges by the `seatClass`. In those cases `boardingDoor` should not be set.',
      ),
    ),
    boardingGroup: v.pipe(
      v.string(),
      v.description(
        'The value of boarding group (or zone) this passenger shall board with. eg: "B" The label for this value will be determined by the `boardingPolicy` field in the `flightClass` referenced by this object.',
      ),
    ),
    boardingPosition: v.pipe(v.string(), v.description('The value of boarding position. eg: "76"')),
    boardingPrivilegeImage: v.pipe(
      ImageSchema,
      v.description(
        'A small image shown above the boarding barcode. Airlines can use it to communicate any special boarding privileges. In the event the security program logo is also set, this image might be rendered alongside the logo for that security program.',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#boardingAndSeatingInfo"`.',
      ),
    ),
    seatAssignment: v.pipe(
      LocalizedStringSchema,
      v.description(
        'The passenger\'s seat assignment. To be used when there is no specific identifier to use in `seatNumber`. eg: "assigned at gate"',
      ),
    ),
    seatClass: v.pipe(
      v.string(),
      v.description('The value of the seat class. eg: "Economy" or "Economy Plus"'),
    ),
    seatNumber: v.pipe(
      v.string(),
      v.description(
        'The value of passenger seat. If there is no specific identifier, use `seatAssignment` instead. eg: "25A"',
      ),
    ),
    sequenceNumber: v.pipe(
      v.string(),
      v.description(
        'The sequence number on the boarding pass. This usually matches the sequence in which the passengers checked in. Airline might use the number for manual boarding and bag tags. eg: "49"',
      ),
    ),
  }),
)

export type BoardingAndSeatingInfo = v.InferOutput<typeof BoardingAndSeatingInfoSchema>

export const BoardingAndSeatingPolicySchema = v.partial(
  v.object({
    boardingPolicy: v.pipe(
      v.picklist([
        'BOARDING_POLICY_UNSPECIFIED',
        'ZONE_BASED',
        'zoneBased',
        'GROUP_BASED',
        'groupBased',
        'BOARDING_POLICY_OTHER',
        'boardingPolicyOther',
      ]),
      v.description(
        'Indicates the policy the airline uses for boarding. If unset, Google will default to `zoneBased`.',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#boardingAndSeatingPolicy"`.',
      ),
    ),
    seatClassPolicy: v.pipe(
      v.picklist([
        'SEAT_CLASS_POLICY_UNSPECIFIED',
        'CABIN_BASED',
        'cabinBased',
        'CLASS_BASED',
        'classBased',
        'TIER_BASED',
        'tierBased',
        'SEAT_CLASS_POLICY_OTHER',
        'seatClassPolicyOther',
      ]),
      v.description(
        'Seating policy which dictates how we display the seat class. If unset, Google will default to `cabinBased`.',
      ),
    ),
  }),
)

export type BoardingAndSeatingPolicy = v.InferOutput<typeof BoardingAndSeatingPolicySchema>

export const CallbackOptionsSchema = v.partial(
  v.object({
    updateRequestUrl: v.pipe(
      v.string(),
      v.description(
        'URL for the merchant endpoint that would be called to request updates. The URL should be hosted on HTTPS and robots.txt should allow the URL path to be accessible by UserAgent:Google-Valuables. Deprecated.',
      ),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        'The HTTPS url configured by the merchant. The URL should be hosted on HTTPS and robots.txt should allow the URL path to be accessible by UserAgent:Google-Valuables.',
      ),
    ),
  }),
)

export type CallbackOptions = v.InferOutput<typeof CallbackOptionsSchema>

export const CardBarcodeSectionDetailsSchema = v.partial(
  v.object({
    firstBottomDetail: v.pipe(
      BarcodeSectionDetailSchema,
      v.description('Optional information to display below the barcode.'),
    ),
    firstTopDetail: v.pipe(
      BarcodeSectionDetailSchema,
      v.description(
        'Optional information to display above the barcode. If `secondTopDetail` is defined, this will be displayed to the start side of this detail section.',
      ),
    ),
    secondTopDetail: v.pipe(
      BarcodeSectionDetailSchema,
      v.description(
        'Optional second piece of information to display above the barcode. If `firstTopDetail` is defined, this will be displayed to the end side of this detail section.',
      ),
    ),
  }),
)

export type CardBarcodeSectionDetails = v.InferOutput<typeof CardBarcodeSectionDetailsSchema>

export const TemplateItemSchema = v.partial(
  v.object({
    firstValue: v.pipe(
      FieldSelectorSchema,
      v.description(
        'A reference to a field to display. If both `firstValue` and `secondValue` are populated, they will both appear as one item with a slash between them. For example, values A and B would be shown as "A / B".',
      ),
    ),
    predefinedItem: v.pipe(
      v.picklist([
        'PREDEFINED_ITEM_UNSPECIFIED',
        'FREQUENT_FLYER_PROGRAM_NAME_AND_NUMBER',
        'frequentFlyerProgramNameAndNumber',
        'FLIGHT_NUMBER_AND_OPERATING_FLIGHT_NUMBER',
        'flightNumberAndOperatingFlightNumber',
      ]),
      v.description(
        'A predefined item to display. Only one of `firstValue` or `predefinedItem` may be set.',
      ),
    ),
    secondValue: v.pipe(
      FieldSelectorSchema,
      v.description(
        'A reference to a field to display. This may only be populated if the `firstValue` field is populated.',
      ),
    ),
  }),
)

export type TemplateItem = v.InferOutput<typeof TemplateItemSchema>

export const CardRowOneItemSchema = v.partial(
  v.object({
    item: v.pipe(
      TemplateItemSchema,
      v.description(
        'The item to be displayed in the row. This item will be automatically centered.',
      ),
    ),
  }),
)

export type CardRowOneItem = v.InferOutput<typeof CardRowOneItemSchema>

export const CardRowThreeItemsSchema = v.partial(
  v.object({
    endItem: v.pipe(
      TemplateItemSchema,
      v.description(
        'The item to be displayed at the end of the row. This item will be aligned to the right.',
      ),
    ),
    middleItem: v.pipe(
      TemplateItemSchema,
      v.description(
        'The item to be displayed in the middle of the row. This item will be centered between the start and end items.',
      ),
    ),
    startItem: v.pipe(
      TemplateItemSchema,
      v.description(
        'The item to be displayed at the start of the row. This item will be aligned to the left.',
      ),
    ),
  }),
)

export type CardRowThreeItems = v.InferOutput<typeof CardRowThreeItemsSchema>

export const CardRowTwoItemsSchema = v.partial(
  v.object({
    endItem: v.pipe(
      TemplateItemSchema,
      v.description(
        'The item to be displayed at the end of the row. This item will be aligned to the right.',
      ),
    ),
    startItem: v.pipe(
      TemplateItemSchema,
      v.description(
        'The item to be displayed at the start of the row. This item will be aligned to the left.',
      ),
    ),
  }),
)

export type CardRowTwoItems = v.InferOutput<typeof CardRowTwoItemsSchema>

export const CardRowTemplateInfoSchema = v.partial(
  v.object({
    oneItem: v.pipe(
      CardRowOneItemSchema,
      v.description(
        'Template for a row containing one item. Exactly one of "one_item", "two_items", "three_items" must be set.',
      ),
    ),
    threeItems: v.pipe(
      CardRowThreeItemsSchema,
      v.description(
        'Template for a row containing three items. Exactly one of "one_item", "two_items", "three_items" must be set.',
      ),
    ),
    twoItems: v.pipe(
      CardRowTwoItemsSchema,
      v.description(
        'Template for a row containing two items. Exactly one of "one_item", "two_items", "three_items" must be set.',
      ),
    ),
  }),
)

export type CardRowTemplateInfo = v.InferOutput<typeof CardRowTemplateInfoSchema>

export const CardTemplateOverrideSchema = v.partial(
  v.object({
    cardRowTemplateInfos: v.pipe(
      v.array(CardRowTemplateInfoSchema),
      v.description(
        'Template information for rows in the card view. At most three rows are allowed to be specified.',
      ),
    ),
  }),
)

export type CardTemplateOverride = v.InferOutput<typeof CardTemplateOverrideSchema>

export const DetailsItemInfoSchema = v.partial(
  v.object({
    item: v.pipe(
      TemplateItemSchema,
      v.description('The item to be displayed in the details list.'),
    ),
  }),
)

export type DetailsItemInfo = v.InferOutput<typeof DetailsItemInfoSchema>

export const DetailsTemplateOverrideSchema = v.partial(
  v.object({
    detailsItemInfos: v.pipe(
      v.array(DetailsItemInfoSchema),
      v.description('Information for the "nth" item displayed in the details list.'),
    ),
  }),
)

export type DetailsTemplateOverride = v.InferOutput<typeof DetailsTemplateOverrideSchema>

export const FirstRowOptionSchema = v.partial(
  v.object({
    fieldOption: v.pipe(
      FieldSelectorSchema,
      v.description('A reference to the field to be displayed in the first row.'),
    ),
    transitOption: v.picklist([
      'TRANSIT_OPTION_UNSPECIFIED',
      'ORIGIN_AND_DESTINATION_NAMES',
      'originAndDestinationNames',
      'ORIGIN_AND_DESTINATION_CODES',
      'originAndDestinationCodes',
      'ORIGIN_NAME',
      'originName',
    ]),
  }),
)

export type FirstRowOption = v.InferOutput<typeof FirstRowOptionSchema>

export const ListTemplateOverrideSchema = v.partial(
  v.object({
    firstRowOption: v.pipe(
      FirstRowOptionSchema,
      v.description(
        'Specifies from a predefined set of options or from a reference to the field what will be displayed in the first row.',
      ),
    ),
    secondRowOption: v.pipe(
      FieldSelectorSchema,
      v.description(
        'A reference to the field to be displayed in the second row. This option is only displayed if there are not multiple user objects in a group. If there is a group, the second row will always display a field shared by all objects.',
      ),
    ),
    thirdRowOption: v.pipe(
      FieldSelectorSchema,
      v.description(
        'A reference to the field to be displayed in the third row. This option is only displayed if there are not multiple user objects in a group. If there is a group, the third row will always display the number of objects in the group. Eg: "3 passes"',
      ),
    ),
  }),
)

export type ListTemplateOverride = v.InferOutput<typeof ListTemplateOverrideSchema>

export const ClassTemplateInfoSchema = v.partial(
  v.object({
    cardBarcodeSectionDetails: v.pipe(
      CardBarcodeSectionDetailsSchema,
      v.description('Specifies extra information to be displayed above and below the barcode.'),
    ),
    cardTemplateOverride: v.pipe(
      CardTemplateOverrideSchema,
      v.description('Override for the card view.'),
    ),
    detailsTemplateOverride: v.pipe(
      DetailsTemplateOverrideSchema,
      v.description('Override for the details view (beneath the card view).'),
    ),
    listTemplateOverride: v.pipe(
      ListTemplateOverrideSchema,
      v.description('Override for the passes list view.'),
    ),
  }),
)

export type ClassTemplateInfo = v.InferOutput<typeof ClassTemplateInfoSchema>

export const ObjectIdSchema = v.pipe(
  v.partial(
    v.object({
      bucketName: v.pipe(
        v.string(),
        v.description('The name of the bucket to which this object belongs.'),
      ),
      generation: v.pipe(
        v.string(),
        v.description(
          'Generation of the object. Generations are monotonically increasing across writes, allowing them to be be compared to determine which generation is newer. If this is omitted in a request, then you are requesting the live object. See http://go/bigstore-versions',
        ),
      ),
      objectName: v.pipe(v.string(), v.description('The name of the object.')),
    }),
  ),
  v.description(
    'This is a copy of the tech.blob.ObjectId proto, which could not be used directly here due to transitive closure issues with JavaScript support; see http://b/8801763.',
  ),
)

export type ObjectId = v.InferOutput<typeof ObjectIdSchema>

export const CompositeMediaSchema = v.pipe(
  v.partial(
    v.object({
      blobRef: v.pipe(
        v.string(),
        v.description(
          'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
        ),
      ),
      blobstore2Info: v.pipe(
        Blobstore2InfoSchema,
        v.description(
          'Blobstore v2 info, set if reference_type is BLOBSTORE_REF and it refers to a v2 blob.',
        ),
      ),
      cosmoBinaryReference: v.pipe(
        v.string(),
        v.description(
          "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
        ),
      ),
      crc32cHash: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('crc32.c hash for the payload.'),
      ),
      inline: v.pipe(v.string(), v.description('Media data, set if reference_type is INLINE')),
      length: v.pipe(v.string(), v.description('Size of the data, in bytes')),
      md5Hash: v.pipe(v.string(), v.description('MD5 hash for the payload.')),
      objectId: v.pipe(
        ObjectIdSchema,
        v.description('Reference to a TI Blob, set if reference_type is BIGSTORE_REF.'),
      ),
      path: v.pipe(v.string(), v.description('Path to the data, set if reference_type is PATH')),
      referenceType: v.pipe(
        v.picklist(['PATH', 'BLOB_REF', 'INLINE', 'BIGSTORE_REF', 'COSMO_BINARY_REFERENCE']),
        v.description('Describes what the field reference contains.'),
      ),
      sha1Hash: v.pipe(v.string(), v.description('SHA-1 hash for the payload.')),
    }),
  ),
  v.description(
    'A sequence of media data references representing composite data. Introduced to support Bigstore composite objects. For details, visit http://go/bigstore-composites.',
  ),
)

export type CompositeMedia = v.InferOutput<typeof CompositeMediaSchema>

export const ContentTypeInfoSchema = v.pipe(
  v.partial(
    v.object({
      bestGuess: v.pipe(
        v.string(),
        v.description("Scotty's best guess of what the content type of the file is."),
      ),
      fromBytes: v.pipe(
        v.string(),
        v.description(
          'The content type of the file derived by looking at specific bytes (i.e. "magic bytes") of the actual file.',
        ),
      ),
      fromFileName: v.pipe(
        v.string(),
        v.description(
          'The content type of the file derived from the file extension of the original file name used by the client.',
        ),
      ),
      fromHeader: v.pipe(
        v.string(),
        v.description(
          'The content type of the file as specified in the request headers, multipart headers, or RUPIO start request.',
        ),
      ),
      fromUrlPath: v.pipe(
        v.string(),
        v.description(
          'The content type of the file derived from the file extension of the URL path. The URL path is assumed to represent a file name (which is typically only true for agents that are providing a REST API).',
        ),
      ),
    }),
  ),
  v.description(
    "Detailed Content-Type information from Scotty. The Content-Type of the media will typically be filled in by the header or Scotty's best_guess, but this extended information provides the backend with more information so that it can make a better decision if needed. This is only used on media upload requests from Scotty.",
  ),
)

export type ContentTypeInfo = v.InferOutput<typeof ContentTypeInfoSchema>

export const DeviceContextSchema = v.pipe(
  v.partial(
    v.object({
      deviceToken: v.pipe(
        v.string(),
        v.description(
          "If set, redemption information will only be returned to the given device upon activation of the object. This should not be used as a stable identifier to trace a user's device. It can change across different passes for the same device or even across different activations for the same device. When setting this, callers must also set has_linked_device on the object being activated.",
        ),
      ),
    }),
  ),
  v.description('Device context associated with the object.'),
)

export type DeviceContext = v.InferOutput<typeof DeviceContextSchema>

export const DiffChecksumsResponseSchema = v.pipe(
  v.partial(
    v.object({
      checksumsLocation: v.pipe(
        CompositeMediaSchema,
        v.description(
          'Exactly one of these fields must be populated. If checksums_location is filled, the server will return the corresponding contents to the user. If object_location is filled, the server will calculate the checksums based on the content there and return that to the user. For details on the format of the checksums, see http://go/scotty-diff-protocol.',
        ),
      ),
      chunkSizeBytes: v.pipe(
        v.string(),
        v.description('The chunk size of checksums. Must be a multiple of 256KB.'),
      ),
      objectLocation: v.pipe(
        CompositeMediaSchema,
        v.description(
          'If set, calculate the checksums based on the contents and return them to the caller.',
        ),
      ),
      objectSizeBytes: v.pipe(v.string(), v.description('The total size of the server object.')),
      objectVersion: v.pipe(
        v.string(),
        v.description('The object version of the object the checksums are being returned for.'),
      ),
    }),
  ),
  v.description(
    'Backend response for a Diff get checksums response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  ),
)

export type DiffChecksumsResponse = v.InferOutput<typeof DiffChecksumsResponseSchema>

export const DiffDownloadResponseSchema = v.pipe(
  v.partial(
    v.object({
      objectLocation: v.pipe(CompositeMediaSchema, v.description('The original object location.')),
    }),
  ),
  v.description(
    'Backend response for a Diff download response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  ),
)

export type DiffDownloadResponse = v.InferOutput<typeof DiffDownloadResponseSchema>

export const DiffUploadRequestSchema = v.pipe(
  v.partial(
    v.object({
      checksumsInfo: v.pipe(
        CompositeMediaSchema,
        v.description(
          'The location of the checksums for the new object. Agents must clone the object located here, as the upload server will delete the contents once a response is received. For details on the format of the checksums, see http://go/scotty-diff-protocol.',
        ),
      ),
      objectInfo: v.pipe(
        CompositeMediaSchema,
        v.description(
          'The location of the new object. Agents must clone the object located here, as the upload server will delete the contents once a response is received.',
        ),
      ),
      objectVersion: v.pipe(
        v.string(),
        v.description(
          'The object version of the object that is the base version the incoming diff script will be applied to. This field will always be filled in.',
        ),
      ),
    }),
  ),
  v.description(
    'A Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  ),
)

export type DiffUploadRequest = v.InferOutput<typeof DiffUploadRequestSchema>

export const DiffUploadResponseSchema = v.pipe(
  v.partial(
    v.object({
      objectVersion: v.pipe(
        v.string(),
        v.description(
          'The object version of the object at the server. Must be included in the end notification response. The version in the end notification response must correspond to the new version of the object that is now stored at the server, after the upload.',
        ),
      ),
      originalObject: v.pipe(
        CompositeMediaSchema,
        v.description(
          'The location of the original file for a diff upload request. Must be filled in if responding to an upload start notification.',
        ),
      ),
    }),
  ),
  v.description(
    'Backend response for a Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  ),
)

export type DiffUploadResponse = v.InferOutput<typeof DiffUploadResponseSchema>

export const DiffVersionResponseSchema = v.pipe(
  v.partial(
    v.object({
      objectSizeBytes: v.pipe(v.string(), v.description('The total size of the server object.')),
      objectVersion: v.pipe(
        v.string(),
        v.description('The version of the object stored at the server.'),
      ),
    }),
  ),
  v.description(
    'Backend response for a Diff get version response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  ),
)

export type DiffVersionResponse = v.InferOutput<typeof DiffVersionResponseSchema>

export const DiscoverableProgramMerchantSigninInfoSchema = v.pipe(
  v.partial(
    v.object({
      signinWebsite: v.pipe(
        UriSchema,
        v.description("The URL to direct the user to for the merchant's signin site."),
      ),
    }),
  ),
  v.description('Information about the merchant hosted signin flow for a program.'),
)

export type DiscoverableProgramMerchantSigninInfo = v.InferOutput<
  typeof DiscoverableProgramMerchantSigninInfoSchema
>

export const DiscoverableProgramMerchantSignupInfoSchema = v.pipe(
  v.partial(
    v.object({
      signupSharedDatas: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          " User data that is sent in a POST request to the signup website URL. This information is encoded and then shared so that the merchant's website can prefill fields used to enroll the user for the discoverable program.",
        ),
      ),
      signupWebsite: v.pipe(
        UriSchema,
        v.description("The URL to direct the user to for the merchant's signup site."),
      ),
    }),
  ),
  v.description('Information about the merchant hosted signup flow for a program.'),
)

export type DiscoverableProgramMerchantSignupInfo = v.InferOutput<
  typeof DiscoverableProgramMerchantSignupInfoSchema
>

export const DiscoverableProgramSchema = v.pipe(
  v.partial(
    v.object({
      merchantSigninInfo: v.pipe(
        DiscoverableProgramMerchantSigninInfoSchema,
        v.description(
          'Information about the ability to signin and add a valuable for this program through a merchant site. Used when MERCHANT_HOSTED_SIGNIN is enabled.',
        ),
      ),
      merchantSignupInfo: v.pipe(
        DiscoverableProgramMerchantSignupInfoSchema,
        v.description(
          'Information about the ability to signup and add a valuable for this program through a merchant site. Used when MERCHANT_HOSTED_SIGNUP is enabled.',
        ),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'TRUSTED_TESTERS',
          'trustedTesters',
          'LIVE',
          'live',
          'DISABLED',
          'disabled',
        ]),
        v.description('Visibility state of the discoverable program.'),
      ),
    }),
  ),
  v.description(
    'Information about how a class may be discovered and instantiated from within the Android Pay app. This is done by searching for a loyalty or gift card program and scanning or manually entering.',
  ),
)

export type DiscoverableProgram = v.InferOutput<typeof DiscoverableProgramSchema>

export const DownloadParametersSchema = v.pipe(
  v.partial(
    v.object({
      allowGzipCompression: v.pipe(
        v.boolean(),
        v.description(
          "A boolean to be returned in the response to Scotty. Allows/disallows gzip encoding of the payload content when the server thinks it's advantageous (hence, does not guarantee compression) which allows Scotty to GZip the response to the client.",
        ),
      ),
      ignoreRange: v.pipe(
        v.boolean(),
        v.description(
          'Determining whether or not Apiary should skip the inclusion of any Content-Range header on its response to Scotty.',
        ),
      ),
    }),
  ),
  v.description('Parameters specific to media downloads.'),
)

export type DownloadParameters = v.InferOutput<typeof DownloadParametersSchema>

export const EventDateTimeSchema = v.partial(
  v.object({
    customDoorsOpenLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the doors open value (`doorsOpen`) on the card detail view. This should only be used if the default "Doors Open" label or one of the `doorsOpenLabel` options is not sufficient. Both `doorsOpenLabel` and `customDoorsOpenLabel` may not be set. If neither is set, the label will default to "Doors Open", localized. If the doors open field is unset, this label will not be used.',
      ),
    ),
    doorsOpen: v.pipe(
      v.string(),
      v.description(
        'The date/time when the doors open at the venue. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the venue. For example, if the event occurs at the 20th hour of June 5th, 2018 at the venue, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the venue is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
      ),
    ),
    doorsOpenLabel: v.pipe(
      v.picklist([
        'DOORS_OPEN_LABEL_UNSPECIFIED',
        'DOORS_OPEN',
        'doorsOpen',
        'GATES_OPEN',
        'gatesOpen',
      ]),
      v.description(
        'The label to use for the doors open value (`doorsOpen`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `doorsOpenLabel` and `customDoorsOpenLabel` may not be set. If neither is set, the label will default to "Doors Open", localized. If the doors open field is unset, this label will not be used.',
      ),
    ),
    end: v.pipe(
      v.string(),
      v.description(
        'The date/time when the event ends. If the event spans multiple days, it should be the end date/time on the last day. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the venue. For example, if the event occurs at the 20th hour of June 5th, 2018 at the venue, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the venue is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventDateTime"`.',
      ),
    ),
    start: v.pipe(
      v.string(),
      v.description(
        'The date/time when the event starts. If the event spans multiple days, it should be the start date/time on the first day. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the venue. For example, if the event occurs at the 20th hour of June 5th, 2018 at the venue, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the venue is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
      ),
    ),
  }),
)

export type EventDateTime = v.InferOutput<typeof EventDateTimeSchema>

export const EventReservationInfoSchema = v.partial(
  v.object({
    confirmationCode: v.pipe(
      v.string(),
      v.description(
        'The confirmation code of the event reservation. This may also take the form of an "order number", "confirmation number", "reservation number", or other equivalent.',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventReservationInfo"`.',
      ),
    ),
  }),
)

export type EventReservationInfo = v.InferOutput<typeof EventReservationInfoSchema>

export const EventSeatSchema = v.partial(
  v.object({
    gate: v.pipe(
      LocalizedStringSchema,
      v.description(
        'The gate the ticket holder should enter to get to their seat, such as "A" or "West". This field is localizable so you may translate words or use different alphabets for the characters in an identifier.',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventSeat"`.',
      ),
    ),
    row: v.pipe(
      LocalizedStringSchema,
      v.description(
        'The row of the seat, such as "1", E", "BB", or "A5". This field is localizable so you may translate words or use different alphabets for the characters in an identifier.',
      ),
    ),
    seat: v.pipe(
      LocalizedStringSchema,
      v.description(
        'The seat number, such as "1", "2", "3", or any other seat identifier. This field is localizable so you may translate words or use different alphabets for the characters in an identifier.',
      ),
    ),
    section: v.pipe(
      LocalizedStringSchema,
      v.description(
        'The section of the seat, such as "121". This field is localizable so you may translate words or use different alphabets for the characters in an identifier.',
      ),
    ),
  }),
)

export type EventSeat = v.InferOutput<typeof EventSeatSchema>

export const ImageModuleDataSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'The ID associated with an image module. This field is here to enable ease of management of image modules.',
      ),
    ),
    mainImage: v.pipe(ImageSchema, v.description('A 100% width image.')),
  }),
)

export type ImageModuleData = v.InferOutput<typeof ImageModuleDataSchema>

export const LabelValueSchema = v.pipe(
  v.partial(
    v.object({
      label: v.pipe(
        v.string(),
        v.description(
          'The label for a specific row and column. Recommended maximum is 15 characters for a two-column layout and 30 characters for a one-column layout.',
        ),
      ),
      localizedLabel: v.pipe(
        LocalizedStringSchema,
        v.description(
          'Translated strings for the label. Recommended maximum is 15 characters for a two-column layout and 30 characters for a one-column layout.',
        ),
      ),
      localizedValue: v.pipe(
        LocalizedStringSchema,
        v.description(
          'Translated strings for the value. Recommended maximum is 15 characters for a two-column layout and 30 characters for a one-column layout.',
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'The value for a specific row and column. Recommended maximum is 15 characters for a two-column layout and 30 characters for a one-column layout.',
        ),
      ),
    }),
  ),
  v.description(
    'A pair of text strings to be displayed in the details view. Note we no longer display LabelValue/LabelValueRow as a table, instead a list of items.',
  ),
)

export type LabelValue = v.InferOutput<typeof LabelValueSchema>

export const LabelValueRowSchema = v.partial(
  v.object({
    columns: v.pipe(
      v.array(LabelValueSchema),
      v.description(
        'A list of labels and values. These will be displayed in a singular column, one after the other, not in multiple columns, despite the field name.',
      ),
    ),
  }),
)

export type LabelValueRow = v.InferOutput<typeof LabelValueRowSchema>

export const InfoModuleDataSchema = v.partial(
  v.object({
    labelValueRows: v.pipe(
      v.array(LabelValueRowSchema),
      v.description(
        'A list of collections of labels and values. These will be displayed one after the other in a singular column.',
      ),
    ),
    showLastUpdateTime: v.boolean(),
  }),
)

export type InfoModuleData = v.InferOutput<typeof InfoModuleDataSchema>

export const LinksModuleDataSchema = v.partial(
  v.object({ uris: v.pipe(v.array(UriSchema), v.description('The list of URIs.')) }),
)

export type LinksModuleData = v.InferOutput<typeof LinksModuleDataSchema>

export const LatLongPointSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#latLongPoint"`.',
      ),
    ),
    latitude: v.pipe(
      v.number(),
      v.description(
        'The latitude specified as any value in the range of -90.0 through +90.0, both inclusive. Values outside these bounds will be rejected.',
      ),
    ),
    longitude: v.pipe(
      v.number(),
      v.description(
        'The longitude specified in the range -180.0 through +180.0, both inclusive. Values outside these bounds will be rejected.',
      ),
    ),
  }),
)

export type LatLongPoint = v.InferOutput<typeof LatLongPointSchema>

export const ReviewSchema = v.partial(v.object({ comments: v.string() }))

export type Review = v.InferOutput<typeof ReviewSchema>

export const SecurityAnimationSchema = v.partial(
  v.object({
    animationType: v.pipe(
      v.picklist(['ANIMATION_UNSPECIFIED', 'FOIL_SHIMMER', 'foilShimmer']),
      v.description('Type of animation.'),
    ),
  }),
)

export type SecurityAnimation = v.InferOutput<typeof SecurityAnimationSchema>

export const TextModuleDataSchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(
        v.string(),
        v.description(
          'The body of the Text Module, which is defined as an uninterrupted string. Recommended maximum length is 500 characters to ensure full string is displayed on smaller screens.',
        ),
      ),
      header: v.pipe(
        v.string(),
        v.description(
          'The header of the Text Module. Recommended maximum length is 35 characters to ensure full string is displayed on smaller screens.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'The ID associated with a text module. This field is here to enable ease of management of text modules.',
        ),
      ),
      localizedBody: v.pipe(
        LocalizedStringSchema,
        v.description(
          'Translated strings for the body. Recommended maximum length is 500 characters to ensure full string is displayed on smaller screens.',
        ),
      ),
      localizedHeader: v.pipe(
        LocalizedStringSchema,
        v.description(
          'Translated strings for the header. Recommended maximum length is 35 characters to ensure full string is displayed on smaller screens.',
        ),
      ),
    }),
  ),
  v.description(
    'Data for Text module. All fields are optional. Header will be displayed if available, different types of bodies will be concatenated if they are defined.',
  ),
)

export type TextModuleData = v.InferOutput<typeof TextModuleDataSchema>

export const EventVenueSchema = v.partial(
  v.object({
    address: v.pipe(
      LocalizedStringSchema,
      v.description(
        'The address of the venue, such as "24 Willie Mays Plaza\\nSan Francisco, CA 94107". Address lines are separated by line feed (`\\n`) characters. This is required.',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventVenue"`.',
      ),
    ),
    name: v.pipe(
      LocalizedStringSchema,
      v.description('The name of the venue, such as "AT&T Park". This is required.'),
    ),
  }),
)

export type EventVenue = v.InferOutput<typeof EventVenueSchema>

export const EventTicketClassSchema = v.partial(
  v.object({
    allowMultipleUsersPerObject: v.pipe(
      v.boolean(),
      v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
    ),
    callbackOptions: v.pipe(
      CallbackOptionsSchema,
      v.description(
        'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
      ),
    ),
    classTemplateInfo: v.pipe(
      ClassTemplateInfoSchema,
      v.description(
        'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
      ),
    ),
    confirmationCodeLabel: v.pipe(
      v.picklist([
        'CONFIRMATION_CODE_LABEL_UNSPECIFIED',
        'CONFIRMATION_CODE',
        'confirmationCode',
        'CONFIRMATION_NUMBER',
        'confirmationNumber',
        'ORDER_NUMBER',
        'orderNumber',
        'RESERVATION_NUMBER',
        'reservationNumber',
      ]),
      v.description(
        'The label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
      ),
    ),
    countryCode: v.pipe(
      v.string(),
      v.description(
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
      ),
    ),
    customConfirmationCodeLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. This should only be used if the default "Confirmation Code" label or one of the `confirmationCodeLabel` options is not sufficient. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
      ),
    ),
    customGateLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. This should only be used if the default "Gate" label or one of the `gateLabel` options is not sufficient. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
      ),
    ),
    customRowLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. This should only be used if the default "Row" label or one of the `rowLabel` options is not sufficient. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
      ),
    ),
    customSeatLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. This should only be used if the default "Seat" label or one of the `seatLabel` options is not sufficient. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
      ),
    ),
    customSectionLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. This should only be used if the default "Section" label or one of the `sectionLabel` options is not sufficient. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
      ),
    ),
    dateTime: v.pipe(
      EventDateTimeSchema,
      v.description('The date & time information of the event.'),
    ),
    enableSmartTap: v.pipe(
      v.boolean(),
      v.description(
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
      ),
    ),
    eventId: v.pipe(
      v.string(),
      v.description(
        'The ID of the event. This ID should be unique for every event in an account. It is used to group tickets together if the user has saved multiple tickets for the same event. It can be at most 64 characters. If provided, the grouping will be stable. Be wary of unintentional collision to avoid grouping tickets that should not be grouped. If you use only one class per event, you can simply set this to the `classId` (with or without the issuer ID portion). If not provided, the platform will attempt to use other data to group tickets (potentially unstable).',
      ),
    ),
    eventName: v.pipe(
      LocalizedStringSchema,
      v.description('Required. The name of the event, such as "LA Dodgers at SF Giants".'),
    ),
    finePrint: v.pipe(
      LocalizedStringSchema,
      v.description('The fine print, terms, or conditions of the ticket.'),
    ),
    gateLabel: v.pipe(
      v.picklist([
        'GATE_LABEL_UNSPECIFIED',
        'GATE',
        'gate',
        'DOOR',
        'door',
        'ENTRANCE',
        'entrance',
      ]),
      v.description(
        'The label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
      ),
    ),
    heroImage: v.pipe(
      ImageSchema,
      v.description(
        'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
      ),
    ),
    hexBackgroundColor: v.pipe(
      v.string(),
      v.description(
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
      ),
    ),
    homepageUri: v.pipe(
      UriSchema,
      v.description(
        "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      ),
    ),
    imageModulesData: v.pipe(
      v.array(ImageModuleDataSchema),
      v.description(
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      ),
    ),
    infoModuleData: v.pipe(
      InfoModuleDataSchema,
      v.description('Deprecated. Use textModulesData instead.'),
    ),
    issuerName: v.pipe(
      v.string(),
      v.description(
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketClass"`.',
      ),
    ),
    linksModuleData: v.pipe(
      LinksModuleDataSchema,
      v.description(
        'Links module data. If links module data is also defined on the object, both will be displayed.',
      ),
    ),
    localizedIssuerName: v.pipe(
      LocalizedStringSchema,
      v.description(
        'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    locations: v.pipe(
      v.array(LatLongPointSchema),
      v.description('Note: This field is currently not supported to trigger geo notifications.'),
    ),
    logo: v.pipe(
      ImageSchema,
      v.description(
        'The logo image of the ticket. This image is displayed in the card detail view of the app.',
      ),
    ),
    messages: v.pipe(
      v.array(MessageSchema),
      v.description(
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      ),
    ),
    multipleDevicesAndHoldersAllowedStatus: v.pipe(
      v.picklist([
        'STATUS_UNSPECIFIED',
        'MULTIPLE_HOLDERS',
        'multipleHolders',
        'ONE_USER_ALL_DEVICES',
        'oneUserAllDevices',
        'ONE_USER_ONE_DEVICE',
        'oneUserOneDevice',
      ]),
      v.description(
        'Identifies whether multiple users and devices will save the same object referencing this class.',
      ),
    ),
    redemptionIssuers: v.pipe(
      v.array(v.string()),
      v.description(
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
      ),
    ),
    review: v.pipe(
      ReviewSchema,
      v.description(
        'The review comments set by the platform when a class is marked `approved` or `rejected`.',
      ),
    ),
    reviewStatus: v.pipe(
      v.picklist([
        'REVIEW_STATUS_UNSPECIFIED',
        'UNDER_REVIEW',
        'underReview',
        'APPROVED',
        'approved',
        'REJECTED',
        'rejected',
        'DRAFT',
        'draft',
      ]),
      v.description(
        'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
      ),
    ),
    rowLabel: v.pipe(
      v.picklist(['ROW_LABEL_UNSPECIFIED', 'ROW', 'row']),
      v.description(
        'The label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
      ),
    ),
    seatLabel: v.pipe(
      v.picklist(['SEAT_LABEL_UNSPECIFIED', 'SEAT', 'seat']),
      v.description(
        'The label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
      ),
    ),
    sectionLabel: v.pipe(
      v.picklist(['SECTION_LABEL_UNSPECIFIED', 'SECTION', 'section', 'THEATER', 'theater']),
      v.description(
        'The label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
      ),
    ),
    securityAnimation: v.pipe(
      SecurityAnimationSchema,
      v.description(
        'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
      ),
    ),
    textModulesData: v.pipe(
      v.array(TextModuleDataSchema),
      v.description(
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      ),
    ),
    venue: v.pipe(EventVenueSchema, v.description('Event venue details.')),
    version: v.pipe(v.string(), v.description('Deprecated')),
    viewUnlockRequirement: v.pipe(
      v.picklist([
        'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
        'UNLOCK_NOT_REQUIRED',
        'UNLOCK_REQUIRED_TO_VIEW',
      ]),
      v.description('View Unlock Requirement options for the event ticket.'),
    ),
    wordMark: v.pipe(ImageSchema, v.description('Deprecated.')),
  }),
)

export type EventTicketClass = v.InferOutput<typeof EventTicketClassSchema>

export const EventTicketClassAddMessageResponseSchema = v.partial(
  v.object({
    resource: v.pipe(
      EventTicketClassSchema,
      v.description('The updated EventTicketClass resource.'),
    ),
  }),
)

export type EventTicketClassAddMessageResponse = v.InferOutput<
  typeof EventTicketClassAddMessageResponseSchema
>

export const PaginationSchema = v.partial(
  v.object({
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#pagination"`.',
      ),
    ),
    nextPageToken: v.pipe(v.string(), v.description('Page token to send to fetch the next page.')),
    resultsPerPage: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of results returned in this page.'),
    ),
  }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const EventTicketClassListResponseSchema = v.partial(
  v.object({
    pagination: v.pipe(PaginationSchema, v.description('Pagination of the response.')),
    resources: v.pipe(
      v.array(EventTicketClassSchema),
      v.description('Resources corresponding to the list request.'),
    ),
  }),
)

export type EventTicketClassListResponse = v.InferOutput<typeof EventTicketClassListResponseSchema>

export const MoneySchema = v.partial(
  v.object({
    currencyCode: v.pipe(v.string(), v.description('The currency code, such as "USD" or "EUR."')),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#money"`.',
      ),
    ),
    micros: v.pipe(
      v.string(),
      v.description(
        'The unit of money amount in micros. For example, $1 USD would be represented as 1000000 micros.',
      ),
    ),
  }),
)

export type Money = v.InferOutput<typeof MoneySchema>

export const GroupingInfoSchema = v.partial(
  v.object({
    groupingId: v.pipe(
      v.string(),
      v.description(
        'Optional grouping ID for grouping the passes with the same ID visually together. Grouping with different types of passes is allowed.',
      ),
    ),
    sortIndex: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Optional index for sorting the passes when they are grouped with other passes. Passes with lower sort index are shown before passes with higher sort index. If unspecified, the value is assumed to be INT_MAX. For two passes with the same sort index, the sorting behavior is undefined.',
      ),
    ),
  }),
)

export type GroupingInfo = v.InferOutput<typeof GroupingInfoSchema>

export const PassConstraintsSchema = v.pipe(
  v.partial(
    v.object({
      screenshotEligibility: v.pipe(
        v.picklist(['SCREENSHOT_ELIGIBILITY_UNSPECIFIED', 'ELIGIBLE', 'INELIGIBLE']),
        v.description('The screenshot eligibility for the pass.'),
      ),
    }),
  ),
  v.description('Container for any constraints that may be placed on passes.'),
)

export type PassConstraints = v.InferOutput<typeof PassConstraintsSchema>

export const RotatingBarcodeTotpDetailsTotpParametersSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(
        v.string(),
        v.description(
          'The secret key used for the TOTP value generation, encoded as a Base16 string.',
        ),
      ),
      valueLength: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The length of the TOTP value in decimal digits.'),
      ),
    }),
  ),
  v.description(
    'Configuration for the key and value length. See https://www.rfc-editor.org/rfc/rfc4226#section-5.3',
  ),
)

export type RotatingBarcodeTotpDetailsTotpParameters = v.InferOutput<
  typeof RotatingBarcodeTotpDetailsTotpParametersSchema
>

export const RotatingBarcodeTotpDetailsSchema = v.pipe(
  v.partial(
    v.object({
      algorithm: v.pipe(
        v.picklist(['TOTP_ALGORITHM_UNSPECIFIED', 'TOTP_SHA1']),
        v.description('The TOTP algorithm used to generate the OTP.'),
      ),
      parameters: v.pipe(
        v.array(RotatingBarcodeTotpDetailsTotpParametersSchema),
        v.description(
          'The TOTP parameters for each of the {totp_value_*} substitutions. The TotpParameters at index n is used for the {totp_value_n} substitution.',
        ),
      ),
      periodMillis: v.pipe(
        v.string(),
        v.description('The time interval used for the TOTP value generation, in milliseconds.'),
      ),
    }),
  ),
  v.description(
    'Configuration for the time-based OTP substitutions. See https://tools.ietf.org/html/rfc6238',
  ),
)

export type RotatingBarcodeTotpDetails = v.InferOutput<typeof RotatingBarcodeTotpDetailsSchema>

export const RotatingBarcodeSchema = v.partial(
  v.object({
    alternateText: v.pipe(
      v.string(),
      v.description(
        'An optional text that will override the default text that shows under the barcode. This field is intended for a human readable equivalent of the barcode value, used when the barcode cannot be scanned.',
      ),
    ),
    renderEncoding: v.pipe(
      v.picklist(['RENDER_ENCODING_UNSPECIFIED', 'UTF_8']),
      v.description(
        'The render encoding for the barcode. When specified, barcode is rendered in the given encoding. Otherwise best known encoding is chosen by Google.',
      ),
    ),
    showCodeText: v.pipe(
      LocalizedStringSchema,
      v.description(
        'Optional text that will be shown when the barcode is hidden behind a click action. This happens in cases where a pass has Smart Tap enabled. If not specified, a default is chosen by Google.',
      ),
    ),
    totpDetails: v.pipe(
      RotatingBarcodeTotpDetailsSchema,
      v.description('Details used to evaluate the {totp_value_n} substitutions.'),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description('The type of this barcode.'),
    ),
    valuePattern: v.pipe(
      v.string(),
      v.description(
        'String encoded barcode value. This string supports the following substitutions: * {totp_value_n}: Replaced with the TOTP value (see TotpDetails.parameters). * {totp_timestamp_millis}: Replaced with the timestamp (millis since epoch) at which the barcode was generated. * {totp_timestamp_seconds}: Replaced with the timestamp (seconds since epoch) at which the barcode was generated.',
      ),
    ),
  }),
)

export type RotatingBarcode = v.InferOutput<typeof RotatingBarcodeSchema>

export const EventTicketObjectSchema = v.partial(
  v.object({
    appLinkData: v.pipe(
      AppLinkDataSchema,
      v.description('Optional information about the partner app link.'),
    ),
    barcode: v.pipe(BarcodeSchema, v.description('The barcode type and value.')),
    classId: v.pipe(
      v.string(),
      v.description(
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
      ),
    ),
    classReference: v.pipe(
      EventTicketClassSchema,
      v.description(
        'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
      ),
    ),
    disableExpirationNotification: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
      ),
    ),
    faceValue: v.pipe(
      MoneySchema,
      v.description(
        'The face value of the ticket, matching what would be printed on a physical version of the ticket.',
      ),
    ),
    groupingInfo: v.pipe(
      GroupingInfoSchema,
      v.description('Information that controls how passes are grouped together.'),
    ),
    hasLinkedDevice: v.pipe(
      v.boolean(),
      v.description(
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
      ),
    ),
    hasUsers: v.pipe(
      v.boolean(),
      v.description('Indicates if the object has users. This field is set by the platform.'),
    ),
    heroImage: v.pipe(
      ImageSchema,
      v.description(
        'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
      ),
    ),
    hexBackgroundColor: v.pipe(
      v.string(),
      v.description(
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      ),
    ),
    imageModulesData: v.pipe(
      v.array(ImageModuleDataSchema),
      v.description(
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      ),
    ),
    infoModuleData: v.pipe(
      InfoModuleDataSchema,
      v.description('Deprecated. Use textModulesData instead.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketObject"`.',
      ),
    ),
    linkedOfferIds: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of offer objects linked to this event ticket. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
      ),
    ),
    linksModuleData: v.pipe(
      LinksModuleDataSchema,
      v.description(
        'Links module data. If links module data is also defined on the class, both will be displayed.',
      ),
    ),
    locations: v.pipe(
      v.array(LatLongPointSchema),
      v.description('Note: This field is currently not supported to trigger geo notifications.'),
    ),
    messages: v.pipe(
      v.array(MessageSchema),
      v.description(
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      ),
    ),
    passConstraints: v.pipe(
      PassConstraintsSchema,
      v.description('Pass constraints for the object.'),
    ),
    reservationInfo: v.pipe(
      EventReservationInfoSchema,
      v.description(
        'Reservation details for this ticket. This is expected to be shared amongst all tickets that were purchased in the same order.',
      ),
    ),
    rotatingBarcode: v.pipe(
      RotatingBarcodeSchema,
      v.description('The rotating barcode type and value.'),
    ),
    seatInfo: v.pipe(EventSeatSchema, v.description('Seating details for this ticket.')),
    smartTapRedemptionValue: v.pipe(
      v.string(),
      v.description(
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
      ),
    ),
    state: v.pipe(
      v.picklist([
        'STATE_UNSPECIFIED',
        'ACTIVE',
        'active',
        'COMPLETED',
        'completed',
        'EXPIRED',
        'expired',
        'INACTIVE',
        'inactive',
      ]),
      v.description(
        'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
      ),
    ),
    textModulesData: v.pipe(
      v.array(TextModuleDataSchema),
      v.description(
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      ),
    ),
    ticketHolderName: v.pipe(
      v.string(),
      v.description(
        'Name of the ticket holder, if the ticket is assigned to a person. E.g. "John Doe" or "Jane Doe".',
      ),
    ),
    ticketNumber: v.pipe(
      v.string(),
      v.description(
        "The number of the ticket. This can be a unique identifier across all tickets in an issuer's system, all tickets for the event (e.g. XYZ1234512345), or all tickets in the order (1, 2, 3, etc.).",
      ),
    ),
    ticketType: v.pipe(
      LocalizedStringSchema,
      v.description('The type of the ticket, such as "Adult" or "Child", or "VIP" or "Standard".'),
    ),
    validTimeInterval: v.pipe(
      TimeIntervalSchema,
      v.description(
        "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
      ),
    ),
    version: v.pipe(v.string(), v.description('Deprecated')),
  }),
)

export type EventTicketObject = v.InferOutput<typeof EventTicketObjectSchema>

export const EventTicketObjectAddMessageResponseSchema = v.partial(
  v.object({
    resource: v.pipe(
      EventTicketObjectSchema,
      v.description('The updated EventTicketObject resource.'),
    ),
  }),
)

export type EventTicketObjectAddMessageResponse = v.InferOutput<
  typeof EventTicketObjectAddMessageResponseSchema
>

export const EventTicketObjectListResponseSchema = v.partial(
  v.object({
    pagination: v.pipe(PaginationSchema, v.description('Pagination of the response.')),
    resources: v.pipe(
      v.array(EventTicketObjectSchema),
      v.description('Resources corresponding to the list request.'),
    ),
  }),
)

export type EventTicketObjectListResponse = v.InferOutput<
  typeof EventTicketObjectListResponseSchema
>

export const ExpiryNotificationSchema = v.pipe(
  v.partial(
    v.object({
      enableNotification: v.pipe(
        v.boolean(),
        v.description('Indicates if the object needs to have expiry notification enabled.'),
      ),
    }),
  ),
  v.description(
    'Indicates that the issuer would like GooglePay to send expiry notifications 2 days prior to the card expiration.',
  ),
)

export type ExpiryNotification = v.InferOutput<typeof ExpiryNotificationSchema>

export const FlightCarrierSchema = v.partial(
  v.object({
    airlineAllianceLogo: v.pipe(
      ImageSchema,
      v.description(
        'A logo for the airline alliance, displayed above the QR code that the passenger scans to board.',
      ),
    ),
    airlineLogo: v.pipe(
      ImageSchema,
      v.description(
        'A logo for the airline described by carrierIataCode and localizedAirlineName. This logo will be rendered at the top of the detailed card view.',
      ),
    ),
    airlineName: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A localized name of the airline specified by carrierIataCode. If unset, `issuer_name` or `localized_issuer_name` from `FlightClass` will be used for display purposes. eg: "Swiss Air" for "LX"',
      ),
    ),
    carrierIataCode: v.pipe(
      v.string(),
      v.description(
        'Two character IATA airline code of the marketing carrier (as opposed to operating carrier). Exactly one of this or `carrierIcaoCode` needs to be provided for `carrier` and `operatingCarrier`. eg: "LX" for Swiss Air',
      ),
    ),
    carrierIcaoCode: v.pipe(
      v.string(),
      v.description(
        'Three character ICAO airline code of the marketing carrier (as opposed to operating carrier). Exactly one of this or `carrierIataCode` needs to be provided for `carrier` and `operatingCarrier`. eg: "EZY" for Easy Jet',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightCarrier"`.',
      ),
    ),
  }),
)

export type FlightCarrier = v.InferOutput<typeof FlightCarrierSchema>

export const FlightHeaderSchema = v.partial(
  v.object({
    carrier: v.pipe(
      FlightCarrierSchema,
      v.description(
        'Information about airline carrier. This is a required property of `flightHeader`.',
      ),
    ),
    flightNumber: v.pipe(
      v.string(),
      v.description(
        'The flight number without IATA carrier code. This field should contain only digits. This is a required property of `flightHeader`. eg: "123"',
      ),
    ),
    flightNumberDisplayOverride: v.pipe(
      v.string(),
      v.description(
        'Override value to use for flight number. The default value used for display purposes is carrier + flight_number. If a different value needs to be shown to passengers, use this field to override the default behavior. eg: "XX1234 / YY576"',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightHeader"`.',
      ),
    ),
    operatingCarrier: v.pipe(
      FlightCarrierSchema,
      v.description('Information about operating airline carrier.'),
    ),
    operatingFlightNumber: v.pipe(
      v.string(),
      v.description(
        'The flight number used by the operating carrier without IATA carrier code. This field should contain only digits. eg: "234"',
      ),
    ),
  }),
)

export type FlightHeader = v.InferOutput<typeof FlightHeaderSchema>

export const FlightClassSchema = v.partial(
  v.object({
    allowMultipleUsersPerObject: v.pipe(
      v.boolean(),
      v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
    ),
    boardingAndSeatingPolicy: v.pipe(
      BoardingAndSeatingPolicySchema,
      v.description(
        'Policies for boarding and seating. These will inform which labels will be shown to users.',
      ),
    ),
    callbackOptions: v.pipe(
      CallbackOptionsSchema,
      v.description(
        'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
      ),
    ),
    classTemplateInfo: v.pipe(
      ClassTemplateInfoSchema,
      v.description(
        'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
      ),
    ),
    countryCode: v.pipe(
      v.string(),
      v.description(
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
      ),
    ),
    destination: v.pipe(AirportInfoSchema, v.description('Required. Destination airport.')),
    enableSmartTap: v.pipe(
      v.boolean(),
      v.description(
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
      ),
    ),
    flightHeader: v.pipe(
      FlightHeaderSchema,
      v.description('Required. Information about the flight carrier and number.'),
    ),
    flightStatus: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'Status of this flight. If unset, Google will compute status based on data from other sources, such as FlightStats, etc. Note: Google-computed status will not be returned in API responses.',
      ),
    ),
    heroImage: v.pipe(
      ImageSchema,
      v.description(
        'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
      ),
    ),
    hexBackgroundColor: v.pipe(
      v.string(),
      v.description(
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
      ),
    ),
    homepageUri: v.pipe(
      UriSchema,
      v.description(
        "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      ),
    ),
    imageModulesData: v.pipe(
      v.array(ImageModuleDataSchema),
      v.description(
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      ),
    ),
    infoModuleData: v.pipe(
      InfoModuleDataSchema,
      v.description('Deprecated. Use textModulesData instead.'),
    ),
    issuerName: v.pipe(
      v.string(),
      v.description(
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightClass"`.',
      ),
    ),
    languageOverride: v.pipe(
      v.string(),
      v.description(
        'If this field is present, boarding passes served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
      ),
    ),
    linksModuleData: v.pipe(
      LinksModuleDataSchema,
      v.description(
        'Links module data. If links module data is also defined on the object, both will be displayed.',
      ),
    ),
    localBoardingDateTime: v.pipe(
      v.string(),
      v.description(
        'The boarding time as it would be printed on the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
      ),
    ),
    localEstimatedOrActualArrivalDateTime: v.pipe(
      v.string(),
      v.description(
        'The estimated time the aircraft plans to reach the destination gate (not the runway) or the actual time it reached the gate. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already arrived at the gate. Google will use it to inform the user that the flight has arrived at the gate. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
      ),
    ),
    localEstimatedOrActualDepartureDateTime: v.pipe(
      v.string(),
      v.description(
        'The estimated time the aircraft plans to pull from the gate or the actual time the aircraft already pulled from the gate. Note: This is not the runway time. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already pulled from the gate. Google will use it to inform the user when the flight actually departed. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
      ),
    ),
    localGateClosingDateTime: v.pipe(
      v.string(),
      v.description(
        'The gate closing time as it would be printed on the boarding pass. Do not set this field if you do not want to print it in the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
      ),
    ),
    localScheduledArrivalDateTime: v.pipe(
      v.string(),
      v.description(
        'The scheduled time the aircraft plans to reach the destination gate (not the runway). Note: This field should not change too close to the flight time. For updates to departure times (delays, etc), please set `localEstimatedOrActualArrivalDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
      ),
    ),
    localScheduledDepartureDateTime: v.pipe(
      v.string(),
      v.description(
        'Required. The scheduled date and time when the aircraft is expected to depart the gate (not the runway) Note: This field should not change too close to the departure time. For updates to departure times (delays, etc), please set `localEstimatedOrActualDepartureDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
      ),
    ),
    localizedIssuerName: v.pipe(
      LocalizedStringSchema,
      v.description(
        'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    locations: v.pipe(
      v.array(LatLongPointSchema),
      v.description('Note: This field is currently not supported to trigger geo notifications.'),
    ),
    messages: v.pipe(
      v.array(MessageSchema),
      v.description(
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      ),
    ),
    multipleDevicesAndHoldersAllowedStatus: v.pipe(
      v.picklist([
        'STATUS_UNSPECIFIED',
        'MULTIPLE_HOLDERS',
        'multipleHolders',
        'ONE_USER_ALL_DEVICES',
        'oneUserAllDevices',
        'ONE_USER_ONE_DEVICE',
        'oneUserOneDevice',
      ]),
      v.description(
        'Identifies whether multiple users and devices will save the same object referencing this class.',
      ),
    ),
    origin: v.pipe(AirportInfoSchema, v.description('Required. Origin airport.')),
    redemptionIssuers: v.pipe(
      v.array(v.string()),
      v.description(
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
      ),
    ),
    review: v.pipe(
      ReviewSchema,
      v.description(
        'The review comments set by the platform when a class is marked `approved` or `rejected`.',
      ),
    ),
    reviewStatus: v.pipe(
      v.picklist([
        'REVIEW_STATUS_UNSPECIFIED',
        'UNDER_REVIEW',
        'underReview',
        'APPROVED',
        'approved',
        'REJECTED',
        'rejected',
        'DRAFT',
        'draft',
      ]),
      v.description(
        'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
      ),
    ),
    securityAnimation: v.pipe(
      SecurityAnimationSchema,
      v.description(
        'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
      ),
    ),
    textModulesData: v.pipe(
      v.array(TextModuleDataSchema),
      v.description(
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      ),
    ),
    version: v.pipe(v.string(), v.description('Deprecated')),
    viewUnlockRequirement: v.pipe(
      v.picklist([
        'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
        'UNLOCK_NOT_REQUIRED',
        'UNLOCK_REQUIRED_TO_VIEW',
      ]),
      v.description('View Unlock Requirement options for the boarding pass.'),
    ),
    wordMark: v.pipe(ImageSchema, v.description('Deprecated.')),
  }),
)

export type FlightClass = v.InferOutput<typeof FlightClassSchema>

export const FlightClassAddMessageResponseSchema = v.partial(
  v.object({
    resource: v.pipe(FlightClassSchema, v.description('The updated FlightClass resource.')),
  }),
)

export type FlightClassAddMessageResponse = v.InferOutput<
  typeof FlightClassAddMessageResponseSchema
>

export const FlightClassListResponseSchema = v.partial(
  v.object({
    pagination: v.pipe(PaginationSchema, v.description('Pagination of the response.')),
    resources: v.pipe(
      v.array(FlightClassSchema),
      v.description('Resources corresponding to the list request.'),
    ),
  }),
)

export type FlightClassListResponse = v.InferOutput<typeof FlightClassListResponseSchema>

export const FrequentFlyerInfoSchema = v.partial(
  v.object({
    frequentFlyerNumber: v.pipe(
      v.string(),
      v.description(
        'Frequent flyer number. Required for each nested object of kind `walletobjects#frequentFlyerInfo`.',
      ),
    ),
    frequentFlyerProgramName: v.pipe(
      LocalizedStringSchema,
      v.description('Frequent flyer program name. eg: "Lufthansa Miles & More"'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#frequentFlyerInfo"`.',
      ),
    ),
  }),
)

export type FrequentFlyerInfo = v.InferOutput<typeof FrequentFlyerInfoSchema>

export const ReservationInfoSchema = v.partial(
  v.object({
    confirmationCode: v.pipe(
      v.string(),
      v.description(
        'Confirmation code needed to check into this flight. This is the number that the passenger would enter into a kiosk at the airport to look up the flight and print a boarding pass.',
      ),
    ),
    eticketNumber: v.pipe(v.string(), v.description('E-ticket number.')),
    frequentFlyerInfo: v.pipe(
      FrequentFlyerInfoSchema,
      v.description('Frequent flyer membership information.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#reservationInfo"`.',
      ),
    ),
  }),
)

export type ReservationInfo = v.InferOutput<typeof ReservationInfoSchema>

export const FlightObjectSchema = v.partial(
  v.object({
    appLinkData: v.pipe(
      AppLinkDataSchema,
      v.description('Optional information about the partner app link.'),
    ),
    barcode: v.pipe(BarcodeSchema, v.description('The barcode type and value.')),
    boardingAndSeatingInfo: v.pipe(
      BoardingAndSeatingInfoSchema,
      v.description('Passenger specific information about boarding and seating.'),
    ),
    classId: v.pipe(
      v.string(),
      v.description(
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
      ),
    ),
    classReference: v.pipe(
      FlightClassSchema,
      v.description(
        'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
      ),
    ),
    disableExpirationNotification: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for Flights.',
      ),
    ),
    groupingInfo: v.pipe(
      GroupingInfoSchema,
      v.description('Information that controls how passes are grouped together.'),
    ),
    hasLinkedDevice: v.pipe(
      v.boolean(),
      v.description(
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
      ),
    ),
    hasUsers: v.pipe(
      v.boolean(),
      v.description('Indicates if the object has users. This field is set by the platform.'),
    ),
    heroImage: v.pipe(
      ImageSchema,
      v.description(
        'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
      ),
    ),
    hexBackgroundColor: v.pipe(
      v.string(),
      v.description(
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      ),
    ),
    imageModulesData: v.pipe(
      v.array(ImageModuleDataSchema),
      v.description(
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      ),
    ),
    infoModuleData: v.pipe(
      InfoModuleDataSchema,
      v.description('Deprecated. Use textModulesData instead.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightObject"`.',
      ),
    ),
    linksModuleData: v.pipe(
      LinksModuleDataSchema,
      v.description(
        'Links module data. If links module data is also defined on the class, both will be displayed.',
      ),
    ),
    locations: v.pipe(
      v.array(LatLongPointSchema),
      v.description('Note: This field is currently not supported to trigger geo notifications.'),
    ),
    messages: v.pipe(
      v.array(MessageSchema),
      v.description(
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      ),
    ),
    passConstraints: v.pipe(
      PassConstraintsSchema,
      v.description('Pass constraints for the object.'),
    ),
    passengerName: v.pipe(
      v.string(),
      v.description(
        'Required. Passenger name as it would appear on the boarding pass. eg: "Dave M Gahan" or "Gahan/Dave" or "GAHAN/DAVEM"',
      ),
    ),
    reservationInfo: v.pipe(
      ReservationInfoSchema,
      v.description('Required. Information about flight reservation.'),
    ),
    rotatingBarcode: v.pipe(
      RotatingBarcodeSchema,
      v.description('The rotating barcode type and value.'),
    ),
    securityProgramLogo: v.pipe(
      ImageSchema,
      v.description('An image for the security program that applies to the passenger.'),
    ),
    smartTapRedemptionValue: v.pipe(
      v.string(),
      v.description(
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
      ),
    ),
    state: v.pipe(
      v.picklist([
        'STATE_UNSPECIFIED',
        'ACTIVE',
        'active',
        'COMPLETED',
        'completed',
        'EXPIRED',
        'expired',
        'INACTIVE',
        'inactive',
      ]),
      v.description(
        'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
      ),
    ),
    textModulesData: v.pipe(
      v.array(TextModuleDataSchema),
      v.description(
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      ),
    ),
    validTimeInterval: v.pipe(
      TimeIntervalSchema,
      v.description(
        "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
      ),
    ),
    version: v.pipe(v.string(), v.description('Deprecated')),
  }),
)

export type FlightObject = v.InferOutput<typeof FlightObjectSchema>

export const FlightObjectAddMessageResponseSchema = v.partial(
  v.object({
    resource: v.pipe(FlightObjectSchema, v.description('The updated FlightObject resource.')),
  }),
)

export type FlightObjectAddMessageResponse = v.InferOutput<
  typeof FlightObjectAddMessageResponseSchema
>

export const FlightObjectListResponseSchema = v.partial(
  v.object({
    pagination: v.pipe(PaginationSchema, v.description('Pagination of the response.')),
    resources: v.pipe(
      v.array(FlightObjectSchema),
      v.description('Resources corresponding to the list request.'),
    ),
  }),
)

export type FlightObjectListResponse = v.InferOutput<typeof FlightObjectListResponseSchema>

export const GenericClassSchema = v.pipe(
  v.partial(
    v.object({
      callbackOptions: v.pipe(
        CallbackOptionsSchema,
        v.description(
          'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
        ),
      ),
      classTemplateInfo: v.pipe(
        ClassTemplateInfoSchema,
        v.description(
          'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
        ),
      ),
      enableSmartTap: v.pipe(
        v.boolean(),
        v.description(
          'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Required. The unique identifier for the class. This ID must be unique across all from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
        ),
      ),
      imageModulesData: v.pipe(
        v.array(ImageModuleDataSchema),
        v.description(
          'Image module data. If `imageModulesData` is also defined on the object, both will be displayed. Only one of the image from class and one from object level will be rendered when both set.',
        ),
      ),
      linksModuleData: v.pipe(
        LinksModuleDataSchema,
        v.description(
          'Links module data. If `linksModuleData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
        ),
      ),
      multipleDevicesAndHoldersAllowedStatus: v.pipe(
        v.picklist([
          'STATUS_UNSPECIFIED',
          'MULTIPLE_HOLDERS',
          'multipleHolders',
          'ONE_USER_ALL_DEVICES',
          'oneUserAllDevices',
          'ONE_USER_ONE_DEVICE',
          'oneUserOneDevice',
        ]),
        v.description(
          'Identifies whether multiple users and devices will save the same object referencing this class.',
        ),
      ),
      redemptionIssuers: v.pipe(
        v.array(v.string()),
        v.description(
          'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
        ),
      ),
      securityAnimation: v.pipe(
        SecurityAnimationSchema,
        v.description(
          'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
        ),
      ),
      textModulesData: v.pipe(
        v.array(TextModuleDataSchema),
        v.description(
          'Text module data. If `textModulesData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
        ),
      ),
      viewUnlockRequirement: v.pipe(
        v.picklist([
          'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
          'UNLOCK_NOT_REQUIRED',
          'UNLOCK_REQUIRED_TO_VIEW',
        ]),
        v.description('View Unlock Requirement options for the generic pass.'),
      ),
    }),
  ),
  v.description('Generic Class'),
)

export type GenericClass = v.InferOutput<typeof GenericClassSchema>

export const GenericClassListResponseSchema = v.pipe(
  v.partial(
    v.object({
      pagination: v.pipe(PaginationSchema, v.description('Pagination of the response.')),
      resources: v.pipe(
        v.array(GenericClassSchema),
        v.description('Resources corresponding to the list request.'),
      ),
    }),
  ),
  v.description(
    'List response which contains the list of all generic classes for a given issuer ID.',
  ),
)

export type GenericClassListResponse = v.InferOutput<typeof GenericClassListResponseSchema>

export const UpcomingNotificationSchema = v.pipe(
  v.partial(
    v.object({
      enableNotification: v.pipe(
        v.boolean(),
        v.description('Indicates if the object needs to have upcoming notification enabled.'),
      ),
    }),
  ),
  v.description(
    'Indicates that the issuer would like GooglePay send an upcoming card validity notification 1 day before card becomes valid/usable.',
  ),
)

export type UpcomingNotification = v.InferOutput<typeof UpcomingNotificationSchema>

export const NotificationsSchema = v.pipe(
  v.partial(
    v.object({
      expiryNotification: v.pipe(
        ExpiryNotificationSchema,
        v.description(
          'A notification would be triggered at a specific time before the card expires.',
        ),
      ),
      upcomingNotification: v.pipe(
        UpcomingNotificationSchema,
        v.description(
          'A notification would be triggered at a specific time before the card becomes usable.',
        ),
      ),
    }),
  ),
  v.description(
    'Indicates if the object needs to have notification enabled. We support only one of ExpiryNotification/UpcomingNotification. `expiryNotification` takes precedence over `upcomingNotification`. In other words if `expiryNotification` is set, we ignore the `upcomingNotification` field.',
  ),
)

export type Notifications = v.InferOutput<typeof NotificationsSchema>

export const GenericObjectSchema = v.pipe(
  v.partial(
    v.object({
      appLinkData: v.pipe(
        AppLinkDataSchema,
        v.description(
          'Information about the partner app link. The maximum number of these fields displayed is 10.',
        ),
      ),
      barcode: v.pipe(
        BarcodeSchema,
        v.description(
          'The barcode type and value. If pass does not have a barcode, we can allow the issuer to set Barcode.alternate_text and display just that.',
        ),
      ),
      cardTitle: v.pipe(
        LocalizedStringSchema,
        v.description(
          'Required. The header of the pass. This is usually the Business name such as "XXX Gym", "AAA Insurance". This field is required and appears in the header row at the very top of the pass.',
        ),
      ),
      classId: v.pipe(
        v.string(),
        v.description(
          'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you.',
        ),
      ),
      genericType: v.pipe(
        v.literal('GENERIC_TYPE_UNSPECIFIED'),
        v.description('Specify which `GenericType` the card belongs to. Deprecated.'),
      ),
      groupingInfo: v.pipe(
        GroupingInfoSchema,
        v.description('Information that controls how passes are grouped together.'),
      ),
      hasUsers: v.pipe(
        v.boolean(),
        v.description('Indicates if the object has users. This field is set by the platform.'),
      ),
      header: v.pipe(
        LocalizedStringSchema,
        v.description(
          'Required. The title of the pass, such as "50% off coupon" or "Library card" or "Voucher". This field is required and appears in the title row of the pass detail view.',
        ),
      ),
      heroImage: v.pipe(
        ImageSchema,
        v.description(
          'Banner image displayed on the front of the card if present. The image will be displayed at 100% width.',
        ),
      ),
      hexBackgroundColor: v.pipe(
        v.string(),
        v.description(
          'The background color for the card. If not set, the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used and if logo is not set, a color would be chosen by Google.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
        ),
      ),
      imageModulesData: v.pipe(
        v.array(ImageModuleDataSchema),
        v.description(
          'Image module data. Only one of the image from class and one from object level will be rendered when both set.',
        ),
      ),
      linksModuleData: v.pipe(
        LinksModuleDataSchema,
        v.description(
          'Links module data. If `linksModuleData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
        ),
      ),
      logo: v.pipe(
        ImageSchema,
        v.description(
          'The logo image of the pass. This image is displayed in the card detail view in upper left, and also on the list/thumbnail view. If the logo is not present, the first letter of `cardTitle` would be shown as logo.',
        ),
      ),
      notifications: v.pipe(
        NotificationsSchema,
        v.description('The notification settings that are enabled for this object.'),
      ),
      passConstraints: v.pipe(
        PassConstraintsSchema,
        v.description('Pass constraints for the object.'),
      ),
      rotatingBarcode: v.pipe(
        RotatingBarcodeSchema,
        v.description('The rotating barcode settings/details.'),
      ),
      smartTapRedemptionValue: v.pipe(
        v.string(),
        v.description(
          'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
        ),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'ACTIVE',
          'active',
          'COMPLETED',
          'completed',
          'EXPIRED',
          'expired',
          'INACTIVE',
          'inactive',
        ]),
        v.description(
          'The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section. If this is not provided, the object would be considered `ACTIVE`.',
        ),
      ),
      subheader: v.pipe(
        LocalizedStringSchema,
        v.description(
          'The title label of the pass, such as location where this pass can be used. Appears right above the title in the title row in the pass detail view.',
        ),
      ),
      textModulesData: v.pipe(
        v.array(TextModuleDataSchema),
        v.description(
          'Text module data. If `textModulesData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
        ),
      ),
      validTimeInterval: v.pipe(
        TimeIntervalSchema,
        v.description(
          "The time period this object will be considered valid or usable. When the time period is passed, the object will be considered expired, which will affect the rendering on user's devices.",
        ),
      ),
    }),
  ),
  v.description('Generic Object Next ID: 119'),
)

export type GenericObject = v.InferOutput<typeof GenericObjectSchema>

export const GenericObjectListResponseSchema = v.pipe(
  v.partial(
    v.object({
      pagination: v.pipe(PaginationSchema, v.description('Pagination of the response.')),
      resources: v.pipe(
        v.array(GenericObjectSchema),
        v.description('Resources corresponding to the list request.'),
      ),
    }),
  ),
  v.description(
    'List response which contains the list of all generic objects for a given issuer ID.',
  ),
)

export type GenericObjectListResponse = v.InferOutput<typeof GenericObjectListResponseSchema>

export const GiftCardClassSchema = v.partial(
  v.object({
    allowBarcodeRedemption: v.pipe(
      v.boolean(),
      v.description(
        'Determines whether the merchant supports gift card redemption using barcode. If true, app displays a barcode for the gift card on the Gift card details screen. If false, a barcode is not displayed.',
      ),
    ),
    allowMultipleUsersPerObject: v.pipe(
      v.boolean(),
      v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
    ),
    callbackOptions: v.pipe(
      CallbackOptionsSchema,
      v.description(
        'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
      ),
    ),
    cardNumberLabel: v.pipe(
      v.string(),
      v.description('The label to display for the card number, such as "Card Number".'),
    ),
    classTemplateInfo: v.pipe(
      ClassTemplateInfoSchema,
      v.description(
        'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
      ),
    ),
    countryCode: v.pipe(
      v.string(),
      v.description(
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
      ),
    ),
    enableSmartTap: v.pipe(
      v.boolean(),
      v.description(
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
      ),
    ),
    eventNumberLabel: v.pipe(
      v.string(),
      v.description('The label to display for event number, such as "Target Event #".'),
    ),
    heroImage: v.pipe(
      ImageSchema,
      v.description(
        'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
      ),
    ),
    hexBackgroundColor: v.pipe(
      v.string(),
      v.description(
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
      ),
    ),
    homepageUri: v.pipe(
      UriSchema,
      v.description(
        "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      ),
    ),
    imageModulesData: v.pipe(
      v.array(ImageModuleDataSchema),
      v.description(
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      ),
    ),
    infoModuleData: v.pipe(
      InfoModuleDataSchema,
      v.description('Deprecated. Use textModulesData instead.'),
    ),
    issuerName: v.pipe(
      v.string(),
      v.description(
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardClass"`.',
      ),
    ),
    linksModuleData: v.pipe(
      LinksModuleDataSchema,
      v.description(
        'Links module data. If links module data is also defined on the object, both will be displayed.',
      ),
    ),
    localizedCardNumberLabel: v.pipe(
      LocalizedStringSchema,
      v.description('Translated strings for the card_number_label.'),
    ),
    localizedEventNumberLabel: v.pipe(
      LocalizedStringSchema,
      v.description('Translated strings for the event_number_label.'),
    ),
    localizedIssuerName: v.pipe(
      LocalizedStringSchema,
      v.description(
        'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    localizedMerchantName: v.pipe(
      LocalizedStringSchema,
      v.description(
        'Translated strings for the merchant_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    localizedPinLabel: v.pipe(
      LocalizedStringSchema,
      v.description('Translated strings for the pin_label.'),
    ),
    locations: v.pipe(
      v.array(LatLongPointSchema),
      v.description('Note: This field is currently not supported to trigger geo notifications.'),
    ),
    merchantName: v.pipe(
      v.string(),
      v.description(
        'Merchant name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    messages: v.pipe(
      v.array(MessageSchema),
      v.description(
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      ),
    ),
    multipleDevicesAndHoldersAllowedStatus: v.pipe(
      v.picklist([
        'STATUS_UNSPECIFIED',
        'MULTIPLE_HOLDERS',
        'multipleHolders',
        'ONE_USER_ALL_DEVICES',
        'oneUserAllDevices',
        'ONE_USER_ONE_DEVICE',
        'oneUserOneDevice',
      ]),
      v.description(
        'Identifies whether multiple users and devices will save the same object referencing this class.',
      ),
    ),
    pinLabel: v.pipe(
      v.string(),
      v.description('The label to display for the PIN, such as "4-digit PIN".'),
    ),
    programLogo: v.pipe(
      ImageSchema,
      v.description(
        'The logo of the gift card program or company. This logo is displayed in both the details and list views of the app.',
      ),
    ),
    redemptionIssuers: v.pipe(
      v.array(v.string()),
      v.description(
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
      ),
    ),
    review: v.pipe(
      ReviewSchema,
      v.description(
        'The review comments set by the platform when a class is marked `approved` or `rejected`.',
      ),
    ),
    reviewStatus: v.pipe(
      v.picklist([
        'REVIEW_STATUS_UNSPECIFIED',
        'UNDER_REVIEW',
        'underReview',
        'APPROVED',
        'approved',
        'REJECTED',
        'rejected',
        'DRAFT',
        'draft',
      ]),
      v.description(
        'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
      ),
    ),
    securityAnimation: v.pipe(
      SecurityAnimationSchema,
      v.description(
        'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
      ),
    ),
    textModulesData: v.pipe(
      v.array(TextModuleDataSchema),
      v.description(
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      ),
    ),
    version: v.pipe(v.string(), v.description('Deprecated')),
    viewUnlockRequirement: v.pipe(
      v.picklist([
        'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
        'UNLOCK_NOT_REQUIRED',
        'UNLOCK_REQUIRED_TO_VIEW',
      ]),
      v.description('View Unlock Requirement options for the gift card.'),
    ),
    wordMark: v.pipe(ImageSchema, v.description('Deprecated.')),
  }),
)

export type GiftCardClass = v.InferOutput<typeof GiftCardClassSchema>

export const GiftCardClassAddMessageResponseSchema = v.partial(
  v.object({
    resource: v.pipe(GiftCardClassSchema, v.description('The updated GiftCardClass resource.')),
  }),
)

export type GiftCardClassAddMessageResponse = v.InferOutput<
  typeof GiftCardClassAddMessageResponseSchema
>

export const GiftCardClassListResponseSchema = v.partial(
  v.object({
    pagination: v.pipe(PaginationSchema, v.description('Pagination of the response.')),
    resources: v.pipe(
      v.array(GiftCardClassSchema),
      v.description('Resources corresponding to the list request.'),
    ),
  }),
)

export type GiftCardClassListResponse = v.InferOutput<typeof GiftCardClassListResponseSchema>

export const GiftCardObjectSchema = v.partial(
  v.object({
    appLinkData: v.pipe(
      AppLinkDataSchema,
      v.description('Optional information about the partner app link.'),
    ),
    balance: v.pipe(MoneySchema, v.description("The card's monetary balance.")),
    balanceUpdateTime: v.pipe(
      DateTimeSchema,
      v.description(
        'The date and time when the balance was last updated. Offset is required. If balance is updated and this property is not provided, system will default to the current time.',
      ),
    ),
    barcode: v.pipe(BarcodeSchema, v.description('The barcode type and value.')),
    cardNumber: v.pipe(v.string(), v.description("Required. The card's number.")),
    classId: v.pipe(
      v.string(),
      v.description(
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
      ),
    ),
    classReference: v.pipe(
      GiftCardClassSchema,
      v.description(
        'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
      ),
    ),
    disableExpirationNotification: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
      ),
    ),
    eventNumber: v.pipe(
      v.string(),
      v.description("The card's event number, an optional field used by some gift cards."),
    ),
    groupingInfo: v.pipe(
      GroupingInfoSchema,
      v.description('Information that controls how passes are grouped together.'),
    ),
    hasLinkedDevice: v.pipe(
      v.boolean(),
      v.description(
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
      ),
    ),
    hasUsers: v.pipe(
      v.boolean(),
      v.description('Indicates if the object has users. This field is set by the platform.'),
    ),
    heroImage: v.pipe(
      ImageSchema,
      v.description(
        'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      ),
    ),
    imageModulesData: v.pipe(
      v.array(ImageModuleDataSchema),
      v.description(
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      ),
    ),
    infoModuleData: v.pipe(
      InfoModuleDataSchema,
      v.description('Deprecated. Use textModulesData instead.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardObject"`.',
      ),
    ),
    linksModuleData: v.pipe(
      LinksModuleDataSchema,
      v.description(
        'Links module data. If links module data is also defined on the class, both will be displayed.',
      ),
    ),
    locations: v.pipe(
      v.array(LatLongPointSchema),
      v.description('Note: This field is currently not supported to trigger geo notifications.'),
    ),
    messages: v.pipe(
      v.array(MessageSchema),
      v.description(
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      ),
    ),
    passConstraints: v.pipe(
      PassConstraintsSchema,
      v.description('Pass constraints for the object.'),
    ),
    pin: v.pipe(v.string(), v.description("The card's PIN.")),
    rotatingBarcode: v.pipe(
      RotatingBarcodeSchema,
      v.description('The rotating barcode type and value.'),
    ),
    smartTapRedemptionValue: v.pipe(
      v.string(),
      v.description(
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
      ),
    ),
    state: v.pipe(
      v.picklist([
        'STATE_UNSPECIFIED',
        'ACTIVE',
        'active',
        'COMPLETED',
        'completed',
        'EXPIRED',
        'expired',
        'INACTIVE',
        'inactive',
      ]),
      v.description(
        'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
      ),
    ),
    textModulesData: v.pipe(
      v.array(TextModuleDataSchema),
      v.description(
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      ),
    ),
    validTimeInterval: v.pipe(
      TimeIntervalSchema,
      v.description(
        "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
      ),
    ),
    version: v.pipe(v.string(), v.description('Deprecated')),
  }),
)

export type GiftCardObject = v.InferOutput<typeof GiftCardObjectSchema>

export const GiftCardObjectAddMessageResponseSchema = v.partial(
  v.object({
    resource: v.pipe(GiftCardObjectSchema, v.description('The updated GiftCardObject resource.')),
  }),
)

export type GiftCardObjectAddMessageResponse = v.InferOutput<
  typeof GiftCardObjectAddMessageResponseSchema
>

export const GiftCardObjectListResponseSchema = v.partial(
  v.object({
    pagination: v.pipe(PaginationSchema, v.description('Pagination of the response.')),
    resources: v.pipe(
      v.array(GiftCardObjectSchema),
      v.description('Resources corresponding to the list request.'),
    ),
  }),
)

export type GiftCardObjectListResponse = v.InferOutput<typeof GiftCardObjectListResponseSchema>

export const IssuerContactInfoSchema = v.partial(
  v.object({
    alertsEmails: v.pipe(
      v.array(v.string()),
      v.description('Email addresses which will receive alerts.'),
    ),
    email: v.pipe(v.string(), v.description('The primary contact email address.')),
    name: v.pipe(v.string(), v.description('The primary contact name.')),
    phone: v.pipe(v.string(), v.description('The primary contact phone number.')),
  }),
)

export type IssuerContactInfo = v.InferOutput<typeof IssuerContactInfoSchema>

export const SmartTapMerchantDataSchema = v.partial(
  v.object({
    authenticationKeys: v.pipe(
      v.array(AuthenticationKeySchema),
      v.description(
        'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
      ),
    ),
    smartTapMerchantId: v.pipe(
      v.string(),
      v.description(
        'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
      ),
    ),
  }),
)

export type SmartTapMerchantData = v.InferOutput<typeof SmartTapMerchantDataSchema>

export const IssuerSchema = v.partial(
  v.object({
    contactInfo: v.pipe(IssuerContactInfoSchema, v.description('Issuer contact information.')),
    homepageUrl: v.pipe(v.string(), v.description("URL for the issuer's home page.")),
    issuerId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for an issuer account. This is automatically generated when the issuer is inserted.',
      ),
    ),
    name: v.pipe(v.string(), v.description('The account name of the issuer.')),
    smartTapMerchantData: v.pipe(
      SmartTapMerchantDataSchema,
      v.description(
        'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
      ),
    ),
  }),
)

export type Issuer = v.InferOutput<typeof IssuerSchema>

export const IssuerListResponseSchema = v.partial(
  v.object({
    resources: v.pipe(
      v.array(IssuerSchema),
      v.description('Resources corresponding to the list request.'),
    ),
  }),
)

export type IssuerListResponse = v.InferOutput<typeof IssuerListResponseSchema>

export const SignUpInfoSchema = v.partial(
  v.object({
    classId: v.pipe(v.string(), v.description('ID of the class the user can sign up for.')),
  }),
)

export type SignUpInfo = v.InferOutput<typeof SignUpInfoSchema>

export const IssuerToUserInfoSchema = v.partial(
  v.object({
    action: v.picklist(['ACTION_UNSPECIFIED', 'S2AP', 's2ap', 'SIGN_UP', 'signUp']),
    signUpInfo: SignUpInfoSchema,
    url: v.pipe(v.string(), v.description('Currently not used, consider deprecating.')),
    value: v.pipe(v.string(), v.description('JSON web token for action S2AP.')),
  }),
)

export type IssuerToUserInfo = v.InferOutput<typeof IssuerToUserInfoSchema>

export const LoyaltyClassSchema = v.partial(
  v.object({
    accountIdLabel: v.pipe(
      v.string(),
      v.description(
        'The account ID label, such as "Member ID." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    accountNameLabel: v.pipe(
      v.string(),
      v.description(
        'The account name label, such as "Member Name." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    allowMultipleUsersPerObject: v.pipe(
      v.boolean(),
      v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
    ),
    callbackOptions: v.pipe(
      CallbackOptionsSchema,
      v.description(
        'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
      ),
    ),
    classTemplateInfo: v.pipe(
      ClassTemplateInfoSchema,
      v.description(
        'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
      ),
    ),
    countryCode: v.pipe(
      v.string(),
      v.description(
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
      ),
    ),
    discoverableProgram: v.pipe(
      DiscoverableProgramSchema,
      v.description(
        'Information about how the class may be discovered and instantiated from within the Google Pay app.',
      ),
    ),
    enableSmartTap: v.pipe(
      v.boolean(),
      v.description(
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and one of object level `smartTapRedemptionLevel`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
      ),
    ),
    heroImage: v.pipe(
      ImageSchema,
      v.description(
        'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
      ),
    ),
    hexBackgroundColor: v.pipe(
      v.string(),
      v.description(
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
      ),
    ),
    homepageUri: v.pipe(
      UriSchema,
      v.description(
        "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      ),
    ),
    imageModulesData: v.pipe(
      v.array(ImageModuleDataSchema),
      v.description(
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      ),
    ),
    infoModuleData: v.pipe(
      InfoModuleDataSchema,
      v.description('Deprecated. Use textModulesData instead.'),
    ),
    issuerName: v.pipe(
      v.string(),
      v.description(
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyClass"`.',
      ),
    ),
    linksModuleData: v.pipe(
      LinksModuleDataSchema,
      v.description(
        'Links module data. If links module data is also defined on the object, both will be displayed.',
      ),
    ),
    localizedAccountIdLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'Translated strings for the account_id_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    localizedAccountNameLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'Translated strings for the account_name_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    localizedIssuerName: v.pipe(
      LocalizedStringSchema,
      v.description(
        'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    localizedProgramName: v.pipe(
      LocalizedStringSchema,
      v.description(
        'Translated strings for the program_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    localizedRewardsTier: v.pipe(
      LocalizedStringSchema,
      v.description(
        'Translated strings for the rewards_tier. Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    localizedRewardsTierLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'Translated strings for the rewards_tier_label. Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    localizedSecondaryRewardsTier: v.pipe(
      LocalizedStringSchema,
      v.description('Translated strings for the secondary_rewards_tier.'),
    ),
    localizedSecondaryRewardsTierLabel: v.pipe(
      LocalizedStringSchema,
      v.description('Translated strings for the secondary_rewards_tier_label.'),
    ),
    locations: v.pipe(
      v.array(LatLongPointSchema),
      v.description('Note: This field is currently not supported to trigger geo notifications.'),
    ),
    messages: v.pipe(
      v.array(MessageSchema),
      v.description(
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      ),
    ),
    multipleDevicesAndHoldersAllowedStatus: v.pipe(
      v.picklist([
        'STATUS_UNSPECIFIED',
        'MULTIPLE_HOLDERS',
        'multipleHolders',
        'ONE_USER_ALL_DEVICES',
        'oneUserAllDevices',
        'ONE_USER_ONE_DEVICE',
        'oneUserOneDevice',
      ]),
      v.description(
        'Identifies whether multiple users and devices will save the same object referencing this class.',
      ),
    ),
    programLogo: v.pipe(
      ImageSchema,
      v.description(
        'Required. The logo of the loyalty program or company. This logo is displayed in both the details and list views of the app.',
      ),
    ),
    programName: v.pipe(
      v.string(),
      v.description(
        'Required. The program name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    redemptionIssuers: v.pipe(
      v.array(v.string()),
      v.description(
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and one of object level `smartTapRedemptionValue`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
      ),
    ),
    review: v.pipe(
      ReviewSchema,
      v.description(
        'The review comments set by the platform when a class is marked `approved` or `rejected`.',
      ),
    ),
    reviewStatus: v.pipe(
      v.picklist([
        'REVIEW_STATUS_UNSPECIFIED',
        'UNDER_REVIEW',
        'underReview',
        'APPROVED',
        'approved',
        'REJECTED',
        'rejected',
        'DRAFT',
        'draft',
      ]),
      v.description(
        'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
      ),
    ),
    rewardsTier: v.pipe(
      v.string(),
      v.description(
        'The rewards tier, such as "Gold" or "Platinum." Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    rewardsTierLabel: v.pipe(
      v.string(),
      v.description(
        'The rewards tier label, such as "Rewards Tier." Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    secondaryRewardsTier: v.pipe(
      v.string(),
      v.description('The secondary rewards tier, such as "Gold" or "Platinum."'),
    ),
    secondaryRewardsTierLabel: v.pipe(
      v.string(),
      v.description('The secondary rewards tier label, such as "Rewards Tier."'),
    ),
    securityAnimation: v.pipe(
      SecurityAnimationSchema,
      v.description(
        'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
      ),
    ),
    textModulesData: v.pipe(
      v.array(TextModuleDataSchema),
      v.description(
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      ),
    ),
    version: v.pipe(v.string(), v.description('Deprecated')),
    viewUnlockRequirement: v.pipe(
      v.picklist([
        'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
        'UNLOCK_NOT_REQUIRED',
        'UNLOCK_REQUIRED_TO_VIEW',
      ]),
      v.description('View Unlock Requirement options for the loyalty card.'),
    ),
    wordMark: v.pipe(ImageSchema, v.description('Deprecated.')),
  }),
)

export type LoyaltyClass = v.InferOutput<typeof LoyaltyClassSchema>

export const LoyaltyPointsBalanceSchema = v.partial(
  v.object({
    double: v.pipe(
      v.number(),
      v.description(
        'The double form of a balance. Only one of these subtypes (string, int, double, money) should be populated.',
      ),
    ),
    int: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The integer form of a balance. Only one of these subtypes (string, int, double, money) should be populated.',
      ),
    ),
    money: v.pipe(
      MoneySchema,
      v.description(
        'The money form of a balance. Only one of these subtypes (string, int, double, money) should be populated.',
      ),
    ),
    string: v.pipe(
      v.string(),
      v.description(
        'The string form of a balance. Only one of these subtypes (string, int, double, money) should be populated.',
      ),
    ),
  }),
)

export type LoyaltyPointsBalance = v.InferOutput<typeof LoyaltyPointsBalanceSchema>

export const LoyaltyPointsSchema = v.partial(
  v.object({
    balance: v.pipe(
      LoyaltyPointsBalanceSchema,
      v.description(
        'The account holder\'s loyalty point balance, such as "500" or "$10.00". Recommended maximum length is 7 characters. This is a required field of `loyaltyPoints` and `secondaryLoyaltyPoints`.',
      ),
    ),
    label: v.pipe(
      v.string(),
      v.description(
        'The loyalty points label, such as "Points". Recommended maximum length is 9 characters.',
      ),
    ),
    localizedLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'Translated strings for the label. Recommended maximum length is 9 characters.',
      ),
    ),
  }),
)

export type LoyaltyPoints = v.InferOutput<typeof LoyaltyPointsSchema>

export const LoyaltyObjectSchema = v.partial(
  v.object({
    accountId: v.pipe(
      v.string(),
      v.description('The loyalty account identifier. Recommended maximum length is 20 characters.'),
    ),
    accountName: v.pipe(
      v.string(),
      v.description(
        'The loyalty account holder name, such as "John Smith." Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    appLinkData: v.pipe(
      AppLinkDataSchema,
      v.description('Optional information about the partner app link.'),
    ),
    barcode: v.pipe(BarcodeSchema, v.description('The barcode type and value.')),
    classId: v.pipe(
      v.string(),
      v.description(
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
      ),
    ),
    classReference: v.pipe(
      LoyaltyClassSchema,
      v.description(
        'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
      ),
    ),
    disableExpirationNotification: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
      ),
    ),
    groupingInfo: v.pipe(
      GroupingInfoSchema,
      v.description('Information that controls how passes are grouped together.'),
    ),
    hasLinkedDevice: v.pipe(
      v.boolean(),
      v.description(
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
      ),
    ),
    hasUsers: v.pipe(
      v.boolean(),
      v.description('Indicates if the object has users. This field is set by the platform.'),
    ),
    heroImage: v.pipe(
      ImageSchema,
      v.description(
        'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      ),
    ),
    imageModulesData: v.pipe(
      v.array(ImageModuleDataSchema),
      v.description(
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      ),
    ),
    infoModuleData: v.pipe(
      InfoModuleDataSchema,
      v.description('Deprecated. Use textModulesData instead.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyObject"`.',
      ),
    ),
    linkedOfferIds: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of offer objects linked to this loyalty card. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
      ),
    ),
    linksModuleData: v.pipe(
      LinksModuleDataSchema,
      v.description(
        'Links module data. If links module data is also defined on the class, both will be displayed.',
      ),
    ),
    locations: v.pipe(
      v.array(LatLongPointSchema),
      v.description('Note: This field is currently not supported to trigger geo notifications.'),
    ),
    loyaltyPoints: v.pipe(
      LoyaltyPointsSchema,
      v.description('The loyalty reward points label, balance, and type.'),
    ),
    messages: v.pipe(
      v.array(MessageSchema),
      v.description(
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      ),
    ),
    passConstraints: v.pipe(
      PassConstraintsSchema,
      v.description('Pass constraints for the object.'),
    ),
    rotatingBarcode: v.pipe(
      RotatingBarcodeSchema,
      v.description('The rotating barcode type and value.'),
    ),
    secondaryLoyaltyPoints: v.pipe(
      LoyaltyPointsSchema,
      v.description(
        'The secondary loyalty reward points label, balance, and type. Shown in addition to the primary loyalty points.',
      ),
    ),
    smartTapRedemptionValue: v.pipe(
      v.string(),
      v.description(
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported. If this value is not set but the class level fields `enableSmartTap` and `redemptionIssuers` are set up correctly, the `barcode.value` or the `accountId` fields are used as fallback if present.',
      ),
    ),
    state: v.pipe(
      v.picklist([
        'STATE_UNSPECIFIED',
        'ACTIVE',
        'active',
        'COMPLETED',
        'completed',
        'EXPIRED',
        'expired',
        'INACTIVE',
        'inactive',
      ]),
      v.description(
        'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
      ),
    ),
    textModulesData: v.pipe(
      v.array(TextModuleDataSchema),
      v.description(
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      ),
    ),
    validTimeInterval: v.pipe(
      TimeIntervalSchema,
      v.description(
        "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
      ),
    ),
    version: v.pipe(v.string(), v.description('Deprecated')),
  }),
)

export type LoyaltyObject = v.InferOutput<typeof LoyaltyObjectSchema>

export const OfferClassSchema = v.partial(
  v.object({
    allowMultipleUsersPerObject: v.pipe(
      v.boolean(),
      v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
    ),
    callbackOptions: v.pipe(
      CallbackOptionsSchema,
      v.description(
        'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
      ),
    ),
    classTemplateInfo: v.pipe(
      ClassTemplateInfoSchema,
      v.description(
        'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
      ),
    ),
    countryCode: v.pipe(
      v.string(),
      v.description(
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
      ),
    ),
    details: v.pipe(v.string(), v.description('The details of the offer.')),
    enableSmartTap: v.pipe(
      v.boolean(),
      v.description(
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
      ),
    ),
    finePrint: v.pipe(
      v.string(),
      v.description(
        'The fine print or terms of the offer, such as "20% off any t-shirt at Adam\'s Apparel."',
      ),
    ),
    helpUri: v.pipe(
      UriSchema,
      v.description('The help link for the offer, such as `http://myownpersonaldomain.com/help`'),
    ),
    heroImage: v.pipe(
      ImageSchema,
      v.description(
        'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
      ),
    ),
    hexBackgroundColor: v.pipe(
      v.string(),
      v.description(
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
      ),
    ),
    homepageUri: v.pipe(
      UriSchema,
      v.description(
        "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      ),
    ),
    imageModulesData: v.pipe(
      v.array(ImageModuleDataSchema),
      v.description(
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      ),
    ),
    infoModuleData: v.pipe(
      InfoModuleDataSchema,
      v.description('Deprecated. Use textModulesData instead.'),
    ),
    issuerName: v.pipe(
      v.string(),
      v.description(
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerClass"`.',
      ),
    ),
    linksModuleData: v.pipe(
      LinksModuleDataSchema,
      v.description(
        'Links module data. If links module data is also defined on the object, both will be displayed.',
      ),
    ),
    localizedDetails: v.pipe(
      LocalizedStringSchema,
      v.description('Translated strings for the details.'),
    ),
    localizedFinePrint: v.pipe(
      LocalizedStringSchema,
      v.description('Translated strings for the fine_print.'),
    ),
    localizedIssuerName: v.pipe(
      LocalizedStringSchema,
      v.description(
        'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    localizedProvider: v.pipe(
      LocalizedStringSchema,
      v.description(
        'Translated strings for the provider. Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    localizedShortTitle: v.pipe(
      LocalizedStringSchema,
      v.description(
        'Translated strings for the short title. Recommended maximum length is 20 characters.',
      ),
    ),
    localizedTitle: v.pipe(
      LocalizedStringSchema,
      v.description(
        'Translated strings for the title. Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    locations: v.pipe(
      v.array(LatLongPointSchema),
      v.description('Note: This field is currently not supported to trigger geo notifications.'),
    ),
    messages: v.pipe(
      v.array(MessageSchema),
      v.description(
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      ),
    ),
    multipleDevicesAndHoldersAllowedStatus: v.pipe(
      v.picklist([
        'STATUS_UNSPECIFIED',
        'MULTIPLE_HOLDERS',
        'multipleHolders',
        'ONE_USER_ALL_DEVICES',
        'oneUserAllDevices',
        'ONE_USER_ONE_DEVICE',
        'oneUserOneDevice',
      ]),
      v.description(
        'Identifies whether multiple users and devices will save the same object referencing this class.',
      ),
    ),
    provider: v.pipe(
      v.string(),
      v.description(
        'Required. The offer provider (either the aggregator name or merchant name). Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    redemptionChannel: v.pipe(
      v.picklist([
        'REDEMPTION_CHANNEL_UNSPECIFIED',
        'INSTORE',
        'instore',
        'ONLINE',
        'online',
        'BOTH',
        'both',
        'TEMPORARY_PRICE_REDUCTION',
        'temporaryPriceReduction',
      ]),
      v.description('Required. The redemption channels applicable to this offer.'),
    ),
    redemptionIssuers: v.pipe(
      v.array(v.string()),
      v.description(
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
      ),
    ),
    review: v.pipe(
      ReviewSchema,
      v.description(
        'The review comments set by the platform when a class is marked `approved` or `rejected`.',
      ),
    ),
    reviewStatus: v.pipe(
      v.picklist([
        'REVIEW_STATUS_UNSPECIFIED',
        'UNDER_REVIEW',
        'underReview',
        'APPROVED',
        'approved',
        'REJECTED',
        'rejected',
        'DRAFT',
        'draft',
      ]),
      v.description(
        'Required. The status of the class. This field can be set to `draft` or The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
      ),
    ),
    securityAnimation: v.pipe(
      SecurityAnimationSchema,
      v.description(
        'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
      ),
    ),
    shortTitle: v.pipe(
      v.string(),
      v.description(
        'A shortened version of the title of the offer, such as "20% off," shown to users as a quick reference to the offer contents. Recommended maximum length is 20 characters.',
      ),
    ),
    textModulesData: v.pipe(
      v.array(TextModuleDataSchema),
      v.description(
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description(
        'Required. The title of the offer, such as "20% off any t-shirt." Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    titleImage: v.pipe(
      ImageSchema,
      v.description(
        'The title image of the offer. This image is displayed in both the details and list views of the app.',
      ),
    ),
    version: v.pipe(v.string(), v.description('Deprecated')),
    viewUnlockRequirement: v.pipe(
      v.picklist([
        'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
        'UNLOCK_NOT_REQUIRED',
        'UNLOCK_REQUIRED_TO_VIEW',
      ]),
      v.description('View Unlock Requirement options for the offer.'),
    ),
    wordMark: v.pipe(ImageSchema, v.description('Deprecated.')),
  }),
)

export type OfferClass = v.InferOutput<typeof OfferClassSchema>

export const OfferObjectSchema = v.partial(
  v.object({
    appLinkData: v.pipe(
      AppLinkDataSchema,
      v.description('Optional information about the partner app link.'),
    ),
    barcode: v.pipe(BarcodeSchema, v.description('The barcode type and value.')),
    classId: v.pipe(
      v.string(),
      v.description(
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
      ),
    ),
    classReference: v.pipe(
      OfferClassSchema,
      v.description(
        'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
      ),
    ),
    disableExpirationNotification: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
      ),
    ),
    groupingInfo: v.pipe(
      GroupingInfoSchema,
      v.description('Information that controls how passes are grouped together.'),
    ),
    hasLinkedDevice: v.pipe(
      v.boolean(),
      v.description(
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
      ),
    ),
    hasUsers: v.pipe(
      v.boolean(),
      v.description('Indicates if the object has users. This field is set by the platform.'),
    ),
    heroImage: v.pipe(
      ImageSchema,
      v.description(
        'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      ),
    ),
    imageModulesData: v.pipe(
      v.array(ImageModuleDataSchema),
      v.description(
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      ),
    ),
    infoModuleData: v.pipe(
      InfoModuleDataSchema,
      v.description('Deprecated. Use textModulesData instead.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerObject"`.',
      ),
    ),
    linksModuleData: v.pipe(
      LinksModuleDataSchema,
      v.description(
        'Links module data. If links module data is also defined on the class, both will be displayed.',
      ),
    ),
    locations: v.pipe(
      v.array(LatLongPointSchema),
      v.description('Note: This field is currently not supported to trigger geo notifications.'),
    ),
    messages: v.pipe(
      v.array(MessageSchema),
      v.description(
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      ),
    ),
    passConstraints: v.pipe(
      PassConstraintsSchema,
      v.description('Pass constraints for the object.'),
    ),
    rotatingBarcode: v.pipe(
      RotatingBarcodeSchema,
      v.description('The rotating barcode type and value.'),
    ),
    smartTapRedemptionValue: v.pipe(
      v.string(),
      v.description(
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
      ),
    ),
    state: v.pipe(
      v.picklist([
        'STATE_UNSPECIFIED',
        'ACTIVE',
        'active',
        'COMPLETED',
        'completed',
        'EXPIRED',
        'expired',
        'INACTIVE',
        'inactive',
      ]),
      v.description(
        'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
      ),
    ),
    textModulesData: v.pipe(
      v.array(TextModuleDataSchema),
      v.description(
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      ),
    ),
    validTimeInterval: v.pipe(
      TimeIntervalSchema,
      v.description(
        "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
      ),
    ),
    version: v.pipe(v.string(), v.description('Deprecated')),
  }),
)

export type OfferObject = v.InferOutput<typeof OfferObjectSchema>

export const TransitClassSchema = v.partial(
  v.object({
    activationOptions: v.pipe(
      ActivationOptionsSchema,
      v.description('Activation options for an activatable ticket.'),
    ),
    allowMultipleUsersPerObject: v.pipe(
      v.boolean(),
      v.description('Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.'),
    ),
    callbackOptions: v.pipe(
      CallbackOptionsSchema,
      v.description(
        'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
      ),
    ),
    classTemplateInfo: v.pipe(
      ClassTemplateInfoSchema,
      v.description(
        'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
      ),
    ),
    countryCode: v.pipe(
      v.string(),
      v.description(
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
      ),
    ),
    customCarriageLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the carriage value (`transitObject.ticketLeg.carriage`).',
      ),
    ),
    customCoachLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the coach value (`transitObject.ticketLeg.ticketSeat.coach`).',
      ),
    ),
    customConcessionCategoryLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the transit concession category value (`transitObject.concessionCategory`).',
      ),
    ),
    customConfirmationCodeLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the confirmation code value (`transitObject.purchaseDetails.confirmationCode`).',
      ),
    ),
    customDiscountMessageLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the transit discount message value (`transitObject.purchaseDetails.ticketCost.discountMessage`).',
      ),
    ),
    customFareClassLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the fare class value (`transitObject.ticketLeg.ticketSeat.fareClass`).',
      ),
    ),
    customFareNameLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the transit fare name value (`transitObject.ticketLeg.fareName`).',
      ),
    ),
    customOtherRestrictionsLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the other restrictions value (`transitObject.ticketRestrictions.otherRestrictions`).',
      ),
    ),
    customPlatformLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the boarding platform value (`transitObject.ticketLeg.platform`).',
      ),
    ),
    customPurchaseFaceValueLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the purchase face value (`transitObject.purchaseDetails.ticketCost.faceValue`).',
      ),
    ),
    customPurchasePriceLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the purchase price value (`transitObject.purchaseDetails.ticketCost.purchasePrice`).',
      ),
    ),
    customPurchaseReceiptNumberLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the purchase receipt number value (`transitObject.purchaseDetails.purchaseReceiptNumber`).',
      ),
    ),
    customRouteRestrictionsDetailsLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the route restrictions details value (`transitObject.ticketRestrictions.routeRestrictionsDetails`).',
      ),
    ),
    customRouteRestrictionsLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the route restrictions value (`transitObject.ticketRestrictions.routeRestrictions`).',
      ),
    ),
    customSeatLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the seat location value (`transitObject.ticketLeg.ticketSeat.seat`).',
      ),
    ),
    customTicketNumberLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the ticket number value (`transitObject.ticketNumber`).',
      ),
    ),
    customTimeRestrictionsLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the time restrictions details value (`transitObject.ticketRestrictions.timeRestrictions`).',
      ),
    ),
    customTransitTerminusNameLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the transit terminus name value (`transitObject.ticketLeg.transitTerminusName`).',
      ),
    ),
    customZoneLabel: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom label to use for the boarding zone value (`transitObject.ticketLeg.zone`).',
      ),
    ),
    enableSingleLegItinerary: v.pipe(
      v.boolean(),
      v.description(
        'Controls the display of the single-leg itinerary for this class. By default, an itinerary will only display for multi-leg trips.',
      ),
    ),
    enableSmartTap: v.pipe(
      v.boolean(),
      v.description(
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
      ),
    ),
    heroImage: v.pipe(
      ImageSchema,
      v.description(
        'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
      ),
    ),
    hexBackgroundColor: v.pipe(
      v.string(),
      v.description(
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
      ),
    ),
    homepageUri: v.pipe(
      UriSchema,
      v.description(
        "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      ),
    ),
    imageModulesData: v.pipe(
      v.array(ImageModuleDataSchema),
      v.description(
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      ),
    ),
    infoModuleData: v.pipe(
      InfoModuleDataSchema,
      v.description('Deprecated. Use textModulesData instead.'),
    ),
    issuerName: v.pipe(
      v.string(),
      v.description(
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    languageOverride: v.pipe(
      v.string(),
      v.description(
        'If this field is present, transit tickets served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
      ),
    ),
    linksModuleData: v.pipe(
      LinksModuleDataSchema,
      v.description(
        'Links module data. If links module data is also defined on the object, both will be displayed.',
      ),
    ),
    localizedIssuerName: v.pipe(
      LocalizedStringSchema,
      v.description(
        'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
      ),
    ),
    locations: v.pipe(
      v.array(LatLongPointSchema),
      v.description('Note: This field is currently not supported to trigger geo notifications.'),
    ),
    logo: v.pipe(
      ImageSchema,
      v.description(
        'Required. The logo image of the ticket. This image is displayed in the card detail view of the app.',
      ),
    ),
    messages: v.pipe(
      v.array(MessageSchema),
      v.description(
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      ),
    ),
    multipleDevicesAndHoldersAllowedStatus: v.pipe(
      v.picklist([
        'STATUS_UNSPECIFIED',
        'MULTIPLE_HOLDERS',
        'multipleHolders',
        'ONE_USER_ALL_DEVICES',
        'oneUserAllDevices',
        'ONE_USER_ONE_DEVICE',
        'oneUserOneDevice',
      ]),
      v.description(
        'Identifies whether multiple users and devices will save the same object referencing this class.',
      ),
    ),
    redemptionIssuers: v.pipe(
      v.array(v.string()),
      v.description(
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
      ),
    ),
    review: v.pipe(
      ReviewSchema,
      v.description(
        'The review comments set by the platform when a class is marked `approved` or `rejected`.',
      ),
    ),
    reviewStatus: v.pipe(
      v.picklist([
        'REVIEW_STATUS_UNSPECIFIED',
        'UNDER_REVIEW',
        'underReview',
        'APPROVED',
        'approved',
        'REJECTED',
        'rejected',
        'DRAFT',
        'draft',
      ]),
      v.description(
        'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
      ),
    ),
    securityAnimation: v.pipe(
      SecurityAnimationSchema,
      v.description(
        'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
      ),
    ),
    textModulesData: v.pipe(
      v.array(TextModuleDataSchema),
      v.description(
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      ),
    ),
    transitOperatorName: v.pipe(
      LocalizedStringSchema,
      v.description('The name of the transit operator.'),
    ),
    transitType: v.pipe(
      v.picklist([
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
      ]),
      v.description('Required. The type of transit this class represents, such as "bus".'),
    ),
    version: v.pipe(v.string(), v.description('Deprecated')),
    viewUnlockRequirement: v.pipe(
      v.picklist([
        'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
        'UNLOCK_NOT_REQUIRED',
        'UNLOCK_REQUIRED_TO_VIEW',
      ]),
      v.description('View Unlock Requirement options for the transit ticket.'),
    ),
    watermark: v.pipe(
      ImageSchema,
      v.description("Watermark image to display on the user's device."),
    ),
    wordMark: v.pipe(ImageSchema, v.description('Deprecated.')),
  }),
)

export type TransitClass = v.InferOutput<typeof TransitClassSchema>

export const TicketCostSchema = v.partial(
  v.object({
    discountMessage: v.pipe(
      LocalizedStringSchema,
      v.description('A message describing any kind of discount that was applied.'),
    ),
    faceValue: v.pipe(MoneySchema, v.description('The face value of the ticket.')),
    purchasePrice: v.pipe(
      MoneySchema,
      v.description('The actual purchase price of the ticket, after tax and/or discounts.'),
    ),
  }),
)

export type TicketCost = v.InferOutput<typeof TicketCostSchema>

export const PurchaseDetailsSchema = v.partial(
  v.object({
    accountId: v.pipe(v.string(), v.description('ID of the account used to purchase the ticket.')),
    confirmationCode: v.pipe(
      v.string(),
      v.description(
        'The confirmation code for the purchase. This may be the same for multiple different tickets and is used to group tickets together.',
      ),
    ),
    purchaseDateTime: v.pipe(
      v.string(),
      v.description(
        'The purchase date/time of the ticket. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. Without offset information, some rich features may not be available.',
      ),
    ),
    purchaseReceiptNumber: v.pipe(
      v.string(),
      v.description(
        'Receipt number/identifier for tracking the ticket purchase via the body that sold the ticket.',
      ),
    ),
    ticketCost: v.pipe(TicketCostSchema, v.description('The cost of the ticket.')),
  }),
)

export type PurchaseDetails = v.InferOutput<typeof PurchaseDetailsSchema>

export const TicketSeatSchema = v.partial(
  v.object({
    coach: v.pipe(
      v.string(),
      v.description(
        'The identifier of the train car or coach in which the ticketed seat is located. Eg. "10"',
      ),
    ),
    customFareClass: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custome fare class to be used if no `fareClass` applies. Both `fareClass` and `customFareClass` may not be set.',
      ),
    ),
    fareClass: v.pipe(
      v.picklist([
        'FARE_CLASS_UNSPECIFIED',
        'ECONOMY',
        'economy',
        'FIRST',
        'first',
        'BUSINESS',
        'business',
      ]),
      v.description('The fare class of the ticketed seat.'),
    ),
    seat: v.pipe(
      v.string(),
      v.description(
        'The identifier of where the ticketed seat is located. Eg. "42". If there is no specific identifier, use `seatAssigment` instead.',
      ),
    ),
    seatAssignment: v.pipe(
      LocalizedStringSchema,
      v.description(
        'The passenger\'s seat assignment. Eg. "no specific seat". To be used when there is no specific identifier to use in `seat`.',
      ),
    ),
  }),
)

export type TicketSeat = v.InferOutput<typeof TicketSeatSchema>

export const TicketLegSchema = v.partial(
  v.object({
    arrivalDateTime: v.pipe(
      v.string(),
      v.description(
        'The date/time of arrival. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the destination station. For example, if the event occurs at the 20th hour of June 5th, 2018 at the destination station, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the destination station is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
      ),
    ),
    carriage: v.pipe(
      v.string(),
      v.description('The train or ship name/number that the passsenger needs to board.'),
    ),
    departureDateTime: v.pipe(
      v.string(),
      v.description(
        'The date/time of departure. This is required if there is no validity time interval set on the transit object. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the origin station. For example, if the departure occurs at the 20th hour of June 5th, 2018 at the origin station, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the origin station is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
      ),
    ),
    destinationName: v.pipe(LocalizedStringSchema, v.description('The destination name.')),
    destinationStationCode: v.pipe(v.string(), v.description('The destination station code.')),
    fareName: v.pipe(
      LocalizedStringSchema,
      v.description(
        'Short description/name of the fare for this leg of travel. Eg "Anytime Single Use".',
      ),
    ),
    originName: v.pipe(
      LocalizedStringSchema,
      v.description(
        'The name of the origin station. This is required if `desinationName` is present or if `originStationCode` is not present.',
      ),
    ),
    originStationCode: v.pipe(
      v.string(),
      v.description(
        'The origin station code. This is required if `destinationStationCode` is present or if `originName` is not present.',
      ),
    ),
    platform: v.pipe(
      v.string(),
      v.description('The platform or gate where the passenger can board the carriage.'),
    ),
    ticketSeat: v.pipe(
      TicketSeatSchema,
      v.description(
        'The reserved seat for the passenger(s). If more than one seat is to be specified then use the `ticketSeats` field instead. Both `ticketSeat` and `ticketSeats` may not be set.',
      ),
    ),
    ticketSeats: v.pipe(
      v.array(TicketSeatSchema),
      v.description(
        'The reserved seat for the passenger(s). If only one seat is to be specified then use the `ticketSeat` field instead. Both `ticketSeat` and `ticketSeats` may not be set.',
      ),
    ),
    transitOperatorName: v.pipe(
      LocalizedStringSchema,
      v.description('The name of the transit operator that is operating this leg of a trip.'),
    ),
    transitTerminusName: v.pipe(
      LocalizedStringSchema,
      v.description('Terminus station or destination of the train/bus/etc.'),
    ),
    zone: v.pipe(v.string(), v.description('The zone of boarding within the platform.')),
  }),
)

export type TicketLeg = v.InferOutput<typeof TicketLegSchema>

export const TicketRestrictionsSchema = v.partial(
  v.object({
    otherRestrictions: v.pipe(
      LocalizedStringSchema,
      v.description('Extra restrictions that don\'t fall under the "route" or "time" categories.'),
    ),
    routeRestrictions: v.pipe(
      LocalizedStringSchema,
      v.description(
        'Restrictions about routes that may be taken. For example, this may be the string "Reserved CrossCountry trains only".',
      ),
    ),
    routeRestrictionsDetails: v.pipe(
      LocalizedStringSchema,
      v.description('More details about the above `routeRestrictions`.'),
    ),
    timeRestrictions: v.pipe(
      LocalizedStringSchema,
      v.description('Restrictions about times this ticket may be used.'),
    ),
  }),
)

export type TicketRestrictions = v.InferOutput<typeof TicketRestrictionsSchema>

export const TransitObjectSchema = v.partial(
  v.object({
    activationStatus: v.pipe(
      ActivationStatusSchema,
      v.description(
        'The activation status for the object. Required if the class has `activationOptions` set.',
      ),
    ),
    appLinkData: v.pipe(
      AppLinkDataSchema,
      v.description('Optional information about the partner app link.'),
    ),
    barcode: v.pipe(BarcodeSchema, v.description('The barcode type and value.')),
    classId: v.pipe(
      v.string(),
      v.description(
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
      ),
    ),
    classReference: v.pipe(
      TransitClassSchema,
      v.description(
        'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
      ),
    ),
    concessionCategory: v.pipe(
      v.picklist([
        'CONCESSION_CATEGORY_UNSPECIFIED',
        'ADULT',
        'adult',
        'CHILD',
        'child',
        'SENIOR',
        'senior',
      ]),
      v.description('The concession category for the ticket.'),
    ),
    customConcessionCategory: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom concession category to use when `concessionCategory` does not provide the right option. Both `concessionCategory` and `customConcessionCategory` may not be set.',
      ),
    ),
    customTicketStatus: v.pipe(
      LocalizedStringSchema,
      v.description(
        'A custom status to use for the ticket status value when `ticketStatus` does not provide the right option. Both `ticketStatus` and `customTicketStatus` may not be set.',
      ),
    ),
    deviceContext: v.pipe(
      DeviceContextSchema,
      v.description('Device context associated with the object.'),
    ),
    disableExpirationNotification: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
      ),
    ),
    groupingInfo: v.pipe(
      GroupingInfoSchema,
      v.description('Information that controls how passes are grouped together.'),
    ),
    hasLinkedDevice: v.pipe(
      v.boolean(),
      v.description(
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
      ),
    ),
    hasUsers: v.pipe(
      v.boolean(),
      v.description('Indicates if the object has users. This field is set by the platform.'),
    ),
    heroImage: v.pipe(
      ImageSchema,
      v.description(
        'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
      ),
    ),
    hexBackgroundColor: v.pipe(
      v.string(),
      v.description(
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      ),
    ),
    imageModulesData: v.pipe(
      v.array(ImageModuleDataSchema),
      v.description(
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      ),
    ),
    infoModuleData: v.pipe(
      InfoModuleDataSchema,
      v.description('Deprecated. Use textModulesData instead.'),
    ),
    linksModuleData: v.pipe(
      LinksModuleDataSchema,
      v.description(
        'Links module data. If links module data is also defined on the class, both will be displayed.',
      ),
    ),
    locations: v.pipe(
      v.array(LatLongPointSchema),
      v.description('Note: This field is currently not supported to trigger geo notifications.'),
    ),
    messages: v.pipe(
      v.array(MessageSchema),
      v.description(
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      ),
    ),
    passConstraints: v.pipe(
      PassConstraintsSchema,
      v.description('Pass constraints for the object.'),
    ),
    passengerNames: v.pipe(
      v.string(),
      v.description(
        'The name(s) of the passengers the ticket is assigned to. The above `passengerType` field is meant to give Google context on this field.',
      ),
    ),
    passengerType: v.pipe(
      v.picklist([
        'PASSENGER_TYPE_UNSPECIFIED',
        'SINGLE_PASSENGER',
        'singlePassenger',
        'MULTIPLE_PASSENGERS',
        'multiplePassengers',
      ]),
      v.description('The number of passengers.'),
    ),
    purchaseDetails: v.pipe(
      PurchaseDetailsSchema,
      v.description('Purchase details for this ticket.'),
    ),
    rotatingBarcode: v.pipe(
      RotatingBarcodeSchema,
      v.description('The rotating barcode type and value.'),
    ),
    smartTapRedemptionValue: v.pipe(
      v.string(),
      v.description(
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
      ),
    ),
    state: v.pipe(
      v.picklist([
        'STATE_UNSPECIFIED',
        'ACTIVE',
        'active',
        'COMPLETED',
        'completed',
        'EXPIRED',
        'expired',
        'INACTIVE',
        'inactive',
      ]),
      v.description(
        'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
      ),
    ),
    textModulesData: v.pipe(
      v.array(TextModuleDataSchema),
      v.description(
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      ),
    ),
    ticketLeg: v.pipe(
      TicketLegSchema,
      v.description(
        'A single ticket leg contains departure and arrival information along with boarding and seating information. If more than one leg is to be specified then use the `ticketLegs` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
      ),
    ),
    ticketLegs: v.pipe(
      v.array(TicketLegSchema),
      v.description(
        'Each ticket may contain one or more legs. Each leg contains departure and arrival information along with boarding and seating information. If only one leg is to be specified then use the `ticketLeg` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
      ),
    ),
    ticketNumber: v.pipe(
      v.string(),
      v.description(
        "The number of the ticket. This is a unique identifier for the ticket in the transit operator's system.",
      ),
    ),
    ticketRestrictions: v.pipe(
      TicketRestrictionsSchema,
      v.description(
        'Information about what kind of restrictions there are on using this ticket. For example, which days of the week it must be used, or which routes are allowed to be taken.',
      ),
    ),
    ticketStatus: v.pipe(
      v.picklist([
        'TICKET_STATUS_UNSPECIFIED',
        'USED',
        'used',
        'REFUNDED',
        'refunded',
        'EXCHANGED',
        'exchanged',
      ]),
      v.description(
        'The status of the ticket. For states which affect display, use the `state` field instead.',
      ),
    ),
    tripId: v.pipe(
      v.string(),
      v.description(
        'This id is used to group tickets together if the user has saved multiple tickets for the same trip.',
      ),
    ),
    tripType: v.pipe(
      v.picklist(['TRIP_TYPE_UNSPECIFIED', 'ROUND_TRIP', 'roundTrip', 'ONE_WAY', 'oneWay']),
      v.description(
        'Required. The type of trip this transit object represents. Used to determine the pass title and/or which symbol to use between the origin and destination.',
      ),
    ),
    validTimeInterval: v.pipe(
      TimeIntervalSchema,
      v.description(
        "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
      ),
    ),
    version: v.pipe(v.string(), v.description('Deprecated')),
  }),
)

export type TransitObject = v.InferOutput<typeof TransitObjectSchema>

export const ResourcesSchema = v.partial(
  v.object({
    eventTicketClasses: v.array(EventTicketClassSchema),
    eventTicketObjects: v.array(EventTicketObjectSchema),
    flightClasses: v.array(FlightClassSchema),
    flightObjects: v.array(FlightObjectSchema),
    giftCardClasses: v.array(GiftCardClassSchema),
    giftCardObjects: v.array(GiftCardObjectSchema),
    loyaltyClasses: v.array(LoyaltyClassSchema),
    loyaltyObjects: v.array(LoyaltyObjectSchema),
    offerClasses: v.array(OfferClassSchema),
    offerObjects: v.array(OfferObjectSchema),
    transitClasses: v.array(TransitClassSchema),
    transitObjects: v.array(TransitObjectSchema),
  }),
)

export type Resources = v.InferOutput<typeof ResourcesSchema>

export const JwtInsertResponseSchema = v.partial(
  v.object({
    resources: v.pipe(
      ResourcesSchema,
      v.description(
        'Data that corresponds to the ids of the provided classes and objects in the JWT. resources will only include the non-empty arrays (i.e. if the JWT only includes eventTicketObjects, then that is the only field that will be present in resources).',
      ),
    ),
    saveUri: v.pipe(
      v.string(),
      v.description(
        'A URI that, when opened, will allow the end user to save the object(s) identified in the JWT to their Google account.',
      ),
    ),
  }),
)

export type JwtInsertResponse = v.InferOutput<typeof JwtInsertResponseSchema>

export const JwtResourceSchema = v.partial(
  v.object({
    jwt: v.pipe(
      v.string(),
      v.description(
        'A string representing a JWT of the format described at https://developers.google.com/pay/passes/reference/s2w-reference#google-pay-api-for-passes-jwt',
      ),
    ),
  }),
)

export type JwtResource = v.InferOutput<typeof JwtResourceSchema>

export const LoyaltyClassAddMessageResponseSchema = v.partial(
  v.object({
    resource: v.pipe(LoyaltyClassSchema, v.description('The updated LoyaltyClass resource.')),
  }),
)

export type LoyaltyClassAddMessageResponse = v.InferOutput<
  typeof LoyaltyClassAddMessageResponseSchema
>

export const LoyaltyClassListResponseSchema = v.partial(
  v.object({
    pagination: v.pipe(PaginationSchema, v.description('Pagination of the response.')),
    resources: v.pipe(
      v.array(LoyaltyClassSchema),
      v.description('Resources corresponding to the list request.'),
    ),
  }),
)

export type LoyaltyClassListResponse = v.InferOutput<typeof LoyaltyClassListResponseSchema>

export const LoyaltyObjectAddMessageResponseSchema = v.partial(
  v.object({
    resource: v.pipe(LoyaltyObjectSchema, v.description('The updated LoyaltyObject resource.')),
  }),
)

export type LoyaltyObjectAddMessageResponse = v.InferOutput<
  typeof LoyaltyObjectAddMessageResponseSchema
>

export const LoyaltyObjectListResponseSchema = v.partial(
  v.object({
    pagination: v.pipe(PaginationSchema, v.description('Pagination of the response.')),
    resources: v.pipe(
      v.array(LoyaltyObjectSchema),
      v.description('Resources corresponding to the list request.'),
    ),
  }),
)

export type LoyaltyObjectListResponse = v.InferOutput<typeof LoyaltyObjectListResponseSchema>

export const MediaSchema = v.pipe(
  v.partial(
    v.object({
      algorithm: v.pipe(
        v.string(),
        v.description(
          'Deprecated, use one of explicit hash type fields instead. Algorithm used for calculating the hash. As of 2011/01/21, "MD5" is the only possible value for this field. New values may be added at any time.',
        ),
      ),
      bigstoreObjectRef: v.pipe(v.string(), v.description('Use object_id instead.')),
      blobRef: v.pipe(
        v.string(),
        v.description(
          'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
        ),
      ),
      blobstore2Info: v.pipe(
        Blobstore2InfoSchema,
        v.description(
          'Blobstore v2 info, set if reference_type is BLOBSTORE_REF and it refers to a v2 blob.',
        ),
      ),
      compositeMedia: v.pipe(
        v.array(CompositeMediaSchema),
        v.description(
          'A composite media composed of one or more media objects, set if reference_type is COMPOSITE_MEDIA. The media length field must be set to the sum of the lengths of all composite media objects. Note: All composite media must have length specified.',
        ),
      ),
      contentType: v.pipe(v.string(), v.description('MIME type of the data')),
      contentTypeInfo: v.pipe(
        ContentTypeInfoSchema,
        v.description('Extended content type information provided for Scotty uploads.'),
      ),
      cosmoBinaryReference: v.pipe(
        v.string(),
        v.description(
          "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
        ),
      ),
      crc32cHash: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description(
          'For Scotty Uploads: Scotty-provided hashes for uploads For Scotty Downloads: (WARNING: DO NOT USE WITHOUT PERMISSION FROM THE SCOTTY TEAM.) A Hash provided by the agent to be used to verify the data being downloaded. Currently only supported for inline payloads. Further, only crc32c_hash is currently supported.',
        ),
      ),
      diffChecksumsResponse: v.pipe(
        DiffChecksumsResponseSchema,
        v.description('Set if reference_type is DIFF_CHECKSUMS_RESPONSE.'),
      ),
      diffDownloadResponse: v.pipe(
        DiffDownloadResponseSchema,
        v.description('Set if reference_type is DIFF_DOWNLOAD_RESPONSE.'),
      ),
      diffUploadRequest: v.pipe(
        DiffUploadRequestSchema,
        v.description('Set if reference_type is DIFF_UPLOAD_REQUEST.'),
      ),
      diffUploadResponse: v.pipe(
        DiffUploadResponseSchema,
        v.description('Set if reference_type is DIFF_UPLOAD_RESPONSE.'),
      ),
      diffVersionResponse: v.pipe(
        DiffVersionResponseSchema,
        v.description('Set if reference_type is DIFF_VERSION_RESPONSE.'),
      ),
      downloadParameters: v.pipe(
        DownloadParametersSchema,
        v.description('Parameters for a media download.'),
      ),
      filename: v.pipe(v.string(), v.description('Original file name')),
      hash: v.pipe(
        v.string(),
        v.description(
          'Deprecated, use one of explicit hash type fields instead. These two hash related fields will only be populated on Scotty based media uploads and will contain the content of the hash group in the NotificationRequest: http://cs/#google3/uploader/service/proto/upload_listener.proto&q=class:Hash Hex encoded hash value of the uploaded media.',
        ),
      ),
      hashVerified: v.pipe(
        v.boolean(),
        v.description(
          "For Scotty uploads only. If a user sends a hash code and the backend has requested that Scotty verify the upload against the client hash, Scotty will perform the check on behalf of the backend and will reject it if the hashes don't match. This is set to true if Scotty performed this verification.",
        ),
      ),
      inline: v.pipe(v.string(), v.description('Media data, set if reference_type is INLINE')),
      isPotentialRetry: v.pipe(
        v.boolean(),
        v.description(
          '|is_potential_retry| is set false only when Scotty is certain that it has not sent the request before. When a client resumes an upload, this field must be set true in agent calls, because Scotty cannot be certain that it has never sent the request before due to potential failure in the session state persistence.',
        ),
      ),
      length: v.pipe(v.string(), v.description('Size of the data, in bytes')),
      md5Hash: v.pipe(v.string(), v.description('Scotty-provided MD5 hash for an upload.')),
      mediaId: v.pipe(
        v.string(),
        v.description(
          'Media id to forward to the operation GetMedia. Can be set if reference_type is GET_MEDIA.',
        ),
      ),
      objectId: v.pipe(
        ObjectIdSchema,
        v.description('Reference to a TI Blob, set if reference_type is BIGSTORE_REF.'),
      ),
      path: v.pipe(v.string(), v.description('Path to the data, set if reference_type is PATH')),
      referenceType: v.pipe(
        v.picklist([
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
        ]),
        v.description('Describes what the field reference contains.'),
      ),
      sha1Hash: v.pipe(v.string(), v.description('Scotty-provided SHA1 hash for an upload.')),
      sha256Hash: v.pipe(v.string(), v.description('Scotty-provided SHA256 hash for an upload.')),
      timestamp: v.pipe(
        v.string(),
        v.description(
          'Time at which the media data was last updated, in milliseconds since UNIX epoch',
        ),
      ),
      token: v.pipe(
        v.string(),
        v.description('A unique fingerprint/version id for the media data'),
      ),
    }),
  ),
  v.description('A reference to data stored on the filesystem, on GFS or in blobstore.'),
)

export type Media = v.InferOutput<typeof MediaSchema>

export const MediaRequestInfoSchema = v.pipe(
  v.partial(
    v.object({
      currentBytes: v.pipe(
        v.string(),
        v.description('The number of current bytes uploaded or downloaded.'),
      ),
      customData: v.pipe(
        v.string(),
        v.description(
          'Data to be copied to backend requests. Custom data is returned to Scotty in the agent_state field, which Scotty will then provide in subsequent upload notifications.',
        ),
      ),
      diffObjectVersion: v.pipe(
        v.string(),
        v.description(
          "Set if the http request info is diff encoded. The value of this field is the version number of the base revision. This is corresponding to Apiary's mediaDiffObjectVersion (//depot/google3/java/com/google/api/server/media/variable/DiffObjectVersionVariable.java). See go/esf-scotty-diff-upload for more information.",
        ),
      ),
      finalStatus: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The existence of the final_status field indicates that this is the last call to the agent for this request_id. http://google3/uploader/agent/scotty_agent.proto?l=737&rcl=347601929',
        ),
      ),
      notificationType: v.pipe(
        v.picklist(['START', 'PROGRESS', 'END', 'RESPONSE_SENT', 'ERROR']),
        v.description('The type of notification received from Scotty.'),
      ),
      requestId: v.pipe(v.string(), v.description('The Scotty request ID.')),
      totalBytes: v.pipe(v.string(), v.description('The total size of the file.')),
      totalBytesIsEstimated: v.pipe(
        v.boolean(),
        v.description('Whether the total bytes field contains an estimated data.'),
      ),
    }),
  ),
  v.description('Extra information added to operations that support Scotty media requests.'),
)

export type MediaRequestInfo = v.InferOutput<typeof MediaRequestInfoSchema>

export const ModifyLinkedOfferObjectsSchema = v.partial(
  v.object({
    addLinkedOfferObjectIds: v.pipe(
      v.array(v.string()),
      v.description('The linked offer object ids to add to the object.'),
    ),
    removeLinkedOfferObjectIds: v.pipe(
      v.array(v.string()),
      v.description('The linked offer object ids to remove from the object.'),
    ),
  }),
)

export type ModifyLinkedOfferObjects = v.InferOutput<typeof ModifyLinkedOfferObjectsSchema>

export const ModifyLinkedOfferObjectsRequestSchema = v.partial(
  v.object({
    linkedOfferObjectIds: v.pipe(
      ModifyLinkedOfferObjectsSchema,
      v.description('The linked offer object ids to add or remove from the object.'),
    ),
  }),
)

export type ModifyLinkedOfferObjectsRequest = v.InferOutput<
  typeof ModifyLinkedOfferObjectsRequestSchema
>

export const OfferClassAddMessageResponseSchema = v.partial(
  v.object({
    resource: v.pipe(OfferClassSchema, v.description('The updated OfferClass resource.')),
  }),
)

export type OfferClassAddMessageResponse = v.InferOutput<typeof OfferClassAddMessageResponseSchema>

export const OfferClassListResponseSchema = v.partial(
  v.object({
    pagination: v.pipe(PaginationSchema, v.description('Pagination of the response.')),
    resources: v.pipe(
      v.array(OfferClassSchema),
      v.description('Resources corresponding to the list request.'),
    ),
  }),
)

export type OfferClassListResponse = v.InferOutput<typeof OfferClassListResponseSchema>

export const OfferObjectAddMessageResponseSchema = v.partial(
  v.object({
    resource: v.pipe(OfferObjectSchema, v.description('The updated OfferObject resource.')),
  }),
)

export type OfferObjectAddMessageResponse = v.InferOutput<
  typeof OfferObjectAddMessageResponseSchema
>

export const OfferObjectListResponseSchema = v.partial(
  v.object({
    pagination: v.pipe(PaginationSchema, v.description('Pagination of the response.')),
    resources: v.pipe(
      v.array(OfferObjectSchema),
      v.description('Resources corresponding to the list request.'),
    ),
  }),
)

export type OfferObjectListResponse = v.InferOutput<typeof OfferObjectListResponseSchema>

export const PermissionSchema = v.partial(
  v.object({
    emailAddress: v.pipe(
      v.string(),
      v.description(
        'The email address of the user, group, or service account to which this permission refers to.',
      ),
    ),
    role: v.pipe(
      v.picklist(['ROLE_UNSPECIFIED', 'OWNER', 'owner', 'READER', 'reader', 'WRITER', 'writer']),
      v.description('The role granted by this permission.'),
    ),
  }),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const PermissionsSchema = v.partial(
  v.object({
    issuerId: v.pipe(
      v.string(),
      v.description('ID of the issuer the list of permissions refer to.'),
    ),
    permissions: v.pipe(
      v.array(PermissionSchema),
      v.description('The complete list of permissions for the issuer account.'),
    ),
  }),
)

export type Permissions = v.InferOutput<typeof PermissionsSchema>

export const PrivateTextSchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(LocalizedStringSchema, v.description('Translated strings for the body.')),
      header: v.pipe(LocalizedStringSchema, v.description('Translated strings for the header.')),
    }),
  ),
  v.description(
    'Private data for TextModule. This data will be rendered as a TextModule for a pass.',
  ),
)

export type PrivateText = v.InferOutput<typeof PrivateTextSchema>

export const PrivateUriSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        LocalizedStringSchema,
        v.description(
          "The URI's title appearing in the app as text and its translated strings. Recommended maximum is 20 characters to ensure the full string is displayed on smaller screens.",
        ),
      ),
      uri: v.pipe(
        v.string(),
        v.description(
          'The location of a web page, image, or other resource. URIs in the `LinksModuleData` can have different prefixes indicating the type of URI (a link to a web page, a link to a map, a telephone number, or an email address).',
        ),
      ),
    }),
  ),
  v.description(
    'Private data for LinkModule. This data will be rendered as the LinkModule for a pass.',
  ),
)

export type PrivateUri = v.InferOutput<typeof PrivateUriSchema>

export const SmartTapSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for a smart tap. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is the Smart Tap id. The Smart Tap id is a Base64 encoded string which represents the id which was generated by the Google Pay app.',
      ),
    ),
    infos: v.pipe(
      v.array(IssuerToUserInfoSchema),
      v.description('Communication from merchant to user.'),
    ),
    kind: v.pipe(
      v.string(),
      v.description(
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#smartTap"`.',
      ),
    ),
    merchantId: v.pipe(
      v.string(),
      v.description('Smart Tap merchant ID of who engaged in the Smart Tap interaction.'),
    ),
  }),
)

export type SmartTap = v.InferOutput<typeof SmartTapSchema>

export const TransitClassAddMessageResponseSchema = v.partial(
  v.object({
    resource: v.pipe(TransitClassSchema, v.description('The updated TransitClass resource.')),
  }),
)

export type TransitClassAddMessageResponse = v.InferOutput<
  typeof TransitClassAddMessageResponseSchema
>

export const TransitClassListResponseSchema = v.partial(
  v.object({
    pagination: v.pipe(PaginationSchema, v.description('Pagination of the response.')),
    resources: v.pipe(
      v.array(TransitClassSchema),
      v.description('Resources corresponding to the list request.'),
    ),
  }),
)

export type TransitClassListResponse = v.InferOutput<typeof TransitClassListResponseSchema>

export const TransitObjectAddMessageResponseSchema = v.partial(
  v.object({
    resource: v.pipe(TransitObjectSchema, v.description('The updated TransitObject resource.')),
  }),
)

export type TransitObjectAddMessageResponse = v.InferOutput<
  typeof TransitObjectAddMessageResponseSchema
>

export const TransitObjectListResponseSchema = v.partial(
  v.object({
    pagination: v.pipe(PaginationSchema, v.description('Pagination of the response.')),
    resources: v.pipe(
      v.array(TransitObjectSchema),
      v.description('Resources corresponding to the list request.'),
    ),
  }),
)

export type TransitObjectListResponse = v.InferOutput<typeof TransitObjectListResponseSchema>

export const UploadPrivateDataRequestSchema = v.pipe(
  v.partial(
    v.object({
      issuerId: v.pipe(v.string(), v.description('The ID of the issuer sending the data.')),
      text: v.pipe(PrivateTextSchema, v.description('Private text data of the user.')),
      uri: v.pipe(PrivateUriSchema, v.description('Private URIs of the user.')),
    }),
  ),
  v.description('Request for sending user private Text or URI by the Issuer.'),
)

export type UploadPrivateDataRequest = v.InferOutput<typeof UploadPrivateDataRequestSchema>

export const UploadPrivateDataResponseSchema = v.pipe(
  v.partial(
    v.object({
      privateContentId: v.pipe(
        v.string(),
        v.description('A 64-bit content id for the private data that was uploaded by the Issuer.'),
      ),
    }),
  ),
  v.description('Response for uploading user private data (text or URIs)'),
)

export type UploadPrivateDataResponse = v.InferOutput<typeof UploadPrivateDataResponseSchema>

export const UploadPrivateImageRequestSchema = v.pipe(
  v.partial(
    v.object({
      blob: v.pipe(
        MediaSchema,
        v.description('A reference to the image payload that was uploaded by Scotty.'),
      ),
      mediaRequestInfo: v.pipe(
        MediaRequestInfoSchema,
        v.description('Extra information about the uploaded media.'),
      ),
    }),
  ),
  v.description("Request to upload user's private images by Issuers to be used in passes."),
)

export type UploadPrivateImageRequest = v.InferOutput<typeof UploadPrivateImageRequestSchema>

export const UploadPrivateImageResponseSchema = v.pipe(
  v.partial(
    v.object({
      privateContentId: v.pipe(
        v.string(),
        v.description('A 64-bit content id for the image that was uploaded by the Issuer.'),
      ),
    }),
  ),
  v.description('Response for uploading the private image'),
)

export type UploadPrivateImageResponse = v.InferOutput<typeof UploadPrivateImageResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      issuerId: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      token: v.string(),
    }),
  ),
  response: EventTicketClassListResponseSchema,
})

export const postWalletobjectsV1EventTicketClassHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: EventTicketClassSchema,
  response: EventTicketClassSchema,
})

export const getWalletobjectsV1EventTicketClassResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EventTicketClassSchema,
})

export const putWalletobjectsV1EventTicketClassResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: EventTicketClassSchema,
  response: EventTicketClassSchema,
})

export const patchWalletobjectsV1EventTicketClassResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: EventTicketClassSchema,
  response: EventTicketClassSchema,
})

export const postWalletobjectsV1EventTicketClassResourceIdAddMessageHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AddMessageRequestSchema,
  response: EventTicketClassAddMessageResponseSchema,
})

export const getWalletobjectsV1EventTicketObjectHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      classId: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      token: v.string(),
    }),
  ),
  response: EventTicketObjectListResponseSchema,
})

export const postWalletobjectsV1EventTicketObjectHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: EventTicketObjectSchema,
  response: EventTicketObjectSchema,
})

export const getWalletobjectsV1EventTicketObjectResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EventTicketObjectSchema,
})

export const putWalletobjectsV1EventTicketObjectResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: EventTicketObjectSchema,
  response: EventTicketObjectSchema,
})

export const patchWalletobjectsV1EventTicketObjectResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: EventTicketObjectSchema,
  response: EventTicketObjectSchema,
})

export const postWalletobjectsV1EventTicketObjectResourceIdAddMessageHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AddMessageRequestSchema,
  response: EventTicketObjectAddMessageResponseSchema,
})

export const postWalletobjectsV1EventTicketObjectResourceIdModifyLinkedOfferObjectsHandler =
  defineHandler({
    param: v.object({ resourceId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: ModifyLinkedOfferObjectsRequestSchema,
    response: EventTicketObjectSchema,
  })

export const getWalletobjectsV1FlightClassHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      issuerId: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      token: v.string(),
    }),
  ),
  response: FlightClassListResponseSchema,
})

export const postWalletobjectsV1FlightClassHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: FlightClassSchema,
  response: FlightClassSchema,
})

export const getWalletobjectsV1FlightClassResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: FlightClassSchema,
})

export const putWalletobjectsV1FlightClassResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: FlightClassSchema,
  response: FlightClassSchema,
})

export const patchWalletobjectsV1FlightClassResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: FlightClassSchema,
  response: FlightClassSchema,
})

export const postWalletobjectsV1FlightClassResourceIdAddMessageHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AddMessageRequestSchema,
  response: FlightClassAddMessageResponseSchema,
})

export const getWalletobjectsV1FlightObjectHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      classId: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      token: v.string(),
    }),
  ),
  response: FlightObjectListResponseSchema,
})

export const postWalletobjectsV1FlightObjectHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: FlightObjectSchema,
  response: FlightObjectSchema,
})

export const getWalletobjectsV1FlightObjectResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: FlightObjectSchema,
})

export const putWalletobjectsV1FlightObjectResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: FlightObjectSchema,
  response: FlightObjectSchema,
})

export const patchWalletobjectsV1FlightObjectResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: FlightObjectSchema,
  response: FlightObjectSchema,
})

export const postWalletobjectsV1FlightObjectResourceIdAddMessageHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AddMessageRequestSchema,
  response: FlightObjectAddMessageResponseSchema,
})

export const getWalletobjectsV1GenericClassHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      issuerId: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      token: v.string(),
    }),
  ),
  response: GenericClassListResponseSchema,
})

export const postWalletobjectsV1GenericClassHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GenericClassSchema,
  response: GenericClassSchema,
})

export const getWalletobjectsV1GenericClassResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GenericClassSchema,
})

export const putWalletobjectsV1GenericClassResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GenericClassSchema,
  response: GenericClassSchema,
})

export const patchWalletobjectsV1GenericClassResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GenericClassSchema,
  response: GenericClassSchema,
})

export const getWalletobjectsV1GenericObjectHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      classId: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      token: v.string(),
    }),
  ),
  response: GenericObjectListResponseSchema,
})

export const postWalletobjectsV1GenericObjectHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GenericObjectSchema,
  response: GenericObjectSchema,
})

export const getWalletobjectsV1GenericObjectResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GenericObjectSchema,
})

export const putWalletobjectsV1GenericObjectResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GenericObjectSchema,
  response: GenericObjectSchema,
})

export const patchWalletobjectsV1GenericObjectResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GenericObjectSchema,
  response: GenericObjectSchema,
})

export const getWalletobjectsV1GiftCardClassHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      issuerId: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      token: v.string(),
    }),
  ),
  response: GiftCardClassListResponseSchema,
})

export const postWalletobjectsV1GiftCardClassHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GiftCardClassSchema,
  response: GiftCardClassSchema,
})

export const getWalletobjectsV1GiftCardClassResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GiftCardClassSchema,
})

export const putWalletobjectsV1GiftCardClassResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GiftCardClassSchema,
  response: GiftCardClassSchema,
})

export const patchWalletobjectsV1GiftCardClassResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GiftCardClassSchema,
  response: GiftCardClassSchema,
})

export const postWalletobjectsV1GiftCardClassResourceIdAddMessageHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AddMessageRequestSchema,
  response: GiftCardClassAddMessageResponseSchema,
})

export const getWalletobjectsV1GiftCardObjectHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      classId: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      token: v.string(),
    }),
  ),
  response: GiftCardObjectListResponseSchema,
})

export const postWalletobjectsV1GiftCardObjectHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GiftCardObjectSchema,
  response: GiftCardObjectSchema,
})

export const getWalletobjectsV1GiftCardObjectResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GiftCardObjectSchema,
})

export const putWalletobjectsV1GiftCardObjectResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GiftCardObjectSchema,
  response: GiftCardObjectSchema,
})

export const patchWalletobjectsV1GiftCardObjectResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GiftCardObjectSchema,
  response: GiftCardObjectSchema,
})

export const postWalletobjectsV1GiftCardObjectResourceIdAddMessageHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AddMessageRequestSchema,
  response: GiftCardObjectAddMessageResponseSchema,
})

export const getWalletobjectsV1IssuerHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: IssuerListResponseSchema,
})

export const postWalletobjectsV1IssuerHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: IssuerSchema,
  response: IssuerSchema,
})

export const getWalletobjectsV1IssuerResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: IssuerSchema,
})

export const putWalletobjectsV1IssuerResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: IssuerSchema,
  response: IssuerSchema,
})

export const patchWalletobjectsV1IssuerResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: IssuerSchema,
  response: IssuerSchema,
})

export const postWalletobjectsV1JwtHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: JwtResourceSchema,
  response: JwtInsertResponseSchema,
})

export const getWalletobjectsV1LoyaltyClassHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      issuerId: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      token: v.string(),
    }),
  ),
  response: LoyaltyClassListResponseSchema,
})

export const postWalletobjectsV1LoyaltyClassHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: LoyaltyClassSchema,
  response: LoyaltyClassSchema,
})

export const getWalletobjectsV1LoyaltyClassResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: LoyaltyClassSchema,
})

export const putWalletobjectsV1LoyaltyClassResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: LoyaltyClassSchema,
  response: LoyaltyClassSchema,
})

export const patchWalletobjectsV1LoyaltyClassResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: LoyaltyClassSchema,
  response: LoyaltyClassSchema,
})

export const postWalletobjectsV1LoyaltyClassResourceIdAddMessageHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AddMessageRequestSchema,
  response: LoyaltyClassAddMessageResponseSchema,
})

export const getWalletobjectsV1LoyaltyObjectHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      classId: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      token: v.string(),
    }),
  ),
  response: LoyaltyObjectListResponseSchema,
})

export const postWalletobjectsV1LoyaltyObjectHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: LoyaltyObjectSchema,
  response: LoyaltyObjectSchema,
})

export const getWalletobjectsV1LoyaltyObjectResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: LoyaltyObjectSchema,
})

export const putWalletobjectsV1LoyaltyObjectResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: LoyaltyObjectSchema,
  response: LoyaltyObjectSchema,
})

export const patchWalletobjectsV1LoyaltyObjectResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: LoyaltyObjectSchema,
  response: LoyaltyObjectSchema,
})

export const postWalletobjectsV1LoyaltyObjectResourceIdAddMessageHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AddMessageRequestSchema,
  response: LoyaltyObjectAddMessageResponseSchema,
})

export const postWalletobjectsV1LoyaltyObjectResourceIdModifyLinkedOfferObjectsHandler =
  defineHandler({
    param: v.object({ resourceId: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: ModifyLinkedOfferObjectsRequestSchema,
    response: LoyaltyObjectSchema,
  })

export const getWalletobjectsV1OfferClassHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      issuerId: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      token: v.string(),
    }),
  ),
  response: OfferClassListResponseSchema,
})

export const postWalletobjectsV1OfferClassHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OfferClassSchema,
  response: OfferClassSchema,
})

export const getWalletobjectsV1OfferClassResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OfferClassSchema,
})

export const putWalletobjectsV1OfferClassResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OfferClassSchema,
  response: OfferClassSchema,
})

export const patchWalletobjectsV1OfferClassResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OfferClassSchema,
  response: OfferClassSchema,
})

export const postWalletobjectsV1OfferClassResourceIdAddMessageHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AddMessageRequestSchema,
  response: OfferClassAddMessageResponseSchema,
})

export const getWalletobjectsV1OfferObjectHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      classId: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      token: v.string(),
    }),
  ),
  response: OfferObjectListResponseSchema,
})

export const postWalletobjectsV1OfferObjectHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OfferObjectSchema,
  response: OfferObjectSchema,
})

export const getWalletobjectsV1OfferObjectResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: OfferObjectSchema,
})

export const putWalletobjectsV1OfferObjectResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OfferObjectSchema,
  response: OfferObjectSchema,
})

export const patchWalletobjectsV1OfferObjectResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: OfferObjectSchema,
  response: OfferObjectSchema,
})

export const postWalletobjectsV1OfferObjectResourceIdAddMessageHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AddMessageRequestSchema,
  response: OfferObjectAddMessageResponseSchema,
})

export const getWalletobjectsV1PermissionsResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: PermissionsSchema,
})

export const putWalletobjectsV1PermissionsResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: PermissionsSchema,
  response: PermissionsSchema,
})

export const postWalletobjectsV1PrivateContentUploadPrivateDataHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: UploadPrivateDataRequestSchema,
  response: UploadPrivateDataResponseSchema,
})

export const postWalletobjectsV1PrivateContentIssuerIdUploadPrivateImageHandler = defineHandler({
  param: v.object({ issuerId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: UploadPrivateImageResponseSchema,
})

export const postWalletobjectsV1SmartTapHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SmartTapSchema,
  response: SmartTapSchema,
})

export const getWalletobjectsV1TransitClassHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      issuerId: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      token: v.string(),
    }),
  ),
  response: TransitClassListResponseSchema,
})

export const postWalletobjectsV1TransitClassHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TransitClassSchema,
  response: TransitClassSchema,
})

export const getWalletobjectsV1TransitClassResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: TransitClassSchema,
})

export const putWalletobjectsV1TransitClassResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TransitClassSchema,
  response: TransitClassSchema,
})

export const patchWalletobjectsV1TransitClassResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TransitClassSchema,
  response: TransitClassSchema,
})

export const postWalletobjectsV1TransitClassResourceIdAddMessageHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AddMessageRequestSchema,
  response: TransitClassAddMessageResponseSchema,
})

export const getWalletobjectsV1TransitObjectHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      classId: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      token: v.string(),
    }),
  ),
  response: TransitObjectListResponseSchema,
})

export const postWalletobjectsV1TransitObjectHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TransitObjectSchema,
  response: TransitObjectSchema,
})

export const getWalletobjectsV1TransitObjectResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: TransitObjectSchema,
})

export const putWalletobjectsV1TransitObjectResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TransitObjectSchema,
  response: TransitObjectSchema,
})

export const patchWalletobjectsV1TransitObjectResourceIdHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TransitObjectSchema,
  response: TransitObjectSchema,
})

export const postWalletobjectsV1TransitObjectResourceIdAddMessageHandler = defineHandler({
  param: v.object({ resourceId: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AddMessageRequestSchema,
  response: TransitObjectAddMessageResponseSchema,
})
