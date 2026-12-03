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

export const ActivationOptionsSchema = Type.Object(
  {
    activationUrl: Type.Optional(
      Type.String({
        description:
          'HTTPS URL that supports REST semantics. Would be used for requesting activation from partners for given valuable, triggered by the users.',
      }),
    ),
    allowReactivation: Type.Optional(
      Type.Boolean({
        description:
          'Flag to allow users to make activation call from different device. This allows client to render the activation button enabled even if the activationStatus is ACTIVATED but the requested device is different than the current device.',
      }),
    ),
  },
  { ref: 'ActivationOptions', description: 'ActivationOptions for the class' },
)

export type ActivationOptions = Static<typeof ActivationOptionsSchema>

export const ActivationStatusSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union([
        Type.Literal('UNKNOWN_STATE'),
        Type.Literal('NOT_ACTIVATED'),
        Type.Literal('not_activated'),
        Type.Literal('ACTIVATED'),
        Type.Literal('activated'),
      ]),
    ),
  },
  {
    ref: 'ActivationStatus',
    description:
      'The activation status of the object. This field includes activation status if valuable supports activation.',
  },
)

export type ActivationStatus = Static<typeof ActivationStatusSchema>

export const DateTimeSchema = Type.Object(
  {
    date: Type.Optional(
      Type.String({
        description:
          "An ISO 8601 extended format date/time. Offset may or may not be required (refer to the parent field's documentation). Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the date/time is intended for a physical location in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. Providing an offset makes this an absolute instant in time around the world. The date/time will be adjusted based on the user's time zone. For example, a time of `2018-06-19T18:30:00-04:00` will be 18:30:00 for a user in New York and 15:30:00 for a user in Los Angeles. Omitting the offset makes this a local date/time, representing several instants in time around the world. The date/time will always be in the user's current time zone. For example, a time of `2018-06-19T18:30:00` will be 18:30:00 for a user in New York and also 18:30:00 for a user in Los Angeles. This is useful when the same local date/time should apply to many physical locations across several time zones.",
      }),
    ),
  },
  { ref: 'DateTime' },
)

export type DateTime = Static<typeof DateTimeSchema>

export const TimeIntervalSchema = Type.Object(
  {
    end: Type.Optional(DateTimeSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#timeInterval"`.',
      }),
    ),
    start: Type.Optional(DateTimeSchema),
  },
  { ref: 'TimeInterval' },
)

export type TimeInterval = Static<typeof TimeIntervalSchema>

export const TranslatedStringSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#translatedString"`.',
      }),
    ),
    language: Type.Optional(
      Type.String({
        description:
          'Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
      }),
    ),
    value: Type.Optional(Type.String({ description: 'The UTF-8 encoded translated string.' })),
  },
  { ref: 'TranslatedString' },
)

export type TranslatedString = Static<typeof TranslatedStringSchema>

export const LocalizedStringSchema = Type.Object(
  {
    defaultValue: Type.Optional(TranslatedStringSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#localizedString"`.',
      }),
    ),
    translatedValues: Type.Optional(
      Type.Array(TranslatedStringSchema, {
        description: 'Contains the translations for the string.',
      }),
    ),
  },
  { ref: 'LocalizedString' },
)

export type LocalizedString = Static<typeof LocalizedStringSchema>

export const MessageSchema = Type.Object(
  {
    body: Type.Optional(Type.String({ description: 'The message body.' })),
    displayInterval: Type.Optional(TimeIntervalSchema),
    header: Type.Optional(Type.String({ description: 'The message header.' })),
    id: Type.Optional(
      Type.String({
        description:
          'The ID associated with a message. This field is here to enable ease of management of messages. Notice ID values could possibly duplicate across multiple messages in the same class/instance, and care must be taken to select a reasonable ID for each message.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#walletObjectMessage"`.',
      }),
    ),
    localizedBody: Type.Optional(LocalizedStringSchema),
    localizedHeader: Type.Optional(LocalizedStringSchema),
    messageType: Type.Optional(
      Type.Union(
        [
          Type.Literal('MESSAGE_TYPE_UNSPECIFIED'),
          Type.Literal('TEXT'),
          Type.Literal('text'),
          Type.Literal('EXPIRATION_NOTIFICATION'),
          Type.Literal('expirationNotification'),
        ],
        { description: 'The type of the message. Currently, this can only be set for offers.' },
      ),
    ),
  },
  { ref: 'Message', description: 'A message that will be displayed with a Valuable' },
)

export type Message = Static<typeof MessageSchema>

export const AddMessageRequestSchema = Type.Object(
  { message: Type.Optional(MessageSchema) },
  {
    ref: 'AddMessageRequest',
    description: 'Resource used when the AddMessage endpoints are called.',
  },
)

export type AddMessageRequest = Static<typeof AddMessageRequestSchema>

export const AirportInfoSchema = Type.Object(
  {
    airportIataCode: Type.Optional(
      Type.String({
        description:
          'Three character IATA airport code. This is a required field for `origin` and `destination`. Eg: "SFO"',
      }),
    ),
    airportNameOverride: Type.Optional(LocalizedStringSchema),
    gate: Type.Optional(Type.String({ description: 'A name of the gate. Eg: "B59" or "59"' })),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#airportInfo"`.',
      }),
    ),
    terminal: Type.Optional(Type.String({ description: 'Terminal name. Eg: "INTL" or "I"' })),
  },
  { ref: 'AirportInfo' },
)

export type AirportInfo = Static<typeof AirportInfoSchema>

export const ImageUriSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Additional information about the image, which is unused and retained only for backward compatibility.',
      }),
    ),
    localizedDescription: Type.Optional(LocalizedStringSchema),
    uri: Type.Optional(
      Type.String({ description: 'The location of the image. URIs must have a scheme.' }),
    ),
  },
  { ref: 'ImageUri' },
)

export type ImageUri = Static<typeof ImageUriSchema>

export const ImageSchema = Type.Object(
  {
    contentDescription: Type.Optional(LocalizedStringSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#image"`.',
      }),
    ),
    sourceUri: Type.Optional(ImageUriSchema),
  },
  { ref: 'Image', description: 'Wrapping type for Google hosted images. Next ID: 7' },
)

export type Image = Static<typeof ImageSchema>

export const UriSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          "The URI's title appearing in the app as text. Recommended maximum is 20 characters to ensure full string is displayed on smaller screens. Note that in some contexts this text is not used, such as when `description` is part of an image.",
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The ID associated with a uri. This field is here to enable ease of management of uris.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#uri"`.',
      }),
    ),
    localizedDescription: Type.Optional(LocalizedStringSchema),
    uri: Type.Optional(
      Type.String({
        description:
          'The location of a web page, image, or other resource. URIs in the `LinksModuleData` module can have different prefixes indicating the type of URI (a link to a web page, a link to a map, a telephone number, or an email address). URIs must have a scheme.',
      }),
    ),
  },
  { ref: 'Uri' },
)

export type Uri = Static<typeof UriSchema>

export const AppLinkDataAppLinkInfoAppTargetSchema = Type.Object(
  { targetUri: Type.Optional(UriSchema) },
  { ref: 'AppLinkDataAppLinkInfoAppTarget' },
)

export type AppLinkDataAppLinkInfoAppTarget = Static<typeof AppLinkDataAppLinkInfoAppTargetSchema>

export const AppLinkDataAppLinkInfoSchema = Type.Object(
  {
    appLogoImage: Type.Optional(ImageSchema),
    appTarget: Type.Optional(AppLinkDataAppLinkInfoAppTargetSchema),
    description: Type.Optional(LocalizedStringSchema),
    title: Type.Optional(LocalizedStringSchema),
  },
  { ref: 'AppLinkDataAppLinkInfo' },
)

export type AppLinkDataAppLinkInfo = Static<typeof AppLinkDataAppLinkInfoSchema>

export const AppLinkDataSchema = Type.Object(
  {
    androidAppLinkInfo: Type.Optional(AppLinkDataAppLinkInfoSchema),
    iosAppLinkInfo: Type.Optional(AppLinkDataAppLinkInfoSchema),
    webAppLinkInfo: Type.Optional(AppLinkDataAppLinkInfoSchema),
  },
  { ref: 'AppLinkData' },
)

export type AppLinkData = Static<typeof AppLinkDataSchema>

export const AuthenticationKeySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description:
          'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
      }),
    ),
    publicKeyPem: Type.Optional(
      Type.String({
        description:
          'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
      }),
    ),
  },
  { ref: 'AuthenticationKey' },
)

export type AuthenticationKey = Static<typeof AuthenticationKeySchema>

export const BarcodeSchema = Type.Object(
  {
    alternateText: Type.Optional(
      Type.String({
        description:
          'An optional text that will override the default text that shows under the barcode. This field is intended for a human readable equivalent of the barcode value, used when the barcode cannot be scanned.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#barcode"`.',
      }),
    ),
    renderEncoding: Type.Optional(
      Type.Union([Type.Literal('RENDER_ENCODING_UNSPECIFIED'), Type.Literal('UTF_8')], {
        description:
          'The render encoding for the barcode. When specified, barcode is rendered in the given encoding. Otherwise best known encoding is chosen by Google.',
      }),
    ),
    showCodeText: Type.Optional(LocalizedStringSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('BARCODE_TYPE_UNSPECIFIED'),
          Type.Literal('AZTEC'),
          Type.Literal('aztec'),
          Type.Literal('CODE_39'),
          Type.Literal('code39'),
          Type.Literal('CODE_128'),
          Type.Literal('code128'),
          Type.Literal('CODABAR'),
          Type.Literal('codabar'),
          Type.Literal('DATA_MATRIX'),
          Type.Literal('dataMatrix'),
          Type.Literal('EAN_8'),
          Type.Literal('ean8'),
          Type.Literal('EAN_13'),
          Type.Literal('ean13'),
          Type.Literal('EAN13'),
          Type.Literal('ITF_14'),
          Type.Literal('itf14'),
          Type.Literal('PDF_417'),
          Type.Literal('pdf417'),
          Type.Literal('PDF417'),
          Type.Literal('QR_CODE'),
          Type.Literal('qrCode'),
          Type.Literal('qrcode'),
          Type.Literal('UPC_A'),
          Type.Literal('upcA'),
          Type.Literal('TEXT_ONLY'),
          Type.Literal('textOnly'),
        ],
        { description: 'The type of barcode.' },
      ),
    ),
    value: Type.Optional(Type.String({ description: 'The value encoded in the barcode.' })),
  },
  { ref: 'Barcode' },
)

export type Barcode = Static<typeof BarcodeSchema>

export const FieldReferenceSchema = Type.Object(
  {
    dateFormat: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATE_FORMAT_UNSPECIFIED'),
          Type.Literal('DATE_TIME'),
          Type.Literal('dateTime'),
          Type.Literal('DATE_ONLY'),
          Type.Literal('dateOnly'),
          Type.Literal('TIME_ONLY'),
          Type.Literal('timeOnly'),
          Type.Literal('DATE_TIME_YEAR'),
          Type.Literal('dateTimeYear'),
          Type.Literal('DATE_YEAR'),
          Type.Literal('dateYear'),
          Type.Literal('YEAR_MONTH'),
          Type.Literal('YEAR_MONTH_DAY'),
        ],
        {
          description:
            'Only valid if the `fieldPath` references a date field. Chooses how the date field will be formatted and displayed in the UI.',
        },
      ),
    ),
    fieldPath: Type.Optional(
      Type.String({
        description:
          'Path to the field being referenced, prefixed with "object" or "class" and separated with dots. For example, it may be the string "object.purchaseDetails.purchasePrice".',
      }),
    ),
  },
  { ref: 'FieldReference', description: 'Reference definition to use with field overrides.' },
)

export type FieldReference = Static<typeof FieldReferenceSchema>

export const FieldSelectorSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Array(FieldReferenceSchema, {
        description:
          'If more than one reference is supplied, then the first one that references a non-empty field will be displayed.',
      }),
    ),
  },
  { ref: 'FieldSelector', description: 'Custom field selector to use with field overrides.' },
)

export type FieldSelector = Static<typeof FieldSelectorSchema>

export const BarcodeSectionDetailSchema = Type.Object(
  { fieldSelector: Type.Optional(FieldSelectorSchema) },
  { ref: 'BarcodeSectionDetail' },
)

export type BarcodeSectionDetail = Static<typeof BarcodeSectionDetailSchema>

export const Blobstore2InfoSchema = Type.Object(
  {
    blobGeneration: Type.Optional(Type.String({ description: 'The blob generation id.' })),
    blobId: Type.Optional(
      Type.String({ description: 'The blob id, e.g., /blobstore/prod/playground/scotty' }),
    ),
    downloadReadHandle: Type.Optional(
      Type.String({
        description:
          'Read handle passed from Bigstore -> Scotty for a GCS download. This is a signed, serialized blobstore2.ReadHandle proto which must never be set outside of Bigstore, and is not applicable to non-GCS media downloads.',
      }),
    ),
    readToken: Type.Optional(
      Type.String({
        description:
          'The blob read token. Needed to read blobs that have not been replicated. Might not be available until the final call.',
      }),
    ),
    uploadMetadataContainer: Type.Optional(
      Type.String({
        description:
          'Metadata passed from Blobstore -> Scotty for a new GCS upload. This is a signed, serialized blobstore2.BlobMetadataContainer proto which must never be consumed outside of Bigstore, and is not applicable to non-GCS media uploads.',
      }),
    ),
  },
  { ref: 'Blobstore2Info', description: 'Information to read/write to blobstore2.' },
)

export type Blobstore2Info = Static<typeof Blobstore2InfoSchema>

export const BoardingAndSeatingInfoSchema = Type.Object(
  {
    boardingDoor: Type.Optional(
      Type.Union(
        [
          Type.Literal('BOARDING_DOOR_UNSPECIFIED'),
          Type.Literal('FRONT'),
          Type.Literal('front'),
          Type.Literal('BACK'),
          Type.Literal('back'),
        ],
        {
          description:
            'Set this field only if this flight boards through more than one door or bridge and you want to explicitly print the door location on the boarding pass. Most airlines route their passengers to the right door or bridge by refering to doors/bridges by the `seatClass`. In those cases `boardingDoor` should not be set.',
        },
      ),
    ),
    boardingGroup: Type.Optional(
      Type.String({
        description:
          'The value of boarding group (or zone) this passenger shall board with. eg: "B" The label for this value will be determined by the `boardingPolicy` field in the `flightClass` referenced by this object.',
      }),
    ),
    boardingPosition: Type.Optional(
      Type.String({ description: 'The value of boarding position. eg: "76"' }),
    ),
    boardingPrivilegeImage: Type.Optional(ImageSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#boardingAndSeatingInfo"`.',
      }),
    ),
    seatAssignment: Type.Optional(LocalizedStringSchema),
    seatClass: Type.Optional(
      Type.String({ description: 'The value of the seat class. eg: "Economy" or "Economy Plus"' }),
    ),
    seatNumber: Type.Optional(
      Type.String({
        description:
          'The value of passenger seat. If there is no specific identifier, use `seatAssignment` instead. eg: "25A"',
      }),
    ),
    sequenceNumber: Type.Optional(
      Type.String({
        description:
          'The sequence number on the boarding pass. This usually matches the sequence in which the passengers checked in. Airline might use the number for manual boarding and bag tags. eg: "49"',
      }),
    ),
  },
  { ref: 'BoardingAndSeatingInfo' },
)

export type BoardingAndSeatingInfo = Static<typeof BoardingAndSeatingInfoSchema>

export const BoardingAndSeatingPolicySchema = Type.Object(
  {
    boardingPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('BOARDING_POLICY_UNSPECIFIED'),
          Type.Literal('ZONE_BASED'),
          Type.Literal('zoneBased'),
          Type.Literal('GROUP_BASED'),
          Type.Literal('groupBased'),
          Type.Literal('BOARDING_POLICY_OTHER'),
          Type.Literal('boardingPolicyOther'),
        ],
        {
          description:
            'Indicates the policy the airline uses for boarding. If unset, Google will default to `zoneBased`.',
        },
      ),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#boardingAndSeatingPolicy"`.',
      }),
    ),
    seatClassPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEAT_CLASS_POLICY_UNSPECIFIED'),
          Type.Literal('CABIN_BASED'),
          Type.Literal('cabinBased'),
          Type.Literal('CLASS_BASED'),
          Type.Literal('classBased'),
          Type.Literal('TIER_BASED'),
          Type.Literal('tierBased'),
          Type.Literal('SEAT_CLASS_POLICY_OTHER'),
          Type.Literal('seatClassPolicyOther'),
        ],
        {
          description:
            'Seating policy which dictates how we display the seat class. If unset, Google will default to `cabinBased`.',
        },
      ),
    ),
  },
  { ref: 'BoardingAndSeatingPolicy' },
)

export type BoardingAndSeatingPolicy = Static<typeof BoardingAndSeatingPolicySchema>

export const CallbackOptionsSchema = Type.Object(
  {
    updateRequestUrl: Type.Optional(
      Type.String({
        description:
          'URL for the merchant endpoint that would be called to request updates. The URL should be hosted on HTTPS and robots.txt should allow the URL path to be accessible by UserAgent:Google-Valuables. Deprecated.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'The HTTPS url configured by the merchant. The URL should be hosted on HTTPS and robots.txt should allow the URL path to be accessible by UserAgent:Google-Valuables.',
      }),
    ),
  },
  { ref: 'CallbackOptions' },
)

export type CallbackOptions = Static<typeof CallbackOptionsSchema>

export const CardBarcodeSectionDetailsSchema = Type.Object(
  {
    firstBottomDetail: Type.Optional(BarcodeSectionDetailSchema),
    firstTopDetail: Type.Optional(BarcodeSectionDetailSchema),
    secondTopDetail: Type.Optional(BarcodeSectionDetailSchema),
  },
  { ref: 'CardBarcodeSectionDetails' },
)

export type CardBarcodeSectionDetails = Static<typeof CardBarcodeSectionDetailsSchema>

export const TemplateItemSchema = Type.Object(
  {
    firstValue: Type.Optional(FieldSelectorSchema),
    predefinedItem: Type.Optional(
      Type.Union(
        [
          Type.Literal('PREDEFINED_ITEM_UNSPECIFIED'),
          Type.Literal('FREQUENT_FLYER_PROGRAM_NAME_AND_NUMBER'),
          Type.Literal('frequentFlyerProgramNameAndNumber'),
          Type.Literal('FLIGHT_NUMBER_AND_OPERATING_FLIGHT_NUMBER'),
          Type.Literal('flightNumberAndOperatingFlightNumber'),
        ],
        {
          description:
            'A predefined item to display. Only one of `firstValue` or `predefinedItem` may be set.',
        },
      ),
    ),
    secondValue: Type.Optional(FieldSelectorSchema),
  },
  { ref: 'TemplateItem' },
)

export type TemplateItem = Static<typeof TemplateItemSchema>

export const CardRowOneItemSchema = Type.Object(
  { item: Type.Optional(TemplateItemSchema) },
  { ref: 'CardRowOneItem' },
)

export type CardRowOneItem = Static<typeof CardRowOneItemSchema>

export const CardRowThreeItemsSchema = Type.Object(
  {
    endItem: Type.Optional(TemplateItemSchema),
    middleItem: Type.Optional(TemplateItemSchema),
    startItem: Type.Optional(TemplateItemSchema),
  },
  { ref: 'CardRowThreeItems' },
)

export type CardRowThreeItems = Static<typeof CardRowThreeItemsSchema>

export const CardRowTwoItemsSchema = Type.Object(
  { endItem: Type.Optional(TemplateItemSchema), startItem: Type.Optional(TemplateItemSchema) },
  { ref: 'CardRowTwoItems' },
)

export type CardRowTwoItems = Static<typeof CardRowTwoItemsSchema>

export const CardRowTemplateInfoSchema = Type.Object(
  {
    oneItem: Type.Optional(CardRowOneItemSchema),
    threeItems: Type.Optional(CardRowThreeItemsSchema),
    twoItems: Type.Optional(CardRowTwoItemsSchema),
  },
  { ref: 'CardRowTemplateInfo' },
)

export type CardRowTemplateInfo = Static<typeof CardRowTemplateInfoSchema>

export const CardTemplateOverrideSchema = Type.Object(
  {
    cardRowTemplateInfos: Type.Optional(
      Type.Array(CardRowTemplateInfoSchema, {
        description:
          'Template information for rows in the card view. At most three rows are allowed to be specified.',
      }),
    ),
  },
  { ref: 'CardTemplateOverride' },
)

export type CardTemplateOverride = Static<typeof CardTemplateOverrideSchema>

export const DetailsItemInfoSchema = Type.Object(
  { item: Type.Optional(TemplateItemSchema) },
  { ref: 'DetailsItemInfo' },
)

export type DetailsItemInfo = Static<typeof DetailsItemInfoSchema>

export const DetailsTemplateOverrideSchema = Type.Object(
  {
    detailsItemInfos: Type.Optional(
      Type.Array(DetailsItemInfoSchema, {
        description: 'Information for the "nth" item displayed in the details list.',
      }),
    ),
  },
  { ref: 'DetailsTemplateOverride' },
)

export type DetailsTemplateOverride = Static<typeof DetailsTemplateOverrideSchema>

export const FirstRowOptionSchema = Type.Object(
  {
    fieldOption: Type.Optional(FieldSelectorSchema),
    transitOption: Type.Optional(
      Type.Union([
        Type.Literal('TRANSIT_OPTION_UNSPECIFIED'),
        Type.Literal('ORIGIN_AND_DESTINATION_NAMES'),
        Type.Literal('originAndDestinationNames'),
        Type.Literal('ORIGIN_AND_DESTINATION_CODES'),
        Type.Literal('originAndDestinationCodes'),
        Type.Literal('ORIGIN_NAME'),
        Type.Literal('originName'),
      ]),
    ),
  },
  { ref: 'FirstRowOption' },
)

export type FirstRowOption = Static<typeof FirstRowOptionSchema>

export const ListTemplateOverrideSchema = Type.Object(
  {
    firstRowOption: Type.Optional(FirstRowOptionSchema),
    secondRowOption: Type.Optional(FieldSelectorSchema),
    thirdRowOption: Type.Optional(FieldSelectorSchema),
  },
  { ref: 'ListTemplateOverride' },
)

export type ListTemplateOverride = Static<typeof ListTemplateOverrideSchema>

export const ClassTemplateInfoSchema = Type.Object(
  {
    cardBarcodeSectionDetails: Type.Optional(CardBarcodeSectionDetailsSchema),
    cardTemplateOverride: Type.Optional(CardTemplateOverrideSchema),
    detailsTemplateOverride: Type.Optional(DetailsTemplateOverrideSchema),
    listTemplateOverride: Type.Optional(ListTemplateOverrideSchema),
  },
  { ref: 'ClassTemplateInfo' },
)

export type ClassTemplateInfo = Static<typeof ClassTemplateInfoSchema>

export const ObjectIdSchema = Type.Object(
  {
    bucketName: Type.Optional(
      Type.String({ description: 'The name of the bucket to which this object belongs.' }),
    ),
    generation: Type.Optional(
      Type.String({
        description:
          'Generation of the object. Generations are monotonically increasing across writes, allowing them to be be compared to determine which generation is newer. If this is omitted in a request, then you are requesting the live object. See http://go/bigstore-versions',
      }),
    ),
    objectName: Type.Optional(Type.String({ description: 'The name of the object.' })),
  },
  {
    ref: 'ObjectId',
    description:
      'This is a copy of the tech.blob.ObjectId proto, which could not be used directly here due to transitive closure issues with JavaScript support; see http://b/8801763.',
  },
)

export type ObjectId = Static<typeof ObjectIdSchema>

export const CompositeMediaSchema = Type.Object(
  {
    blobRef: Type.Optional(
      Type.String({
        description:
          'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
      }),
    ),
    blobstore2Info: Type.Optional(Blobstore2InfoSchema),
    cosmoBinaryReference: Type.Optional(
      Type.String({
        description:
          "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
      }),
    ),
    crc32cHash: Type.Optional(Type.Integer({ description: 'crc32.c hash for the payload.' })),
    inline: Type.Optional(
      Type.String({ description: 'Media data, set if reference_type is INLINE' }),
    ),
    length: Type.Optional(Type.String({ description: 'Size of the data, in bytes' })),
    md5Hash: Type.Optional(Type.String({ description: 'MD5 hash for the payload.' })),
    objectId: Type.Optional(ObjectIdSchema),
    path: Type.Optional(
      Type.String({ description: 'Path to the data, set if reference_type is PATH' }),
    ),
    referenceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PATH'),
          Type.Literal('BLOB_REF'),
          Type.Literal('INLINE'),
          Type.Literal('BIGSTORE_REF'),
          Type.Literal('COSMO_BINARY_REFERENCE'),
        ],
        { description: 'Describes what the field reference contains.' },
      ),
    ),
    sha1Hash: Type.Optional(Type.String({ description: 'SHA-1 hash for the payload.' })),
  },
  {
    ref: 'CompositeMedia',
    description:
      'A sequence of media data references representing composite data. Introduced to support Bigstore composite objects. For details, visit http://go/bigstore-composites.',
  },
)

export type CompositeMedia = Static<typeof CompositeMediaSchema>

export const ContentTypeInfoSchema = Type.Object(
  {
    bestGuess: Type.Optional(
      Type.String({ description: "Scotty's best guess of what the content type of the file is." }),
    ),
    fromBytes: Type.Optional(
      Type.String({
        description:
          'The content type of the file derived by looking at specific bytes (i.e. "magic bytes") of the actual file.',
      }),
    ),
    fromFileName: Type.Optional(
      Type.String({
        description:
          'The content type of the file derived from the file extension of the original file name used by the client.',
      }),
    ),
    fromHeader: Type.Optional(
      Type.String({
        description:
          'The content type of the file as specified in the request headers, multipart headers, or RUPIO start request.',
      }),
    ),
    fromUrlPath: Type.Optional(
      Type.String({
        description:
          'The content type of the file derived from the file extension of the URL path. The URL path is assumed to represent a file name (which is typically only true for agents that are providing a REST API).',
      }),
    ),
  },
  {
    ref: 'ContentTypeInfo',
    description:
      "Detailed Content-Type information from Scotty. The Content-Type of the media will typically be filled in by the header or Scotty's best_guess, but this extended information provides the backend with more information so that it can make a better decision if needed. This is only used on media upload requests from Scotty.",
  },
)

export type ContentTypeInfo = Static<typeof ContentTypeInfoSchema>

export const DeviceContextSchema = Type.Object(
  {
    deviceToken: Type.Optional(
      Type.String({
        description:
          "If set, redemption information will only be returned to the given device upon activation of the object. This should not be used as a stable identifier to trace a user's device. It can change across different passes for the same device or even across different activations for the same device. When setting this, callers must also set has_linked_device on the object being activated.",
      }),
    ),
  },
  { ref: 'DeviceContext', description: 'Device context associated with the object.' },
)

export type DeviceContext = Static<typeof DeviceContextSchema>

export const DiffChecksumsResponseSchema = Type.Object(
  {
    checksumsLocation: Type.Optional(CompositeMediaSchema),
    chunkSizeBytes: Type.Optional(
      Type.String({ description: 'The chunk size of checksums. Must be a multiple of 256KB.' }),
    ),
    objectLocation: Type.Optional(CompositeMediaSchema),
    objectSizeBytes: Type.Optional(
      Type.String({ description: 'The total size of the server object.' }),
    ),
    objectVersion: Type.Optional(
      Type.String({
        description: 'The object version of the object the checksums are being returned for.',
      }),
    ),
  },
  {
    ref: 'DiffChecksumsResponse',
    description:
      'Backend response for a Diff get checksums response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  },
)

export type DiffChecksumsResponse = Static<typeof DiffChecksumsResponseSchema>

export const DiffDownloadResponseSchema = Type.Object(
  { objectLocation: Type.Optional(CompositeMediaSchema) },
  {
    ref: 'DiffDownloadResponse',
    description:
      'Backend response for a Diff download response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  },
)

export type DiffDownloadResponse = Static<typeof DiffDownloadResponseSchema>

export const DiffUploadRequestSchema = Type.Object(
  {
    checksumsInfo: Type.Optional(CompositeMediaSchema),
    objectInfo: Type.Optional(CompositeMediaSchema),
    objectVersion: Type.Optional(
      Type.String({
        description:
          'The object version of the object that is the base version the incoming diff script will be applied to. This field will always be filled in.',
      }),
    ),
  },
  {
    ref: 'DiffUploadRequest',
    description:
      'A Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  },
)

export type DiffUploadRequest = Static<typeof DiffUploadRequestSchema>

export const DiffUploadResponseSchema = Type.Object(
  {
    objectVersion: Type.Optional(
      Type.String({
        description:
          'The object version of the object at the server. Must be included in the end notification response. The version in the end notification response must correspond to the new version of the object that is now stored at the server, after the upload.',
      }),
    ),
    originalObject: Type.Optional(CompositeMediaSchema),
  },
  {
    ref: 'DiffUploadResponse',
    description:
      'Backend response for a Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  },
)

export type DiffUploadResponse = Static<typeof DiffUploadResponseSchema>

export const DiffVersionResponseSchema = Type.Object(
  {
    objectSizeBytes: Type.Optional(
      Type.String({ description: 'The total size of the server object.' }),
    ),
    objectVersion: Type.Optional(
      Type.String({ description: 'The version of the object stored at the server.' }),
    ),
  },
  {
    ref: 'DiffVersionResponse',
    description:
      'Backend response for a Diff get version response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  },
)

export type DiffVersionResponse = Static<typeof DiffVersionResponseSchema>

export const DiscoverableProgramMerchantSigninInfoSchema = Type.Object(
  { signinWebsite: Type.Optional(UriSchema) },
  {
    ref: 'DiscoverableProgramMerchantSigninInfo',
    description: 'Information about the merchant hosted signin flow for a program.',
  },
)

export type DiscoverableProgramMerchantSigninInfo = Static<
  typeof DiscoverableProgramMerchantSigninInfoSchema
>

export const DiscoverableProgramMerchantSignupInfoSchema = Type.Object(
  {
    signupSharedDatas: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('SHARED_DATA_TYPE_UNSPECIFIED'),
          Type.Literal('FIRST_NAME'),
          Type.Literal('LAST_NAME'),
          Type.Literal('STREET_ADDRESS'),
          Type.Literal('ADDRESS_LINE_1'),
          Type.Literal('ADDRESS_LINE_2'),
          Type.Literal('ADDRESS_LINE_3'),
          Type.Literal('CITY'),
          Type.Literal('STATE'),
          Type.Literal('ZIPCODE'),
          Type.Literal('COUNTRY'),
          Type.Literal('EMAIL'),
          Type.Literal('PHONE'),
        ]),
        {
          description:
            " User data that is sent in a POST request to the signup website URL. This information is encoded and then shared so that the merchant's website can prefill fields used to enroll the user for the discoverable program.",
        },
      ),
    ),
    signupWebsite: Type.Optional(UriSchema),
  },
  {
    ref: 'DiscoverableProgramMerchantSignupInfo',
    description: 'Information about the merchant hosted signup flow for a program.',
  },
)

export type DiscoverableProgramMerchantSignupInfo = Static<
  typeof DiscoverableProgramMerchantSignupInfoSchema
>

export const DiscoverableProgramSchema = Type.Object(
  {
    merchantSigninInfo: Type.Optional(DiscoverableProgramMerchantSigninInfoSchema),
    merchantSignupInfo: Type.Optional(DiscoverableProgramMerchantSignupInfoSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('TRUSTED_TESTERS'),
          Type.Literal('trustedTesters'),
          Type.Literal('LIVE'),
          Type.Literal('live'),
          Type.Literal('DISABLED'),
          Type.Literal('disabled'),
        ],
        { description: 'Visibility state of the discoverable program.' },
      ),
    ),
  },
  {
    ref: 'DiscoverableProgram',
    description:
      'Information about how a class may be discovered and instantiated from within the Android Pay app. This is done by searching for a loyalty or gift card program and scanning or manually entering.',
  },
)

export type DiscoverableProgram = Static<typeof DiscoverableProgramSchema>

export const DownloadParametersSchema = Type.Object(
  {
    allowGzipCompression: Type.Optional(
      Type.Boolean({
        description:
          "A boolean to be returned in the response to Scotty. Allows/disallows gzip encoding of the payload content when the server thinks it's advantageous (hence, does not guarantee compression) which allows Scotty to GZip the response to the client.",
      }),
    ),
    ignoreRange: Type.Optional(
      Type.Boolean({
        description:
          'Determining whether or not Apiary should skip the inclusion of any Content-Range header on its response to Scotty.',
      }),
    ),
  },
  { ref: 'DownloadParameters', description: 'Parameters specific to media downloads.' },
)

export type DownloadParameters = Static<typeof DownloadParametersSchema>

export const EventDateTimeSchema = Type.Object(
  {
    customDoorsOpenLabel: Type.Optional(LocalizedStringSchema),
    doorsOpen: Type.Optional(
      Type.String({
        description:
          'The date/time when the doors open at the venue. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the venue. For example, if the event occurs at the 20th hour of June 5th, 2018 at the venue, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the venue is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
      }),
    ),
    doorsOpenLabel: Type.Optional(
      Type.Union(
        [
          Type.Literal('DOORS_OPEN_LABEL_UNSPECIFIED'),
          Type.Literal('DOORS_OPEN'),
          Type.Literal('doorsOpen'),
          Type.Literal('GATES_OPEN'),
          Type.Literal('gatesOpen'),
        ],
        {
          description:
            'The label to use for the doors open value (`doorsOpen`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `doorsOpenLabel` and `customDoorsOpenLabel` may not be set. If neither is set, the label will default to "Doors Open", localized. If the doors open field is unset, this label will not be used.',
        },
      ),
    ),
    end: Type.Optional(
      Type.String({
        description:
          'The date/time when the event ends. If the event spans multiple days, it should be the end date/time on the last day. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the venue. For example, if the event occurs at the 20th hour of June 5th, 2018 at the venue, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the venue is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventDateTime"`.',
      }),
    ),
    start: Type.Optional(
      Type.String({
        description:
          'The date/time when the event starts. If the event spans multiple days, it should be the start date/time on the first day. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the venue. For example, if the event occurs at the 20th hour of June 5th, 2018 at the venue, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the venue is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
      }),
    ),
  },
  { ref: 'EventDateTime' },
)

export type EventDateTime = Static<typeof EventDateTimeSchema>

export const EventReservationInfoSchema = Type.Object(
  {
    confirmationCode: Type.Optional(
      Type.String({
        description:
          'The confirmation code of the event reservation. This may also take the form of an "order number", "confirmation number", "reservation number", or other equivalent.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventReservationInfo"`.',
      }),
    ),
  },
  { ref: 'EventReservationInfo' },
)

export type EventReservationInfo = Static<typeof EventReservationInfoSchema>

export const EventSeatSchema = Type.Object(
  {
    gate: Type.Optional(LocalizedStringSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventSeat"`.',
      }),
    ),
    row: Type.Optional(LocalizedStringSchema),
    seat: Type.Optional(LocalizedStringSchema),
    section: Type.Optional(LocalizedStringSchema),
  },
  { ref: 'EventSeat' },
)

export type EventSeat = Static<typeof EventSeatSchema>

export const ImageModuleDataSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'The ID associated with an image module. This field is here to enable ease of management of image modules.',
      }),
    ),
    mainImage: Type.Optional(ImageSchema),
  },
  { ref: 'ImageModuleData' },
)

export type ImageModuleData = Static<typeof ImageModuleDataSchema>

export const LabelValueSchema = Type.Object(
  {
    label: Type.Optional(
      Type.String({
        description:
          'The label for a specific row and column. Recommended maximum is 15 characters for a two-column layout and 30 characters for a one-column layout.',
      }),
    ),
    localizedLabel: Type.Optional(LocalizedStringSchema),
    localizedValue: Type.Optional(LocalizedStringSchema),
    value: Type.Optional(
      Type.String({
        description:
          'The value for a specific row and column. Recommended maximum is 15 characters for a two-column layout and 30 characters for a one-column layout.',
      }),
    ),
  },
  {
    ref: 'LabelValue',
    description:
      'A pair of text strings to be displayed in the details view. Note we no longer display LabelValue/LabelValueRow as a table, instead a list of items.',
  },
)

export type LabelValue = Static<typeof LabelValueSchema>

export const LabelValueRowSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Array(LabelValueSchema, {
        description:
          'A list of labels and values. These will be displayed in a singular column, one after the other, not in multiple columns, despite the field name.',
      }),
    ),
  },
  { ref: 'LabelValueRow' },
)

export type LabelValueRow = Static<typeof LabelValueRowSchema>

export const InfoModuleDataSchema = Type.Object(
  {
    labelValueRows: Type.Optional(
      Type.Array(LabelValueRowSchema, {
        description:
          'A list of collections of labels and values. These will be displayed one after the other in a singular column.',
      }),
    ),
    showLastUpdateTime: Type.Optional(Type.Boolean()),
  },
  { ref: 'InfoModuleData' },
)

export type InfoModuleData = Static<typeof InfoModuleDataSchema>

export const LinksModuleDataSchema = Type.Object(
  { uris: Type.Optional(Type.Array(UriSchema, { description: 'The list of URIs.' })) },
  { ref: 'LinksModuleData' },
)

export type LinksModuleData = Static<typeof LinksModuleDataSchema>

export const LatLongPointSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#latLongPoint"`.',
      }),
    ),
    latitude: Type.Optional(
      Type.Number({
        description:
          'The latitude specified as any value in the range of -90.0 through +90.0, both inclusive. Values outside these bounds will be rejected.',
      }),
    ),
    longitude: Type.Optional(
      Type.Number({
        description:
          'The longitude specified in the range -180.0 through +180.0, both inclusive. Values outside these bounds will be rejected.',
      }),
    ),
  },
  { ref: 'LatLongPoint' },
)

export type LatLongPoint = Static<typeof LatLongPointSchema>

export const ReviewSchema = Type.Object(
  { comments: Type.Optional(Type.String()) },
  { ref: 'Review' },
)

export type Review = Static<typeof ReviewSchema>

export const SecurityAnimationSchema = Type.Object(
  {
    animationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ANIMATION_UNSPECIFIED'),
          Type.Literal('FOIL_SHIMMER'),
          Type.Literal('foilShimmer'),
        ],
        { description: 'Type of animation.' },
      ),
    ),
  },
  { ref: 'SecurityAnimation' },
)

export type SecurityAnimation = Static<typeof SecurityAnimationSchema>

export const TextModuleDataSchema = Type.Object(
  {
    body: Type.Optional(
      Type.String({
        description:
          'The body of the Text Module, which is defined as an uninterrupted string. Recommended maximum length is 500 characters to ensure full string is displayed on smaller screens.',
      }),
    ),
    header: Type.Optional(
      Type.String({
        description:
          'The header of the Text Module. Recommended maximum length is 35 characters to ensure full string is displayed on smaller screens.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The ID associated with a text module. This field is here to enable ease of management of text modules.',
      }),
    ),
    localizedBody: Type.Optional(LocalizedStringSchema),
    localizedHeader: Type.Optional(LocalizedStringSchema),
  },
  {
    ref: 'TextModuleData',
    description:
      'Data for Text module. All fields are optional. Header will be displayed if available, different types of bodies will be concatenated if they are defined.',
  },
)

export type TextModuleData = Static<typeof TextModuleDataSchema>

export const EventVenueSchema = Type.Object(
  {
    address: Type.Optional(LocalizedStringSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventVenue"`.',
      }),
    ),
    name: Type.Optional(LocalizedStringSchema),
  },
  { ref: 'EventVenue' },
)

export type EventVenue = Static<typeof EventVenueSchema>

export const EventTicketClassSchema = Type.Object(
  {
    allowMultipleUsersPerObject: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
      }),
    ),
    callbackOptions: Type.Optional(CallbackOptionsSchema),
    classTemplateInfo: Type.Optional(ClassTemplateInfoSchema),
    confirmationCodeLabel: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONFIRMATION_CODE_LABEL_UNSPECIFIED'),
          Type.Literal('CONFIRMATION_CODE'),
          Type.Literal('confirmationCode'),
          Type.Literal('CONFIRMATION_NUMBER'),
          Type.Literal('confirmationNumber'),
          Type.Literal('ORDER_NUMBER'),
          Type.Literal('orderNumber'),
          Type.Literal('RESERVATION_NUMBER'),
          Type.Literal('reservationNumber'),
        ],
        {
          description:
            'The label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
        },
      ),
    ),
    countryCode: Type.Optional(
      Type.String({
        description:
          "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
      }),
    ),
    customConfirmationCodeLabel: Type.Optional(LocalizedStringSchema),
    customGateLabel: Type.Optional(LocalizedStringSchema),
    customRowLabel: Type.Optional(LocalizedStringSchema),
    customSeatLabel: Type.Optional(LocalizedStringSchema),
    customSectionLabel: Type.Optional(LocalizedStringSchema),
    dateTime: Type.Optional(EventDateTimeSchema),
    enableSmartTap: Type.Optional(
      Type.Boolean({
        description:
          'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
      }),
    ),
    eventId: Type.Optional(
      Type.String({
        description:
          'The ID of the event. This ID should be unique for every event in an account. It is used to group tickets together if the user has saved multiple tickets for the same event. It can be at most 64 characters. If provided, the grouping will be stable. Be wary of unintentional collision to avoid grouping tickets that should not be grouped. If you use only one class per event, you can simply set this to the `classId` (with or without the issuer ID portion). If not provided, the platform will attempt to use other data to group tickets (potentially unstable).',
      }),
    ),
    eventName: Type.Optional(LocalizedStringSchema),
    finePrint: Type.Optional(LocalizedStringSchema),
    gateLabel: Type.Optional(
      Type.Union(
        [
          Type.Literal('GATE_LABEL_UNSPECIFIED'),
          Type.Literal('GATE'),
          Type.Literal('gate'),
          Type.Literal('DOOR'),
          Type.Literal('door'),
          Type.Literal('ENTRANCE'),
          Type.Literal('entrance'),
        ],
        {
          description:
            'The label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
        },
      ),
    ),
    heroImage: Type.Optional(ImageSchema),
    hexBackgroundColor: Type.Optional(
      Type.String({
        description:
          'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
      }),
    ),
    homepageUri: Type.Optional(UriSchema),
    id: Type.Optional(
      Type.String({
        description:
          "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      }),
    ),
    imageModulesData: Type.Optional(
      Type.Array(ImageModuleDataSchema, {
        description:
          'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      }),
    ),
    infoModuleData: Type.Optional(InfoModuleDataSchema),
    issuerName: Type.Optional(
      Type.String({
        description:
          'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketClass"`.',
      }),
    ),
    linksModuleData: Type.Optional(LinksModuleDataSchema),
    localizedIssuerName: Type.Optional(LocalizedStringSchema),
    locations: Type.Optional(
      Type.Array(LatLongPointSchema, {
        description: 'Note: This field is currently not supported to trigger geo notifications.',
      }),
    ),
    logo: Type.Optional(ImageSchema),
    messages: Type.Optional(
      Type.Array(MessageSchema, {
        description:
          'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      }),
    ),
    multipleDevicesAndHoldersAllowedStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNSPECIFIED'),
          Type.Literal('MULTIPLE_HOLDERS'),
          Type.Literal('multipleHolders'),
          Type.Literal('ONE_USER_ALL_DEVICES'),
          Type.Literal('oneUserAllDevices'),
          Type.Literal('ONE_USER_ONE_DEVICE'),
          Type.Literal('oneUserOneDevice'),
        ],
        {
          description:
            'Identifies whether multiple users and devices will save the same object referencing this class.',
        },
      ),
    ),
    redemptionIssuers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
      }),
    ),
    review: Type.Optional(ReviewSchema),
    reviewStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('REVIEW_STATUS_UNSPECIFIED'),
          Type.Literal('UNDER_REVIEW'),
          Type.Literal('underReview'),
          Type.Literal('APPROVED'),
          Type.Literal('approved'),
          Type.Literal('REJECTED'),
          Type.Literal('rejected'),
          Type.Literal('DRAFT'),
          Type.Literal('draft'),
        ],
        {
          description:
            'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
        },
      ),
    ),
    rowLabel: Type.Optional(
      Type.Union(
        [Type.Literal('ROW_LABEL_UNSPECIFIED'), Type.Literal('ROW'), Type.Literal('row')],
        {
          description:
            'The label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
        },
      ),
    ),
    seatLabel: Type.Optional(
      Type.Union(
        [Type.Literal('SEAT_LABEL_UNSPECIFIED'), Type.Literal('SEAT'), Type.Literal('seat')],
        {
          description:
            'The label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
        },
      ),
    ),
    sectionLabel: Type.Optional(
      Type.Union(
        [
          Type.Literal('SECTION_LABEL_UNSPECIFIED'),
          Type.Literal('SECTION'),
          Type.Literal('section'),
          Type.Literal('THEATER'),
          Type.Literal('theater'),
        ],
        {
          description:
            'The label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
        },
      ),
    ),
    securityAnimation: Type.Optional(SecurityAnimationSchema),
    textModulesData: Type.Optional(
      Type.Array(TextModuleDataSchema, {
        description:
          'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      }),
    ),
    venue: Type.Optional(EventVenueSchema),
    version: Type.Optional(Type.String({ description: 'Deprecated' })),
    viewUnlockRequirement: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED'),
          Type.Literal('UNLOCK_NOT_REQUIRED'),
          Type.Literal('UNLOCK_REQUIRED_TO_VIEW'),
        ],
        { description: 'View Unlock Requirement options for the event ticket.' },
      ),
    ),
    wordMark: Type.Optional(ImageSchema),
  },
  { ref: 'EventTicketClass' },
)

export type EventTicketClass = Static<typeof EventTicketClassSchema>

export const EventTicketClassAddMessageResponseSchema = Type.Object(
  { resource: Type.Optional(EventTicketClassSchema) },
  { ref: 'EventTicketClassAddMessageResponse' },
)

export type EventTicketClassAddMessageResponse = Static<
  typeof EventTicketClassAddMessageResponseSchema
>

export const PaginationSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#pagination"`.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Page token to send to fetch the next page.' }),
    ),
    resultsPerPage: Type.Optional(
      Type.Integer({ description: 'Number of results returned in this page.' }),
    ),
  },
  { ref: 'Pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const EventTicketClassListResponseSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    resources: Type.Optional(
      Type.Array(EventTicketClassSchema, {
        description: 'Resources corresponding to the list request.',
      }),
    ),
  },
  { ref: 'EventTicketClassListResponse' },
)

export type EventTicketClassListResponse = Static<typeof EventTicketClassListResponseSchema>

export const MoneySchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({ description: 'The currency code, such as "USD" or "EUR."' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#money"`.',
      }),
    ),
    micros: Type.Optional(
      Type.String({
        description:
          'The unit of money amount in micros. For example, $1 USD would be represented as 1000000 micros.',
      }),
    ),
  },
  { ref: 'Money' },
)

export type Money = Static<typeof MoneySchema>

export const GroupingInfoSchema = Type.Object(
  {
    groupingId: Type.Optional(
      Type.String({
        description:
          'Optional grouping ID for grouping the passes with the same ID visually together. Grouping with different types of passes is allowed.',
      }),
    ),
    sortIndex: Type.Optional(
      Type.Integer({
        description:
          'Optional index for sorting the passes when they are grouped with other passes. Passes with lower sort index are shown before passes with higher sort index. If unspecified, the value is assumed to be INT_MAX. For two passes with the same sort index, the sorting behavior is undefined.',
      }),
    ),
  },
  { ref: 'GroupingInfo' },
)

export type GroupingInfo = Static<typeof GroupingInfoSchema>

export const PassConstraintsSchema = Type.Object(
  {
    screenshotEligibility: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCREENSHOT_ELIGIBILITY_UNSPECIFIED'),
          Type.Literal('ELIGIBLE'),
          Type.Literal('INELIGIBLE'),
        ],
        { description: 'The screenshot eligibility for the pass.' },
      ),
    ),
  },
  {
    ref: 'PassConstraints',
    description: 'Container for any constraints that may be placed on passes.',
  },
)

export type PassConstraints = Static<typeof PassConstraintsSchema>

export const RotatingBarcodeTotpDetailsTotpParametersSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description:
          'The secret key used for the TOTP value generation, encoded as a Base16 string.',
      }),
    ),
    valueLength: Type.Optional(
      Type.Integer({ description: 'The length of the TOTP value in decimal digits.' }),
    ),
  },
  {
    ref: 'RotatingBarcodeTotpDetailsTotpParameters',
    description:
      'Configuration for the key and value length. See https://www.rfc-editor.org/rfc/rfc4226#section-5.3',
  },
)

export type RotatingBarcodeTotpDetailsTotpParameters = Static<
  typeof RotatingBarcodeTotpDetailsTotpParametersSchema
>

export const RotatingBarcodeTotpDetailsSchema = Type.Object(
  {
    algorithm: Type.Optional(
      Type.Union([Type.Literal('TOTP_ALGORITHM_UNSPECIFIED'), Type.Literal('TOTP_SHA1')], {
        description: 'The TOTP algorithm used to generate the OTP.',
      }),
    ),
    parameters: Type.Optional(
      Type.Array(RotatingBarcodeTotpDetailsTotpParametersSchema, {
        description:
          'The TOTP parameters for each of the {totp_value_*} substitutions. The TotpParameters at index n is used for the {totp_value_n} substitution.',
      }),
    ),
    periodMillis: Type.Optional(
      Type.String({
        description: 'The time interval used for the TOTP value generation, in milliseconds.',
      }),
    ),
  },
  {
    ref: 'RotatingBarcodeTotpDetails',
    description:
      'Configuration for the time-based OTP substitutions. See https://tools.ietf.org/html/rfc6238',
  },
)

export type RotatingBarcodeTotpDetails = Static<typeof RotatingBarcodeTotpDetailsSchema>

export const RotatingBarcodeSchema = Type.Object(
  {
    alternateText: Type.Optional(
      Type.String({
        description:
          'An optional text that will override the default text that shows under the barcode. This field is intended for a human readable equivalent of the barcode value, used when the barcode cannot be scanned.',
      }),
    ),
    renderEncoding: Type.Optional(
      Type.Union([Type.Literal('RENDER_ENCODING_UNSPECIFIED'), Type.Literal('UTF_8')], {
        description:
          'The render encoding for the barcode. When specified, barcode is rendered in the given encoding. Otherwise best known encoding is chosen by Google.',
      }),
    ),
    showCodeText: Type.Optional(LocalizedStringSchema),
    totpDetails: Type.Optional(RotatingBarcodeTotpDetailsSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('BARCODE_TYPE_UNSPECIFIED'),
          Type.Literal('AZTEC'),
          Type.Literal('aztec'),
          Type.Literal('CODE_39'),
          Type.Literal('code39'),
          Type.Literal('CODE_128'),
          Type.Literal('code128'),
          Type.Literal('CODABAR'),
          Type.Literal('codabar'),
          Type.Literal('DATA_MATRIX'),
          Type.Literal('dataMatrix'),
          Type.Literal('EAN_8'),
          Type.Literal('ean8'),
          Type.Literal('EAN_13'),
          Type.Literal('ean13'),
          Type.Literal('EAN13'),
          Type.Literal('ITF_14'),
          Type.Literal('itf14'),
          Type.Literal('PDF_417'),
          Type.Literal('pdf417'),
          Type.Literal('PDF417'),
          Type.Literal('QR_CODE'),
          Type.Literal('qrCode'),
          Type.Literal('qrcode'),
          Type.Literal('UPC_A'),
          Type.Literal('upcA'),
          Type.Literal('TEXT_ONLY'),
          Type.Literal('textOnly'),
        ],
        { description: 'The type of this barcode.' },
      ),
    ),
    valuePattern: Type.Optional(
      Type.String({
        description:
          'String encoded barcode value. This string supports the following substitutions: * {totp_value_n}: Replaced with the TOTP value (see TotpDetails.parameters). * {totp_timestamp_millis}: Replaced with the timestamp (millis since epoch) at which the barcode was generated. * {totp_timestamp_seconds}: Replaced with the timestamp (seconds since epoch) at which the barcode was generated.',
      }),
    ),
  },
  { ref: 'RotatingBarcode' },
)

export type RotatingBarcode = Static<typeof RotatingBarcodeSchema>

export const EventTicketObjectSchema = Type.Object(
  {
    appLinkData: Type.Optional(AppLinkDataSchema),
    barcode: Type.Optional(BarcodeSchema),
    classId: Type.Optional(
      Type.String({
        description:
          'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
      }),
    ),
    classReference: Type.Optional(EventTicketClassSchema),
    disableExpirationNotification: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
      }),
    ),
    faceValue: Type.Optional(MoneySchema),
    groupingInfo: Type.Optional(GroupingInfoSchema),
    hasLinkedDevice: Type.Optional(
      Type.Boolean({
        description:
          'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
      }),
    ),
    hasUsers: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the object has users. This field is set by the platform.',
      }),
    ),
    heroImage: Type.Optional(ImageSchema),
    hexBackgroundColor: Type.Optional(
      Type.String({
        description:
          'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      }),
    ),
    imageModulesData: Type.Optional(
      Type.Array(ImageModuleDataSchema, {
        description:
          'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      }),
    ),
    infoModuleData: Type.Optional(InfoModuleDataSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketObject"`.',
      }),
    ),
    linkedOfferIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of offer objects linked to this event ticket. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
      }),
    ),
    linksModuleData: Type.Optional(LinksModuleDataSchema),
    locations: Type.Optional(
      Type.Array(LatLongPointSchema, {
        description: 'Note: This field is currently not supported to trigger geo notifications.',
      }),
    ),
    messages: Type.Optional(
      Type.Array(MessageSchema, {
        description:
          'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      }),
    ),
    passConstraints: Type.Optional(PassConstraintsSchema),
    reservationInfo: Type.Optional(EventReservationInfoSchema),
    rotatingBarcode: Type.Optional(RotatingBarcodeSchema),
    seatInfo: Type.Optional(EventSeatSchema),
    smartTapRedemptionValue: Type.Optional(
      Type.String({
        description:
          'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('active'),
          Type.Literal('COMPLETED'),
          Type.Literal('completed'),
          Type.Literal('EXPIRED'),
          Type.Literal('expired'),
          Type.Literal('INACTIVE'),
          Type.Literal('inactive'),
        ],
        {
          description:
            'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
        },
      ),
    ),
    textModulesData: Type.Optional(
      Type.Array(TextModuleDataSchema, {
        description:
          'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      }),
    ),
    ticketHolderName: Type.Optional(
      Type.String({
        description:
          'Name of the ticket holder, if the ticket is assigned to a person. E.g. "John Doe" or "Jane Doe".',
      }),
    ),
    ticketNumber: Type.Optional(
      Type.String({
        description:
          "The number of the ticket. This can be a unique identifier across all tickets in an issuer's system, all tickets for the event (e.g. XYZ1234512345), or all tickets in the order (1, 2, 3, etc.).",
      }),
    ),
    ticketType: Type.Optional(LocalizedStringSchema),
    validTimeInterval: Type.Optional(TimeIntervalSchema),
    version: Type.Optional(Type.String({ description: 'Deprecated' })),
  },
  { ref: 'EventTicketObject' },
)

export type EventTicketObject = Static<typeof EventTicketObjectSchema>

export const EventTicketObjectAddMessageResponseSchema = Type.Object(
  { resource: Type.Optional(EventTicketObjectSchema) },
  { ref: 'EventTicketObjectAddMessageResponse' },
)

export type EventTicketObjectAddMessageResponse = Static<
  typeof EventTicketObjectAddMessageResponseSchema
>

export const EventTicketObjectListResponseSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    resources: Type.Optional(
      Type.Array(EventTicketObjectSchema, {
        description: 'Resources corresponding to the list request.',
      }),
    ),
  },
  { ref: 'EventTicketObjectListResponse' },
)

export type EventTicketObjectListResponse = Static<typeof EventTicketObjectListResponseSchema>

export const ExpiryNotificationSchema = Type.Object(
  {
    enableNotification: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the object needs to have expiry notification enabled.',
      }),
    ),
  },
  {
    ref: 'ExpiryNotification',
    description:
      'Indicates that the issuer would like GooglePay to send expiry notifications 2 days prior to the card expiration.',
  },
)

export type ExpiryNotification = Static<typeof ExpiryNotificationSchema>

export const FlightCarrierSchema = Type.Object(
  {
    airlineAllianceLogo: Type.Optional(ImageSchema),
    airlineLogo: Type.Optional(ImageSchema),
    airlineName: Type.Optional(LocalizedStringSchema),
    carrierIataCode: Type.Optional(
      Type.String({
        description:
          'Two character IATA airline code of the marketing carrier (as opposed to operating carrier). Exactly one of this or `carrierIcaoCode` needs to be provided for `carrier` and `operatingCarrier`. eg: "LX" for Swiss Air',
      }),
    ),
    carrierIcaoCode: Type.Optional(
      Type.String({
        description:
          'Three character ICAO airline code of the marketing carrier (as opposed to operating carrier). Exactly one of this or `carrierIataCode` needs to be provided for `carrier` and `operatingCarrier`. eg: "EZY" for Easy Jet',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightCarrier"`.',
      }),
    ),
  },
  { ref: 'FlightCarrier' },
)

export type FlightCarrier = Static<typeof FlightCarrierSchema>

export const FlightHeaderSchema = Type.Object(
  {
    carrier: Type.Optional(FlightCarrierSchema),
    flightNumber: Type.Optional(
      Type.String({
        description:
          'The flight number without IATA carrier code. This field should contain only digits. This is a required property of `flightHeader`. eg: "123"',
      }),
    ),
    flightNumberDisplayOverride: Type.Optional(
      Type.String({
        description:
          'Override value to use for flight number. The default value used for display purposes is carrier + flight_number. If a different value needs to be shown to passengers, use this field to override the default behavior. eg: "XX1234 / YY576"',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightHeader"`.',
      }),
    ),
    operatingCarrier: Type.Optional(FlightCarrierSchema),
    operatingFlightNumber: Type.Optional(
      Type.String({
        description:
          'The flight number used by the operating carrier without IATA carrier code. This field should contain only digits. eg: "234"',
      }),
    ),
  },
  { ref: 'FlightHeader' },
)

export type FlightHeader = Static<typeof FlightHeaderSchema>

export const FlightClassSchema = Type.Object(
  {
    allowMultipleUsersPerObject: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
      }),
    ),
    boardingAndSeatingPolicy: Type.Optional(BoardingAndSeatingPolicySchema),
    callbackOptions: Type.Optional(CallbackOptionsSchema),
    classTemplateInfo: Type.Optional(ClassTemplateInfoSchema),
    countryCode: Type.Optional(
      Type.String({
        description:
          "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
      }),
    ),
    destination: Type.Optional(AirportInfoSchema),
    enableSmartTap: Type.Optional(
      Type.Boolean({
        description:
          'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
      }),
    ),
    flightHeader: Type.Optional(FlightHeaderSchema),
    flightStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('FLIGHT_STATUS_UNSPECIFIED'),
          Type.Literal('SCHEDULED'),
          Type.Literal('scheduled'),
          Type.Literal('ACTIVE'),
          Type.Literal('active'),
          Type.Literal('LANDED'),
          Type.Literal('landed'),
          Type.Literal('CANCELLED'),
          Type.Literal('cancelled'),
          Type.Literal('REDIRECTED'),
          Type.Literal('redirected'),
          Type.Literal('DIVERTED'),
          Type.Literal('diverted'),
        ],
        {
          description:
            'Status of this flight. If unset, Google will compute status based on data from other sources, such as FlightStats, etc. Note: Google-computed status will not be returned in API responses.',
        },
      ),
    ),
    heroImage: Type.Optional(ImageSchema),
    hexBackgroundColor: Type.Optional(
      Type.String({
        description:
          'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
      }),
    ),
    homepageUri: Type.Optional(UriSchema),
    id: Type.Optional(
      Type.String({
        description:
          "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      }),
    ),
    imageModulesData: Type.Optional(
      Type.Array(ImageModuleDataSchema, {
        description:
          'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      }),
    ),
    infoModuleData: Type.Optional(InfoModuleDataSchema),
    issuerName: Type.Optional(
      Type.String({
        description:
          'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightClass"`.',
      }),
    ),
    languageOverride: Type.Optional(
      Type.String({
        description:
          'If this field is present, boarding passes served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
      }),
    ),
    linksModuleData: Type.Optional(LinksModuleDataSchema),
    localBoardingDateTime: Type.Optional(
      Type.String({
        description:
          'The boarding time as it would be printed on the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
      }),
    ),
    localEstimatedOrActualArrivalDateTime: Type.Optional(
      Type.String({
        description:
          'The estimated time the aircraft plans to reach the destination gate (not the runway) or the actual time it reached the gate. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already arrived at the gate. Google will use it to inform the user that the flight has arrived at the gate. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
      }),
    ),
    localEstimatedOrActualDepartureDateTime: Type.Optional(
      Type.String({
        description:
          'The estimated time the aircraft plans to pull from the gate or the actual time the aircraft already pulled from the gate. Note: This is not the runway time. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already pulled from the gate. Google will use it to inform the user when the flight actually departed. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
      }),
    ),
    localGateClosingDateTime: Type.Optional(
      Type.String({
        description:
          'The gate closing time as it would be printed on the boarding pass. Do not set this field if you do not want to print it in the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
      }),
    ),
    localScheduledArrivalDateTime: Type.Optional(
      Type.String({
        description:
          'The scheduled time the aircraft plans to reach the destination gate (not the runway). Note: This field should not change too close to the flight time. For updates to departure times (delays, etc), please set `localEstimatedOrActualArrivalDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
      }),
    ),
    localScheduledDepartureDateTime: Type.Optional(
      Type.String({
        description:
          'Required. The scheduled date and time when the aircraft is expected to depart the gate (not the runway) Note: This field should not change too close to the departure time. For updates to departure times (delays, etc), please set `localEstimatedOrActualDepartureDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
      }),
    ),
    localizedIssuerName: Type.Optional(LocalizedStringSchema),
    locations: Type.Optional(
      Type.Array(LatLongPointSchema, {
        description: 'Note: This field is currently not supported to trigger geo notifications.',
      }),
    ),
    messages: Type.Optional(
      Type.Array(MessageSchema, {
        description:
          'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      }),
    ),
    multipleDevicesAndHoldersAllowedStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNSPECIFIED'),
          Type.Literal('MULTIPLE_HOLDERS'),
          Type.Literal('multipleHolders'),
          Type.Literal('ONE_USER_ALL_DEVICES'),
          Type.Literal('oneUserAllDevices'),
          Type.Literal('ONE_USER_ONE_DEVICE'),
          Type.Literal('oneUserOneDevice'),
        ],
        {
          description:
            'Identifies whether multiple users and devices will save the same object referencing this class.',
        },
      ),
    ),
    origin: Type.Optional(AirportInfoSchema),
    redemptionIssuers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
      }),
    ),
    review: Type.Optional(ReviewSchema),
    reviewStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('REVIEW_STATUS_UNSPECIFIED'),
          Type.Literal('UNDER_REVIEW'),
          Type.Literal('underReview'),
          Type.Literal('APPROVED'),
          Type.Literal('approved'),
          Type.Literal('REJECTED'),
          Type.Literal('rejected'),
          Type.Literal('DRAFT'),
          Type.Literal('draft'),
        ],
        {
          description:
            'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
        },
      ),
    ),
    securityAnimation: Type.Optional(SecurityAnimationSchema),
    textModulesData: Type.Optional(
      Type.Array(TextModuleDataSchema, {
        description:
          'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Deprecated' })),
    viewUnlockRequirement: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED'),
          Type.Literal('UNLOCK_NOT_REQUIRED'),
          Type.Literal('UNLOCK_REQUIRED_TO_VIEW'),
        ],
        { description: 'View Unlock Requirement options for the boarding pass.' },
      ),
    ),
    wordMark: Type.Optional(ImageSchema),
  },
  { ref: 'FlightClass' },
)

export type FlightClass = Static<typeof FlightClassSchema>

export const FlightClassAddMessageResponseSchema = Type.Object(
  { resource: Type.Optional(FlightClassSchema) },
  { ref: 'FlightClassAddMessageResponse' },
)

export type FlightClassAddMessageResponse = Static<typeof FlightClassAddMessageResponseSchema>

export const FlightClassListResponseSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    resources: Type.Optional(
      Type.Array(FlightClassSchema, {
        description: 'Resources corresponding to the list request.',
      }),
    ),
  },
  { ref: 'FlightClassListResponse' },
)

export type FlightClassListResponse = Static<typeof FlightClassListResponseSchema>

export const FrequentFlyerInfoSchema = Type.Object(
  {
    frequentFlyerNumber: Type.Optional(
      Type.String({
        description:
          'Frequent flyer number. Required for each nested object of kind `walletobjects#frequentFlyerInfo`.',
      }),
    ),
    frequentFlyerProgramName: Type.Optional(LocalizedStringSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#frequentFlyerInfo"`.',
      }),
    ),
  },
  { ref: 'FrequentFlyerInfo' },
)

export type FrequentFlyerInfo = Static<typeof FrequentFlyerInfoSchema>

export const ReservationInfoSchema = Type.Object(
  {
    confirmationCode: Type.Optional(
      Type.String({
        description:
          'Confirmation code needed to check into this flight. This is the number that the passenger would enter into a kiosk at the airport to look up the flight and print a boarding pass.',
      }),
    ),
    eticketNumber: Type.Optional(Type.String({ description: 'E-ticket number.' })),
    frequentFlyerInfo: Type.Optional(FrequentFlyerInfoSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#reservationInfo"`.',
      }),
    ),
  },
  { ref: 'ReservationInfo' },
)

export type ReservationInfo = Static<typeof ReservationInfoSchema>

export const FlightObjectSchema = Type.Object(
  {
    appLinkData: Type.Optional(AppLinkDataSchema),
    barcode: Type.Optional(BarcodeSchema),
    boardingAndSeatingInfo: Type.Optional(BoardingAndSeatingInfoSchema),
    classId: Type.Optional(
      Type.String({
        description:
          'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
      }),
    ),
    classReference: Type.Optional(FlightClassSchema),
    disableExpirationNotification: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for Flights.',
      }),
    ),
    groupingInfo: Type.Optional(GroupingInfoSchema),
    hasLinkedDevice: Type.Optional(
      Type.Boolean({
        description:
          'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
      }),
    ),
    hasUsers: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the object has users. This field is set by the platform.',
      }),
    ),
    heroImage: Type.Optional(ImageSchema),
    hexBackgroundColor: Type.Optional(
      Type.String({
        description:
          'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      }),
    ),
    imageModulesData: Type.Optional(
      Type.Array(ImageModuleDataSchema, {
        description:
          'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      }),
    ),
    infoModuleData: Type.Optional(InfoModuleDataSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightObject"`.',
      }),
    ),
    linksModuleData: Type.Optional(LinksModuleDataSchema),
    locations: Type.Optional(
      Type.Array(LatLongPointSchema, {
        description: 'Note: This field is currently not supported to trigger geo notifications.',
      }),
    ),
    messages: Type.Optional(
      Type.Array(MessageSchema, {
        description:
          'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      }),
    ),
    passConstraints: Type.Optional(PassConstraintsSchema),
    passengerName: Type.Optional(
      Type.String({
        description:
          'Required. Passenger name as it would appear on the boarding pass. eg: "Dave M Gahan" or "Gahan/Dave" or "GAHAN/DAVEM"',
      }),
    ),
    reservationInfo: Type.Optional(ReservationInfoSchema),
    rotatingBarcode: Type.Optional(RotatingBarcodeSchema),
    securityProgramLogo: Type.Optional(ImageSchema),
    smartTapRedemptionValue: Type.Optional(
      Type.String({
        description:
          'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('active'),
          Type.Literal('COMPLETED'),
          Type.Literal('completed'),
          Type.Literal('EXPIRED'),
          Type.Literal('expired'),
          Type.Literal('INACTIVE'),
          Type.Literal('inactive'),
        ],
        {
          description:
            'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
        },
      ),
    ),
    textModulesData: Type.Optional(
      Type.Array(TextModuleDataSchema, {
        description:
          'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      }),
    ),
    validTimeInterval: Type.Optional(TimeIntervalSchema),
    version: Type.Optional(Type.String({ description: 'Deprecated' })),
  },
  { ref: 'FlightObject' },
)

export type FlightObject = Static<typeof FlightObjectSchema>

export const FlightObjectAddMessageResponseSchema = Type.Object(
  { resource: Type.Optional(FlightObjectSchema) },
  { ref: 'FlightObjectAddMessageResponse' },
)

export type FlightObjectAddMessageResponse = Static<typeof FlightObjectAddMessageResponseSchema>

export const FlightObjectListResponseSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    resources: Type.Optional(
      Type.Array(FlightObjectSchema, {
        description: 'Resources corresponding to the list request.',
      }),
    ),
  },
  { ref: 'FlightObjectListResponse' },
)

export type FlightObjectListResponse = Static<typeof FlightObjectListResponseSchema>

export const GenericClassSchema = Type.Object(
  {
    callbackOptions: Type.Optional(CallbackOptionsSchema),
    classTemplateInfo: Type.Optional(ClassTemplateInfoSchema),
    enableSmartTap: Type.Optional(
      Type.Boolean({
        description:
          'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Required. The unique identifier for the class. This ID must be unique across all from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
      }),
    ),
    imageModulesData: Type.Optional(
      Type.Array(ImageModuleDataSchema, {
        description:
          'Image module data. If `imageModulesData` is also defined on the object, both will be displayed. Only one of the image from class and one from object level will be rendered when both set.',
      }),
    ),
    linksModuleData: Type.Optional(LinksModuleDataSchema),
    multipleDevicesAndHoldersAllowedStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNSPECIFIED'),
          Type.Literal('MULTIPLE_HOLDERS'),
          Type.Literal('multipleHolders'),
          Type.Literal('ONE_USER_ALL_DEVICES'),
          Type.Literal('oneUserAllDevices'),
          Type.Literal('ONE_USER_ONE_DEVICE'),
          Type.Literal('oneUserOneDevice'),
        ],
        {
          description:
            'Identifies whether multiple users and devices will save the same object referencing this class.',
        },
      ),
    ),
    redemptionIssuers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
      }),
    ),
    securityAnimation: Type.Optional(SecurityAnimationSchema),
    textModulesData: Type.Optional(
      Type.Array(TextModuleDataSchema, {
        description:
          'Text module data. If `textModulesData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
      }),
    ),
    viewUnlockRequirement: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED'),
          Type.Literal('UNLOCK_NOT_REQUIRED'),
          Type.Literal('UNLOCK_REQUIRED_TO_VIEW'),
        ],
        { description: 'View Unlock Requirement options for the generic pass.' },
      ),
    ),
  },
  { ref: 'GenericClass', description: 'Generic Class' },
)

export type GenericClass = Static<typeof GenericClassSchema>

export const GenericClassListResponseSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    resources: Type.Optional(
      Type.Array(GenericClassSchema, {
        description: 'Resources corresponding to the list request.',
      }),
    ),
  },
  {
    ref: 'GenericClassListResponse',
    description:
      'List response which contains the list of all generic classes for a given issuer ID.',
  },
)

export type GenericClassListResponse = Static<typeof GenericClassListResponseSchema>

export const UpcomingNotificationSchema = Type.Object(
  {
    enableNotification: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the object needs to have upcoming notification enabled.',
      }),
    ),
  },
  {
    ref: 'UpcomingNotification',
    description:
      'Indicates that the issuer would like GooglePay send an upcoming card validity notification 1 day before card becomes valid/usable.',
  },
)

export type UpcomingNotification = Static<typeof UpcomingNotificationSchema>

export const NotificationsSchema = Type.Object(
  {
    expiryNotification: Type.Optional(ExpiryNotificationSchema),
    upcomingNotification: Type.Optional(UpcomingNotificationSchema),
  },
  {
    ref: 'Notifications',
    description:
      'Indicates if the object needs to have notification enabled. We support only one of ExpiryNotification/UpcomingNotification. `expiryNotification` takes precedence over `upcomingNotification`. In other words if `expiryNotification` is set, we ignore the `upcomingNotification` field.',
  },
)

export type Notifications = Static<typeof NotificationsSchema>

export const GenericObjectSchema = Type.Object(
  {
    appLinkData: Type.Optional(AppLinkDataSchema),
    barcode: Type.Optional(BarcodeSchema),
    cardTitle: Type.Optional(LocalizedStringSchema),
    classId: Type.Optional(
      Type.String({
        description:
          'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you.',
      }),
    ),
    genericType: Type.Optional(
      Type.Literal('GENERIC_TYPE_UNSPECIFIED', {
        description: 'Specify which `GenericType` the card belongs to. Deprecated.',
      }),
    ),
    groupingInfo: Type.Optional(GroupingInfoSchema),
    hasUsers: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the object has users. This field is set by the platform.',
      }),
    ),
    header: Type.Optional(LocalizedStringSchema),
    heroImage: Type.Optional(ImageSchema),
    hexBackgroundColor: Type.Optional(
      Type.String({
        description:
          'The background color for the card. If not set, the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used and if logo is not set, a color would be chosen by Google.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
      }),
    ),
    imageModulesData: Type.Optional(
      Type.Array(ImageModuleDataSchema, {
        description:
          'Image module data. Only one of the image from class and one from object level will be rendered when both set.',
      }),
    ),
    linksModuleData: Type.Optional(LinksModuleDataSchema),
    logo: Type.Optional(ImageSchema),
    notifications: Type.Optional(NotificationsSchema),
    passConstraints: Type.Optional(PassConstraintsSchema),
    rotatingBarcode: Type.Optional(RotatingBarcodeSchema),
    smartTapRedemptionValue: Type.Optional(
      Type.String({
        description:
          'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('active'),
          Type.Literal('COMPLETED'),
          Type.Literal('completed'),
          Type.Literal('EXPIRED'),
          Type.Literal('expired'),
          Type.Literal('INACTIVE'),
          Type.Literal('inactive'),
        ],
        {
          description:
            'The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section. If this is not provided, the object would be considered `ACTIVE`.',
        },
      ),
    ),
    subheader: Type.Optional(LocalizedStringSchema),
    textModulesData: Type.Optional(
      Type.Array(TextModuleDataSchema, {
        description:
          'Text module data. If `textModulesData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
      }),
    ),
    validTimeInterval: Type.Optional(TimeIntervalSchema),
  },
  { ref: 'GenericObject', description: 'Generic Object Next ID: 119' },
)

export type GenericObject = Static<typeof GenericObjectSchema>

export const GenericObjectListResponseSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    resources: Type.Optional(
      Type.Array(GenericObjectSchema, {
        description: 'Resources corresponding to the list request.',
      }),
    ),
  },
  {
    ref: 'GenericObjectListResponse',
    description:
      'List response which contains the list of all generic objects for a given issuer ID.',
  },
)

export type GenericObjectListResponse = Static<typeof GenericObjectListResponseSchema>

export const GiftCardClassSchema = Type.Object(
  {
    allowBarcodeRedemption: Type.Optional(
      Type.Boolean({
        description:
          'Determines whether the merchant supports gift card redemption using barcode. If true, app displays a barcode for the gift card on the Gift card details screen. If false, a barcode is not displayed.',
      }),
    ),
    allowMultipleUsersPerObject: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
      }),
    ),
    callbackOptions: Type.Optional(CallbackOptionsSchema),
    cardNumberLabel: Type.Optional(
      Type.String({
        description: 'The label to display for the card number, such as "Card Number".',
      }),
    ),
    classTemplateInfo: Type.Optional(ClassTemplateInfoSchema),
    countryCode: Type.Optional(
      Type.String({
        description:
          "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
      }),
    ),
    enableSmartTap: Type.Optional(
      Type.Boolean({
        description:
          'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
      }),
    ),
    eventNumberLabel: Type.Optional(
      Type.String({
        description: 'The label to display for event number, such as "Target Event #".',
      }),
    ),
    heroImage: Type.Optional(ImageSchema),
    hexBackgroundColor: Type.Optional(
      Type.String({
        description:
          'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
      }),
    ),
    homepageUri: Type.Optional(UriSchema),
    id: Type.Optional(
      Type.String({
        description:
          "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      }),
    ),
    imageModulesData: Type.Optional(
      Type.Array(ImageModuleDataSchema, {
        description:
          'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      }),
    ),
    infoModuleData: Type.Optional(InfoModuleDataSchema),
    issuerName: Type.Optional(
      Type.String({
        description:
          'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardClass"`.',
      }),
    ),
    linksModuleData: Type.Optional(LinksModuleDataSchema),
    localizedCardNumberLabel: Type.Optional(LocalizedStringSchema),
    localizedEventNumberLabel: Type.Optional(LocalizedStringSchema),
    localizedIssuerName: Type.Optional(LocalizedStringSchema),
    localizedMerchantName: Type.Optional(LocalizedStringSchema),
    localizedPinLabel: Type.Optional(LocalizedStringSchema),
    locations: Type.Optional(
      Type.Array(LatLongPointSchema, {
        description: 'Note: This field is currently not supported to trigger geo notifications.',
      }),
    ),
    merchantName: Type.Optional(
      Type.String({
        description:
          'Merchant name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
      }),
    ),
    messages: Type.Optional(
      Type.Array(MessageSchema, {
        description:
          'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      }),
    ),
    multipleDevicesAndHoldersAllowedStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNSPECIFIED'),
          Type.Literal('MULTIPLE_HOLDERS'),
          Type.Literal('multipleHolders'),
          Type.Literal('ONE_USER_ALL_DEVICES'),
          Type.Literal('oneUserAllDevices'),
          Type.Literal('ONE_USER_ONE_DEVICE'),
          Type.Literal('oneUserOneDevice'),
        ],
        {
          description:
            'Identifies whether multiple users and devices will save the same object referencing this class.',
        },
      ),
    ),
    pinLabel: Type.Optional(
      Type.String({ description: 'The label to display for the PIN, such as "4-digit PIN".' }),
    ),
    programLogo: Type.Optional(ImageSchema),
    redemptionIssuers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
      }),
    ),
    review: Type.Optional(ReviewSchema),
    reviewStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('REVIEW_STATUS_UNSPECIFIED'),
          Type.Literal('UNDER_REVIEW'),
          Type.Literal('underReview'),
          Type.Literal('APPROVED'),
          Type.Literal('approved'),
          Type.Literal('REJECTED'),
          Type.Literal('rejected'),
          Type.Literal('DRAFT'),
          Type.Literal('draft'),
        ],
        {
          description:
            'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
        },
      ),
    ),
    securityAnimation: Type.Optional(SecurityAnimationSchema),
    textModulesData: Type.Optional(
      Type.Array(TextModuleDataSchema, {
        description:
          'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Deprecated' })),
    viewUnlockRequirement: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED'),
          Type.Literal('UNLOCK_NOT_REQUIRED'),
          Type.Literal('UNLOCK_REQUIRED_TO_VIEW'),
        ],
        { description: 'View Unlock Requirement options for the gift card.' },
      ),
    ),
    wordMark: Type.Optional(ImageSchema),
  },
  { ref: 'GiftCardClass' },
)

export type GiftCardClass = Static<typeof GiftCardClassSchema>

export const GiftCardClassAddMessageResponseSchema = Type.Object(
  { resource: Type.Optional(GiftCardClassSchema) },
  { ref: 'GiftCardClassAddMessageResponse' },
)

export type GiftCardClassAddMessageResponse = Static<typeof GiftCardClassAddMessageResponseSchema>

export const GiftCardClassListResponseSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    resources: Type.Optional(
      Type.Array(GiftCardClassSchema, {
        description: 'Resources corresponding to the list request.',
      }),
    ),
  },
  { ref: 'GiftCardClassListResponse' },
)

export type GiftCardClassListResponse = Static<typeof GiftCardClassListResponseSchema>

export const GiftCardObjectSchema = Type.Object(
  {
    appLinkData: Type.Optional(AppLinkDataSchema),
    balance: Type.Optional(MoneySchema),
    balanceUpdateTime: Type.Optional(DateTimeSchema),
    barcode: Type.Optional(BarcodeSchema),
    cardNumber: Type.Optional(Type.String({ description: "Required. The card's number." })),
    classId: Type.Optional(
      Type.String({
        description:
          'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
      }),
    ),
    classReference: Type.Optional(GiftCardClassSchema),
    disableExpirationNotification: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
      }),
    ),
    eventNumber: Type.Optional(
      Type.String({
        description: "The card's event number, an optional field used by some gift cards.",
      }),
    ),
    groupingInfo: Type.Optional(GroupingInfoSchema),
    hasLinkedDevice: Type.Optional(
      Type.Boolean({
        description:
          'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
      }),
    ),
    hasUsers: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the object has users. This field is set by the platform.',
      }),
    ),
    heroImage: Type.Optional(ImageSchema),
    id: Type.Optional(
      Type.String({
        description:
          "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      }),
    ),
    imageModulesData: Type.Optional(
      Type.Array(ImageModuleDataSchema, {
        description:
          'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      }),
    ),
    infoModuleData: Type.Optional(InfoModuleDataSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardObject"`.',
      }),
    ),
    linksModuleData: Type.Optional(LinksModuleDataSchema),
    locations: Type.Optional(
      Type.Array(LatLongPointSchema, {
        description: 'Note: This field is currently not supported to trigger geo notifications.',
      }),
    ),
    messages: Type.Optional(
      Type.Array(MessageSchema, {
        description:
          'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      }),
    ),
    passConstraints: Type.Optional(PassConstraintsSchema),
    pin: Type.Optional(Type.String({ description: "The card's PIN." })),
    rotatingBarcode: Type.Optional(RotatingBarcodeSchema),
    smartTapRedemptionValue: Type.Optional(
      Type.String({
        description:
          'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('active'),
          Type.Literal('COMPLETED'),
          Type.Literal('completed'),
          Type.Literal('EXPIRED'),
          Type.Literal('expired'),
          Type.Literal('INACTIVE'),
          Type.Literal('inactive'),
        ],
        {
          description:
            'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
        },
      ),
    ),
    textModulesData: Type.Optional(
      Type.Array(TextModuleDataSchema, {
        description:
          'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      }),
    ),
    validTimeInterval: Type.Optional(TimeIntervalSchema),
    version: Type.Optional(Type.String({ description: 'Deprecated' })),
  },
  { ref: 'GiftCardObject' },
)

export type GiftCardObject = Static<typeof GiftCardObjectSchema>

export const GiftCardObjectAddMessageResponseSchema = Type.Object(
  { resource: Type.Optional(GiftCardObjectSchema) },
  { ref: 'GiftCardObjectAddMessageResponse' },
)

export type GiftCardObjectAddMessageResponse = Static<typeof GiftCardObjectAddMessageResponseSchema>

export const GiftCardObjectListResponseSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    resources: Type.Optional(
      Type.Array(GiftCardObjectSchema, {
        description: 'Resources corresponding to the list request.',
      }),
    ),
  },
  { ref: 'GiftCardObjectListResponse' },
)

export type GiftCardObjectListResponse = Static<typeof GiftCardObjectListResponseSchema>

export const IssuerContactInfoSchema = Type.Object(
  {
    alertsEmails: Type.Optional(
      Type.Array(Type.String(), { description: 'Email addresses which will receive alerts.' }),
    ),
    email: Type.Optional(Type.String({ description: 'The primary contact email address.' })),
    name: Type.Optional(Type.String({ description: 'The primary contact name.' })),
    phone: Type.Optional(Type.String({ description: 'The primary contact phone number.' })),
  },
  { ref: 'IssuerContactInfo' },
)

export type IssuerContactInfo = Static<typeof IssuerContactInfoSchema>

export const SmartTapMerchantDataSchema = Type.Object(
  {
    authenticationKeys: Type.Optional(
      Type.Array(AuthenticationKeySchema, {
        description:
          'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
      }),
    ),
    smartTapMerchantId: Type.Optional(
      Type.String({
        description:
          'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
      }),
    ),
  },
  { ref: 'SmartTapMerchantData' },
)

export type SmartTapMerchantData = Static<typeof SmartTapMerchantDataSchema>

export const IssuerSchema = Type.Object(
  {
    contactInfo: Type.Optional(IssuerContactInfoSchema),
    homepageUrl: Type.Optional(Type.String({ description: "URL for the issuer's home page." })),
    issuerId: Type.Optional(
      Type.String({
        description:
          'The unique identifier for an issuer account. This is automatically generated when the issuer is inserted.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The account name of the issuer.' })),
    smartTapMerchantData: Type.Optional(SmartTapMerchantDataSchema),
  },
  { ref: 'Issuer' },
)

export type Issuer = Static<typeof IssuerSchema>

export const IssuerListResponseSchema = Type.Object(
  {
    resources: Type.Optional(
      Type.Array(IssuerSchema, { description: 'Resources corresponding to the list request.' }),
    ),
  },
  { ref: 'IssuerListResponse' },
)

export type IssuerListResponse = Static<typeof IssuerListResponseSchema>

export const SignUpInfoSchema = Type.Object(
  {
    classId: Type.Optional(
      Type.String({ description: 'ID of the class the user can sign up for.' }),
    ),
  },
  { ref: 'SignUpInfo' },
)

export type SignUpInfo = Static<typeof SignUpInfoSchema>

export const IssuerToUserInfoSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union([
        Type.Literal('ACTION_UNSPECIFIED'),
        Type.Literal('S2AP'),
        Type.Literal('s2ap'),
        Type.Literal('SIGN_UP'),
        Type.Literal('signUp'),
      ]),
    ),
    signUpInfo: Type.Optional(SignUpInfoSchema),
    url: Type.Optional(Type.String({ description: 'Currently not used, consider deprecating.' })),
    value: Type.Optional(Type.String({ description: 'JSON web token for action S2AP.' })),
  },
  { ref: 'IssuerToUserInfo' },
)

export type IssuerToUserInfo = Static<typeof IssuerToUserInfoSchema>

export const LoyaltyClassSchema = Type.Object(
  {
    accountIdLabel: Type.Optional(
      Type.String({
        description:
          'The account ID label, such as "Member ID." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
      }),
    ),
    accountNameLabel: Type.Optional(
      Type.String({
        description:
          'The account name label, such as "Member Name." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
      }),
    ),
    allowMultipleUsersPerObject: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
      }),
    ),
    callbackOptions: Type.Optional(CallbackOptionsSchema),
    classTemplateInfo: Type.Optional(ClassTemplateInfoSchema),
    countryCode: Type.Optional(
      Type.String({
        description:
          "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
      }),
    ),
    discoverableProgram: Type.Optional(DiscoverableProgramSchema),
    enableSmartTap: Type.Optional(
      Type.Boolean({
        description:
          'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and one of object level `smartTapRedemptionLevel`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
      }),
    ),
    heroImage: Type.Optional(ImageSchema),
    hexBackgroundColor: Type.Optional(
      Type.String({
        description:
          'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
      }),
    ),
    homepageUri: Type.Optional(UriSchema),
    id: Type.Optional(
      Type.String({
        description:
          "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      }),
    ),
    imageModulesData: Type.Optional(
      Type.Array(ImageModuleDataSchema, {
        description:
          'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      }),
    ),
    infoModuleData: Type.Optional(InfoModuleDataSchema),
    issuerName: Type.Optional(
      Type.String({
        description:
          'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyClass"`.',
      }),
    ),
    linksModuleData: Type.Optional(LinksModuleDataSchema),
    localizedAccountIdLabel: Type.Optional(LocalizedStringSchema),
    localizedAccountNameLabel: Type.Optional(LocalizedStringSchema),
    localizedIssuerName: Type.Optional(LocalizedStringSchema),
    localizedProgramName: Type.Optional(LocalizedStringSchema),
    localizedRewardsTier: Type.Optional(LocalizedStringSchema),
    localizedRewardsTierLabel: Type.Optional(LocalizedStringSchema),
    localizedSecondaryRewardsTier: Type.Optional(LocalizedStringSchema),
    localizedSecondaryRewardsTierLabel: Type.Optional(LocalizedStringSchema),
    locations: Type.Optional(
      Type.Array(LatLongPointSchema, {
        description: 'Note: This field is currently not supported to trigger geo notifications.',
      }),
    ),
    messages: Type.Optional(
      Type.Array(MessageSchema, {
        description:
          'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      }),
    ),
    multipleDevicesAndHoldersAllowedStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNSPECIFIED'),
          Type.Literal('MULTIPLE_HOLDERS'),
          Type.Literal('multipleHolders'),
          Type.Literal('ONE_USER_ALL_DEVICES'),
          Type.Literal('oneUserAllDevices'),
          Type.Literal('ONE_USER_ONE_DEVICE'),
          Type.Literal('oneUserOneDevice'),
        ],
        {
          description:
            'Identifies whether multiple users and devices will save the same object referencing this class.',
        },
      ),
    ),
    programLogo: Type.Optional(ImageSchema),
    programName: Type.Optional(
      Type.String({
        description:
          'Required. The program name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
      }),
    ),
    redemptionIssuers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and one of object level `smartTapRedemptionValue`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
      }),
    ),
    review: Type.Optional(ReviewSchema),
    reviewStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('REVIEW_STATUS_UNSPECIFIED'),
          Type.Literal('UNDER_REVIEW'),
          Type.Literal('underReview'),
          Type.Literal('APPROVED'),
          Type.Literal('approved'),
          Type.Literal('REJECTED'),
          Type.Literal('rejected'),
          Type.Literal('DRAFT'),
          Type.Literal('draft'),
        ],
        {
          description:
            'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
        },
      ),
    ),
    rewardsTier: Type.Optional(
      Type.String({
        description:
          'The rewards tier, such as "Gold" or "Platinum." Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
      }),
    ),
    rewardsTierLabel: Type.Optional(
      Type.String({
        description:
          'The rewards tier label, such as "Rewards Tier." Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
      }),
    ),
    secondaryRewardsTier: Type.Optional(
      Type.String({ description: 'The secondary rewards tier, such as "Gold" or "Platinum."' }),
    ),
    secondaryRewardsTierLabel: Type.Optional(
      Type.String({ description: 'The secondary rewards tier label, such as "Rewards Tier."' }),
    ),
    securityAnimation: Type.Optional(SecurityAnimationSchema),
    textModulesData: Type.Optional(
      Type.Array(TextModuleDataSchema, {
        description:
          'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      }),
    ),
    version: Type.Optional(Type.String({ description: 'Deprecated' })),
    viewUnlockRequirement: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED'),
          Type.Literal('UNLOCK_NOT_REQUIRED'),
          Type.Literal('UNLOCK_REQUIRED_TO_VIEW'),
        ],
        { description: 'View Unlock Requirement options for the loyalty card.' },
      ),
    ),
    wordMark: Type.Optional(ImageSchema),
  },
  { ref: 'LoyaltyClass' },
)

export type LoyaltyClass = Static<typeof LoyaltyClassSchema>

export const LoyaltyPointsBalanceSchema = Type.Object(
  {
    double: Type.Optional(
      Type.Number({
        description:
          'The double form of a balance. Only one of these subtypes (string, int, double, money) should be populated.',
      }),
    ),
    int: Type.Optional(
      Type.Integer({
        description:
          'The integer form of a balance. Only one of these subtypes (string, int, double, money) should be populated.',
      }),
    ),
    money: Type.Optional(MoneySchema),
    string: Type.Optional(
      Type.String({
        description:
          'The string form of a balance. Only one of these subtypes (string, int, double, money) should be populated.',
      }),
    ),
  },
  { ref: 'LoyaltyPointsBalance' },
)

export type LoyaltyPointsBalance = Static<typeof LoyaltyPointsBalanceSchema>

export const LoyaltyPointsSchema = Type.Object(
  {
    balance: Type.Optional(LoyaltyPointsBalanceSchema),
    label: Type.Optional(
      Type.String({
        description:
          'The loyalty points label, such as "Points". Recommended maximum length is 9 characters.',
      }),
    ),
    localizedLabel: Type.Optional(LocalizedStringSchema),
  },
  { ref: 'LoyaltyPoints' },
)

export type LoyaltyPoints = Static<typeof LoyaltyPointsSchema>

export const LoyaltyObjectSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({
        description: 'The loyalty account identifier. Recommended maximum length is 20 characters.',
      }),
    ),
    accountName: Type.Optional(
      Type.String({
        description:
          'The loyalty account holder name, such as "John Smith." Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
      }),
    ),
    appLinkData: Type.Optional(AppLinkDataSchema),
    barcode: Type.Optional(BarcodeSchema),
    classId: Type.Optional(
      Type.String({
        description:
          'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
      }),
    ),
    classReference: Type.Optional(LoyaltyClassSchema),
    disableExpirationNotification: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
      }),
    ),
    groupingInfo: Type.Optional(GroupingInfoSchema),
    hasLinkedDevice: Type.Optional(
      Type.Boolean({
        description:
          'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
      }),
    ),
    hasUsers: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the object has users. This field is set by the platform.',
      }),
    ),
    heroImage: Type.Optional(ImageSchema),
    id: Type.Optional(
      Type.String({
        description:
          "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      }),
    ),
    imageModulesData: Type.Optional(
      Type.Array(ImageModuleDataSchema, {
        description:
          'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      }),
    ),
    infoModuleData: Type.Optional(InfoModuleDataSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyObject"`.',
      }),
    ),
    linkedOfferIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of offer objects linked to this loyalty card. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
      }),
    ),
    linksModuleData: Type.Optional(LinksModuleDataSchema),
    locations: Type.Optional(
      Type.Array(LatLongPointSchema, {
        description: 'Note: This field is currently not supported to trigger geo notifications.',
      }),
    ),
    loyaltyPoints: Type.Optional(LoyaltyPointsSchema),
    messages: Type.Optional(
      Type.Array(MessageSchema, {
        description:
          'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      }),
    ),
    passConstraints: Type.Optional(PassConstraintsSchema),
    rotatingBarcode: Type.Optional(RotatingBarcodeSchema),
    secondaryLoyaltyPoints: Type.Optional(LoyaltyPointsSchema),
    smartTapRedemptionValue: Type.Optional(
      Type.String({
        description:
          'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported. If this value is not set but the class level fields `enableSmartTap` and `redemptionIssuers` are set up correctly, the `barcode.value` or the `accountId` fields are used as fallback if present.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('active'),
          Type.Literal('COMPLETED'),
          Type.Literal('completed'),
          Type.Literal('EXPIRED'),
          Type.Literal('expired'),
          Type.Literal('INACTIVE'),
          Type.Literal('inactive'),
        ],
        {
          description:
            'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
        },
      ),
    ),
    textModulesData: Type.Optional(
      Type.Array(TextModuleDataSchema, {
        description:
          'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      }),
    ),
    validTimeInterval: Type.Optional(TimeIntervalSchema),
    version: Type.Optional(Type.String({ description: 'Deprecated' })),
  },
  { ref: 'LoyaltyObject' },
)

export type LoyaltyObject = Static<typeof LoyaltyObjectSchema>

export const OfferClassSchema = Type.Object(
  {
    allowMultipleUsersPerObject: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
      }),
    ),
    callbackOptions: Type.Optional(CallbackOptionsSchema),
    classTemplateInfo: Type.Optional(ClassTemplateInfoSchema),
    countryCode: Type.Optional(
      Type.String({
        description:
          "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
      }),
    ),
    details: Type.Optional(Type.String({ description: 'The details of the offer.' })),
    enableSmartTap: Type.Optional(
      Type.Boolean({
        description:
          'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
      }),
    ),
    finePrint: Type.Optional(
      Type.String({
        description:
          'The fine print or terms of the offer, such as "20% off any t-shirt at Adam\'s Apparel."',
      }),
    ),
    helpUri: Type.Optional(UriSchema),
    heroImage: Type.Optional(ImageSchema),
    hexBackgroundColor: Type.Optional(
      Type.String({
        description:
          'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
      }),
    ),
    homepageUri: Type.Optional(UriSchema),
    id: Type.Optional(
      Type.String({
        description:
          "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      }),
    ),
    imageModulesData: Type.Optional(
      Type.Array(ImageModuleDataSchema, {
        description:
          'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      }),
    ),
    infoModuleData: Type.Optional(InfoModuleDataSchema),
    issuerName: Type.Optional(
      Type.String({
        description:
          'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerClass"`.',
      }),
    ),
    linksModuleData: Type.Optional(LinksModuleDataSchema),
    localizedDetails: Type.Optional(LocalizedStringSchema),
    localizedFinePrint: Type.Optional(LocalizedStringSchema),
    localizedIssuerName: Type.Optional(LocalizedStringSchema),
    localizedProvider: Type.Optional(LocalizedStringSchema),
    localizedShortTitle: Type.Optional(LocalizedStringSchema),
    localizedTitle: Type.Optional(LocalizedStringSchema),
    locations: Type.Optional(
      Type.Array(LatLongPointSchema, {
        description: 'Note: This field is currently not supported to trigger geo notifications.',
      }),
    ),
    messages: Type.Optional(
      Type.Array(MessageSchema, {
        description:
          'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      }),
    ),
    multipleDevicesAndHoldersAllowedStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNSPECIFIED'),
          Type.Literal('MULTIPLE_HOLDERS'),
          Type.Literal('multipleHolders'),
          Type.Literal('ONE_USER_ALL_DEVICES'),
          Type.Literal('oneUserAllDevices'),
          Type.Literal('ONE_USER_ONE_DEVICE'),
          Type.Literal('oneUserOneDevice'),
        ],
        {
          description:
            'Identifies whether multiple users and devices will save the same object referencing this class.',
        },
      ),
    ),
    provider: Type.Optional(
      Type.String({
        description:
          'Required. The offer provider (either the aggregator name or merchant name). Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
      }),
    ),
    redemptionChannel: Type.Optional(
      Type.Union(
        [
          Type.Literal('REDEMPTION_CHANNEL_UNSPECIFIED'),
          Type.Literal('INSTORE'),
          Type.Literal('instore'),
          Type.Literal('ONLINE'),
          Type.Literal('online'),
          Type.Literal('BOTH'),
          Type.Literal('both'),
          Type.Literal('TEMPORARY_PRICE_REDUCTION'),
          Type.Literal('temporaryPriceReduction'),
        ],
        { description: 'Required. The redemption channels applicable to this offer.' },
      ),
    ),
    redemptionIssuers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
      }),
    ),
    review: Type.Optional(ReviewSchema),
    reviewStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('REVIEW_STATUS_UNSPECIFIED'),
          Type.Literal('UNDER_REVIEW'),
          Type.Literal('underReview'),
          Type.Literal('APPROVED'),
          Type.Literal('approved'),
          Type.Literal('REJECTED'),
          Type.Literal('rejected'),
          Type.Literal('DRAFT'),
          Type.Literal('draft'),
        ],
        {
          description:
            'Required. The status of the class. This field can be set to `draft` or The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
        },
      ),
    ),
    securityAnimation: Type.Optional(SecurityAnimationSchema),
    shortTitle: Type.Optional(
      Type.String({
        description:
          'A shortened version of the title of the offer, such as "20% off," shown to users as a quick reference to the offer contents. Recommended maximum length is 20 characters.',
      }),
    ),
    textModulesData: Type.Optional(
      Type.Array(TextModuleDataSchema, {
        description:
          'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Required. The title of the offer, such as "20% off any t-shirt." Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
      }),
    ),
    titleImage: Type.Optional(ImageSchema),
    version: Type.Optional(Type.String({ description: 'Deprecated' })),
    viewUnlockRequirement: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED'),
          Type.Literal('UNLOCK_NOT_REQUIRED'),
          Type.Literal('UNLOCK_REQUIRED_TO_VIEW'),
        ],
        { description: 'View Unlock Requirement options for the offer.' },
      ),
    ),
    wordMark: Type.Optional(ImageSchema),
  },
  { ref: 'OfferClass' },
)

export type OfferClass = Static<typeof OfferClassSchema>

export const OfferObjectSchema = Type.Object(
  {
    appLinkData: Type.Optional(AppLinkDataSchema),
    barcode: Type.Optional(BarcodeSchema),
    classId: Type.Optional(
      Type.String({
        description:
          'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
      }),
    ),
    classReference: Type.Optional(OfferClassSchema),
    disableExpirationNotification: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
      }),
    ),
    groupingInfo: Type.Optional(GroupingInfoSchema),
    hasLinkedDevice: Type.Optional(
      Type.Boolean({
        description:
          'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
      }),
    ),
    hasUsers: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the object has users. This field is set by the platform.',
      }),
    ),
    heroImage: Type.Optional(ImageSchema),
    id: Type.Optional(
      Type.String({
        description:
          "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      }),
    ),
    imageModulesData: Type.Optional(
      Type.Array(ImageModuleDataSchema, {
        description:
          'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      }),
    ),
    infoModuleData: Type.Optional(InfoModuleDataSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerObject"`.',
      }),
    ),
    linksModuleData: Type.Optional(LinksModuleDataSchema),
    locations: Type.Optional(
      Type.Array(LatLongPointSchema, {
        description: 'Note: This field is currently not supported to trigger geo notifications.',
      }),
    ),
    messages: Type.Optional(
      Type.Array(MessageSchema, {
        description:
          'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      }),
    ),
    passConstraints: Type.Optional(PassConstraintsSchema),
    rotatingBarcode: Type.Optional(RotatingBarcodeSchema),
    smartTapRedemptionValue: Type.Optional(
      Type.String({
        description:
          'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('active'),
          Type.Literal('COMPLETED'),
          Type.Literal('completed'),
          Type.Literal('EXPIRED'),
          Type.Literal('expired'),
          Type.Literal('INACTIVE'),
          Type.Literal('inactive'),
        ],
        {
          description:
            'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
        },
      ),
    ),
    textModulesData: Type.Optional(
      Type.Array(TextModuleDataSchema, {
        description:
          'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      }),
    ),
    validTimeInterval: Type.Optional(TimeIntervalSchema),
    version: Type.Optional(Type.String({ description: 'Deprecated' })),
  },
  { ref: 'OfferObject' },
)

export type OfferObject = Static<typeof OfferObjectSchema>

export const TransitClassSchema = Type.Object(
  {
    activationOptions: Type.Optional(ActivationOptionsSchema),
    allowMultipleUsersPerObject: Type.Optional(
      Type.Boolean({
        description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.',
      }),
    ),
    callbackOptions: Type.Optional(CallbackOptionsSchema),
    classTemplateInfo: Type.Optional(ClassTemplateInfoSchema),
    countryCode: Type.Optional(
      Type.String({
        description:
          "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
      }),
    ),
    customCarriageLabel: Type.Optional(LocalizedStringSchema),
    customCoachLabel: Type.Optional(LocalizedStringSchema),
    customConcessionCategoryLabel: Type.Optional(LocalizedStringSchema),
    customConfirmationCodeLabel: Type.Optional(LocalizedStringSchema),
    customDiscountMessageLabel: Type.Optional(LocalizedStringSchema),
    customFareClassLabel: Type.Optional(LocalizedStringSchema),
    customFareNameLabel: Type.Optional(LocalizedStringSchema),
    customOtherRestrictionsLabel: Type.Optional(LocalizedStringSchema),
    customPlatformLabel: Type.Optional(LocalizedStringSchema),
    customPurchaseFaceValueLabel: Type.Optional(LocalizedStringSchema),
    customPurchasePriceLabel: Type.Optional(LocalizedStringSchema),
    customPurchaseReceiptNumberLabel: Type.Optional(LocalizedStringSchema),
    customRouteRestrictionsDetailsLabel: Type.Optional(LocalizedStringSchema),
    customRouteRestrictionsLabel: Type.Optional(LocalizedStringSchema),
    customSeatLabel: Type.Optional(LocalizedStringSchema),
    customTicketNumberLabel: Type.Optional(LocalizedStringSchema),
    customTimeRestrictionsLabel: Type.Optional(LocalizedStringSchema),
    customTransitTerminusNameLabel: Type.Optional(LocalizedStringSchema),
    customZoneLabel: Type.Optional(LocalizedStringSchema),
    enableSingleLegItinerary: Type.Optional(
      Type.Boolean({
        description:
          'Controls the display of the single-leg itinerary for this class. By default, an itinerary will only display for multi-leg trips.',
      }),
    ),
    enableSmartTap: Type.Optional(
      Type.Boolean({
        description:
          'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
      }),
    ),
    heroImage: Type.Optional(ImageSchema),
    hexBackgroundColor: Type.Optional(
      Type.String({
        description:
          'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
      }),
    ),
    homepageUri: Type.Optional(UriSchema),
    id: Type.Optional(
      Type.String({
        description:
          "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      }),
    ),
    imageModulesData: Type.Optional(
      Type.Array(ImageModuleDataSchema, {
        description:
          'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      }),
    ),
    infoModuleData: Type.Optional(InfoModuleDataSchema),
    issuerName: Type.Optional(
      Type.String({
        description:
          'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
      }),
    ),
    languageOverride: Type.Optional(
      Type.String({
        description:
          'If this field is present, transit tickets served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
      }),
    ),
    linksModuleData: Type.Optional(LinksModuleDataSchema),
    localizedIssuerName: Type.Optional(LocalizedStringSchema),
    locations: Type.Optional(
      Type.Array(LatLongPointSchema, {
        description: 'Note: This field is currently not supported to trigger geo notifications.',
      }),
    ),
    logo: Type.Optional(ImageSchema),
    messages: Type.Optional(
      Type.Array(MessageSchema, {
        description:
          'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      }),
    ),
    multipleDevicesAndHoldersAllowedStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_UNSPECIFIED'),
          Type.Literal('MULTIPLE_HOLDERS'),
          Type.Literal('multipleHolders'),
          Type.Literal('ONE_USER_ALL_DEVICES'),
          Type.Literal('oneUserAllDevices'),
          Type.Literal('ONE_USER_ONE_DEVICE'),
          Type.Literal('oneUserOneDevice'),
        ],
        {
          description:
            'Identifies whether multiple users and devices will save the same object referencing this class.',
        },
      ),
    ),
    redemptionIssuers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
      }),
    ),
    review: Type.Optional(ReviewSchema),
    reviewStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('REVIEW_STATUS_UNSPECIFIED'),
          Type.Literal('UNDER_REVIEW'),
          Type.Literal('underReview'),
          Type.Literal('APPROVED'),
          Type.Literal('approved'),
          Type.Literal('REJECTED'),
          Type.Literal('rejected'),
          Type.Literal('DRAFT'),
          Type.Literal('draft'),
        ],
        {
          description:
            'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
        },
      ),
    ),
    securityAnimation: Type.Optional(SecurityAnimationSchema),
    textModulesData: Type.Optional(
      Type.Array(TextModuleDataSchema, {
        description:
          'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      }),
    ),
    transitOperatorName: Type.Optional(LocalizedStringSchema),
    transitType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRANSIT_TYPE_UNSPECIFIED'),
          Type.Literal('BUS'),
          Type.Literal('bus'),
          Type.Literal('RAIL'),
          Type.Literal('rail'),
          Type.Literal('TRAM'),
          Type.Literal('tram'),
          Type.Literal('FERRY'),
          Type.Literal('ferry'),
          Type.Literal('OTHER'),
          Type.Literal('other'),
        ],
        { description: 'Required. The type of transit this class represents, such as "bus".' },
      ),
    ),
    version: Type.Optional(Type.String({ description: 'Deprecated' })),
    viewUnlockRequirement: Type.Optional(
      Type.Union(
        [
          Type.Literal('VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED'),
          Type.Literal('UNLOCK_NOT_REQUIRED'),
          Type.Literal('UNLOCK_REQUIRED_TO_VIEW'),
        ],
        { description: 'View Unlock Requirement options for the transit ticket.' },
      ),
    ),
    watermark: Type.Optional(ImageSchema),
    wordMark: Type.Optional(ImageSchema),
  },
  { ref: 'TransitClass' },
)

export type TransitClass = Static<typeof TransitClassSchema>

export const TicketCostSchema = Type.Object(
  {
    discountMessage: Type.Optional(LocalizedStringSchema),
    faceValue: Type.Optional(MoneySchema),
    purchasePrice: Type.Optional(MoneySchema),
  },
  { ref: 'TicketCost' },
)

export type TicketCost = Static<typeof TicketCostSchema>

export const PurchaseDetailsSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'ID of the account used to purchase the ticket.' }),
    ),
    confirmationCode: Type.Optional(
      Type.String({
        description:
          'The confirmation code for the purchase. This may be the same for multiple different tickets and is used to group tickets together.',
      }),
    ),
    purchaseDateTime: Type.Optional(
      Type.String({
        description:
          'The purchase date/time of the ticket. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. Without offset information, some rich features may not be available.',
      }),
    ),
    purchaseReceiptNumber: Type.Optional(
      Type.String({
        description:
          'Receipt number/identifier for tracking the ticket purchase via the body that sold the ticket.',
      }),
    ),
    ticketCost: Type.Optional(TicketCostSchema),
  },
  { ref: 'PurchaseDetails' },
)

export type PurchaseDetails = Static<typeof PurchaseDetailsSchema>

export const TicketSeatSchema = Type.Object(
  {
    coach: Type.Optional(
      Type.String({
        description:
          'The identifier of the train car or coach in which the ticketed seat is located. Eg. "10"',
      }),
    ),
    customFareClass: Type.Optional(LocalizedStringSchema),
    fareClass: Type.Optional(
      Type.Union(
        [
          Type.Literal('FARE_CLASS_UNSPECIFIED'),
          Type.Literal('ECONOMY'),
          Type.Literal('economy'),
          Type.Literal('FIRST'),
          Type.Literal('first'),
          Type.Literal('BUSINESS'),
          Type.Literal('business'),
        ],
        { description: 'The fare class of the ticketed seat.' },
      ),
    ),
    seat: Type.Optional(
      Type.String({
        description:
          'The identifier of where the ticketed seat is located. Eg. "42". If there is no specific identifier, use `seatAssigment` instead.',
      }),
    ),
    seatAssignment: Type.Optional(LocalizedStringSchema),
  },
  { ref: 'TicketSeat' },
)

export type TicketSeat = Static<typeof TicketSeatSchema>

export const TicketLegSchema = Type.Object(
  {
    arrivalDateTime: Type.Optional(
      Type.String({
        description:
          'The date/time of arrival. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the destination station. For example, if the event occurs at the 20th hour of June 5th, 2018 at the destination station, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the destination station is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
      }),
    ),
    carriage: Type.Optional(
      Type.String({
        description: 'The train or ship name/number that the passsenger needs to board.',
      }),
    ),
    departureDateTime: Type.Optional(
      Type.String({
        description:
          'The date/time of departure. This is required if there is no validity time interval set on the transit object. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the origin station. For example, if the departure occurs at the 20th hour of June 5th, 2018 at the origin station, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the origin station is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
      }),
    ),
    destinationName: Type.Optional(LocalizedStringSchema),
    destinationStationCode: Type.Optional(
      Type.String({ description: 'The destination station code.' }),
    ),
    fareName: Type.Optional(LocalizedStringSchema),
    originName: Type.Optional(LocalizedStringSchema),
    originStationCode: Type.Optional(
      Type.String({
        description:
          'The origin station code. This is required if `destinationStationCode` is present or if `originName` is not present.',
      }),
    ),
    platform: Type.Optional(
      Type.String({
        description: 'The platform or gate where the passenger can board the carriage.',
      }),
    ),
    ticketSeat: Type.Optional(TicketSeatSchema),
    ticketSeats: Type.Optional(
      Type.Array(TicketSeatSchema, {
        description:
          'The reserved seat for the passenger(s). If only one seat is to be specified then use the `ticketSeat` field instead. Both `ticketSeat` and `ticketSeats` may not be set.',
      }),
    ),
    transitOperatorName: Type.Optional(LocalizedStringSchema),
    transitTerminusName: Type.Optional(LocalizedStringSchema),
    zone: Type.Optional(Type.String({ description: 'The zone of boarding within the platform.' })),
  },
  { ref: 'TicketLeg' },
)

export type TicketLeg = Static<typeof TicketLegSchema>

export const TicketRestrictionsSchema = Type.Object(
  {
    otherRestrictions: Type.Optional(LocalizedStringSchema),
    routeRestrictions: Type.Optional(LocalizedStringSchema),
    routeRestrictionsDetails: Type.Optional(LocalizedStringSchema),
    timeRestrictions: Type.Optional(LocalizedStringSchema),
  },
  { ref: 'TicketRestrictions' },
)

export type TicketRestrictions = Static<typeof TicketRestrictionsSchema>

export const TransitObjectSchema = Type.Object(
  {
    activationStatus: Type.Optional(ActivationStatusSchema),
    appLinkData: Type.Optional(AppLinkDataSchema),
    barcode: Type.Optional(BarcodeSchema),
    classId: Type.Optional(
      Type.String({
        description:
          'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
      }),
    ),
    classReference: Type.Optional(TransitClassSchema),
    concessionCategory: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONCESSION_CATEGORY_UNSPECIFIED'),
          Type.Literal('ADULT'),
          Type.Literal('adult'),
          Type.Literal('CHILD'),
          Type.Literal('child'),
          Type.Literal('SENIOR'),
          Type.Literal('senior'),
        ],
        { description: 'The concession category for the ticket.' },
      ),
    ),
    customConcessionCategory: Type.Optional(LocalizedStringSchema),
    customTicketStatus: Type.Optional(LocalizedStringSchema),
    deviceContext: Type.Optional(DeviceContextSchema),
    disableExpirationNotification: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
      }),
    ),
    groupingInfo: Type.Optional(GroupingInfoSchema),
    hasLinkedDevice: Type.Optional(
      Type.Boolean({
        description:
          'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
      }),
    ),
    hasUsers: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the object has users. This field is set by the platform.',
      }),
    ),
    heroImage: Type.Optional(ImageSchema),
    hexBackgroundColor: Type.Optional(
      Type.String({
        description:
          'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
      }),
    ),
    imageModulesData: Type.Optional(
      Type.Array(ImageModuleDataSchema, {
        description:
          'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
      }),
    ),
    infoModuleData: Type.Optional(InfoModuleDataSchema),
    linksModuleData: Type.Optional(LinksModuleDataSchema),
    locations: Type.Optional(
      Type.Array(LatLongPointSchema, {
        description: 'Note: This field is currently not supported to trigger geo notifications.',
      }),
    ),
    messages: Type.Optional(
      Type.Array(MessageSchema, {
        description:
          'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
      }),
    ),
    passConstraints: Type.Optional(PassConstraintsSchema),
    passengerNames: Type.Optional(
      Type.String({
        description:
          'The name(s) of the passengers the ticket is assigned to. The above `passengerType` field is meant to give Google context on this field.',
      }),
    ),
    passengerType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PASSENGER_TYPE_UNSPECIFIED'),
          Type.Literal('SINGLE_PASSENGER'),
          Type.Literal('singlePassenger'),
          Type.Literal('MULTIPLE_PASSENGERS'),
          Type.Literal('multiplePassengers'),
        ],
        { description: 'The number of passengers.' },
      ),
    ),
    purchaseDetails: Type.Optional(PurchaseDetailsSchema),
    rotatingBarcode: Type.Optional(RotatingBarcodeSchema),
    smartTapRedemptionValue: Type.Optional(
      Type.String({
        description:
          'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('active'),
          Type.Literal('COMPLETED'),
          Type.Literal('completed'),
          Type.Literal('EXPIRED'),
          Type.Literal('expired'),
          Type.Literal('INACTIVE'),
          Type.Literal('inactive'),
        ],
        {
          description:
            'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
        },
      ),
    ),
    textModulesData: Type.Optional(
      Type.Array(TextModuleDataSchema, {
        description:
          'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
      }),
    ),
    ticketLeg: Type.Optional(TicketLegSchema),
    ticketLegs: Type.Optional(
      Type.Array(TicketLegSchema, {
        description:
          'Each ticket may contain one or more legs. Each leg contains departure and arrival information along with boarding and seating information. If only one leg is to be specified then use the `ticketLeg` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
      }),
    ),
    ticketNumber: Type.Optional(
      Type.String({
        description:
          "The number of the ticket. This is a unique identifier for the ticket in the transit operator's system.",
      }),
    ),
    ticketRestrictions: Type.Optional(TicketRestrictionsSchema),
    ticketStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('TICKET_STATUS_UNSPECIFIED'),
          Type.Literal('USED'),
          Type.Literal('used'),
          Type.Literal('REFUNDED'),
          Type.Literal('refunded'),
          Type.Literal('EXCHANGED'),
          Type.Literal('exchanged'),
        ],
        {
          description:
            'The status of the ticket. For states which affect display, use the `state` field instead.',
        },
      ),
    ),
    tripId: Type.Optional(
      Type.String({
        description:
          'This id is used to group tickets together if the user has saved multiple tickets for the same trip.',
      }),
    ),
    tripType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRIP_TYPE_UNSPECIFIED'),
          Type.Literal('ROUND_TRIP'),
          Type.Literal('roundTrip'),
          Type.Literal('ONE_WAY'),
          Type.Literal('oneWay'),
        ],
        {
          description:
            'Required. The type of trip this transit object represents. Used to determine the pass title and/or which symbol to use between the origin and destination.',
        },
      ),
    ),
    validTimeInterval: Type.Optional(TimeIntervalSchema),
    version: Type.Optional(Type.String({ description: 'Deprecated' })),
  },
  { ref: 'TransitObject' },
)

export type TransitObject = Static<typeof TransitObjectSchema>

export const ResourcesSchema = Type.Object(
  {
    eventTicketClasses: Type.Optional(Type.Array(EventTicketClassSchema)),
    eventTicketObjects: Type.Optional(Type.Array(EventTicketObjectSchema)),
    flightClasses: Type.Optional(Type.Array(FlightClassSchema)),
    flightObjects: Type.Optional(Type.Array(FlightObjectSchema)),
    giftCardClasses: Type.Optional(Type.Array(GiftCardClassSchema)),
    giftCardObjects: Type.Optional(Type.Array(GiftCardObjectSchema)),
    loyaltyClasses: Type.Optional(Type.Array(LoyaltyClassSchema)),
    loyaltyObjects: Type.Optional(Type.Array(LoyaltyObjectSchema)),
    offerClasses: Type.Optional(Type.Array(OfferClassSchema)),
    offerObjects: Type.Optional(Type.Array(OfferObjectSchema)),
    transitClasses: Type.Optional(Type.Array(TransitClassSchema)),
    transitObjects: Type.Optional(Type.Array(TransitObjectSchema)),
  },
  { ref: 'Resources' },
)

export type Resources = Static<typeof ResourcesSchema>

export const JwtInsertResponseSchema = Type.Object(
  {
    resources: Type.Optional(ResourcesSchema),
    saveUri: Type.Optional(
      Type.String({
        description:
          'A URI that, when opened, will allow the end user to save the object(s) identified in the JWT to their Google account.',
      }),
    ),
  },
  { ref: 'JwtInsertResponse' },
)

export type JwtInsertResponse = Static<typeof JwtInsertResponseSchema>

export const JwtResourceSchema = Type.Object(
  {
    jwt: Type.Optional(
      Type.String({
        description:
          'A string representing a JWT of the format described at https://developers.google.com/pay/passes/reference/s2w-reference#google-pay-api-for-passes-jwt',
      }),
    ),
  },
  { ref: 'JwtResource' },
)

export type JwtResource = Static<typeof JwtResourceSchema>

export const LoyaltyClassAddMessageResponseSchema = Type.Object(
  { resource: Type.Optional(LoyaltyClassSchema) },
  { ref: 'LoyaltyClassAddMessageResponse' },
)

export type LoyaltyClassAddMessageResponse = Static<typeof LoyaltyClassAddMessageResponseSchema>

export const LoyaltyClassListResponseSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    resources: Type.Optional(
      Type.Array(LoyaltyClassSchema, {
        description: 'Resources corresponding to the list request.',
      }),
    ),
  },
  { ref: 'LoyaltyClassListResponse' },
)

export type LoyaltyClassListResponse = Static<typeof LoyaltyClassListResponseSchema>

export const LoyaltyObjectAddMessageResponseSchema = Type.Object(
  { resource: Type.Optional(LoyaltyObjectSchema) },
  { ref: 'LoyaltyObjectAddMessageResponse' },
)

export type LoyaltyObjectAddMessageResponse = Static<typeof LoyaltyObjectAddMessageResponseSchema>

export const LoyaltyObjectListResponseSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    resources: Type.Optional(
      Type.Array(LoyaltyObjectSchema, {
        description: 'Resources corresponding to the list request.',
      }),
    ),
  },
  { ref: 'LoyaltyObjectListResponse' },
)

export type LoyaltyObjectListResponse = Static<typeof LoyaltyObjectListResponseSchema>

export const MediaSchema = Type.Object(
  {
    algorithm: Type.Optional(
      Type.String({
        description:
          'Deprecated, use one of explicit hash type fields instead. Algorithm used for calculating the hash. As of 2011/01/21, "MD5" is the only possible value for this field. New values may be added at any time.',
      }),
    ),
    bigstoreObjectRef: Type.Optional(Type.String({ description: 'Use object_id instead.' })),
    blobRef: Type.Optional(
      Type.String({
        description:
          'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
      }),
    ),
    blobstore2Info: Type.Optional(Blobstore2InfoSchema),
    compositeMedia: Type.Optional(
      Type.Array(CompositeMediaSchema, {
        description:
          'A composite media composed of one or more media objects, set if reference_type is COMPOSITE_MEDIA. The media length field must be set to the sum of the lengths of all composite media objects. Note: All composite media must have length specified.',
      }),
    ),
    contentType: Type.Optional(Type.String({ description: 'MIME type of the data' })),
    contentTypeInfo: Type.Optional(ContentTypeInfoSchema),
    cosmoBinaryReference: Type.Optional(
      Type.String({
        description:
          "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
      }),
    ),
    crc32cHash: Type.Optional(
      Type.Integer({
        description:
          'For Scotty Uploads: Scotty-provided hashes for uploads For Scotty Downloads: (WARNING: DO NOT USE WITHOUT PERMISSION FROM THE SCOTTY TEAM.) A Hash provided by the agent to be used to verify the data being downloaded. Currently only supported for inline payloads. Further, only crc32c_hash is currently supported.',
      }),
    ),
    diffChecksumsResponse: Type.Optional(DiffChecksumsResponseSchema),
    diffDownloadResponse: Type.Optional(DiffDownloadResponseSchema),
    diffUploadRequest: Type.Optional(DiffUploadRequestSchema),
    diffUploadResponse: Type.Optional(DiffUploadResponseSchema),
    diffVersionResponse: Type.Optional(DiffVersionResponseSchema),
    downloadParameters: Type.Optional(DownloadParametersSchema),
    filename: Type.Optional(Type.String({ description: 'Original file name' })),
    hash: Type.Optional(
      Type.String({
        description:
          'Deprecated, use one of explicit hash type fields instead. These two hash related fields will only be populated on Scotty based media uploads and will contain the content of the hash group in the NotificationRequest: http://cs/#google3/uploader/service/proto/upload_listener.proto&q=class:Hash Hex encoded hash value of the uploaded media.',
      }),
    ),
    hashVerified: Type.Optional(
      Type.Boolean({
        description:
          "For Scotty uploads only. If a user sends a hash code and the backend has requested that Scotty verify the upload against the client hash, Scotty will perform the check on behalf of the backend and will reject it if the hashes don't match. This is set to true if Scotty performed this verification.",
      }),
    ),
    inline: Type.Optional(
      Type.String({ description: 'Media data, set if reference_type is INLINE' }),
    ),
    isPotentialRetry: Type.Optional(
      Type.Boolean({
        description:
          '|is_potential_retry| is set false only when Scotty is certain that it has not sent the request before. When a client resumes an upload, this field must be set true in agent calls, because Scotty cannot be certain that it has never sent the request before due to potential failure in the session state persistence.',
      }),
    ),
    length: Type.Optional(Type.String({ description: 'Size of the data, in bytes' })),
    md5Hash: Type.Optional(Type.String({ description: 'Scotty-provided MD5 hash for an upload.' })),
    mediaId: Type.Optional(
      Type.String({
        description:
          'Media id to forward to the operation GetMedia. Can be set if reference_type is GET_MEDIA.',
      }),
    ),
    objectId: Type.Optional(ObjectIdSchema),
    path: Type.Optional(
      Type.String({ description: 'Path to the data, set if reference_type is PATH' }),
    ),
    referenceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PATH'),
          Type.Literal('BLOB_REF'),
          Type.Literal('INLINE'),
          Type.Literal('GET_MEDIA'),
          Type.Literal('COMPOSITE_MEDIA'),
          Type.Literal('BIGSTORE_REF'),
          Type.Literal('DIFF_VERSION_RESPONSE'),
          Type.Literal('DIFF_CHECKSUMS_RESPONSE'),
          Type.Literal('DIFF_DOWNLOAD_RESPONSE'),
          Type.Literal('DIFF_UPLOAD_REQUEST'),
          Type.Literal('DIFF_UPLOAD_RESPONSE'),
          Type.Literal('COSMO_BINARY_REFERENCE'),
          Type.Literal('ARBITRARY_BYTES'),
        ],
        { description: 'Describes what the field reference contains.' },
      ),
    ),
    sha1Hash: Type.Optional(
      Type.String({ description: 'Scotty-provided SHA1 hash for an upload.' }),
    ),
    sha256Hash: Type.Optional(
      Type.String({ description: 'Scotty-provided SHA256 hash for an upload.' }),
    ),
    timestamp: Type.Optional(
      Type.String({
        description:
          'Time at which the media data was last updated, in milliseconds since UNIX epoch',
      }),
    ),
    token: Type.Optional(
      Type.String({ description: 'A unique fingerprint/version id for the media data' }),
    ),
  },
  {
    ref: 'Media',
    description: 'A reference to data stored on the filesystem, on GFS or in blobstore.',
  },
)

export type Media = Static<typeof MediaSchema>

export const MediaRequestInfoSchema = Type.Object(
  {
    currentBytes: Type.Optional(
      Type.String({ description: 'The number of current bytes uploaded or downloaded.' }),
    ),
    customData: Type.Optional(
      Type.String({
        description:
          'Data to be copied to backend requests. Custom data is returned to Scotty in the agent_state field, which Scotty will then provide in subsequent upload notifications.',
      }),
    ),
    diffObjectVersion: Type.Optional(
      Type.String({
        description:
          "Set if the http request info is diff encoded. The value of this field is the version number of the base revision. This is corresponding to Apiary's mediaDiffObjectVersion (//depot/google3/java/com/google/api/server/media/variable/DiffObjectVersionVariable.java). See go/esf-scotty-diff-upload for more information.",
      }),
    ),
    finalStatus: Type.Optional(
      Type.Integer({
        description:
          'The existence of the final_status field indicates that this is the last call to the agent for this request_id. http://google3/uploader/agent/scotty_agent.proto?l=737&rcl=347601929',
      }),
    ),
    notificationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('START'),
          Type.Literal('PROGRESS'),
          Type.Literal('END'),
          Type.Literal('RESPONSE_SENT'),
          Type.Literal('ERROR'),
        ],
        { description: 'The type of notification received from Scotty.' },
      ),
    ),
    requestId: Type.Optional(Type.String({ description: 'The Scotty request ID.' })),
    totalBytes: Type.Optional(Type.String({ description: 'The total size of the file.' })),
    totalBytesIsEstimated: Type.Optional(
      Type.Boolean({ description: 'Whether the total bytes field contains an estimated data.' }),
    ),
  },
  {
    ref: 'MediaRequestInfo',
    description: 'Extra information added to operations that support Scotty media requests.',
  },
)

export type MediaRequestInfo = Static<typeof MediaRequestInfoSchema>

export const ModifyLinkedOfferObjectsSchema = Type.Object(
  {
    addLinkedOfferObjectIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The linked offer object ids to add to the object.',
      }),
    ),
    removeLinkedOfferObjectIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The linked offer object ids to remove from the object.',
      }),
    ),
  },
  { ref: 'ModifyLinkedOfferObjects' },
)

export type ModifyLinkedOfferObjects = Static<typeof ModifyLinkedOfferObjectsSchema>

export const ModifyLinkedOfferObjectsRequestSchema = Type.Object(
  { linkedOfferObjectIds: Type.Optional(ModifyLinkedOfferObjectsSchema) },
  { ref: 'ModifyLinkedOfferObjectsRequest' },
)

export type ModifyLinkedOfferObjectsRequest = Static<typeof ModifyLinkedOfferObjectsRequestSchema>

export const OfferClassAddMessageResponseSchema = Type.Object(
  { resource: Type.Optional(OfferClassSchema) },
  { ref: 'OfferClassAddMessageResponse' },
)

export type OfferClassAddMessageResponse = Static<typeof OfferClassAddMessageResponseSchema>

export const OfferClassListResponseSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    resources: Type.Optional(
      Type.Array(OfferClassSchema, { description: 'Resources corresponding to the list request.' }),
    ),
  },
  { ref: 'OfferClassListResponse' },
)

export type OfferClassListResponse = Static<typeof OfferClassListResponseSchema>

export const OfferObjectAddMessageResponseSchema = Type.Object(
  { resource: Type.Optional(OfferObjectSchema) },
  { ref: 'OfferObjectAddMessageResponse' },
)

export type OfferObjectAddMessageResponse = Static<typeof OfferObjectAddMessageResponseSchema>

export const OfferObjectListResponseSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    resources: Type.Optional(
      Type.Array(OfferObjectSchema, {
        description: 'Resources corresponding to the list request.',
      }),
    ),
  },
  { ref: 'OfferObjectListResponse' },
)

export type OfferObjectListResponse = Static<typeof OfferObjectListResponseSchema>

export const PermissionSchema = Type.Object(
  {
    emailAddress: Type.Optional(
      Type.String({
        description:
          'The email address of the user, group, or service account to which this permission refers to.',
      }),
    ),
    role: Type.Optional(
      Type.Union(
        [
          Type.Literal('ROLE_UNSPECIFIED'),
          Type.Literal('OWNER'),
          Type.Literal('owner'),
          Type.Literal('READER'),
          Type.Literal('reader'),
          Type.Literal('WRITER'),
          Type.Literal('writer'),
        ],
        { description: 'The role granted by this permission.' },
      ),
    ),
  },
  { ref: 'Permission' },
)

export type Permission = Static<typeof PermissionSchema>

export const PermissionsSchema = Type.Object(
  {
    issuerId: Type.Optional(
      Type.String({ description: 'ID of the issuer the list of permissions refer to.' }),
    ),
    permissions: Type.Optional(
      Type.Array(PermissionSchema, {
        description: 'The complete list of permissions for the issuer account.',
      }),
    ),
  },
  { ref: 'Permissions' },
)

export type Permissions = Static<typeof PermissionsSchema>

export const PrivateTextSchema = Type.Object(
  { body: Type.Optional(LocalizedStringSchema), header: Type.Optional(LocalizedStringSchema) },
  {
    ref: 'PrivateText',
    description:
      'Private data for TextModule. This data will be rendered as a TextModule for a pass.',
  },
)

export type PrivateText = Static<typeof PrivateTextSchema>

export const PrivateUriSchema = Type.Object(
  {
    description: Type.Optional(LocalizedStringSchema),
    uri: Type.Optional(
      Type.String({
        description:
          'The location of a web page, image, or other resource. URIs in the `LinksModuleData` can have different prefixes indicating the type of URI (a link to a web page, a link to a map, a telephone number, or an email address).',
      }),
    ),
  },
  {
    ref: 'PrivateUri',
    description:
      'Private data for LinkModule. This data will be rendered as the LinkModule for a pass.',
  },
)

export type PrivateUri = Static<typeof PrivateUriSchema>

export const SmartTapSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'The unique identifier for a smart tap. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is the Smart Tap id. The Smart Tap id is a Base64 encoded string which represents the id which was generated by the Google Pay app.',
      }),
    ),
    infos: Type.Optional(
      Type.Array(IssuerToUserInfoSchema, { description: 'Communication from merchant to user.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#smartTap"`.',
      }),
    ),
    merchantId: Type.Optional(
      Type.String({
        description: 'Smart Tap merchant ID of who engaged in the Smart Tap interaction.',
      }),
    ),
  },
  { ref: 'SmartTap' },
)

export type SmartTap = Static<typeof SmartTapSchema>

export const TransitClassAddMessageResponseSchema = Type.Object(
  { resource: Type.Optional(TransitClassSchema) },
  { ref: 'TransitClassAddMessageResponse' },
)

export type TransitClassAddMessageResponse = Static<typeof TransitClassAddMessageResponseSchema>

export const TransitClassListResponseSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    resources: Type.Optional(
      Type.Array(TransitClassSchema, {
        description: 'Resources corresponding to the list request.',
      }),
    ),
  },
  { ref: 'TransitClassListResponse' },
)

export type TransitClassListResponse = Static<typeof TransitClassListResponseSchema>

export const TransitObjectAddMessageResponseSchema = Type.Object(
  { resource: Type.Optional(TransitObjectSchema) },
  { ref: 'TransitObjectAddMessageResponse' },
)

export type TransitObjectAddMessageResponse = Static<typeof TransitObjectAddMessageResponseSchema>

export const TransitObjectListResponseSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    resources: Type.Optional(
      Type.Array(TransitObjectSchema, {
        description: 'Resources corresponding to the list request.',
      }),
    ),
  },
  { ref: 'TransitObjectListResponse' },
)

export type TransitObjectListResponse = Static<typeof TransitObjectListResponseSchema>

export const UploadPrivateDataRequestSchema = Type.Object(
  {
    issuerId: Type.Optional(Type.String({ description: 'The ID of the issuer sending the data.' })),
    text: Type.Optional(PrivateTextSchema),
    uri: Type.Optional(PrivateUriSchema),
  },
  {
    ref: 'UploadPrivateDataRequest',
    description: 'Request for sending user private Text or URI by the Issuer.',
  },
)

export type UploadPrivateDataRequest = Static<typeof UploadPrivateDataRequestSchema>

export const UploadPrivateDataResponseSchema = Type.Object(
  {
    privateContentId: Type.Optional(
      Type.String({
        description: 'A 64-bit content id for the private data that was uploaded by the Issuer.',
      }),
    ),
  },
  {
    ref: 'UploadPrivateDataResponse',
    description: 'Response for uploading user private data (text or URIs)',
  },
)

export type UploadPrivateDataResponse = Static<typeof UploadPrivateDataResponseSchema>

export const UploadPrivateImageRequestSchema = Type.Object(
  { blob: Type.Optional(MediaSchema), mediaRequestInfo: Type.Optional(MediaRequestInfoSchema) },
  {
    ref: 'UploadPrivateImageRequest',
    description: "Request to upload user's private images by Issuers to be used in passes.",
  },
)

export type UploadPrivateImageRequest = Static<typeof UploadPrivateImageRequestSchema>

export const UploadPrivateImageResponseSchema = Type.Object(
  {
    privateContentId: Type.Optional(
      Type.String({
        description: 'A 64-bit content id for the image that was uploaded by the Issuer.',
      }),
    ),
  },
  { ref: 'UploadPrivateImageResponse', description: 'Response for uploading the private image' },
)

export type UploadPrivateImageResponse = Static<typeof UploadPrivateImageResponseSchema>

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
