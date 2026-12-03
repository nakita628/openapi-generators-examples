import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActivationOptionsSchema = z
  .object({
    activationUrl: z
      .string()
      .meta({
        description:
          'HTTPS URL that supports REST semantics. Would be used for requesting activation from partners for given valuable, triggered by the users.',
      })
      .exactOptional(),
    allowReactivation: z
      .boolean()
      .meta({
        description:
          'Flag to allow users to make activation call from different device. This allows client to render the activation button enabled even if the activationStatus is ACTIVATED but the requested device is different than the current device.',
      })
      .exactOptional(),
  })
  .meta({ description: 'ActivationOptions for the class' })

export type ActivationOptions = z.infer<typeof ActivationOptionsSchema>

export const ActivationStatusSchema = z
  .object({
    state: z
      .enum(['UNKNOWN_STATE', 'NOT_ACTIVATED', 'not_activated', 'ACTIVATED', 'activated'])
      .exactOptional(),
  })
  .meta({
    description:
      'The activation status of the object. This field includes activation status if valuable supports activation.',
  })

export type ActivationStatus = z.infer<typeof ActivationStatusSchema>

export const DateTimeSchema = z.object({
  date: z
    .string()
    .meta({
      description:
        "An ISO 8601 extended format date/time. Offset may or may not be required (refer to the parent field's documentation). Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the date/time is intended for a physical location in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. Providing an offset makes this an absolute instant in time around the world. The date/time will be adjusted based on the user's time zone. For example, a time of `2018-06-19T18:30:00-04:00` will be 18:30:00 for a user in New York and 15:30:00 for a user in Los Angeles. Omitting the offset makes this a local date/time, representing several instants in time around the world. The date/time will always be in the user's current time zone. For example, a time of `2018-06-19T18:30:00` will be 18:30:00 for a user in New York and also 18:30:00 for a user in Los Angeles. This is useful when the same local date/time should apply to many physical locations across several time zones.",
    })
    .exactOptional(),
})

export type DateTime = z.infer<typeof DateTimeSchema>

export const TimeIntervalSchema = z.object({
  end: DateTimeSchema.meta({
    description:
      'End time of the interval. Offset is not required. If an offset is provided and `start` time is set, `start` must also include an offset.',
  }).exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#timeInterval"`.',
    })
    .exactOptional(),
  start: DateTimeSchema.meta({
    description:
      'Start time of the interval. Offset is not required. If an offset is provided and `end` time is set, `end` must also include an offset.',
  }).exactOptional(),
})

export type TimeInterval = z.infer<typeof TimeIntervalSchema>

export const TranslatedStringSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#translatedString"`.',
    })
    .exactOptional(),
  language: z
    .string()
    .meta({
      description:
        'Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
    })
    .exactOptional(),
  value: z.string().meta({ description: 'The UTF-8 encoded translated string.' }).exactOptional(),
})

export type TranslatedString = z.infer<typeof TranslatedStringSchema>

export const LocalizedStringSchema = z.object({
  defaultValue: TranslatedStringSchema.meta({
    description: 'Contains the string to be displayed if no appropriate translation is available.',
  }).exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#localizedString"`.',
    })
    .exactOptional(),
  translatedValues: z
    .array(TranslatedStringSchema)
    .meta({ description: 'Contains the translations for the string.' })
    .exactOptional(),
})

export type LocalizedString = z.infer<typeof LocalizedStringSchema>

export const MessageSchema = z
  .object({
    body: z.string().meta({ description: 'The message body.' }).exactOptional(),
    displayInterval: TimeIntervalSchema.meta({
      description:
        'The period of time that the message will be displayed to users. You can define both a `startTime` and `endTime` for each message. A message is displayed immediately after a Wallet Object is inserted unless a `startTime` is set. The message will appear in a list of messages indefinitely if `endTime` is not provided.',
    }).exactOptional(),
    header: z.string().meta({ description: 'The message header.' }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The ID associated with a message. This field is here to enable ease of management of messages. Notice ID values could possibly duplicate across multiple messages in the same class/instance, and care must be taken to select a reasonable ID for each message.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#walletObjectMessage"`.',
      })
      .exactOptional(),
    localizedBody: LocalizedStringSchema.meta({
      description: 'Translated strings for the message body.',
    }).exactOptional(),
    localizedHeader: LocalizedStringSchema.meta({
      description: 'Translated strings for the message header.',
    }).exactOptional(),
    messageType: z
      .enum([
        'MESSAGE_TYPE_UNSPECIFIED',
        'TEXT',
        'text',
        'EXPIRATION_NOTIFICATION',
        'expirationNotification',
      ])
      .meta({ description: 'The type of the message. Currently, this can only be set for offers.' })
      .exactOptional(),
  })
  .meta({ description: 'A message that will be displayed with a Valuable' })

export type Message = z.infer<typeof MessageSchema>

export const AddMessageRequestSchema = z
  .object({ message: MessageSchema.exactOptional() })
  .meta({ description: 'Resource used when the AddMessage endpoints are called.' })

export type AddMessageRequest = z.infer<typeof AddMessageRequestSchema>

export const AirportInfoSchema = z.object({
  airportIataCode: z
    .string()
    .meta({
      description:
        'Three character IATA airport code. This is a required field for `origin` and `destination`. Eg: "SFO"',
    })
    .exactOptional(),
  airportNameOverride: LocalizedStringSchema.meta({
    description:
      'Optional field that overrides the airport city name defined by IATA. By default, Google takes the `airportIataCode` provided and maps it to the official airport city name defined by IATA. Official IATA airport city names can be found at IATA airport city names website. For example, for the airport IATA code "LTN", IATA website tells us that the corresponding airport city is "London". If this field is not populated, Google would display "London". However, populating this field with a custom name (eg: "London Luton") would override it.',
  }).exactOptional(),
  gate: z.string().meta({ description: 'A name of the gate. Eg: "B59" or "59"' }).exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#airportInfo"`.',
    })
    .exactOptional(),
  terminal: z.string().meta({ description: 'Terminal name. Eg: "INTL" or "I"' }).exactOptional(),
})

export type AirportInfo = z.infer<typeof AirportInfoSchema>

export const ImageUriSchema = z.object({
  description: z
    .string()
    .meta({
      description:
        'Additional information about the image, which is unused and retained only for backward compatibility.',
    })
    .exactOptional(),
  localizedDescription: LocalizedStringSchema.meta({
    description:
      'Translated strings for the description, which are unused and retained only for backward compatibility.',
  }).exactOptional(),
  uri: z
    .string()
    .meta({ description: 'The location of the image. URIs must have a scheme.' })
    .exactOptional(),
})

export type ImageUri = z.infer<typeof ImageUriSchema>

export const ImageSchema = z
  .object({
    contentDescription: LocalizedStringSchema.meta({
      description: 'Description of the image used for accessibility.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#image"`.',
      })
      .exactOptional(),
    sourceUri: ImageUriSchema.meta({ description: 'The URI for the image.' }).exactOptional(),
  })
  .meta({ description: 'Wrapping type for Google hosted images. Next ID: 7' })

export type Image = z.infer<typeof ImageSchema>

export const UriSchema = z.object({
  description: z
    .string()
    .meta({
      description:
        "The URI's title appearing in the app as text. Recommended maximum is 20 characters to ensure full string is displayed on smaller screens. Note that in some contexts this text is not used, such as when `description` is part of an image.",
    })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'The ID associated with a uri. This field is here to enable ease of management of uris.',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#uri"`.',
    })
    .exactOptional(),
  localizedDescription: LocalizedStringSchema.meta({
    description:
      'Translated strings for the description. Recommended maximum is 20 characters to ensure full string is displayed on smaller screens.',
  }).exactOptional(),
  uri: z
    .string()
    .meta({
      description:
        'The location of a web page, image, or other resource. URIs in the `LinksModuleData` module can have different prefixes indicating the type of URI (a link to a web page, a link to a map, a telephone number, or an email address). URIs must have a scheme.',
    })
    .exactOptional(),
})

export type Uri = z.infer<typeof UriSchema>

export const AppLinkDataAppLinkInfoAppTargetSchema = z.object({
  targetUri: UriSchema.exactOptional(),
})

export type AppLinkDataAppLinkInfoAppTarget = z.infer<typeof AppLinkDataAppLinkInfoAppTargetSchema>

export const AppLinkDataAppLinkInfoSchema = z.object({
  appLogoImage: ImageSchema.meta({
    description: 'Optional image to be displayed in the App Link Module',
  }).exactOptional(),
  appTarget: AppLinkDataAppLinkInfoAppTargetSchema.meta({
    description:
      'Url to follow when opening the App Link Module on clients. It will be used by partners to open their webpage or deeplink into their app.',
  }).exactOptional(),
  description: LocalizedStringSchema.meta({
    description: 'String to be displayed in the description of the App Link Module Required',
  }).exactOptional(),
  title: LocalizedStringSchema.meta({
    description: 'String to be displayed in the title of the App Link Module Required',
  }).exactOptional(),
})

export type AppLinkDataAppLinkInfo = z.infer<typeof AppLinkDataAppLinkInfoSchema>

export const AppLinkDataSchema = z.object({
  androidAppLinkInfo: AppLinkDataAppLinkInfoSchema.meta({
    description:
      'Optional information about the partner app link. If included, the app link link module will be rendered on the valuable details on the android client.',
  }).exactOptional(),
  iosAppLinkInfo: AppLinkDataAppLinkInfoSchema.meta({
    description:
      'Optional information about the partner app link. If included, the app link link module will be rendered on the valuable details on the ios client.',
  }).exactOptional(),
  webAppLinkInfo: AppLinkDataAppLinkInfoSchema.meta({
    description:
      'Optional information about the partner app link. If included, the app link link module will be rendered on the valuable details on the web client.',
  }).exactOptional(),
})

export type AppLinkData = z.infer<typeof AppLinkDataSchema>

export const AuthenticationKeySchema = z.object({
  id: z
    .int32()
    .meta({
      description:
        'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
    })
    .exactOptional(),
  publicKeyPem: z
    .string()
    .meta({
      description:
        'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
    })
    .exactOptional(),
})

export type AuthenticationKey = z.infer<typeof AuthenticationKeySchema>

export const BarcodeSchema = z.object({
  alternateText: z
    .string()
    .meta({
      description:
        'An optional text that will override the default text that shows under the barcode. This field is intended for a human readable equivalent of the barcode value, used when the barcode cannot be scanned.',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#barcode"`.',
    })
    .exactOptional(),
  renderEncoding: z
    .enum(['RENDER_ENCODING_UNSPECIFIED', 'UTF_8'])
    .meta({
      description:
        'The render encoding for the barcode. When specified, barcode is rendered in the given encoding. Otherwise best known encoding is chosen by Google.',
    })
    .exactOptional(),
  showCodeText: LocalizedStringSchema.meta({
    description:
      'Optional text that will be shown when the barcode is hidden behind a click action. This happens in cases where a pass has Smart Tap enabled. If not specified, a default is chosen by Google.',
  }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({ description: 'The type of barcode.' })
    .exactOptional(),
  value: z.string().meta({ description: 'The value encoded in the barcode.' }).exactOptional(),
})

export type Barcode = z.infer<typeof BarcodeSchema>

export const FieldReferenceSchema = z
  .object({
    dateFormat: z
      .enum([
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
      ])
      .meta({
        description:
          'Only valid if the `fieldPath` references a date field. Chooses how the date field will be formatted and displayed in the UI.',
      })
      .exactOptional(),
    fieldPath: z
      .string()
      .meta({
        description:
          'Path to the field being referenced, prefixed with "object" or "class" and separated with dots. For example, it may be the string "object.purchaseDetails.purchasePrice".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Reference definition to use with field overrides.' })

export type FieldReference = z.infer<typeof FieldReferenceSchema>

export const FieldSelectorSchema = z
  .object({
    fields: z
      .array(FieldReferenceSchema)
      .meta({
        description:
          'If more than one reference is supplied, then the first one that references a non-empty field will be displayed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Custom field selector to use with field overrides.' })

export type FieldSelector = z.infer<typeof FieldSelectorSchema>

export const BarcodeSectionDetailSchema = z.object({
  fieldSelector: FieldSelectorSchema.meta({
    description: 'A reference to an existing text-based or image field to display.',
  }).exactOptional(),
})

export type BarcodeSectionDetail = z.infer<typeof BarcodeSectionDetailSchema>

export const Blobstore2InfoSchema = z
  .object({
    blobGeneration: z.string().meta({ description: 'The blob generation id.' }).exactOptional(),
    blobId: z
      .string()
      .meta({ description: 'The blob id, e.g., /blobstore/prod/playground/scotty' })
      .exactOptional(),
    downloadReadHandle: z
      .string()
      .meta({
        description:
          'Read handle passed from Bigstore -> Scotty for a GCS download. This is a signed, serialized blobstore2.ReadHandle proto which must never be set outside of Bigstore, and is not applicable to non-GCS media downloads.',
      })
      .exactOptional(),
    readToken: z
      .string()
      .meta({
        description:
          'The blob read token. Needed to read blobs that have not been replicated. Might not be available until the final call.',
      })
      .exactOptional(),
    uploadMetadataContainer: z
      .string()
      .meta({
        description:
          'Metadata passed from Blobstore -> Scotty for a new GCS upload. This is a signed, serialized blobstore2.BlobMetadataContainer proto which must never be consumed outside of Bigstore, and is not applicable to non-GCS media uploads.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information to read/write to blobstore2.' })

export type Blobstore2Info = z.infer<typeof Blobstore2InfoSchema>

export const BoardingAndSeatingInfoSchema = z.object({
  boardingDoor: z
    .enum(['BOARDING_DOOR_UNSPECIFIED', 'FRONT', 'front', 'BACK', 'back'])
    .meta({
      description:
        'Set this field only if this flight boards through more than one door or bridge and you want to explicitly print the door location on the boarding pass. Most airlines route their passengers to the right door or bridge by refering to doors/bridges by the `seatClass`. In those cases `boardingDoor` should not be set.',
    })
    .exactOptional(),
  boardingGroup: z
    .string()
    .meta({
      description:
        'The value of boarding group (or zone) this passenger shall board with. eg: "B" The label for this value will be determined by the `boardingPolicy` field in the `flightClass` referenced by this object.',
    })
    .exactOptional(),
  boardingPosition: z
    .string()
    .meta({ description: 'The value of boarding position. eg: "76"' })
    .exactOptional(),
  boardingPrivilegeImage: ImageSchema.meta({
    description:
      'A small image shown above the boarding barcode. Airlines can use it to communicate any special boarding privileges. In the event the security program logo is also set, this image might be rendered alongside the logo for that security program.',
  }).exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#boardingAndSeatingInfo"`.',
    })
    .exactOptional(),
  seatAssignment: LocalizedStringSchema.meta({
    description:
      'The passenger\'s seat assignment. To be used when there is no specific identifier to use in `seatNumber`. eg: "assigned at gate"',
  }).exactOptional(),
  seatClass: z
    .string()
    .meta({ description: 'The value of the seat class. eg: "Economy" or "Economy Plus"' })
    .exactOptional(),
  seatNumber: z
    .string()
    .meta({
      description:
        'The value of passenger seat. If there is no specific identifier, use `seatAssignment` instead. eg: "25A"',
    })
    .exactOptional(),
  sequenceNumber: z
    .string()
    .meta({
      description:
        'The sequence number on the boarding pass. This usually matches the sequence in which the passengers checked in. Airline might use the number for manual boarding and bag tags. eg: "49"',
    })
    .exactOptional(),
})

export type BoardingAndSeatingInfo = z.infer<typeof BoardingAndSeatingInfoSchema>

export const BoardingAndSeatingPolicySchema = z.object({
  boardingPolicy: z
    .enum([
      'BOARDING_POLICY_UNSPECIFIED',
      'ZONE_BASED',
      'zoneBased',
      'GROUP_BASED',
      'groupBased',
      'BOARDING_POLICY_OTHER',
      'boardingPolicyOther',
    ])
    .meta({
      description:
        'Indicates the policy the airline uses for boarding. If unset, Google will default to `zoneBased`.',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#boardingAndSeatingPolicy"`.',
    })
    .exactOptional(),
  seatClassPolicy: z
    .enum([
      'SEAT_CLASS_POLICY_UNSPECIFIED',
      'CABIN_BASED',
      'cabinBased',
      'CLASS_BASED',
      'classBased',
      'TIER_BASED',
      'tierBased',
      'SEAT_CLASS_POLICY_OTHER',
      'seatClassPolicyOther',
    ])
    .meta({
      description:
        'Seating policy which dictates how we display the seat class. If unset, Google will default to `cabinBased`.',
    })
    .exactOptional(),
})

export type BoardingAndSeatingPolicy = z.infer<typeof BoardingAndSeatingPolicySchema>

export const CallbackOptionsSchema = z.object({
  updateRequestUrl: z
    .string()
    .meta({
      description:
        'URL for the merchant endpoint that would be called to request updates. The URL should be hosted on HTTPS and robots.txt should allow the URL path to be accessible by UserAgent:Google-Valuables. Deprecated.',
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description:
        'The HTTPS url configured by the merchant. The URL should be hosted on HTTPS and robots.txt should allow the URL path to be accessible by UserAgent:Google-Valuables.',
    })
    .exactOptional(),
})

export type CallbackOptions = z.infer<typeof CallbackOptionsSchema>

export const CardBarcodeSectionDetailsSchema = z.object({
  firstBottomDetail: BarcodeSectionDetailSchema.meta({
    description: 'Optional information to display below the barcode.',
  }).exactOptional(),
  firstTopDetail: BarcodeSectionDetailSchema.meta({
    description:
      'Optional information to display above the barcode. If `secondTopDetail` is defined, this will be displayed to the start side of this detail section.',
  }).exactOptional(),
  secondTopDetail: BarcodeSectionDetailSchema.meta({
    description:
      'Optional second piece of information to display above the barcode. If `firstTopDetail` is defined, this will be displayed to the end side of this detail section.',
  }).exactOptional(),
})

export type CardBarcodeSectionDetails = z.infer<typeof CardBarcodeSectionDetailsSchema>

export const TemplateItemSchema = z.object({
  firstValue: FieldSelectorSchema.meta({
    description:
      'A reference to a field to display. If both `firstValue` and `secondValue` are populated, they will both appear as one item with a slash between them. For example, values A and B would be shown as "A / B".',
  }).exactOptional(),
  predefinedItem: z
    .enum([
      'PREDEFINED_ITEM_UNSPECIFIED',
      'FREQUENT_FLYER_PROGRAM_NAME_AND_NUMBER',
      'frequentFlyerProgramNameAndNumber',
      'FLIGHT_NUMBER_AND_OPERATING_FLIGHT_NUMBER',
      'flightNumberAndOperatingFlightNumber',
    ])
    .meta({
      description:
        'A predefined item to display. Only one of `firstValue` or `predefinedItem` may be set.',
    })
    .exactOptional(),
  secondValue: FieldSelectorSchema.meta({
    description:
      'A reference to a field to display. This may only be populated if the `firstValue` field is populated.',
  }).exactOptional(),
})

export type TemplateItem = z.infer<typeof TemplateItemSchema>

export const CardRowOneItemSchema = z.object({
  item: TemplateItemSchema.meta({
    description: 'The item to be displayed in the row. This item will be automatically centered.',
  }).exactOptional(),
})

export type CardRowOneItem = z.infer<typeof CardRowOneItemSchema>

export const CardRowThreeItemsSchema = z.object({
  endItem: TemplateItemSchema.meta({
    description:
      'The item to be displayed at the end of the row. This item will be aligned to the right.',
  }).exactOptional(),
  middleItem: TemplateItemSchema.meta({
    description:
      'The item to be displayed in the middle of the row. This item will be centered between the start and end items.',
  }).exactOptional(),
  startItem: TemplateItemSchema.meta({
    description:
      'The item to be displayed at the start of the row. This item will be aligned to the left.',
  }).exactOptional(),
})

export type CardRowThreeItems = z.infer<typeof CardRowThreeItemsSchema>

export const CardRowTwoItemsSchema = z.object({
  endItem: TemplateItemSchema.meta({
    description:
      'The item to be displayed at the end of the row. This item will be aligned to the right.',
  }).exactOptional(),
  startItem: TemplateItemSchema.meta({
    description:
      'The item to be displayed at the start of the row. This item will be aligned to the left.',
  }).exactOptional(),
})

export type CardRowTwoItems = z.infer<typeof CardRowTwoItemsSchema>

export const CardRowTemplateInfoSchema = z.object({
  oneItem: CardRowOneItemSchema.meta({
    description:
      'Template for a row containing one item. Exactly one of "one_item", "two_items", "three_items" must be set.',
  }).exactOptional(),
  threeItems: CardRowThreeItemsSchema.meta({
    description:
      'Template for a row containing three items. Exactly one of "one_item", "two_items", "three_items" must be set.',
  }).exactOptional(),
  twoItems: CardRowTwoItemsSchema.meta({
    description:
      'Template for a row containing two items. Exactly one of "one_item", "two_items", "three_items" must be set.',
  }).exactOptional(),
})

export type CardRowTemplateInfo = z.infer<typeof CardRowTemplateInfoSchema>

export const CardTemplateOverrideSchema = z.object({
  cardRowTemplateInfos: z
    .array(CardRowTemplateInfoSchema)
    .meta({
      description:
        'Template information for rows in the card view. At most three rows are allowed to be specified.',
    })
    .exactOptional(),
})

export type CardTemplateOverride = z.infer<typeof CardTemplateOverrideSchema>

export const DetailsItemInfoSchema = z.object({
  item: TemplateItemSchema.meta({
    description: 'The item to be displayed in the details list.',
  }).exactOptional(),
})

export type DetailsItemInfo = z.infer<typeof DetailsItemInfoSchema>

export const DetailsTemplateOverrideSchema = z.object({
  detailsItemInfos: z
    .array(DetailsItemInfoSchema)
    .meta({ description: 'Information for the "nth" item displayed in the details list.' })
    .exactOptional(),
})

export type DetailsTemplateOverride = z.infer<typeof DetailsTemplateOverrideSchema>

export const FirstRowOptionSchema = z.object({
  fieldOption: FieldSelectorSchema.meta({
    description: 'A reference to the field to be displayed in the first row.',
  }).exactOptional(),
  transitOption: z
    .enum([
      'TRANSIT_OPTION_UNSPECIFIED',
      'ORIGIN_AND_DESTINATION_NAMES',
      'originAndDestinationNames',
      'ORIGIN_AND_DESTINATION_CODES',
      'originAndDestinationCodes',
      'ORIGIN_NAME',
      'originName',
    ])
    .exactOptional(),
})

export type FirstRowOption = z.infer<typeof FirstRowOptionSchema>

export const ListTemplateOverrideSchema = z.object({
  firstRowOption: FirstRowOptionSchema.meta({
    description:
      'Specifies from a predefined set of options or from a reference to the field what will be displayed in the first row.',
  }).exactOptional(),
  secondRowOption: FieldSelectorSchema.meta({
    description:
      'A reference to the field to be displayed in the second row. This option is only displayed if there are not multiple user objects in a group. If there is a group, the second row will always display a field shared by all objects.',
  }).exactOptional(),
  thirdRowOption: FieldSelectorSchema.meta({
    description:
      'A reference to the field to be displayed in the third row. This option is only displayed if there are not multiple user objects in a group. If there is a group, the third row will always display the number of objects in the group. Eg: "3 passes"',
  }).exactOptional(),
})

export type ListTemplateOverride = z.infer<typeof ListTemplateOverrideSchema>

export const ClassTemplateInfoSchema = z.object({
  cardBarcodeSectionDetails: CardBarcodeSectionDetailsSchema.meta({
    description: 'Specifies extra information to be displayed above and below the barcode.',
  }).exactOptional(),
  cardTemplateOverride: CardTemplateOverrideSchema.meta({
    description: 'Override for the card view.',
  }).exactOptional(),
  detailsTemplateOverride: DetailsTemplateOverrideSchema.meta({
    description: 'Override for the details view (beneath the card view).',
  }).exactOptional(),
  listTemplateOverride: ListTemplateOverrideSchema.meta({
    description: 'Override for the passes list view.',
  }).exactOptional(),
})

export type ClassTemplateInfo = z.infer<typeof ClassTemplateInfoSchema>

export const ObjectIdSchema = z
  .object({
    bucketName: z
      .string()
      .meta({ description: 'The name of the bucket to which this object belongs.' })
      .exactOptional(),
    generation: z
      .string()
      .meta({
        description:
          'Generation of the object. Generations are monotonically increasing across writes, allowing them to be be compared to determine which generation is newer. If this is omitted in a request, then you are requesting the live object. See http://go/bigstore-versions',
      })
      .exactOptional(),
    objectName: z.string().meta({ description: 'The name of the object.' }).exactOptional(),
  })
  .meta({
    description:
      'This is a copy of the tech.blob.ObjectId proto, which could not be used directly here due to transitive closure issues with JavaScript support; see http://b/8801763.',
  })

export type ObjectId = z.infer<typeof ObjectIdSchema>

export const CompositeMediaSchema = z
  .object({
    blobRef: z
      .string()
      .meta({
        description:
          'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
      })
      .exactOptional(),
    blobstore2Info: Blobstore2InfoSchema.meta({
      description:
        'Blobstore v2 info, set if reference_type is BLOBSTORE_REF and it refers to a v2 blob.',
    }).exactOptional(),
    cosmoBinaryReference: z
      .string()
      .meta({
        description:
          "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
      })
      .exactOptional(),
    crc32cHash: z.uint32().meta({ description: 'crc32.c hash for the payload.' }).exactOptional(),
    inline: z
      .string()
      .meta({ description: 'Media data, set if reference_type is INLINE' })
      .exactOptional(),
    length: z.string().meta({ description: 'Size of the data, in bytes' }).exactOptional(),
    md5Hash: z.string().meta({ description: 'MD5 hash for the payload.' }).exactOptional(),
    objectId: ObjectIdSchema.meta({
      description: 'Reference to a TI Blob, set if reference_type is BIGSTORE_REF.',
    }).exactOptional(),
    path: z
      .string()
      .meta({ description: 'Path to the data, set if reference_type is PATH' })
      .exactOptional(),
    referenceType: z
      .enum(['PATH', 'BLOB_REF', 'INLINE', 'BIGSTORE_REF', 'COSMO_BINARY_REFERENCE'])
      .meta({ description: 'Describes what the field reference contains.' })
      .exactOptional(),
    sha1Hash: z.string().meta({ description: 'SHA-1 hash for the payload.' }).exactOptional(),
  })
  .meta({
    description:
      'A sequence of media data references representing composite data. Introduced to support Bigstore composite objects. For details, visit http://go/bigstore-composites.',
  })

export type CompositeMedia = z.infer<typeof CompositeMediaSchema>

export const ContentTypeInfoSchema = z
  .object({
    bestGuess: z
      .string()
      .meta({ description: "Scotty's best guess of what the content type of the file is." })
      .exactOptional(),
    fromBytes: z
      .string()
      .meta({
        description:
          'The content type of the file derived by looking at specific bytes (i.e. "magic bytes") of the actual file.',
      })
      .exactOptional(),
    fromFileName: z
      .string()
      .meta({
        description:
          'The content type of the file derived from the file extension of the original file name used by the client.',
      })
      .exactOptional(),
    fromHeader: z
      .string()
      .meta({
        description:
          'The content type of the file as specified in the request headers, multipart headers, or RUPIO start request.',
      })
      .exactOptional(),
    fromUrlPath: z
      .string()
      .meta({
        description:
          'The content type of the file derived from the file extension of the URL path. The URL path is assumed to represent a file name (which is typically only true for agents that are providing a REST API).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Detailed Content-Type information from Scotty. The Content-Type of the media will typically be filled in by the header or Scotty's best_guess, but this extended information provides the backend with more information so that it can make a better decision if needed. This is only used on media upload requests from Scotty.",
  })

export type ContentTypeInfo = z.infer<typeof ContentTypeInfoSchema>

export const DeviceContextSchema = z
  .object({
    deviceToken: z
      .string()
      .meta({
        description:
          "If set, redemption information will only be returned to the given device upon activation of the object. This should not be used as a stable identifier to trace a user's device. It can change across different passes for the same device or even across different activations for the same device. When setting this, callers must also set has_linked_device on the object being activated.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Device context associated with the object.' })

export type DeviceContext = z.infer<typeof DeviceContextSchema>

export const DiffChecksumsResponseSchema = z
  .object({
    checksumsLocation: CompositeMediaSchema.meta({
      description:
        'Exactly one of these fields must be populated. If checksums_location is filled, the server will return the corresponding contents to the user. If object_location is filled, the server will calculate the checksums based on the content there and return that to the user. For details on the format of the checksums, see http://go/scotty-diff-protocol.',
    }).exactOptional(),
    chunkSizeBytes: z
      .string()
      .meta({ description: 'The chunk size of checksums. Must be a multiple of 256KB.' })
      .exactOptional(),
    objectLocation: CompositeMediaSchema.meta({
      description:
        'If set, calculate the checksums based on the contents and return them to the caller.',
    }).exactOptional(),
    objectSizeBytes: z
      .string()
      .meta({ description: 'The total size of the server object.' })
      .exactOptional(),
    objectVersion: z
      .string()
      .meta({
        description: 'The object version of the object the checksums are being returned for.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Backend response for a Diff get checksums response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  })

export type DiffChecksumsResponse = z.infer<typeof DiffChecksumsResponseSchema>

export const DiffDownloadResponseSchema = z
  .object({
    objectLocation: CompositeMediaSchema.meta({
      description: 'The original object location.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Backend response for a Diff download response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  })

export type DiffDownloadResponse = z.infer<typeof DiffDownloadResponseSchema>

export const DiffUploadRequestSchema = z
  .object({
    checksumsInfo: CompositeMediaSchema.meta({
      description:
        'The location of the checksums for the new object. Agents must clone the object located here, as the upload server will delete the contents once a response is received. For details on the format of the checksums, see http://go/scotty-diff-protocol.',
    }).exactOptional(),
    objectInfo: CompositeMediaSchema.meta({
      description:
        'The location of the new object. Agents must clone the object located here, as the upload server will delete the contents once a response is received.',
    }).exactOptional(),
    objectVersion: z
      .string()
      .meta({
        description:
          'The object version of the object that is the base version the incoming diff script will be applied to. This field will always be filled in.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  })

export type DiffUploadRequest = z.infer<typeof DiffUploadRequestSchema>

export const DiffUploadResponseSchema = z
  .object({
    objectVersion: z
      .string()
      .meta({
        description:
          'The object version of the object at the server. Must be included in the end notification response. The version in the end notification response must correspond to the new version of the object that is now stored at the server, after the upload.',
      })
      .exactOptional(),
    originalObject: CompositeMediaSchema.meta({
      description:
        'The location of the original file for a diff upload request. Must be filled in if responding to an upload start notification.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Backend response for a Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  })

export type DiffUploadResponse = z.infer<typeof DiffUploadResponseSchema>

export const DiffVersionResponseSchema = z
  .object({
    objectSizeBytes: z
      .string()
      .meta({ description: 'The total size of the server object.' })
      .exactOptional(),
    objectVersion: z
      .string()
      .meta({ description: 'The version of the object stored at the server.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Backend response for a Diff get version response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  })

export type DiffVersionResponse = z.infer<typeof DiffVersionResponseSchema>

export const DiscoverableProgramMerchantSigninInfoSchema = z
  .object({
    signinWebsite: UriSchema.meta({
      description: "The URL to direct the user to for the merchant's signin site.",
    }).exactOptional(),
  })
  .meta({ description: 'Information about the merchant hosted signin flow for a program.' })

export type DiscoverableProgramMerchantSigninInfo = z.infer<
  typeof DiscoverableProgramMerchantSigninInfoSchema
>

export const DiscoverableProgramMerchantSignupInfoSchema = z
  .object({
    signupSharedDatas: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          " User data that is sent in a POST request to the signup website URL. This information is encoded and then shared so that the merchant's website can prefill fields used to enroll the user for the discoverable program.",
      })
      .exactOptional(),
    signupWebsite: UriSchema.meta({
      description: "The URL to direct the user to for the merchant's signup site.",
    }).exactOptional(),
  })
  .meta({ description: 'Information about the merchant hosted signup flow for a program.' })

export type DiscoverableProgramMerchantSignupInfo = z.infer<
  typeof DiscoverableProgramMerchantSignupInfoSchema
>

export const DiscoverableProgramSchema = z
  .object({
    merchantSigninInfo: DiscoverableProgramMerchantSigninInfoSchema.meta({
      description:
        'Information about the ability to signin and add a valuable for this program through a merchant site. Used when MERCHANT_HOSTED_SIGNIN is enabled.',
    }).exactOptional(),
    merchantSignupInfo: DiscoverableProgramMerchantSignupInfoSchema.meta({
      description:
        'Information about the ability to signup and add a valuable for this program through a merchant site. Used when MERCHANT_HOSTED_SIGNUP is enabled.',
    }).exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'TRUSTED_TESTERS',
        'trustedTesters',
        'LIVE',
        'live',
        'DISABLED',
        'disabled',
      ])
      .meta({ description: 'Visibility state of the discoverable program.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Information about how a class may be discovered and instantiated from within the Android Pay app. This is done by searching for a loyalty or gift card program and scanning or manually entering.',
  })

export type DiscoverableProgram = z.infer<typeof DiscoverableProgramSchema>

export const DownloadParametersSchema = z
  .object({
    allowGzipCompression: z
      .boolean()
      .meta({
        description:
          "A boolean to be returned in the response to Scotty. Allows/disallows gzip encoding of the payload content when the server thinks it's advantageous (hence, does not guarantee compression) which allows Scotty to GZip the response to the client.",
      })
      .exactOptional(),
    ignoreRange: z
      .boolean()
      .meta({
        description:
          'Determining whether or not Apiary should skip the inclusion of any Content-Range header on its response to Scotty.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Parameters specific to media downloads.' })

export type DownloadParameters = z.infer<typeof DownloadParametersSchema>

export const EventDateTimeSchema = z.object({
  customDoorsOpenLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the doors open value (`doorsOpen`) on the card detail view. This should only be used if the default "Doors Open" label or one of the `doorsOpenLabel` options is not sufficient. Both `doorsOpenLabel` and `customDoorsOpenLabel` may not be set. If neither is set, the label will default to "Doors Open", localized. If the doors open field is unset, this label will not be used.',
  }).exactOptional(),
  doorsOpen: z
    .string()
    .meta({
      description:
        'The date/time when the doors open at the venue. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the venue. For example, if the event occurs at the 20th hour of June 5th, 2018 at the venue, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the venue is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
    })
    .exactOptional(),
  doorsOpenLabel: z
    .enum(['DOORS_OPEN_LABEL_UNSPECIFIED', 'DOORS_OPEN', 'doorsOpen', 'GATES_OPEN', 'gatesOpen'])
    .meta({
      description:
        'The label to use for the doors open value (`doorsOpen`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `doorsOpenLabel` and `customDoorsOpenLabel` may not be set. If neither is set, the label will default to "Doors Open", localized. If the doors open field is unset, this label will not be used.',
    })
    .exactOptional(),
  end: z
    .string()
    .meta({
      description:
        'The date/time when the event ends. If the event spans multiple days, it should be the end date/time on the last day. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the venue. For example, if the event occurs at the 20th hour of June 5th, 2018 at the venue, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the venue is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventDateTime"`.',
    })
    .exactOptional(),
  start: z
    .string()
    .meta({
      description:
        'The date/time when the event starts. If the event spans multiple days, it should be the start date/time on the first day. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the venue. For example, if the event occurs at the 20th hour of June 5th, 2018 at the venue, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the venue is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
    })
    .exactOptional(),
})

export type EventDateTime = z.infer<typeof EventDateTimeSchema>

export const EventReservationInfoSchema = z.object({
  confirmationCode: z
    .string()
    .meta({
      description:
        'The confirmation code of the event reservation. This may also take the form of an "order number", "confirmation number", "reservation number", or other equivalent.',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventReservationInfo"`.',
    })
    .exactOptional(),
})

export type EventReservationInfo = z.infer<typeof EventReservationInfoSchema>

export const EventSeatSchema = z.object({
  gate: LocalizedStringSchema.meta({
    description:
      'The gate the ticket holder should enter to get to their seat, such as "A" or "West". This field is localizable so you may translate words or use different alphabets for the characters in an identifier.',
  }).exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventSeat"`.',
    })
    .exactOptional(),
  row: LocalizedStringSchema.meta({
    description:
      'The row of the seat, such as "1", E", "BB", or "A5". This field is localizable so you may translate words or use different alphabets for the characters in an identifier.',
  }).exactOptional(),
  seat: LocalizedStringSchema.meta({
    description:
      'The seat number, such as "1", "2", "3", or any other seat identifier. This field is localizable so you may translate words or use different alphabets for the characters in an identifier.',
  }).exactOptional(),
  section: LocalizedStringSchema.meta({
    description:
      'The section of the seat, such as "121". This field is localizable so you may translate words or use different alphabets for the characters in an identifier.',
  }).exactOptional(),
})

export type EventSeat = z.infer<typeof EventSeatSchema>

export const ImageModuleDataSchema = z.object({
  id: z
    .string()
    .meta({
      description:
        'The ID associated with an image module. This field is here to enable ease of management of image modules.',
    })
    .exactOptional(),
  mainImage: ImageSchema.meta({ description: 'A 100% width image.' }).exactOptional(),
})

export type ImageModuleData = z.infer<typeof ImageModuleDataSchema>

export const LabelValueSchema = z
  .object({
    label: z
      .string()
      .meta({
        description:
          'The label for a specific row and column. Recommended maximum is 15 characters for a two-column layout and 30 characters for a one-column layout.',
      })
      .exactOptional(),
    localizedLabel: LocalizedStringSchema.meta({
      description:
        'Translated strings for the label. Recommended maximum is 15 characters for a two-column layout and 30 characters for a one-column layout.',
    }).exactOptional(),
    localizedValue: LocalizedStringSchema.meta({
      description:
        'Translated strings for the value. Recommended maximum is 15 characters for a two-column layout and 30 characters for a one-column layout.',
    }).exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The value for a specific row and column. Recommended maximum is 15 characters for a two-column layout and 30 characters for a one-column layout.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A pair of text strings to be displayed in the details view. Note we no longer display LabelValue/LabelValueRow as a table, instead a list of items.',
  })

export type LabelValue = z.infer<typeof LabelValueSchema>

export const LabelValueRowSchema = z.object({
  columns: z
    .array(LabelValueSchema)
    .meta({
      description:
        'A list of labels and values. These will be displayed in a singular column, one after the other, not in multiple columns, despite the field name.',
    })
    .exactOptional(),
})

export type LabelValueRow = z.infer<typeof LabelValueRowSchema>

export const InfoModuleDataSchema = z.object({
  labelValueRows: z
    .array(LabelValueRowSchema)
    .meta({
      description:
        'A list of collections of labels and values. These will be displayed one after the other in a singular column.',
    })
    .exactOptional(),
  showLastUpdateTime: z.boolean().exactOptional(),
})

export type InfoModuleData = z.infer<typeof InfoModuleDataSchema>

export const LinksModuleDataSchema = z.object({
  uris: z.array(UriSchema).meta({ description: 'The list of URIs.' }).exactOptional(),
})

export type LinksModuleData = z.infer<typeof LinksModuleDataSchema>

export const LatLongPointSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#latLongPoint"`.',
    })
    .exactOptional(),
  latitude: z
    .number()
    .meta({
      description:
        'The latitude specified as any value in the range of -90.0 through +90.0, both inclusive. Values outside these bounds will be rejected.',
    })
    .exactOptional(),
  longitude: z
    .number()
    .meta({
      description:
        'The longitude specified in the range -180.0 through +180.0, both inclusive. Values outside these bounds will be rejected.',
    })
    .exactOptional(),
})

export type LatLongPoint = z.infer<typeof LatLongPointSchema>

export const ReviewSchema = z.object({ comments: z.string().exactOptional() })

export type Review = z.infer<typeof ReviewSchema>

export const SecurityAnimationSchema = z.object({
  animationType: z
    .enum(['ANIMATION_UNSPECIFIED', 'FOIL_SHIMMER', 'foilShimmer'])
    .meta({ description: 'Type of animation.' })
    .exactOptional(),
})

export type SecurityAnimation = z.infer<typeof SecurityAnimationSchema>

export const TextModuleDataSchema = z
  .object({
    body: z
      .string()
      .meta({
        description:
          'The body of the Text Module, which is defined as an uninterrupted string. Recommended maximum length is 500 characters to ensure full string is displayed on smaller screens.',
      })
      .exactOptional(),
    header: z
      .string()
      .meta({
        description:
          'The header of the Text Module. Recommended maximum length is 35 characters to ensure full string is displayed on smaller screens.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'The ID associated with a text module. This field is here to enable ease of management of text modules.',
      })
      .exactOptional(),
    localizedBody: LocalizedStringSchema.meta({
      description:
        'Translated strings for the body. Recommended maximum length is 500 characters to ensure full string is displayed on smaller screens.',
    }).exactOptional(),
    localizedHeader: LocalizedStringSchema.meta({
      description:
        'Translated strings for the header. Recommended maximum length is 35 characters to ensure full string is displayed on smaller screens.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Data for Text module. All fields are optional. Header will be displayed if available, different types of bodies will be concatenated if they are defined.',
  })

export type TextModuleData = z.infer<typeof TextModuleDataSchema>

export const EventVenueSchema = z.object({
  address: LocalizedStringSchema.meta({
    description:
      'The address of the venue, such as "24 Willie Mays Plaza\\nSan Francisco, CA 94107". Address lines are separated by line feed (`\\n`) characters. This is required.',
  }).exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventVenue"`.',
    })
    .exactOptional(),
  name: LocalizedStringSchema.meta({
    description: 'The name of the venue, such as "AT&T Park". This is required.',
  }).exactOptional(),
})

export type EventVenue = z.infer<typeof EventVenueSchema>

export const EventTicketClassSchema = z.object({
  allowMultipleUsersPerObject: z
    .boolean()
    .meta({ description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.' })
    .exactOptional(),
  callbackOptions: CallbackOptionsSchema.meta({
    description:
      'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
  }).exactOptional(),
  classTemplateInfo: ClassTemplateInfoSchema.meta({
    description:
      'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
  }).exactOptional(),
  confirmationCodeLabel: z
    .enum([
      'CONFIRMATION_CODE_LABEL_UNSPECIFIED',
      'CONFIRMATION_CODE',
      'confirmationCode',
      'CONFIRMATION_NUMBER',
      'confirmationNumber',
      'ORDER_NUMBER',
      'orderNumber',
      'RESERVATION_NUMBER',
      'reservationNumber',
    ])
    .meta({
      description:
        'The label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
    })
    .exactOptional(),
  countryCode: z
    .string()
    .meta({
      description:
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
    })
    .exactOptional(),
  customConfirmationCodeLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the confirmation code value (`eventTicketObject.reservationInfo.confirmationCode`) on the card detail view. This should only be used if the default "Confirmation Code" label or one of the `confirmationCodeLabel` options is not sufficient. Both `confirmationCodeLabel` and `customConfirmationCodeLabel` may not be set. If neither is set, the label will default to "Confirmation Code", localized. If the confirmation code field is unset, this label will not be used.',
  }).exactOptional(),
  customGateLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. This should only be used if the default "Gate" label or one of the `gateLabel` options is not sufficient. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
  }).exactOptional(),
  customRowLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. This should only be used if the default "Row" label or one of the `rowLabel` options is not sufficient. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
  }).exactOptional(),
  customSeatLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. This should only be used if the default "Seat" label or one of the `seatLabel` options is not sufficient. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
  }).exactOptional(),
  customSectionLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. This should only be used if the default "Section" label or one of the `sectionLabel` options is not sufficient. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
  }).exactOptional(),
  dateTime: EventDateTimeSchema.meta({
    description: 'The date & time information of the event.',
  }).exactOptional(),
  enableSmartTap: z
    .boolean()
    .meta({
      description:
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    })
    .exactOptional(),
  eventId: z
    .string()
    .meta({
      description:
        'The ID of the event. This ID should be unique for every event in an account. It is used to group tickets together if the user has saved multiple tickets for the same event. It can be at most 64 characters. If provided, the grouping will be stable. Be wary of unintentional collision to avoid grouping tickets that should not be grouped. If you use only one class per event, you can simply set this to the `classId` (with or without the issuer ID portion). If not provided, the platform will attempt to use other data to group tickets (potentially unstable).',
    })
    .exactOptional(),
  eventName: LocalizedStringSchema.meta({
    description: 'Required. The name of the event, such as "LA Dodgers at SF Giants".',
  }).exactOptional(),
  finePrint: LocalizedStringSchema.meta({
    description: 'The fine print, terms, or conditions of the ticket.',
  }).exactOptional(),
  gateLabel: z
    .enum(['GATE_LABEL_UNSPECIFIED', 'GATE', 'gate', 'DOOR', 'door', 'ENTRANCE', 'entrance'])
    .meta({
      description:
        'The label to use for the gate value (`eventTicketObject.seatInfo.gate`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `gateLabel` and `customGateLabel` may not be set. If neither is set, the label will default to "Gate", localized. If the gate field is unset, this label will not be used.',
    })
    .exactOptional(),
  heroImage: ImageSchema.meta({
    description:
      'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
  }).exactOptional(),
  hexBackgroundColor: z
    .string()
    .meta({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    })
    .exactOptional(),
  homepageUri: UriSchema.meta({
    description:
      "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
  }).exactOptional(),
  id: z
    .string()
    .meta({
      description:
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    })
    .exactOptional(),
  imageModulesData: z
    .array(ImageModuleDataSchema)
    .meta({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    })
    .exactOptional(),
  infoModuleData: InfoModuleDataSchema.meta({
    description: 'Deprecated. Use textModulesData instead.',
  }).exactOptional(),
  issuerName: z
    .string()
    .meta({
      description:
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketClass"`.',
    })
    .exactOptional(),
  linksModuleData: LinksModuleDataSchema.meta({
    description:
      'Links module data. If links module data is also defined on the object, both will be displayed.',
  }).exactOptional(),
  localizedIssuerName: LocalizedStringSchema.meta({
    description:
      'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
  }).exactOptional(),
  locations: z
    .array(LatLongPointSchema)
    .meta({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    })
    .exactOptional(),
  logo: ImageSchema.meta({
    description:
      'The logo image of the ticket. This image is displayed in the card detail view of the app.',
  }).exactOptional(),
  messages: z
    .array(MessageSchema)
    .meta({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    })
    .exactOptional(),
  multipleDevicesAndHoldersAllowedStatus: z
    .enum([
      'STATUS_UNSPECIFIED',
      'MULTIPLE_HOLDERS',
      'multipleHolders',
      'ONE_USER_ALL_DEVICES',
      'oneUserAllDevices',
      'ONE_USER_ONE_DEVICE',
      'oneUserOneDevice',
    ])
    .meta({
      description:
        'Identifies whether multiple users and devices will save the same object referencing this class.',
    })
    .exactOptional(),
  redemptionIssuers: z
    .array(z.string())
    .meta({
      description:
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    })
    .exactOptional(),
  review: ReviewSchema.meta({
    description:
      'The review comments set by the platform when a class is marked `approved` or `rejected`.',
  }).exactOptional(),
  reviewStatus: z
    .enum([
      'REVIEW_STATUS_UNSPECIFIED',
      'UNDER_REVIEW',
      'underReview',
      'APPROVED',
      'approved',
      'REJECTED',
      'rejected',
      'DRAFT',
      'draft',
    ])
    .meta({
      description:
        'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
    })
    .exactOptional(),
  rowLabel: z
    .enum(['ROW_LABEL_UNSPECIFIED', 'ROW', 'row'])
    .meta({
      description:
        'The label to use for the row value (`eventTicketObject.seatInfo.row`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `rowLabel` and `customRowLabel` may not be set. If neither is set, the label will default to "Row", localized. If the row field is unset, this label will not be used.',
    })
    .exactOptional(),
  seatLabel: z
    .enum(['SEAT_LABEL_UNSPECIFIED', 'SEAT', 'seat'])
    .meta({
      description:
        'The label to use for the seat value (`eventTicketObject.seatInfo.seat`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `seatLabel` and `customSeatLabel` may not be set. If neither is set, the label will default to "Seat", localized. If the seat field is unset, this label will not be used.',
    })
    .exactOptional(),
  sectionLabel: z
    .enum(['SECTION_LABEL_UNSPECIFIED', 'SECTION', 'section', 'THEATER', 'theater'])
    .meta({
      description:
        'The label to use for the section value (`eventTicketObject.seatInfo.section`) on the card detail view. Each available option maps to a set of localized strings, so that translations are shown to the user based on their locale. Both `sectionLabel` and `customSectionLabel` may not be set. If neither is set, the label will default to "Section", localized. If the section field is unset, this label will not be used.',
    })
    .exactOptional(),
  securityAnimation: SecurityAnimationSchema.meta({
    description:
      'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
  }).exactOptional(),
  textModulesData: z
    .array(TextModuleDataSchema)
    .meta({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    })
    .exactOptional(),
  venue: EventVenueSchema.meta({ description: 'Event venue details.' }).exactOptional(),
  version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
  viewUnlockRequirement: z
    .enum(['VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED', 'UNLOCK_NOT_REQUIRED', 'UNLOCK_REQUIRED_TO_VIEW'])
    .meta({ description: 'View Unlock Requirement options for the event ticket.' })
    .exactOptional(),
  wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
})

export type EventTicketClass = z.infer<typeof EventTicketClassSchema>

export const EventTicketClassAddMessageResponseSchema = z.object({
  resource: EventTicketClassSchema.meta({
    description: 'The updated EventTicketClass resource.',
  }).exactOptional(),
})

export type EventTicketClassAddMessageResponse = z.infer<
  typeof EventTicketClassAddMessageResponseSchema
>

export const PaginationSchema = z.object({
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#pagination"`.',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'Page token to send to fetch the next page.' })
    .exactOptional(),
  resultsPerPage: z
    .int32()
    .meta({ description: 'Number of results returned in this page.' })
    .exactOptional(),
})

export type Pagination = z.infer<typeof PaginationSchema>

export const EventTicketClassListResponseSchema = z.object({
  pagination: PaginationSchema.meta({ description: 'Pagination of the response.' }).exactOptional(),
  resources: z
    .array(EventTicketClassSchema)
    .meta({ description: 'Resources corresponding to the list request.' })
    .exactOptional(),
})

export type EventTicketClassListResponse = z.infer<typeof EventTicketClassListResponseSchema>

export const MoneySchema = z.object({
  currencyCode: z
    .string()
    .meta({ description: 'The currency code, such as "USD" or "EUR."' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#money"`.',
    })
    .exactOptional(),
  micros: z
    .string()
    .meta({
      description:
        'The unit of money amount in micros. For example, $1 USD would be represented as 1000000 micros.',
    })
    .exactOptional(),
})

export type Money = z.infer<typeof MoneySchema>

export const GroupingInfoSchema = z.object({
  groupingId: z
    .string()
    .meta({
      description:
        'Optional grouping ID for grouping the passes with the same ID visually together. Grouping with different types of passes is allowed.',
    })
    .exactOptional(),
  sortIndex: z
    .int32()
    .meta({
      description:
        'Optional index for sorting the passes when they are grouped with other passes. Passes with lower sort index are shown before passes with higher sort index. If unspecified, the value is assumed to be INT_MAX. For two passes with the same sort index, the sorting behavior is undefined.',
    })
    .exactOptional(),
})

export type GroupingInfo = z.infer<typeof GroupingInfoSchema>

export const PassConstraintsSchema = z
  .object({
    screenshotEligibility: z
      .enum(['SCREENSHOT_ELIGIBILITY_UNSPECIFIED', 'ELIGIBLE', 'INELIGIBLE'])
      .meta({ description: 'The screenshot eligibility for the pass.' })
      .exactOptional(),
  })
  .meta({ description: 'Container for any constraints that may be placed on passes.' })

export type PassConstraints = z.infer<typeof PassConstraintsSchema>

export const RotatingBarcodeTotpDetailsTotpParametersSchema = z
  .object({
    key: z
      .string()
      .meta({
        description:
          'The secret key used for the TOTP value generation, encoded as a Base16 string.',
      })
      .exactOptional(),
    valueLength: z
      .int32()
      .meta({ description: 'The length of the TOTP value in decimal digits.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration for the key and value length. See https://www.rfc-editor.org/rfc/rfc4226#section-5.3',
  })

export type RotatingBarcodeTotpDetailsTotpParameters = z.infer<
  typeof RotatingBarcodeTotpDetailsTotpParametersSchema
>

export const RotatingBarcodeTotpDetailsSchema = z
  .object({
    algorithm: z
      .enum(['TOTP_ALGORITHM_UNSPECIFIED', 'TOTP_SHA1'])
      .meta({ description: 'The TOTP algorithm used to generate the OTP.' })
      .exactOptional(),
    parameters: z
      .array(RotatingBarcodeTotpDetailsTotpParametersSchema)
      .meta({
        description:
          'The TOTP parameters for each of the {totp_value_*} substitutions. The TotpParameters at index n is used for the {totp_value_n} substitution.',
      })
      .exactOptional(),
    periodMillis: z
      .string()
      .meta({
        description: 'The time interval used for the TOTP value generation, in milliseconds.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration for the time-based OTP substitutions. See https://tools.ietf.org/html/rfc6238',
  })

export type RotatingBarcodeTotpDetails = z.infer<typeof RotatingBarcodeTotpDetailsSchema>

export const RotatingBarcodeSchema = z.object({
  alternateText: z
    .string()
    .meta({
      description:
        'An optional text that will override the default text that shows under the barcode. This field is intended for a human readable equivalent of the barcode value, used when the barcode cannot be scanned.',
    })
    .exactOptional(),
  renderEncoding: z
    .enum(['RENDER_ENCODING_UNSPECIFIED', 'UTF_8'])
    .meta({
      description:
        'The render encoding for the barcode. When specified, barcode is rendered in the given encoding. Otherwise best known encoding is chosen by Google.',
    })
    .exactOptional(),
  showCodeText: LocalizedStringSchema.meta({
    description:
      'Optional text that will be shown when the barcode is hidden behind a click action. This happens in cases where a pass has Smart Tap enabled. If not specified, a default is chosen by Google.',
  }).exactOptional(),
  totpDetails: RotatingBarcodeTotpDetailsSchema.meta({
    description: 'Details used to evaluate the {totp_value_n} substitutions.',
  }).exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({ description: 'The type of this barcode.' })
    .exactOptional(),
  valuePattern: z
    .string()
    .meta({
      description:
        'String encoded barcode value. This string supports the following substitutions: * {totp_value_n}: Replaced with the TOTP value (see TotpDetails.parameters). * {totp_timestamp_millis}: Replaced with the timestamp (millis since epoch) at which the barcode was generated. * {totp_timestamp_seconds}: Replaced with the timestamp (seconds since epoch) at which the barcode was generated.',
    })
    .exactOptional(),
})

export type RotatingBarcode = z.infer<typeof RotatingBarcodeSchema>

export const EventTicketObjectSchema = z.object({
  appLinkData: AppLinkDataSchema.meta({
    description: 'Optional information about the partner app link.',
  }).exactOptional(),
  barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
  classId: z
    .string()
    .meta({
      description:
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
    })
    .exactOptional(),
  classReference: EventTicketClassSchema.meta({
    description:
      'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
  }).exactOptional(),
  disableExpirationNotification: z
    .boolean()
    .meta({
      description:
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
    })
    .exactOptional(),
  faceValue: MoneySchema.meta({
    description:
      'The face value of the ticket, matching what would be printed on a physical version of the ticket.',
  }).exactOptional(),
  groupingInfo: GroupingInfoSchema.meta({
    description: 'Information that controls how passes are grouped together.',
  }).exactOptional(),
  hasLinkedDevice: z
    .boolean()
    .meta({
      description:
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
    })
    .exactOptional(),
  hasUsers: z
    .boolean()
    .meta({ description: 'Indicates if the object has users. This field is set by the platform.' })
    .exactOptional(),
  heroImage: ImageSchema.meta({
    description:
      'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
  }).exactOptional(),
  hexBackgroundColor: z
    .string()
    .meta({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description:
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    })
    .exactOptional(),
  imageModulesData: z
    .array(ImageModuleDataSchema)
    .meta({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    })
    .exactOptional(),
  infoModuleData: InfoModuleDataSchema.meta({
    description: 'Deprecated. Use textModulesData instead.',
  }).exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#eventTicketObject"`.',
    })
    .exactOptional(),
  linkedOfferIds: z
    .array(z.string())
    .meta({
      description:
        'A list of offer objects linked to this event ticket. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
    })
    .exactOptional(),
  linksModuleData: LinksModuleDataSchema.meta({
    description:
      'Links module data. If links module data is also defined on the class, both will be displayed.',
  }).exactOptional(),
  locations: z
    .array(LatLongPointSchema)
    .meta({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    })
    .exactOptional(),
  messages: z
    .array(MessageSchema)
    .meta({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    })
    .exactOptional(),
  passConstraints: PassConstraintsSchema.meta({
    description: 'Pass constraints for the object.',
  }).exactOptional(),
  reservationInfo: EventReservationInfoSchema.meta({
    description:
      'Reservation details for this ticket. This is expected to be shared amongst all tickets that were purchased in the same order.',
  }).exactOptional(),
  rotatingBarcode: RotatingBarcodeSchema.meta({
    description: 'The rotating barcode type and value.',
  }).exactOptional(),
  seatInfo: EventSeatSchema.meta({
    description: 'Seating details for this ticket.',
  }).exactOptional(),
  smartTapRedemptionValue: z
    .string()
    .meta({
      description:
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
    })
    .exactOptional(),
  state: z
    .enum([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'active',
      'COMPLETED',
      'completed',
      'EXPIRED',
      'expired',
      'INACTIVE',
      'inactive',
    ])
    .meta({
      description:
        'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
    })
    .exactOptional(),
  textModulesData: z
    .array(TextModuleDataSchema)
    .meta({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    })
    .exactOptional(),
  ticketHolderName: z
    .string()
    .meta({
      description:
        'Name of the ticket holder, if the ticket is assigned to a person. E.g. "John Doe" or "Jane Doe".',
    })
    .exactOptional(),
  ticketNumber: z
    .string()
    .meta({
      description:
        "The number of the ticket. This can be a unique identifier across all tickets in an issuer's system, all tickets for the event (e.g. XYZ1234512345), or all tickets in the order (1, 2, 3, etc.).",
    })
    .exactOptional(),
  ticketType: LocalizedStringSchema.meta({
    description: 'The type of the ticket, such as "Adult" or "Child", or "VIP" or "Standard".',
  }).exactOptional(),
  validTimeInterval: TimeIntervalSchema.meta({
    description:
      "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
  }).exactOptional(),
  version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
})

export type EventTicketObject = z.infer<typeof EventTicketObjectSchema>

export const EventTicketObjectAddMessageResponseSchema = z.object({
  resource: EventTicketObjectSchema.meta({
    description: 'The updated EventTicketObject resource.',
  }).exactOptional(),
})

export type EventTicketObjectAddMessageResponse = z.infer<
  typeof EventTicketObjectAddMessageResponseSchema
>

export const EventTicketObjectListResponseSchema = z.object({
  pagination: PaginationSchema.meta({ description: 'Pagination of the response.' }).exactOptional(),
  resources: z
    .array(EventTicketObjectSchema)
    .meta({ description: 'Resources corresponding to the list request.' })
    .exactOptional(),
})

export type EventTicketObjectListResponse = z.infer<typeof EventTicketObjectListResponseSchema>

export const ExpiryNotificationSchema = z
  .object({
    enableNotification: z
      .boolean()
      .meta({ description: 'Indicates if the object needs to have expiry notification enabled.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates that the issuer would like GooglePay to send expiry notifications 2 days prior to the card expiration.',
  })

export type ExpiryNotification = z.infer<typeof ExpiryNotificationSchema>

export const FlightCarrierSchema = z.object({
  airlineAllianceLogo: ImageSchema.meta({
    description:
      'A logo for the airline alliance, displayed above the QR code that the passenger scans to board.',
  }).exactOptional(),
  airlineLogo: ImageSchema.meta({
    description:
      'A logo for the airline described by carrierIataCode and localizedAirlineName. This logo will be rendered at the top of the detailed card view.',
  }).exactOptional(),
  airlineName: LocalizedStringSchema.meta({
    description:
      'A localized name of the airline specified by carrierIataCode. If unset, `issuer_name` or `localized_issuer_name` from `FlightClass` will be used for display purposes. eg: "Swiss Air" for "LX"',
  }).exactOptional(),
  carrierIataCode: z
    .string()
    .meta({
      description:
        'Two character IATA airline code of the marketing carrier (as opposed to operating carrier). Exactly one of this or `carrierIcaoCode` needs to be provided for `carrier` and `operatingCarrier`. eg: "LX" for Swiss Air',
    })
    .exactOptional(),
  carrierIcaoCode: z
    .string()
    .meta({
      description:
        'Three character ICAO airline code of the marketing carrier (as opposed to operating carrier). Exactly one of this or `carrierIataCode` needs to be provided for `carrier` and `operatingCarrier`. eg: "EZY" for Easy Jet',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightCarrier"`.',
    })
    .exactOptional(),
})

export type FlightCarrier = z.infer<typeof FlightCarrierSchema>

export const FlightHeaderSchema = z.object({
  carrier: FlightCarrierSchema.meta({
    description:
      'Information about airline carrier. This is a required property of `flightHeader`.',
  }).exactOptional(),
  flightNumber: z
    .string()
    .meta({
      description:
        'The flight number without IATA carrier code. This field should contain only digits. This is a required property of `flightHeader`. eg: "123"',
    })
    .exactOptional(),
  flightNumberDisplayOverride: z
    .string()
    .meta({
      description:
        'Override value to use for flight number. The default value used for display purposes is carrier + flight_number. If a different value needs to be shown to passengers, use this field to override the default behavior. eg: "XX1234 / YY576"',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightHeader"`.',
    })
    .exactOptional(),
  operatingCarrier: FlightCarrierSchema.meta({
    description: 'Information about operating airline carrier.',
  }).exactOptional(),
  operatingFlightNumber: z
    .string()
    .meta({
      description:
        'The flight number used by the operating carrier without IATA carrier code. This field should contain only digits. eg: "234"',
    })
    .exactOptional(),
})

export type FlightHeader = z.infer<typeof FlightHeaderSchema>

export const FlightClassSchema = z.object({
  allowMultipleUsersPerObject: z
    .boolean()
    .meta({ description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.' })
    .exactOptional(),
  boardingAndSeatingPolicy: BoardingAndSeatingPolicySchema.meta({
    description:
      'Policies for boarding and seating. These will inform which labels will be shown to users.',
  }).exactOptional(),
  callbackOptions: CallbackOptionsSchema.meta({
    description:
      'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
  }).exactOptional(),
  classTemplateInfo: ClassTemplateInfoSchema.meta({
    description:
      'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
  }).exactOptional(),
  countryCode: z
    .string()
    .meta({
      description:
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
    })
    .exactOptional(),
  destination: AirportInfoSchema.meta({
    description: 'Required. Destination airport.',
  }).exactOptional(),
  enableSmartTap: z
    .boolean()
    .meta({
      description:
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    })
    .exactOptional(),
  flightHeader: FlightHeaderSchema.meta({
    description: 'Required. Information about the flight carrier and number.',
  }).exactOptional(),
  flightStatus: z
    .enum([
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
    ])
    .meta({
      description:
        'Status of this flight. If unset, Google will compute status based on data from other sources, such as FlightStats, etc. Note: Google-computed status will not be returned in API responses.',
    })
    .exactOptional(),
  heroImage: ImageSchema.meta({
    description:
      'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
  }).exactOptional(),
  hexBackgroundColor: z
    .string()
    .meta({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    })
    .exactOptional(),
  homepageUri: UriSchema.meta({
    description:
      "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
  }).exactOptional(),
  id: z
    .string()
    .meta({
      description:
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    })
    .exactOptional(),
  imageModulesData: z
    .array(ImageModuleDataSchema)
    .meta({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    })
    .exactOptional(),
  infoModuleData: InfoModuleDataSchema.meta({
    description: 'Deprecated. Use textModulesData instead.',
  }).exactOptional(),
  issuerName: z
    .string()
    .meta({
      description:
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightClass"`.',
    })
    .exactOptional(),
  languageOverride: z
    .string()
    .meta({
      description:
        'If this field is present, boarding passes served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
    })
    .exactOptional(),
  linksModuleData: LinksModuleDataSchema.meta({
    description:
      'Links module data. If links module data is also defined on the object, both will be displayed.',
  }).exactOptional(),
  localBoardingDateTime: z
    .string()
    .meta({
      description:
        'The boarding time as it would be printed on the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
    })
    .exactOptional(),
  localEstimatedOrActualArrivalDateTime: z
    .string()
    .meta({
      description:
        'The estimated time the aircraft plans to reach the destination gate (not the runway) or the actual time it reached the gate. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already arrived at the gate. Google will use it to inform the user that the flight has arrived at the gate. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
    })
    .exactOptional(),
  localEstimatedOrActualDepartureDateTime: z
    .string()
    .meta({
      description:
        'The estimated time the aircraft plans to pull from the gate or the actual time the aircraft already pulled from the gate. Note: This is not the runway time. This field should be set if at least one of the below is true: - It differs from the scheduled time. Google will use it to calculate the delay. - The aircraft already pulled from the gate. Google will use it to inform the user when the flight actually departed. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport. If this is not set, Google will set it based on data from other sources.',
    })
    .exactOptional(),
  localGateClosingDateTime: z
    .string()
    .meta({
      description:
        'The gate closing time as it would be printed on the boarding pass. Do not set this field if you do not want to print it in the boarding pass. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
    })
    .exactOptional(),
  localScheduledArrivalDateTime: z
    .string()
    .meta({
      description:
        'The scheduled time the aircraft plans to reach the destination gate (not the runway). Note: This field should not change too close to the flight time. For updates to departure times (delays, etc), please set `localEstimatedOrActualArrivalDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on arrival airport. If this is not set, Google will set it based on data from other sources.',
    })
    .exactOptional(),
  localScheduledDepartureDateTime: z
    .string()
    .meta({
      description:
        'Required. The scheduled date and time when the aircraft is expected to depart the gate (not the runway) Note: This field should not change too close to the departure time. For updates to departure times (delays, etc), please set `localEstimatedOrActualDepartureDateTime`. This is an ISO 8601 extended format date/time without an offset. Time may be specified up to millisecond precision. eg: `2027-03-05T06:30:00` This should be the local date/time at the airport (not a UTC time). Google will reject the request if UTC offset is provided. Time zones will be calculated by Google based on departure airport.',
    })
    .exactOptional(),
  localizedIssuerName: LocalizedStringSchema.meta({
    description:
      'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
  }).exactOptional(),
  locations: z
    .array(LatLongPointSchema)
    .meta({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    })
    .exactOptional(),
  messages: z
    .array(MessageSchema)
    .meta({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    })
    .exactOptional(),
  multipleDevicesAndHoldersAllowedStatus: z
    .enum([
      'STATUS_UNSPECIFIED',
      'MULTIPLE_HOLDERS',
      'multipleHolders',
      'ONE_USER_ALL_DEVICES',
      'oneUserAllDevices',
      'ONE_USER_ONE_DEVICE',
      'oneUserOneDevice',
    ])
    .meta({
      description:
        'Identifies whether multiple users and devices will save the same object referencing this class.',
    })
    .exactOptional(),
  origin: AirportInfoSchema.meta({ description: 'Required. Origin airport.' }).exactOptional(),
  redemptionIssuers: z
    .array(z.string())
    .meta({
      description:
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    })
    .exactOptional(),
  review: ReviewSchema.meta({
    description:
      'The review comments set by the platform when a class is marked `approved` or `rejected`.',
  }).exactOptional(),
  reviewStatus: z
    .enum([
      'REVIEW_STATUS_UNSPECIFIED',
      'UNDER_REVIEW',
      'underReview',
      'APPROVED',
      'approved',
      'REJECTED',
      'rejected',
      'DRAFT',
      'draft',
    ])
    .meta({
      description:
        'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
    })
    .exactOptional(),
  securityAnimation: SecurityAnimationSchema.meta({
    description:
      'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
  }).exactOptional(),
  textModulesData: z
    .array(TextModuleDataSchema)
    .meta({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    })
    .exactOptional(),
  version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
  viewUnlockRequirement: z
    .enum(['VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED', 'UNLOCK_NOT_REQUIRED', 'UNLOCK_REQUIRED_TO_VIEW'])
    .meta({ description: 'View Unlock Requirement options for the boarding pass.' })
    .exactOptional(),
  wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
})

export type FlightClass = z.infer<typeof FlightClassSchema>

export const FlightClassAddMessageResponseSchema = z.object({
  resource: FlightClassSchema.meta({
    description: 'The updated FlightClass resource.',
  }).exactOptional(),
})

export type FlightClassAddMessageResponse = z.infer<typeof FlightClassAddMessageResponseSchema>

export const FlightClassListResponseSchema = z.object({
  pagination: PaginationSchema.meta({ description: 'Pagination of the response.' }).exactOptional(),
  resources: z
    .array(FlightClassSchema)
    .meta({ description: 'Resources corresponding to the list request.' })
    .exactOptional(),
})

export type FlightClassListResponse = z.infer<typeof FlightClassListResponseSchema>

export const FrequentFlyerInfoSchema = z.object({
  frequentFlyerNumber: z
    .string()
    .meta({
      description:
        'Frequent flyer number. Required for each nested object of kind `walletobjects#frequentFlyerInfo`.',
    })
    .exactOptional(),
  frequentFlyerProgramName: LocalizedStringSchema.meta({
    description: 'Frequent flyer program name. eg: "Lufthansa Miles & More"',
  }).exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#frequentFlyerInfo"`.',
    })
    .exactOptional(),
})

export type FrequentFlyerInfo = z.infer<typeof FrequentFlyerInfoSchema>

export const ReservationInfoSchema = z.object({
  confirmationCode: z
    .string()
    .meta({
      description:
        'Confirmation code needed to check into this flight. This is the number that the passenger would enter into a kiosk at the airport to look up the flight and print a boarding pass.',
    })
    .exactOptional(),
  eticketNumber: z.string().meta({ description: 'E-ticket number.' }).exactOptional(),
  frequentFlyerInfo: FrequentFlyerInfoSchema.meta({
    description: 'Frequent flyer membership information.',
  }).exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#reservationInfo"`.',
    })
    .exactOptional(),
})

export type ReservationInfo = z.infer<typeof ReservationInfoSchema>

export const FlightObjectSchema = z.object({
  appLinkData: AppLinkDataSchema.meta({
    description: 'Optional information about the partner app link.',
  }).exactOptional(),
  barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
  boardingAndSeatingInfo: BoardingAndSeatingInfoSchema.meta({
    description: 'Passenger specific information about boarding and seating.',
  }).exactOptional(),
  classId: z
    .string()
    .meta({
      description:
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
    })
    .exactOptional(),
  classReference: FlightClassSchema.meta({
    description:
      'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
  }).exactOptional(),
  disableExpirationNotification: z
    .boolean()
    .meta({
      description:
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for Flights.',
    })
    .exactOptional(),
  groupingInfo: GroupingInfoSchema.meta({
    description: 'Information that controls how passes are grouped together.',
  }).exactOptional(),
  hasLinkedDevice: z
    .boolean()
    .meta({
      description:
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
    })
    .exactOptional(),
  hasUsers: z
    .boolean()
    .meta({ description: 'Indicates if the object has users. This field is set by the platform.' })
    .exactOptional(),
  heroImage: ImageSchema.meta({
    description:
      'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
  }).exactOptional(),
  hexBackgroundColor: z
    .string()
    .meta({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description:
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    })
    .exactOptional(),
  imageModulesData: z
    .array(ImageModuleDataSchema)
    .meta({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    })
    .exactOptional(),
  infoModuleData: InfoModuleDataSchema.meta({
    description: 'Deprecated. Use textModulesData instead.',
  }).exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#flightObject"`.',
    })
    .exactOptional(),
  linksModuleData: LinksModuleDataSchema.meta({
    description:
      'Links module data. If links module data is also defined on the class, both will be displayed.',
  }).exactOptional(),
  locations: z
    .array(LatLongPointSchema)
    .meta({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    })
    .exactOptional(),
  messages: z
    .array(MessageSchema)
    .meta({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    })
    .exactOptional(),
  passConstraints: PassConstraintsSchema.meta({
    description: 'Pass constraints for the object.',
  }).exactOptional(),
  passengerName: z
    .string()
    .meta({
      description:
        'Required. Passenger name as it would appear on the boarding pass. eg: "Dave M Gahan" or "Gahan/Dave" or "GAHAN/DAVEM"',
    })
    .exactOptional(),
  reservationInfo: ReservationInfoSchema.meta({
    description: 'Required. Information about flight reservation.',
  }).exactOptional(),
  rotatingBarcode: RotatingBarcodeSchema.meta({
    description: 'The rotating barcode type and value.',
  }).exactOptional(),
  securityProgramLogo: ImageSchema.meta({
    description: 'An image for the security program that applies to the passenger.',
  }).exactOptional(),
  smartTapRedemptionValue: z
    .string()
    .meta({
      description:
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
    })
    .exactOptional(),
  state: z
    .enum([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'active',
      'COMPLETED',
      'completed',
      'EXPIRED',
      'expired',
      'INACTIVE',
      'inactive',
    ])
    .meta({
      description:
        'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
    })
    .exactOptional(),
  textModulesData: z
    .array(TextModuleDataSchema)
    .meta({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    })
    .exactOptional(),
  validTimeInterval: TimeIntervalSchema.meta({
    description:
      "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
  }).exactOptional(),
  version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
})

export type FlightObject = z.infer<typeof FlightObjectSchema>

export const FlightObjectAddMessageResponseSchema = z.object({
  resource: FlightObjectSchema.meta({
    description: 'The updated FlightObject resource.',
  }).exactOptional(),
})

export type FlightObjectAddMessageResponse = z.infer<typeof FlightObjectAddMessageResponseSchema>

export const FlightObjectListResponseSchema = z.object({
  pagination: PaginationSchema.meta({ description: 'Pagination of the response.' }).exactOptional(),
  resources: z
    .array(FlightObjectSchema)
    .meta({ description: 'Resources corresponding to the list request.' })
    .exactOptional(),
})

export type FlightObjectListResponse = z.infer<typeof FlightObjectListResponseSchema>

export const GenericClassSchema = z
  .object({
    callbackOptions: CallbackOptionsSchema.meta({
      description:
        'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
    }).exactOptional(),
    classTemplateInfo: ClassTemplateInfoSchema.meta({
      description:
        'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
    }).exactOptional(),
    enableSmartTap: z
      .boolean()
      .meta({
        description:
          'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Required. The unique identifier for the class. This ID must be unique across all from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
      })
      .exactOptional(),
    imageModulesData: z
      .array(ImageModuleDataSchema)
      .meta({
        description:
          'Image module data. If `imageModulesData` is also defined on the object, both will be displayed. Only one of the image from class and one from object level will be rendered when both set.',
      })
      .exactOptional(),
    linksModuleData: LinksModuleDataSchema.meta({
      description:
        'Links module data. If `linksModuleData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
    }).exactOptional(),
    multipleDevicesAndHoldersAllowedStatus: z
      .enum([
        'STATUS_UNSPECIFIED',
        'MULTIPLE_HOLDERS',
        'multipleHolders',
        'ONE_USER_ALL_DEVICES',
        'oneUserAllDevices',
        'ONE_USER_ONE_DEVICE',
        'oneUserOneDevice',
      ])
      .meta({
        description:
          'Identifies whether multiple users and devices will save the same object referencing this class.',
      })
      .exactOptional(),
    redemptionIssuers: z
      .array(z.string())
      .meta({
        description:
          'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
      })
      .exactOptional(),
    securityAnimation: SecurityAnimationSchema.meta({
      description:
        'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
    }).exactOptional(),
    textModulesData: z
      .array(TextModuleDataSchema)
      .meta({
        description:
          'Text module data. If `textModulesData` is also defined on the object, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
      })
      .exactOptional(),
    viewUnlockRequirement: z
      .enum([
        'VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED',
        'UNLOCK_NOT_REQUIRED',
        'UNLOCK_REQUIRED_TO_VIEW',
      ])
      .meta({ description: 'View Unlock Requirement options for the generic pass.' })
      .exactOptional(),
  })
  .meta({ description: 'Generic Class' })

export type GenericClass = z.infer<typeof GenericClassSchema>

export const GenericClassListResponseSchema = z
  .object({
    pagination: PaginationSchema.meta({
      description: 'Pagination of the response.',
    }).exactOptional(),
    resources: z
      .array(GenericClassSchema)
      .meta({ description: 'Resources corresponding to the list request.' })
      .exactOptional(),
  })
  .meta({
    description:
      'List response which contains the list of all generic classes for a given issuer ID.',
  })

export type GenericClassListResponse = z.infer<typeof GenericClassListResponseSchema>

export const UpcomingNotificationSchema = z
  .object({
    enableNotification: z
      .boolean()
      .meta({ description: 'Indicates if the object needs to have upcoming notification enabled.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates that the issuer would like GooglePay send an upcoming card validity notification 1 day before card becomes valid/usable.',
  })

export type UpcomingNotification = z.infer<typeof UpcomingNotificationSchema>

export const NotificationsSchema = z
  .object({
    expiryNotification: ExpiryNotificationSchema.meta({
      description: 'A notification would be triggered at a specific time before the card expires.',
    }).exactOptional(),
    upcomingNotification: UpcomingNotificationSchema.meta({
      description:
        'A notification would be triggered at a specific time before the card becomes usable.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Indicates if the object needs to have notification enabled. We support only one of ExpiryNotification/UpcomingNotification. `expiryNotification` takes precedence over `upcomingNotification`. In other words if `expiryNotification` is set, we ignore the `upcomingNotification` field.',
  })

export type Notifications = z.infer<typeof NotificationsSchema>

export const GenericObjectSchema = z
  .object({
    appLinkData: AppLinkDataSchema.meta({
      description:
        'Information about the partner app link. The maximum number of these fields displayed is 10.',
    }).exactOptional(),
    barcode: BarcodeSchema.meta({
      description:
        'The barcode type and value. If pass does not have a barcode, we can allow the issuer to set Barcode.alternate_text and display just that.',
    }).exactOptional(),
    cardTitle: LocalizedStringSchema.meta({
      description:
        'Required. The header of the pass. This is usually the Business name such as "XXX Gym", "AAA Insurance". This field is required and appears in the header row at the very top of the pass.',
    }).exactOptional(),
    classId: z
      .string()
      .meta({
        description:
          'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you.',
      })
      .exactOptional(),
    genericType: z
      .literal('GENERIC_TYPE_UNSPECIFIED')
      .meta({ description: 'Specify which `GenericType` the card belongs to. Deprecated.' })
      .exactOptional(),
    groupingInfo: GroupingInfoSchema.meta({
      description: 'Information that controls how passes are grouped together.',
    }).exactOptional(),
    hasUsers: z
      .boolean()
      .meta({
        description: 'Indicates if the object has users. This field is set by the platform.',
      })
      .exactOptional(),
    header: LocalizedStringSchema.meta({
      description:
        'Required. The title of the pass, such as "50% off coupon" or "Library card" or "Voucher". This field is required and appears in the title row of the pass detail view.',
    }).exactOptional(),
    heroImage: ImageSchema.meta({
      description:
        'Banner image displayed on the front of the card if present. The image will be displayed at 100% width.',
    }).exactOptional(),
    hexBackgroundColor: z
      .string()
      .meta({
        description:
          'The background color for the card. If not set, the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used and if logo is not set, a color would be chosen by Google.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value needs to follow the format `issuerID.identifier` where `issuerID` is issued by Google and `identifier` is chosen by you. The unique identifier can only include alphanumeric characters, `.`, `_`, or `-`.',
      })
      .exactOptional(),
    imageModulesData: z
      .array(ImageModuleDataSchema)
      .meta({
        description:
          'Image module data. Only one of the image from class and one from object level will be rendered when both set.',
      })
      .exactOptional(),
    linksModuleData: LinksModuleDataSchema.meta({
      description:
        'Links module data. If `linksModuleData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
    }).exactOptional(),
    logo: ImageSchema.meta({
      description:
        'The logo image of the pass. This image is displayed in the card detail view in upper left, and also on the list/thumbnail view. If the logo is not present, the first letter of `cardTitle` would be shown as logo.',
    }).exactOptional(),
    notifications: NotificationsSchema.meta({
      description: 'The notification settings that are enabled for this object.',
    }).exactOptional(),
    passConstraints: PassConstraintsSchema.meta({
      description: 'Pass constraints for the object.',
    }).exactOptional(),
    rotatingBarcode: RotatingBarcodeSchema.meta({
      description: 'The rotating barcode settings/details.',
    }).exactOptional(),
    smartTapRedemptionValue: z
      .string()
      .meta({
        description:
          'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
      })
      .exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'ACTIVE',
        'active',
        'COMPLETED',
        'completed',
        'EXPIRED',
        'expired',
        'INACTIVE',
        'inactive',
      ])
      .meta({
        description:
          'The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section. If this is not provided, the object would be considered `ACTIVE`.',
      })
      .exactOptional(),
    subheader: LocalizedStringSchema.meta({
      description:
        'The title label of the pass, such as location where this pass can be used. Appears right above the title in the title row in the pass detail view.',
    }).exactOptional(),
    textModulesData: z
      .array(TextModuleDataSchema)
      .meta({
        description:
          'Text module data. If `textModulesData` is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from class and 10 from object.',
      })
      .exactOptional(),
    validTimeInterval: TimeIntervalSchema.meta({
      description:
        "The time period this object will be considered valid or usable. When the time period is passed, the object will be considered expired, which will affect the rendering on user's devices.",
    }).exactOptional(),
  })
  .meta({ description: 'Generic Object Next ID: 119' })

export type GenericObject = z.infer<typeof GenericObjectSchema>

export const GenericObjectListResponseSchema = z
  .object({
    pagination: PaginationSchema.meta({
      description: 'Pagination of the response.',
    }).exactOptional(),
    resources: z
      .array(GenericObjectSchema)
      .meta({ description: 'Resources corresponding to the list request.' })
      .exactOptional(),
  })
  .meta({
    description:
      'List response which contains the list of all generic objects for a given issuer ID.',
  })

export type GenericObjectListResponse = z.infer<typeof GenericObjectListResponseSchema>

export const GiftCardClassSchema = z.object({
  allowBarcodeRedemption: z
    .boolean()
    .meta({
      description:
        'Determines whether the merchant supports gift card redemption using barcode. If true, app displays a barcode for the gift card on the Gift card details screen. If false, a barcode is not displayed.',
    })
    .exactOptional(),
  allowMultipleUsersPerObject: z
    .boolean()
    .meta({ description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.' })
    .exactOptional(),
  callbackOptions: CallbackOptionsSchema.meta({
    description:
      'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
  }).exactOptional(),
  cardNumberLabel: z
    .string()
    .meta({ description: 'The label to display for the card number, such as "Card Number".' })
    .exactOptional(),
  classTemplateInfo: ClassTemplateInfoSchema.meta({
    description:
      'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
  }).exactOptional(),
  countryCode: z
    .string()
    .meta({
      description:
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
    })
    .exactOptional(),
  enableSmartTap: z
    .boolean()
    .meta({
      description:
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    })
    .exactOptional(),
  eventNumberLabel: z
    .string()
    .meta({ description: 'The label to display for event number, such as "Target Event #".' })
    .exactOptional(),
  heroImage: ImageSchema.meta({
    description:
      'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
  }).exactOptional(),
  hexBackgroundColor: z
    .string()
    .meta({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    })
    .exactOptional(),
  homepageUri: UriSchema.meta({
    description:
      "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
  }).exactOptional(),
  id: z
    .string()
    .meta({
      description:
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    })
    .exactOptional(),
  imageModulesData: z
    .array(ImageModuleDataSchema)
    .meta({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    })
    .exactOptional(),
  infoModuleData: InfoModuleDataSchema.meta({
    description: 'Deprecated. Use textModulesData instead.',
  }).exactOptional(),
  issuerName: z
    .string()
    .meta({
      description:
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardClass"`.',
    })
    .exactOptional(),
  linksModuleData: LinksModuleDataSchema.meta({
    description:
      'Links module data. If links module data is also defined on the object, both will be displayed.',
  }).exactOptional(),
  localizedCardNumberLabel: LocalizedStringSchema.meta({
    description: 'Translated strings for the card_number_label.',
  }).exactOptional(),
  localizedEventNumberLabel: LocalizedStringSchema.meta({
    description: 'Translated strings for the event_number_label.',
  }).exactOptional(),
  localizedIssuerName: LocalizedStringSchema.meta({
    description:
      'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
  }).exactOptional(),
  localizedMerchantName: LocalizedStringSchema.meta({
    description:
      'Translated strings for the merchant_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
  }).exactOptional(),
  localizedPinLabel: LocalizedStringSchema.meta({
    description: 'Translated strings for the pin_label.',
  }).exactOptional(),
  locations: z
    .array(LatLongPointSchema)
    .meta({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    })
    .exactOptional(),
  merchantName: z
    .string()
    .meta({
      description:
        'Merchant name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
    })
    .exactOptional(),
  messages: z
    .array(MessageSchema)
    .meta({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    })
    .exactOptional(),
  multipleDevicesAndHoldersAllowedStatus: z
    .enum([
      'STATUS_UNSPECIFIED',
      'MULTIPLE_HOLDERS',
      'multipleHolders',
      'ONE_USER_ALL_DEVICES',
      'oneUserAllDevices',
      'ONE_USER_ONE_DEVICE',
      'oneUserOneDevice',
    ])
    .meta({
      description:
        'Identifies whether multiple users and devices will save the same object referencing this class.',
    })
    .exactOptional(),
  pinLabel: z
    .string()
    .meta({ description: 'The label to display for the PIN, such as "4-digit PIN".' })
    .exactOptional(),
  programLogo: ImageSchema.meta({
    description:
      'The logo of the gift card program or company. This logo is displayed in both the details and list views of the app.',
  }).exactOptional(),
  redemptionIssuers: z
    .array(z.string())
    .meta({
      description:
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    })
    .exactOptional(),
  review: ReviewSchema.meta({
    description:
      'The review comments set by the platform when a class is marked `approved` or `rejected`.',
  }).exactOptional(),
  reviewStatus: z
    .enum([
      'REVIEW_STATUS_UNSPECIFIED',
      'UNDER_REVIEW',
      'underReview',
      'APPROVED',
      'approved',
      'REJECTED',
      'rejected',
      'DRAFT',
      'draft',
    ])
    .meta({
      description:
        'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
    })
    .exactOptional(),
  securityAnimation: SecurityAnimationSchema.meta({
    description:
      'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
  }).exactOptional(),
  textModulesData: z
    .array(TextModuleDataSchema)
    .meta({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    })
    .exactOptional(),
  version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
  viewUnlockRequirement: z
    .enum(['VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED', 'UNLOCK_NOT_REQUIRED', 'UNLOCK_REQUIRED_TO_VIEW'])
    .meta({ description: 'View Unlock Requirement options for the gift card.' })
    .exactOptional(),
  wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
})

export type GiftCardClass = z.infer<typeof GiftCardClassSchema>

export const GiftCardClassAddMessageResponseSchema = z.object({
  resource: GiftCardClassSchema.meta({
    description: 'The updated GiftCardClass resource.',
  }).exactOptional(),
})

export type GiftCardClassAddMessageResponse = z.infer<typeof GiftCardClassAddMessageResponseSchema>

export const GiftCardClassListResponseSchema = z.object({
  pagination: PaginationSchema.meta({ description: 'Pagination of the response.' }).exactOptional(),
  resources: z
    .array(GiftCardClassSchema)
    .meta({ description: 'Resources corresponding to the list request.' })
    .exactOptional(),
})

export type GiftCardClassListResponse = z.infer<typeof GiftCardClassListResponseSchema>

export const GiftCardObjectSchema = z.object({
  appLinkData: AppLinkDataSchema.meta({
    description: 'Optional information about the partner app link.',
  }).exactOptional(),
  balance: MoneySchema.meta({ description: "The card's monetary balance." }).exactOptional(),
  balanceUpdateTime: DateTimeSchema.meta({
    description:
      'The date and time when the balance was last updated. Offset is required. If balance is updated and this property is not provided, system will default to the current time.',
  }).exactOptional(),
  barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
  cardNumber: z.string().meta({ description: "Required. The card's number." }).exactOptional(),
  classId: z
    .string()
    .meta({
      description:
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
    })
    .exactOptional(),
  classReference: GiftCardClassSchema.meta({
    description:
      'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
  }).exactOptional(),
  disableExpirationNotification: z
    .boolean()
    .meta({
      description:
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
    })
    .exactOptional(),
  eventNumber: z
    .string()
    .meta({ description: "The card's event number, an optional field used by some gift cards." })
    .exactOptional(),
  groupingInfo: GroupingInfoSchema.meta({
    description: 'Information that controls how passes are grouped together.',
  }).exactOptional(),
  hasLinkedDevice: z
    .boolean()
    .meta({
      description:
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
    })
    .exactOptional(),
  hasUsers: z
    .boolean()
    .meta({ description: 'Indicates if the object has users. This field is set by the platform.' })
    .exactOptional(),
  heroImage: ImageSchema.meta({
    description:
      'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
  }).exactOptional(),
  id: z
    .string()
    .meta({
      description:
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    })
    .exactOptional(),
  imageModulesData: z
    .array(ImageModuleDataSchema)
    .meta({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    })
    .exactOptional(),
  infoModuleData: InfoModuleDataSchema.meta({
    description: 'Deprecated. Use textModulesData instead.',
  }).exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#giftCardObject"`.',
    })
    .exactOptional(),
  linksModuleData: LinksModuleDataSchema.meta({
    description:
      'Links module data. If links module data is also defined on the class, both will be displayed.',
  }).exactOptional(),
  locations: z
    .array(LatLongPointSchema)
    .meta({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    })
    .exactOptional(),
  messages: z
    .array(MessageSchema)
    .meta({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    })
    .exactOptional(),
  passConstraints: PassConstraintsSchema.meta({
    description: 'Pass constraints for the object.',
  }).exactOptional(),
  pin: z.string().meta({ description: "The card's PIN." }).exactOptional(),
  rotatingBarcode: RotatingBarcodeSchema.meta({
    description: 'The rotating barcode type and value.',
  }).exactOptional(),
  smartTapRedemptionValue: z
    .string()
    .meta({
      description:
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
    })
    .exactOptional(),
  state: z
    .enum([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'active',
      'COMPLETED',
      'completed',
      'EXPIRED',
      'expired',
      'INACTIVE',
      'inactive',
    ])
    .meta({
      description:
        'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
    })
    .exactOptional(),
  textModulesData: z
    .array(TextModuleDataSchema)
    .meta({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    })
    .exactOptional(),
  validTimeInterval: TimeIntervalSchema.meta({
    description:
      "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
  }).exactOptional(),
  version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
})

export type GiftCardObject = z.infer<typeof GiftCardObjectSchema>

export const GiftCardObjectAddMessageResponseSchema = z.object({
  resource: GiftCardObjectSchema.meta({
    description: 'The updated GiftCardObject resource.',
  }).exactOptional(),
})

export type GiftCardObjectAddMessageResponse = z.infer<
  typeof GiftCardObjectAddMessageResponseSchema
>

export const GiftCardObjectListResponseSchema = z.object({
  pagination: PaginationSchema.meta({ description: 'Pagination of the response.' }).exactOptional(),
  resources: z
    .array(GiftCardObjectSchema)
    .meta({ description: 'Resources corresponding to the list request.' })
    .exactOptional(),
})

export type GiftCardObjectListResponse = z.infer<typeof GiftCardObjectListResponseSchema>

export const IssuerContactInfoSchema = z.object({
  alertsEmails: z
    .array(z.string())
    .meta({ description: 'Email addresses which will receive alerts.' })
    .exactOptional(),
  email: z.string().meta({ description: 'The primary contact email address.' }).exactOptional(),
  name: z.string().meta({ description: 'The primary contact name.' }).exactOptional(),
  phone: z.string().meta({ description: 'The primary contact phone number.' }).exactOptional(),
})

export type IssuerContactInfo = z.infer<typeof IssuerContactInfoSchema>

export const SmartTapMerchantDataSchema = z.object({
  authenticationKeys: z
    .array(AuthenticationKeySchema)
    .meta({
      description:
        'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
    })
    .exactOptional(),
  smartTapMerchantId: z
    .string()
    .meta({
      description:
        'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
    })
    .exactOptional(),
})

export type SmartTapMerchantData = z.infer<typeof SmartTapMerchantDataSchema>

export const IssuerSchema = z.object({
  contactInfo: IssuerContactInfoSchema.meta({
    description: 'Issuer contact information.',
  }).exactOptional(),
  homepageUrl: z.string().meta({ description: "URL for the issuer's home page." }).exactOptional(),
  issuerId: z
    .string()
    .meta({
      description:
        'The unique identifier for an issuer account. This is automatically generated when the issuer is inserted.',
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The account name of the issuer.' }).exactOptional(),
  smartTapMerchantData: SmartTapMerchantDataSchema.meta({
    description:
      'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
  }).exactOptional(),
})

export type Issuer = z.infer<typeof IssuerSchema>

export const IssuerListResponseSchema = z.object({
  resources: z
    .array(IssuerSchema)
    .meta({ description: 'Resources corresponding to the list request.' })
    .exactOptional(),
})

export type IssuerListResponse = z.infer<typeof IssuerListResponseSchema>

export const SignUpInfoSchema = z.object({
  classId: z
    .string()
    .meta({ description: 'ID of the class the user can sign up for.' })
    .exactOptional(),
})

export type SignUpInfo = z.infer<typeof SignUpInfoSchema>

export const IssuerToUserInfoSchema = z.object({
  action: z.enum(['ACTION_UNSPECIFIED', 'S2AP', 's2ap', 'SIGN_UP', 'signUp']).exactOptional(),
  signUpInfo: SignUpInfoSchema.exactOptional(),
  url: z
    .string()
    .meta({ description: 'Currently not used, consider deprecating.' })
    .exactOptional(),
  value: z.string().meta({ description: 'JSON web token for action S2AP.' }).exactOptional(),
})

export type IssuerToUserInfo = z.infer<typeof IssuerToUserInfoSchema>

export const LoyaltyClassSchema = z.object({
  accountIdLabel: z
    .string()
    .meta({
      description:
        'The account ID label, such as "Member ID." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
    })
    .exactOptional(),
  accountNameLabel: z
    .string()
    .meta({
      description:
        'The account name label, such as "Member Name." Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
    })
    .exactOptional(),
  allowMultipleUsersPerObject: z
    .boolean()
    .meta({ description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.' })
    .exactOptional(),
  callbackOptions: CallbackOptionsSchema.meta({
    description:
      'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
  }).exactOptional(),
  classTemplateInfo: ClassTemplateInfoSchema.meta({
    description:
      'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
  }).exactOptional(),
  countryCode: z
    .string()
    .meta({
      description:
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
    })
    .exactOptional(),
  discoverableProgram: DiscoverableProgramSchema.meta({
    description:
      'Information about how the class may be discovered and instantiated from within the Google Pay app.',
  }).exactOptional(),
  enableSmartTap: z
    .boolean()
    .meta({
      description:
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and one of object level `smartTapRedemptionLevel`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
    })
    .exactOptional(),
  heroImage: ImageSchema.meta({
    description:
      'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
  }).exactOptional(),
  hexBackgroundColor: z
    .string()
    .meta({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    })
    .exactOptional(),
  homepageUri: UriSchema.meta({
    description:
      "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
  }).exactOptional(),
  id: z
    .string()
    .meta({
      description:
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    })
    .exactOptional(),
  imageModulesData: z
    .array(ImageModuleDataSchema)
    .meta({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    })
    .exactOptional(),
  infoModuleData: InfoModuleDataSchema.meta({
    description: 'Deprecated. Use textModulesData instead.',
  }).exactOptional(),
  issuerName: z
    .string()
    .meta({
      description:
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyClass"`.',
    })
    .exactOptional(),
  linksModuleData: LinksModuleDataSchema.meta({
    description:
      'Links module data. If links module data is also defined on the object, both will be displayed.',
  }).exactOptional(),
  localizedAccountIdLabel: LocalizedStringSchema.meta({
    description:
      'Translated strings for the account_id_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
  }).exactOptional(),
  localizedAccountNameLabel: LocalizedStringSchema.meta({
    description:
      'Translated strings for the account_name_label. Recommended maximum length is 15 characters to ensure full string is displayed on smaller screens.',
  }).exactOptional(),
  localizedIssuerName: LocalizedStringSchema.meta({
    description:
      'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
  }).exactOptional(),
  localizedProgramName: LocalizedStringSchema.meta({
    description:
      'Translated strings for the program_name. The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
  }).exactOptional(),
  localizedRewardsTier: LocalizedStringSchema.meta({
    description:
      'Translated strings for the rewards_tier. Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
  }).exactOptional(),
  localizedRewardsTierLabel: LocalizedStringSchema.meta({
    description:
      'Translated strings for the rewards_tier_label. Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
  }).exactOptional(),
  localizedSecondaryRewardsTier: LocalizedStringSchema.meta({
    description: 'Translated strings for the secondary_rewards_tier.',
  }).exactOptional(),
  localizedSecondaryRewardsTierLabel: LocalizedStringSchema.meta({
    description: 'Translated strings for the secondary_rewards_tier_label.',
  }).exactOptional(),
  locations: z
    .array(LatLongPointSchema)
    .meta({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    })
    .exactOptional(),
  messages: z
    .array(MessageSchema)
    .meta({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    })
    .exactOptional(),
  multipleDevicesAndHoldersAllowedStatus: z
    .enum([
      'STATUS_UNSPECIFIED',
      'MULTIPLE_HOLDERS',
      'multipleHolders',
      'ONE_USER_ALL_DEVICES',
      'oneUserAllDevices',
      'ONE_USER_ONE_DEVICE',
      'oneUserOneDevice',
    ])
    .meta({
      description:
        'Identifies whether multiple users and devices will save the same object referencing this class.',
    })
    .exactOptional(),
  programLogo: ImageSchema.meta({
    description:
      'Required. The logo of the loyalty program or company. This logo is displayed in both the details and list views of the app.',
  }).exactOptional(),
  programName: z
    .string()
    .meta({
      description:
        'Required. The program name, such as "Adam\'s Apparel". The app may display an ellipsis after the first 20 characters to ensure full string is displayed on smaller screens.',
    })
    .exactOptional(),
  redemptionIssuers: z
    .array(z.string())
    .meta({
      description:
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and one of object level `smartTapRedemptionValue`, barcode.value`, or `accountId` fields must also be set up correctly in order for a pass to support Smart Tap.',
    })
    .exactOptional(),
  review: ReviewSchema.meta({
    description:
      'The review comments set by the platform when a class is marked `approved` or `rejected`.',
  }).exactOptional(),
  reviewStatus: z
    .enum([
      'REVIEW_STATUS_UNSPECIFIED',
      'UNDER_REVIEW',
      'underReview',
      'APPROVED',
      'approved',
      'REJECTED',
      'rejected',
      'DRAFT',
      'draft',
    ])
    .meta({
      description:
        'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
    })
    .exactOptional(),
  rewardsTier: z
    .string()
    .meta({
      description:
        'The rewards tier, such as "Gold" or "Platinum." Recommended maximum length is 7 characters to ensure full string is displayed on smaller screens.',
    })
    .exactOptional(),
  rewardsTierLabel: z
    .string()
    .meta({
      description:
        'The rewards tier label, such as "Rewards Tier." Recommended maximum length is 9 characters to ensure full string is displayed on smaller screens.',
    })
    .exactOptional(),
  secondaryRewardsTier: z
    .string()
    .meta({ description: 'The secondary rewards tier, such as "Gold" or "Platinum."' })
    .exactOptional(),
  secondaryRewardsTierLabel: z
    .string()
    .meta({ description: 'The secondary rewards tier label, such as "Rewards Tier."' })
    .exactOptional(),
  securityAnimation: SecurityAnimationSchema.meta({
    description:
      'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
  }).exactOptional(),
  textModulesData: z
    .array(TextModuleDataSchema)
    .meta({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    })
    .exactOptional(),
  version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
  viewUnlockRequirement: z
    .enum(['VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED', 'UNLOCK_NOT_REQUIRED', 'UNLOCK_REQUIRED_TO_VIEW'])
    .meta({ description: 'View Unlock Requirement options for the loyalty card.' })
    .exactOptional(),
  wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
})

export type LoyaltyClass = z.infer<typeof LoyaltyClassSchema>

export const LoyaltyPointsBalanceSchema = z.object({
  double: z
    .number()
    .meta({
      description:
        'The double form of a balance. Only one of these subtypes (string, int, double, money) should be populated.',
    })
    .exactOptional(),
  int: z
    .int32()
    .meta({
      description:
        'The integer form of a balance. Only one of these subtypes (string, int, double, money) should be populated.',
    })
    .exactOptional(),
  money: MoneySchema.meta({
    description:
      'The money form of a balance. Only one of these subtypes (string, int, double, money) should be populated.',
  }).exactOptional(),
  string: z
    .string()
    .meta({
      description:
        'The string form of a balance. Only one of these subtypes (string, int, double, money) should be populated.',
    })
    .exactOptional(),
})

export type LoyaltyPointsBalance = z.infer<typeof LoyaltyPointsBalanceSchema>

export const LoyaltyPointsSchema = z.object({
  balance: LoyaltyPointsBalanceSchema.meta({
    description:
      'The account holder\'s loyalty point balance, such as "500" or "$10.00". Recommended maximum length is 7 characters. This is a required field of `loyaltyPoints` and `secondaryLoyaltyPoints`.',
  }).exactOptional(),
  label: z
    .string()
    .meta({
      description:
        'The loyalty points label, such as "Points". Recommended maximum length is 9 characters.',
    })
    .exactOptional(),
  localizedLabel: LocalizedStringSchema.meta({
    description: 'Translated strings for the label. Recommended maximum length is 9 characters.',
  }).exactOptional(),
})

export type LoyaltyPoints = z.infer<typeof LoyaltyPointsSchema>

export const LoyaltyObjectSchema = z.object({
  accountId: z
    .string()
    .meta({
      description: 'The loyalty account identifier. Recommended maximum length is 20 characters.',
    })
    .exactOptional(),
  accountName: z
    .string()
    .meta({
      description:
        'The loyalty account holder name, such as "John Smith." Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    })
    .exactOptional(),
  appLinkData: AppLinkDataSchema.meta({
    description: 'Optional information about the partner app link.',
  }).exactOptional(),
  barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
  classId: z
    .string()
    .meta({
      description:
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
    })
    .exactOptional(),
  classReference: LoyaltyClassSchema.meta({
    description:
      'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
  }).exactOptional(),
  disableExpirationNotification: z
    .boolean()
    .meta({
      description:
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
    })
    .exactOptional(),
  groupingInfo: GroupingInfoSchema.meta({
    description: 'Information that controls how passes are grouped together.',
  }).exactOptional(),
  hasLinkedDevice: z
    .boolean()
    .meta({
      description:
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
    })
    .exactOptional(),
  hasUsers: z
    .boolean()
    .meta({ description: 'Indicates if the object has users. This field is set by the platform.' })
    .exactOptional(),
  heroImage: ImageSchema.meta({
    description:
      'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
  }).exactOptional(),
  id: z
    .string()
    .meta({
      description:
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    })
    .exactOptional(),
  imageModulesData: z
    .array(ImageModuleDataSchema)
    .meta({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    })
    .exactOptional(),
  infoModuleData: InfoModuleDataSchema.meta({
    description: 'Deprecated. Use textModulesData instead.',
  }).exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#loyaltyObject"`.',
    })
    .exactOptional(),
  linkedOfferIds: z
    .array(z.string())
    .meta({
      description:
        'A list of offer objects linked to this loyalty card. The offer objects must already exist. Offer object IDs should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you.',
    })
    .exactOptional(),
  linksModuleData: LinksModuleDataSchema.meta({
    description:
      'Links module data. If links module data is also defined on the class, both will be displayed.',
  }).exactOptional(),
  locations: z
    .array(LatLongPointSchema)
    .meta({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    })
    .exactOptional(),
  loyaltyPoints: LoyaltyPointsSchema.meta({
    description: 'The loyalty reward points label, balance, and type.',
  }).exactOptional(),
  messages: z
    .array(MessageSchema)
    .meta({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    })
    .exactOptional(),
  passConstraints: PassConstraintsSchema.meta({
    description: 'Pass constraints for the object.',
  }).exactOptional(),
  rotatingBarcode: RotatingBarcodeSchema.meta({
    description: 'The rotating barcode type and value.',
  }).exactOptional(),
  secondaryLoyaltyPoints: LoyaltyPointsSchema.meta({
    description:
      'The secondary loyalty reward points label, balance, and type. Shown in addition to the primary loyalty points.',
  }).exactOptional(),
  smartTapRedemptionValue: z
    .string()
    .meta({
      description:
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported. If this value is not set but the class level fields `enableSmartTap` and `redemptionIssuers` are set up correctly, the `barcode.value` or the `accountId` fields are used as fallback if present.',
    })
    .exactOptional(),
  state: z
    .enum([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'active',
      'COMPLETED',
      'completed',
      'EXPIRED',
      'expired',
      'INACTIVE',
      'inactive',
    ])
    .meta({
      description:
        'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
    })
    .exactOptional(),
  textModulesData: z
    .array(TextModuleDataSchema)
    .meta({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    })
    .exactOptional(),
  validTimeInterval: TimeIntervalSchema.meta({
    description:
      "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
  }).exactOptional(),
  version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
})

export type LoyaltyObject = z.infer<typeof LoyaltyObjectSchema>

export const OfferClassSchema = z.object({
  allowMultipleUsersPerObject: z
    .boolean()
    .meta({ description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.' })
    .exactOptional(),
  callbackOptions: CallbackOptionsSchema.meta({
    description:
      'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
  }).exactOptional(),
  classTemplateInfo: ClassTemplateInfoSchema.meta({
    description:
      'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
  }).exactOptional(),
  countryCode: z
    .string()
    .meta({
      description:
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
    })
    .exactOptional(),
  details: z.string().meta({ description: 'The details of the offer.' }).exactOptional(),
  enableSmartTap: z
    .boolean()
    .meta({
      description:
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    })
    .exactOptional(),
  finePrint: z
    .string()
    .meta({
      description:
        'The fine print or terms of the offer, such as "20% off any t-shirt at Adam\'s Apparel."',
    })
    .exactOptional(),
  helpUri: UriSchema.meta({
    description: 'The help link for the offer, such as `http://myownpersonaldomain.com/help`',
  }).exactOptional(),
  heroImage: ImageSchema.meta({
    description:
      'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
  }).exactOptional(),
  hexBackgroundColor: z
    .string()
    .meta({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    })
    .exactOptional(),
  homepageUri: UriSchema.meta({
    description:
      "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
  }).exactOptional(),
  id: z
    .string()
    .meta({
      description:
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    })
    .exactOptional(),
  imageModulesData: z
    .array(ImageModuleDataSchema)
    .meta({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    })
    .exactOptional(),
  infoModuleData: InfoModuleDataSchema.meta({
    description: 'Deprecated. Use textModulesData instead.',
  }).exactOptional(),
  issuerName: z
    .string()
    .meta({
      description:
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerClass"`.',
    })
    .exactOptional(),
  linksModuleData: LinksModuleDataSchema.meta({
    description:
      'Links module data. If links module data is also defined on the object, both will be displayed.',
  }).exactOptional(),
  localizedDetails: LocalizedStringSchema.meta({
    description: 'Translated strings for the details.',
  }).exactOptional(),
  localizedFinePrint: LocalizedStringSchema.meta({
    description: 'Translated strings for the fine_print.',
  }).exactOptional(),
  localizedIssuerName: LocalizedStringSchema.meta({
    description:
      'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
  }).exactOptional(),
  localizedProvider: LocalizedStringSchema.meta({
    description:
      'Translated strings for the provider. Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
  }).exactOptional(),
  localizedShortTitle: LocalizedStringSchema.meta({
    description:
      'Translated strings for the short title. Recommended maximum length is 20 characters.',
  }).exactOptional(),
  localizedTitle: LocalizedStringSchema.meta({
    description:
      'Translated strings for the title. Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
  }).exactOptional(),
  locations: z
    .array(LatLongPointSchema)
    .meta({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    })
    .exactOptional(),
  messages: z
    .array(MessageSchema)
    .meta({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    })
    .exactOptional(),
  multipleDevicesAndHoldersAllowedStatus: z
    .enum([
      'STATUS_UNSPECIFIED',
      'MULTIPLE_HOLDERS',
      'multipleHolders',
      'ONE_USER_ALL_DEVICES',
      'oneUserAllDevices',
      'ONE_USER_ONE_DEVICE',
      'oneUserOneDevice',
    ])
    .meta({
      description:
        'Identifies whether multiple users and devices will save the same object referencing this class.',
    })
    .exactOptional(),
  provider: z
    .string()
    .meta({
      description:
        'Required. The offer provider (either the aggregator name or merchant name). Recommended maximum length is 12 characters to ensure full string is displayed on smaller screens.',
    })
    .exactOptional(),
  redemptionChannel: z
    .enum([
      'REDEMPTION_CHANNEL_UNSPECIFIED',
      'INSTORE',
      'instore',
      'ONLINE',
      'online',
      'BOTH',
      'both',
      'TEMPORARY_PRICE_REDUCTION',
      'temporaryPriceReduction',
    ])
    .meta({ description: 'Required. The redemption channels applicable to this offer.' })
    .exactOptional(),
  redemptionIssuers: z
    .array(z.string())
    .meta({
      description:
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    })
    .exactOptional(),
  review: ReviewSchema.meta({
    description:
      'The review comments set by the platform when a class is marked `approved` or `rejected`.',
  }).exactOptional(),
  reviewStatus: z
    .enum([
      'REVIEW_STATUS_UNSPECIFIED',
      'UNDER_REVIEW',
      'underReview',
      'APPROVED',
      'approved',
      'REJECTED',
      'rejected',
      'DRAFT',
      'draft',
    ])
    .meta({
      description:
        'Required. The status of the class. This field can be set to `draft` or The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
    })
    .exactOptional(),
  securityAnimation: SecurityAnimationSchema.meta({
    description:
      'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
  }).exactOptional(),
  shortTitle: z
    .string()
    .meta({
      description:
        'A shortened version of the title of the offer, such as "20% off," shown to users as a quick reference to the offer contents. Recommended maximum length is 20 characters.',
    })
    .exactOptional(),
  textModulesData: z
    .array(TextModuleDataSchema)
    .meta({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    })
    .exactOptional(),
  title: z
    .string()
    .meta({
      description:
        'Required. The title of the offer, such as "20% off any t-shirt." Recommended maximum length is 60 characters to ensure full string is displayed on smaller screens.',
    })
    .exactOptional(),
  titleImage: ImageSchema.meta({
    description:
      'The title image of the offer. This image is displayed in both the details and list views of the app.',
  }).exactOptional(),
  version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
  viewUnlockRequirement: z
    .enum(['VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED', 'UNLOCK_NOT_REQUIRED', 'UNLOCK_REQUIRED_TO_VIEW'])
    .meta({ description: 'View Unlock Requirement options for the offer.' })
    .exactOptional(),
  wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
})

export type OfferClass = z.infer<typeof OfferClassSchema>

export const OfferObjectSchema = z.object({
  appLinkData: AppLinkDataSchema.meta({
    description: 'Optional information about the partner app link.',
  }).exactOptional(),
  barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
  classId: z
    .string()
    .meta({
      description:
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
    })
    .exactOptional(),
  classReference: OfferClassSchema.meta({
    description:
      'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
  }).exactOptional(),
  disableExpirationNotification: z
    .boolean()
    .meta({
      description:
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
    })
    .exactOptional(),
  groupingInfo: GroupingInfoSchema.meta({
    description: 'Information that controls how passes are grouped together.',
  }).exactOptional(),
  hasLinkedDevice: z
    .boolean()
    .meta({
      description:
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
    })
    .exactOptional(),
  hasUsers: z
    .boolean()
    .meta({ description: 'Indicates if the object has users. This field is set by the platform.' })
    .exactOptional(),
  heroImage: ImageSchema.meta({
    description:
      'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
  }).exactOptional(),
  id: z
    .string()
    .meta({
      description:
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    })
    .exactOptional(),
  imageModulesData: z
    .array(ImageModuleDataSchema)
    .meta({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    })
    .exactOptional(),
  infoModuleData: InfoModuleDataSchema.meta({
    description: 'Deprecated. Use textModulesData instead.',
  }).exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#offerObject"`.',
    })
    .exactOptional(),
  linksModuleData: LinksModuleDataSchema.meta({
    description:
      'Links module data. If links module data is also defined on the class, both will be displayed.',
  }).exactOptional(),
  locations: z
    .array(LatLongPointSchema)
    .meta({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    })
    .exactOptional(),
  messages: z
    .array(MessageSchema)
    .meta({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    })
    .exactOptional(),
  passConstraints: PassConstraintsSchema.meta({
    description: 'Pass constraints for the object.',
  }).exactOptional(),
  rotatingBarcode: RotatingBarcodeSchema.meta({
    description: 'The rotating barcode type and value.',
  }).exactOptional(),
  smartTapRedemptionValue: z
    .string()
    .meta({
      description:
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
    })
    .exactOptional(),
  state: z
    .enum([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'active',
      'COMPLETED',
      'completed',
      'EXPIRED',
      'expired',
      'INACTIVE',
      'inactive',
    ])
    .meta({
      description:
        'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
    })
    .exactOptional(),
  textModulesData: z
    .array(TextModuleDataSchema)
    .meta({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    })
    .exactOptional(),
  validTimeInterval: TimeIntervalSchema.meta({
    description:
      "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
  }).exactOptional(),
  version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
})

export type OfferObject = z.infer<typeof OfferObjectSchema>

export const TransitClassSchema = z.object({
  activationOptions: ActivationOptionsSchema.meta({
    description: 'Activation options for an activatable ticket.',
  }).exactOptional(),
  allowMultipleUsersPerObject: z
    .boolean()
    .meta({ description: 'Deprecated. Use `multipleDevicesAndHoldersAllowedStatus` instead.' })
    .exactOptional(),
  callbackOptions: CallbackOptionsSchema.meta({
    description:
      'Callback options to be used to call the issuer back for every save/delete of an object for this class by the end-user. All objects of this class are eligible for the callback.',
  }).exactOptional(),
  classTemplateInfo: ClassTemplateInfoSchema.meta({
    description:
      'Template information about how the class should be displayed. If unset, Google will fallback to a default set of fields to display.',
  }).exactOptional(),
  countryCode: z
    .string()
    .meta({
      description:
        "Country code used to display the card's country (when the user is not in that country), as well as to display localized content when content is not available in the user's locale.",
    })
    .exactOptional(),
  customCarriageLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the carriage value (`transitObject.ticketLeg.carriage`).',
  }).exactOptional(),
  customCoachLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the coach value (`transitObject.ticketLeg.ticketSeat.coach`).',
  }).exactOptional(),
  customConcessionCategoryLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the transit concession category value (`transitObject.concessionCategory`).',
  }).exactOptional(),
  customConfirmationCodeLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the confirmation code value (`transitObject.purchaseDetails.confirmationCode`).',
  }).exactOptional(),
  customDiscountMessageLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the transit discount message value (`transitObject.purchaseDetails.ticketCost.discountMessage`).',
  }).exactOptional(),
  customFareClassLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the fare class value (`transitObject.ticketLeg.ticketSeat.fareClass`).',
  }).exactOptional(),
  customFareNameLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the transit fare name value (`transitObject.ticketLeg.fareName`).',
  }).exactOptional(),
  customOtherRestrictionsLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the other restrictions value (`transitObject.ticketRestrictions.otherRestrictions`).',
  }).exactOptional(),
  customPlatformLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the boarding platform value (`transitObject.ticketLeg.platform`).',
  }).exactOptional(),
  customPurchaseFaceValueLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the purchase face value (`transitObject.purchaseDetails.ticketCost.faceValue`).',
  }).exactOptional(),
  customPurchasePriceLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the purchase price value (`transitObject.purchaseDetails.ticketCost.purchasePrice`).',
  }).exactOptional(),
  customPurchaseReceiptNumberLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the purchase receipt number value (`transitObject.purchaseDetails.purchaseReceiptNumber`).',
  }).exactOptional(),
  customRouteRestrictionsDetailsLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the route restrictions details value (`transitObject.ticketRestrictions.routeRestrictionsDetails`).',
  }).exactOptional(),
  customRouteRestrictionsLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the route restrictions value (`transitObject.ticketRestrictions.routeRestrictions`).',
  }).exactOptional(),
  customSeatLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the seat location value (`transitObject.ticketLeg.ticketSeat.seat`).',
  }).exactOptional(),
  customTicketNumberLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the ticket number value (`transitObject.ticketNumber`).',
  }).exactOptional(),
  customTimeRestrictionsLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the time restrictions details value (`transitObject.ticketRestrictions.timeRestrictions`).',
  }).exactOptional(),
  customTransitTerminusNameLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the transit terminus name value (`transitObject.ticketLeg.transitTerminusName`).',
  }).exactOptional(),
  customZoneLabel: LocalizedStringSchema.meta({
    description:
      'A custom label to use for the boarding zone value (`transitObject.ticketLeg.zone`).',
  }).exactOptional(),
  enableSingleLegItinerary: z
    .boolean()
    .meta({
      description:
        'Controls the display of the single-leg itinerary for this class. By default, an itinerary will only display for multi-leg trips.',
    })
    .exactOptional(),
  enableSmartTap: z
    .boolean()
    .meta({
      description:
        'Identifies whether this class supports Smart Tap. The `redemptionIssuers` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    })
    .exactOptional(),
  heroImage: ImageSchema.meta({
    description:
      'Optional banner image displayed on the front of the card. If none is present, nothing will be displayed. The image will display at 100% width.',
  }).exactOptional(),
  hexBackgroundColor: z
    .string()
    .meta({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    })
    .exactOptional(),
  homepageUri: UriSchema.meta({
    description:
      "The URI of your application's home page. Populating the URI in this field results in the exact same behavior as populating an URI in linksModuleData (when an object is rendered, a link to the homepage is shown in what would usually be thought of as the linksModuleData section of the object).",
  }).exactOptional(),
  id: z
    .string()
    .meta({
      description:
        "Required. The unique identifier for a class. This ID must be unique across all classes from an issuer. This value should follow the format issuer ID. identifier where the former is issued by Google and latter is chosen by you. Your unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    })
    .exactOptional(),
  imageModulesData: z
    .array(ImageModuleDataSchema)
    .meta({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    })
    .exactOptional(),
  infoModuleData: InfoModuleDataSchema.meta({
    description: 'Deprecated. Use textModulesData instead.',
  }).exactOptional(),
  issuerName: z
    .string()
    .meta({
      description:
        'Required. The issuer name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
    })
    .exactOptional(),
  languageOverride: z
    .string()
    .meta({
      description:
        'If this field is present, transit tickets served to a user\'s device will always be in this language. Represents the BCP 47 language tag. Example values are "en-US", "en-GB", "de", or "de-AT".',
    })
    .exactOptional(),
  linksModuleData: LinksModuleDataSchema.meta({
    description:
      'Links module data. If links module data is also defined on the object, both will be displayed.',
  }).exactOptional(),
  localizedIssuerName: LocalizedStringSchema.meta({
    description:
      'Translated strings for the issuer_name. Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
  }).exactOptional(),
  locations: z
    .array(LatLongPointSchema)
    .meta({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    })
    .exactOptional(),
  logo: ImageSchema.meta({
    description:
      'Required. The logo image of the ticket. This image is displayed in the card detail view of the app.',
  }).exactOptional(),
  messages: z
    .array(MessageSchema)
    .meta({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    })
    .exactOptional(),
  multipleDevicesAndHoldersAllowedStatus: z
    .enum([
      'STATUS_UNSPECIFIED',
      'MULTIPLE_HOLDERS',
      'multipleHolders',
      'ONE_USER_ALL_DEVICES',
      'oneUserAllDevices',
      'ONE_USER_ONE_DEVICE',
      'oneUserOneDevice',
    ])
    .meta({
      description:
        'Identifies whether multiple users and devices will save the same object referencing this class.',
    })
    .exactOptional(),
  redemptionIssuers: z
    .array(z.string())
    .meta({
      description:
        'Identifies which redemption issuers can redeem the pass over Smart Tap. Redemption issuers are identified by their issuer ID. Redemption issuers must have at least one Smart Tap key configured. The `enableSmartTap` and object level `smartTapRedemptionLevel` fields must also be set up correctly in order for a pass to support Smart Tap.',
    })
    .exactOptional(),
  review: ReviewSchema.meta({
    description:
      'The review comments set by the platform when a class is marked `approved` or `rejected`.',
  }).exactOptional(),
  reviewStatus: z
    .enum([
      'REVIEW_STATUS_UNSPECIFIED',
      'UNDER_REVIEW',
      'underReview',
      'APPROVED',
      'approved',
      'REJECTED',
      'rejected',
      'DRAFT',
      'draft',
    ])
    .meta({
      description:
        'Required. The status of the class. This field can be set to `draft` or `underReview` using the insert, patch, or update API calls. Once the review state is changed from `draft` it may not be changed back to `draft`. You should keep this field to `draft` when the class is under development. A `draft` class cannot be used to create any object. You should set this field to `underReview` when you believe the class is ready for use. The platform will automatically set this field to `approved` and it can be immediately used to create or migrate objects. When updating an already `approved` class you should keep setting this field to `underReview`.',
    })
    .exactOptional(),
  securityAnimation: SecurityAnimationSchema.meta({
    description:
      'Optional information about the security animation. If this is set a security animation will be rendered on pass details.',
  }).exactOptional(),
  textModulesData: z
    .array(TextModuleDataSchema)
    .meta({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    })
    .exactOptional(),
  transitOperatorName: LocalizedStringSchema.meta({
    description: 'The name of the transit operator.',
  }).exactOptional(),
  transitType: z
    .enum([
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
    ])
    .meta({ description: 'Required. The type of transit this class represents, such as "bus".' })
    .exactOptional(),
  version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
  viewUnlockRequirement: z
    .enum(['VIEW_UNLOCK_REQUIREMENT_UNSPECIFIED', 'UNLOCK_NOT_REQUIRED', 'UNLOCK_REQUIRED_TO_VIEW'])
    .meta({ description: 'View Unlock Requirement options for the transit ticket.' })
    .exactOptional(),
  watermark: ImageSchema.meta({
    description: "Watermark image to display on the user's device.",
  }).exactOptional(),
  wordMark: ImageSchema.meta({ description: 'Deprecated.' }).exactOptional(),
})

export type TransitClass = z.infer<typeof TransitClassSchema>

export const TicketCostSchema = z.object({
  discountMessage: LocalizedStringSchema.meta({
    description: 'A message describing any kind of discount that was applied.',
  }).exactOptional(),
  faceValue: MoneySchema.meta({ description: 'The face value of the ticket.' }).exactOptional(),
  purchasePrice: MoneySchema.meta({
    description: 'The actual purchase price of the ticket, after tax and/or discounts.',
  }).exactOptional(),
})

export type TicketCost = z.infer<typeof TicketCostSchema>

export const PurchaseDetailsSchema = z.object({
  accountId: z
    .string()
    .meta({ description: 'ID of the account used to purchase the ticket.' })
    .exactOptional(),
  confirmationCode: z
    .string()
    .meta({
      description:
        'The confirmation code for the purchase. This may be the same for multiple different tickets and is used to group tickets together.',
    })
    .exactOptional(),
  purchaseDateTime: z
    .string()
    .meta({
      description:
        'The purchase date/time of the ticket. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. Without offset information, some rich features may not be available.',
    })
    .exactOptional(),
  purchaseReceiptNumber: z
    .string()
    .meta({
      description:
        'Receipt number/identifier for tracking the ticket purchase via the body that sold the ticket.',
    })
    .exactOptional(),
  ticketCost: TicketCostSchema.meta({ description: 'The cost of the ticket.' }).exactOptional(),
})

export type PurchaseDetails = z.infer<typeof PurchaseDetailsSchema>

export const TicketSeatSchema = z.object({
  coach: z
    .string()
    .meta({
      description:
        'The identifier of the train car or coach in which the ticketed seat is located. Eg. "10"',
    })
    .exactOptional(),
  customFareClass: LocalizedStringSchema.meta({
    description:
      'A custome fare class to be used if no `fareClass` applies. Both `fareClass` and `customFareClass` may not be set.',
  }).exactOptional(),
  fareClass: z
    .enum([
      'FARE_CLASS_UNSPECIFIED',
      'ECONOMY',
      'economy',
      'FIRST',
      'first',
      'BUSINESS',
      'business',
    ])
    .meta({ description: 'The fare class of the ticketed seat.' })
    .exactOptional(),
  seat: z
    .string()
    .meta({
      description:
        'The identifier of where the ticketed seat is located. Eg. "42". If there is no specific identifier, use `seatAssigment` instead.',
    })
    .exactOptional(),
  seatAssignment: LocalizedStringSchema.meta({
    description:
      'The passenger\'s seat assignment. Eg. "no specific seat". To be used when there is no specific identifier to use in `seat`.',
  }).exactOptional(),
})

export type TicketSeat = z.infer<typeof TicketSeatSchema>

export const TicketLegSchema = z.object({
  arrivalDateTime: z
    .string()
    .meta({
      description:
        'The date/time of arrival. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the destination station. For example, if the event occurs at the 20th hour of June 5th, 2018 at the destination station, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the destination station is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
    })
    .exactOptional(),
  carriage: z
    .string()
    .meta({ description: 'The train or ship name/number that the passsenger needs to board.' })
    .exactOptional(),
  departureDateTime: z
    .string()
    .meta({
      description:
        'The date/time of departure. This is required if there is no validity time interval set on the transit object. This is an ISO 8601 extended format date/time, with or without an offset. Time may be specified up to nanosecond precision. Offsets may be specified with seconds precision (even though offset seconds is not part of ISO 8601). For example: `1985-04-12T23:20:50.52Z` would be 20 minutes and 50.52 seconds after the 23rd hour of April 12th, 1985 in UTC. `1985-04-12T19:20:50.52-04:00` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985, 4 hours before UTC (same instant in time as the above example). If the event were in New York, this would be the equivalent of Eastern Daylight Time (EDT). Remember that offset varies in regions that observe Daylight Saving Time (or Summer Time), depending on the time of the year. `1985-04-12T19:20:50.52` would be 20 minutes and 50.52 seconds after the 19th hour of April 12th, 1985 with no offset information. The portion of the date/time without the offset is considered the "local date/time". This should be the local date/time at the origin station. For example, if the departure occurs at the 20th hour of June 5th, 2018 at the origin station, the local date/time portion should be `2018-06-05T20:00:00`. If the local date/time at the origin station is 4 hours before UTC, an offset of `-04:00` may be appended. Without offset information, some rich features may not be available.',
    })
    .exactOptional(),
  destinationName: LocalizedStringSchema.meta({
    description: 'The destination name.',
  }).exactOptional(),
  destinationStationCode: z
    .string()
    .meta({ description: 'The destination station code.' })
    .exactOptional(),
  fareName: LocalizedStringSchema.meta({
    description:
      'Short description/name of the fare for this leg of travel. Eg "Anytime Single Use".',
  }).exactOptional(),
  originName: LocalizedStringSchema.meta({
    description:
      'The name of the origin station. This is required if `desinationName` is present or if `originStationCode` is not present.',
  }).exactOptional(),
  originStationCode: z
    .string()
    .meta({
      description:
        'The origin station code. This is required if `destinationStationCode` is present or if `originName` is not present.',
    })
    .exactOptional(),
  platform: z
    .string()
    .meta({ description: 'The platform or gate where the passenger can board the carriage.' })
    .exactOptional(),
  ticketSeat: TicketSeatSchema.meta({
    description:
      'The reserved seat for the passenger(s). If more than one seat is to be specified then use the `ticketSeats` field instead. Both `ticketSeat` and `ticketSeats` may not be set.',
  }).exactOptional(),
  ticketSeats: z
    .array(TicketSeatSchema)
    .meta({
      description:
        'The reserved seat for the passenger(s). If only one seat is to be specified then use the `ticketSeat` field instead. Both `ticketSeat` and `ticketSeats` may not be set.',
    })
    .exactOptional(),
  transitOperatorName: LocalizedStringSchema.meta({
    description: 'The name of the transit operator that is operating this leg of a trip.',
  }).exactOptional(),
  transitTerminusName: LocalizedStringSchema.meta({
    description: 'Terminus station or destination of the train/bus/etc.',
  }).exactOptional(),
  zone: z
    .string()
    .meta({ description: 'The zone of boarding within the platform.' })
    .exactOptional(),
})

export type TicketLeg = z.infer<typeof TicketLegSchema>

export const TicketRestrictionsSchema = z.object({
  otherRestrictions: LocalizedStringSchema.meta({
    description: 'Extra restrictions that don\'t fall under the "route" or "time" categories.',
  }).exactOptional(),
  routeRestrictions: LocalizedStringSchema.meta({
    description:
      'Restrictions about routes that may be taken. For example, this may be the string "Reserved CrossCountry trains only".',
  }).exactOptional(),
  routeRestrictionsDetails: LocalizedStringSchema.meta({
    description: 'More details about the above `routeRestrictions`.',
  }).exactOptional(),
  timeRestrictions: LocalizedStringSchema.meta({
    description: 'Restrictions about times this ticket may be used.',
  }).exactOptional(),
})

export type TicketRestrictions = z.infer<typeof TicketRestrictionsSchema>

export const TransitObjectSchema = z.object({
  activationStatus: ActivationStatusSchema.meta({
    description:
      'The activation status for the object. Required if the class has `activationOptions` set.',
  }).exactOptional(),
  appLinkData: AppLinkDataSchema.meta({
    description: 'Optional information about the partner app link.',
  }).exactOptional(),
  barcode: BarcodeSchema.meta({ description: 'The barcode type and value.' }).exactOptional(),
  classId: z
    .string()
    .meta({
      description:
        'Required. The class associated with this object. The class must be of the same type as this object, must already exist, and must be approved. Class IDs should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you.',
    })
    .exactOptional(),
  classReference: TransitClassSchema.meta({
    description:
      'A copy of the inherited fields of the parent class. These fields are retrieved during a GET.',
  }).exactOptional(),
  concessionCategory: z
    .enum([
      'CONCESSION_CATEGORY_UNSPECIFIED',
      'ADULT',
      'adult',
      'CHILD',
      'child',
      'SENIOR',
      'senior',
    ])
    .meta({ description: 'The concession category for the ticket.' })
    .exactOptional(),
  customConcessionCategory: LocalizedStringSchema.meta({
    description:
      'A custom concession category to use when `concessionCategory` does not provide the right option. Both `concessionCategory` and `customConcessionCategory` may not be set.',
  }).exactOptional(),
  customTicketStatus: LocalizedStringSchema.meta({
    description:
      'A custom status to use for the ticket status value when `ticketStatus` does not provide the right option. Both `ticketStatus` and `customTicketStatus` may not be set.',
  }).exactOptional(),
  deviceContext: DeviceContextSchema.meta({
    description: 'Device context associated with the object.',
  }).exactOptional(),
  disableExpirationNotification: z
    .boolean()
    .meta({
      description:
        'Indicates if notifications should explicitly be suppressed. If this field is set to true, regardless of the `messages` field, expiration notifications to the user will be suppressed. By default, this field is set to false. Currently, this can only be set for offers.',
    })
    .exactOptional(),
  groupingInfo: GroupingInfoSchema.meta({
    description: 'Information that controls how passes are grouped together.',
  }).exactOptional(),
  hasLinkedDevice: z
    .boolean()
    .meta({
      description:
        'Whether this object is currently linked to a single device. This field is set by the platform when a user saves the object, linking it to their device. Intended for use by select partners. Contact support for additional information.',
    })
    .exactOptional(),
  hasUsers: z
    .boolean()
    .meta({ description: 'Indicates if the object has users. This field is set by the platform.' })
    .exactOptional(),
  heroImage: ImageSchema.meta({
    description:
      'Optional banner image displayed on the front of the card. If none is present, hero image of the class, if present, will be displayed. If hero image of the class is also not present, nothing will be displayed.',
  }).exactOptional(),
  hexBackgroundColor: z
    .string()
    .meta({
      description:
        'The background color for the card. If not set the dominant color of the hero image is used, and if no hero image is set, the dominant color of the logo is used. The format is #rrggbb where rrggbb is a hex RGB triplet, such as `#ffcc00`. You can also use the shorthand version of the RGB triplet which is #rgb, such as `#fc0`.',
    })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description:
        "Required. The unique identifier for an object. This ID must be unique across all objects from an issuer. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is chosen by you. The unique identifier should only include alphanumeric characters, '.', '_', or '-'.",
    })
    .exactOptional(),
  imageModulesData: z
    .array(ImageModuleDataSchema)
    .meta({
      description:
        'Image module data. The maximum number of these fields displayed is 1 from object level and 1 for class object level.',
    })
    .exactOptional(),
  infoModuleData: InfoModuleDataSchema.meta({
    description: 'Deprecated. Use textModulesData instead.',
  }).exactOptional(),
  linksModuleData: LinksModuleDataSchema.meta({
    description:
      'Links module data. If links module data is also defined on the class, both will be displayed.',
  }).exactOptional(),
  locations: z
    .array(LatLongPointSchema)
    .meta({
      description: 'Note: This field is currently not supported to trigger geo notifications.',
    })
    .exactOptional(),
  messages: z
    .array(MessageSchema)
    .meta({
      description:
        'An array of messages displayed in the app. All users of this object will receive its associated messages. The maximum number of these fields is 10.',
    })
    .exactOptional(),
  passConstraints: PassConstraintsSchema.meta({
    description: 'Pass constraints for the object.',
  }).exactOptional(),
  passengerNames: z
    .string()
    .meta({
      description:
        'The name(s) of the passengers the ticket is assigned to. The above `passengerType` field is meant to give Google context on this field.',
    })
    .exactOptional(),
  passengerType: z
    .enum([
      'PASSENGER_TYPE_UNSPECIFIED',
      'SINGLE_PASSENGER',
      'singlePassenger',
      'MULTIPLE_PASSENGERS',
      'multiplePassengers',
    ])
    .meta({ description: 'The number of passengers.' })
    .exactOptional(),
  purchaseDetails: PurchaseDetailsSchema.meta({
    description: 'Purchase details for this ticket.',
  }).exactOptional(),
  rotatingBarcode: RotatingBarcodeSchema.meta({
    description: 'The rotating barcode type and value.',
  }).exactOptional(),
  smartTapRedemptionValue: z
    .string()
    .meta({
      description:
        'The value that will be transmitted to a Smart Tap certified terminal over NFC for this object. The class level fields `enableSmartTap` and `redemptionIssuers` must also be set up correctly in order for the pass to support Smart Tap. Only ASCII characters are supported.',
    })
    .exactOptional(),
  state: z
    .enum([
      'STATE_UNSPECIFIED',
      'ACTIVE',
      'active',
      'COMPLETED',
      'completed',
      'EXPIRED',
      'expired',
      'INACTIVE',
      'inactive',
    ])
    .meta({
      description:
        'Required. The state of the object. This field is used to determine how an object is displayed in the app. For example, an `inactive` object is moved to the "Expired passes" section.',
    })
    .exactOptional(),
  textModulesData: z
    .array(TextModuleDataSchema)
    .meta({
      description:
        'Text module data. If text module data is also defined on the class, both will be displayed. The maximum number of these fields displayed is 10 from the object and 10 from the class.',
    })
    .exactOptional(),
  ticketLeg: TicketLegSchema.meta({
    description:
      'A single ticket leg contains departure and arrival information along with boarding and seating information. If more than one leg is to be specified then use the `ticketLegs` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
  }).exactOptional(),
  ticketLegs: z
    .array(TicketLegSchema)
    .meta({
      description:
        'Each ticket may contain one or more legs. Each leg contains departure and arrival information along with boarding and seating information. If only one leg is to be specified then use the `ticketLeg` field instead. Both `ticketLeg` and `ticketLegs` may not be set.',
    })
    .exactOptional(),
  ticketNumber: z
    .string()
    .meta({
      description:
        "The number of the ticket. This is a unique identifier for the ticket in the transit operator's system.",
    })
    .exactOptional(),
  ticketRestrictions: TicketRestrictionsSchema.meta({
    description:
      'Information about what kind of restrictions there are on using this ticket. For example, which days of the week it must be used, or which routes are allowed to be taken.',
  }).exactOptional(),
  ticketStatus: z
    .enum([
      'TICKET_STATUS_UNSPECIFIED',
      'USED',
      'used',
      'REFUNDED',
      'refunded',
      'EXCHANGED',
      'exchanged',
    ])
    .meta({
      description:
        'The status of the ticket. For states which affect display, use the `state` field instead.',
    })
    .exactOptional(),
  tripId: z
    .string()
    .meta({
      description:
        'This id is used to group tickets together if the user has saved multiple tickets for the same trip.',
    })
    .exactOptional(),
  tripType: z
    .enum(['TRIP_TYPE_UNSPECIFIED', 'ROUND_TRIP', 'roundTrip', 'ONE_WAY', 'oneWay'])
    .meta({
      description:
        'Required. The type of trip this transit object represents. Used to determine the pass title and/or which symbol to use between the origin and destination.',
    })
    .exactOptional(),
  validTimeInterval: TimeIntervalSchema.meta({
    description:
      "The time period this object will be `active` and object can be used. An object's state will be changed to `expired` when this time period has passed.",
  }).exactOptional(),
  version: z.string().meta({ description: 'Deprecated' }).exactOptional(),
})

export type TransitObject = z.infer<typeof TransitObjectSchema>

export const ResourcesSchema = z.object({
  eventTicketClasses: z.array(EventTicketClassSchema).exactOptional(),
  eventTicketObjects: z.array(EventTicketObjectSchema).exactOptional(),
  flightClasses: z.array(FlightClassSchema).exactOptional(),
  flightObjects: z.array(FlightObjectSchema).exactOptional(),
  giftCardClasses: z.array(GiftCardClassSchema).exactOptional(),
  giftCardObjects: z.array(GiftCardObjectSchema).exactOptional(),
  loyaltyClasses: z.array(LoyaltyClassSchema).exactOptional(),
  loyaltyObjects: z.array(LoyaltyObjectSchema).exactOptional(),
  offerClasses: z.array(OfferClassSchema).exactOptional(),
  offerObjects: z.array(OfferObjectSchema).exactOptional(),
  transitClasses: z.array(TransitClassSchema).exactOptional(),
  transitObjects: z.array(TransitObjectSchema).exactOptional(),
})

export type Resources = z.infer<typeof ResourcesSchema>

export const JwtInsertResponseSchema = z.object({
  resources: ResourcesSchema.meta({
    description:
      'Data that corresponds to the ids of the provided classes and objects in the JWT. resources will only include the non-empty arrays (i.e. if the JWT only includes eventTicketObjects, then that is the only field that will be present in resources).',
  }).exactOptional(),
  saveUri: z
    .string()
    .meta({
      description:
        'A URI that, when opened, will allow the end user to save the object(s) identified in the JWT to their Google account.',
    })
    .exactOptional(),
})

export type JwtInsertResponse = z.infer<typeof JwtInsertResponseSchema>

export const JwtResourceSchema = z.object({
  jwt: z
    .string()
    .meta({
      description:
        'A string representing a JWT of the format described at https://developers.google.com/pay/passes/reference/s2w-reference#google-pay-api-for-passes-jwt',
    })
    .exactOptional(),
})

export type JwtResource = z.infer<typeof JwtResourceSchema>

export const LoyaltyClassAddMessageResponseSchema = z.object({
  resource: LoyaltyClassSchema.meta({
    description: 'The updated LoyaltyClass resource.',
  }).exactOptional(),
})

export type LoyaltyClassAddMessageResponse = z.infer<typeof LoyaltyClassAddMessageResponseSchema>

export const LoyaltyClassListResponseSchema = z.object({
  pagination: PaginationSchema.meta({ description: 'Pagination of the response.' }).exactOptional(),
  resources: z
    .array(LoyaltyClassSchema)
    .meta({ description: 'Resources corresponding to the list request.' })
    .exactOptional(),
})

export type LoyaltyClassListResponse = z.infer<typeof LoyaltyClassListResponseSchema>

export const LoyaltyObjectAddMessageResponseSchema = z.object({
  resource: LoyaltyObjectSchema.meta({
    description: 'The updated LoyaltyObject resource.',
  }).exactOptional(),
})

export type LoyaltyObjectAddMessageResponse = z.infer<typeof LoyaltyObjectAddMessageResponseSchema>

export const LoyaltyObjectListResponseSchema = z.object({
  pagination: PaginationSchema.meta({ description: 'Pagination of the response.' }).exactOptional(),
  resources: z
    .array(LoyaltyObjectSchema)
    .meta({ description: 'Resources corresponding to the list request.' })
    .exactOptional(),
})

export type LoyaltyObjectListResponse = z.infer<typeof LoyaltyObjectListResponseSchema>

export const MediaSchema = z
  .object({
    algorithm: z
      .string()
      .meta({
        description:
          'Deprecated, use one of explicit hash type fields instead. Algorithm used for calculating the hash. As of 2011/01/21, "MD5" is the only possible value for this field. New values may be added at any time.',
      })
      .exactOptional(),
    bigstoreObjectRef: z.string().meta({ description: 'Use object_id instead.' }).exactOptional(),
    blobRef: z
      .string()
      .meta({
        description:
          'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
      })
      .exactOptional(),
    blobstore2Info: Blobstore2InfoSchema.meta({
      description:
        'Blobstore v2 info, set if reference_type is BLOBSTORE_REF and it refers to a v2 blob.',
    }).exactOptional(),
    compositeMedia: z
      .array(CompositeMediaSchema)
      .meta({
        description:
          'A composite media composed of one or more media objects, set if reference_type is COMPOSITE_MEDIA. The media length field must be set to the sum of the lengths of all composite media objects. Note: All composite media must have length specified.',
      })
      .exactOptional(),
    contentType: z.string().meta({ description: 'MIME type of the data' }).exactOptional(),
    contentTypeInfo: ContentTypeInfoSchema.meta({
      description: 'Extended content type information provided for Scotty uploads.',
    }).exactOptional(),
    cosmoBinaryReference: z
      .string()
      .meta({
        description:
          "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
      })
      .exactOptional(),
    crc32cHash: z
      .uint32()
      .meta({
        description:
          'For Scotty Uploads: Scotty-provided hashes for uploads For Scotty Downloads: (WARNING: DO NOT USE WITHOUT PERMISSION FROM THE SCOTTY TEAM.) A Hash provided by the agent to be used to verify the data being downloaded. Currently only supported for inline payloads. Further, only crc32c_hash is currently supported.',
      })
      .exactOptional(),
    diffChecksumsResponse: DiffChecksumsResponseSchema.meta({
      description: 'Set if reference_type is DIFF_CHECKSUMS_RESPONSE.',
    }).exactOptional(),
    diffDownloadResponse: DiffDownloadResponseSchema.meta({
      description: 'Set if reference_type is DIFF_DOWNLOAD_RESPONSE.',
    }).exactOptional(),
    diffUploadRequest: DiffUploadRequestSchema.meta({
      description: 'Set if reference_type is DIFF_UPLOAD_REQUEST.',
    }).exactOptional(),
    diffUploadResponse: DiffUploadResponseSchema.meta({
      description: 'Set if reference_type is DIFF_UPLOAD_RESPONSE.',
    }).exactOptional(),
    diffVersionResponse: DiffVersionResponseSchema.meta({
      description: 'Set if reference_type is DIFF_VERSION_RESPONSE.',
    }).exactOptional(),
    downloadParameters: DownloadParametersSchema.meta({
      description: 'Parameters for a media download.',
    }).exactOptional(),
    filename: z.string().meta({ description: 'Original file name' }).exactOptional(),
    hash: z
      .string()
      .meta({
        description:
          'Deprecated, use one of explicit hash type fields instead. These two hash related fields will only be populated on Scotty based media uploads and will contain the content of the hash group in the NotificationRequest: http://cs/#google3/uploader/service/proto/upload_listener.proto&q=class:Hash Hex encoded hash value of the uploaded media.',
      })
      .exactOptional(),
    hashVerified: z
      .boolean()
      .meta({
        description:
          "For Scotty uploads only. If a user sends a hash code and the backend has requested that Scotty verify the upload against the client hash, Scotty will perform the check on behalf of the backend and will reject it if the hashes don't match. This is set to true if Scotty performed this verification.",
      })
      .exactOptional(),
    inline: z
      .string()
      .meta({ description: 'Media data, set if reference_type is INLINE' })
      .exactOptional(),
    isPotentialRetry: z
      .boolean()
      .meta({
        description:
          '|is_potential_retry| is set false only when Scotty is certain that it has not sent the request before. When a client resumes an upload, this field must be set true in agent calls, because Scotty cannot be certain that it has never sent the request before due to potential failure in the session state persistence.',
      })
      .exactOptional(),
    length: z.string().meta({ description: 'Size of the data, in bytes' }).exactOptional(),
    md5Hash: z
      .string()
      .meta({ description: 'Scotty-provided MD5 hash for an upload.' })
      .exactOptional(),
    mediaId: z
      .string()
      .meta({
        description:
          'Media id to forward to the operation GetMedia. Can be set if reference_type is GET_MEDIA.',
      })
      .exactOptional(),
    objectId: ObjectIdSchema.meta({
      description: 'Reference to a TI Blob, set if reference_type is BIGSTORE_REF.',
    }).exactOptional(),
    path: z
      .string()
      .meta({ description: 'Path to the data, set if reference_type is PATH' })
      .exactOptional(),
    referenceType: z
      .enum([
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
      ])
      .meta({ description: 'Describes what the field reference contains.' })
      .exactOptional(),
    sha1Hash: z
      .string()
      .meta({ description: 'Scotty-provided SHA1 hash for an upload.' })
      .exactOptional(),
    sha256Hash: z
      .string()
      .meta({ description: 'Scotty-provided SHA256 hash for an upload.' })
      .exactOptional(),
    timestamp: z
      .string()
      .meta({
        description:
          'Time at which the media data was last updated, in milliseconds since UNIX epoch',
      })
      .exactOptional(),
    token: z
      .string()
      .meta({ description: 'A unique fingerprint/version id for the media data' })
      .exactOptional(),
  })
  .meta({ description: 'A reference to data stored on the filesystem, on GFS or in blobstore.' })

export type Media = z.infer<typeof MediaSchema>

export const MediaRequestInfoSchema = z
  .object({
    currentBytes: z
      .string()
      .meta({ description: 'The number of current bytes uploaded or downloaded.' })
      .exactOptional(),
    customData: z
      .string()
      .meta({
        description:
          'Data to be copied to backend requests. Custom data is returned to Scotty in the agent_state field, which Scotty will then provide in subsequent upload notifications.',
      })
      .exactOptional(),
    diffObjectVersion: z
      .string()
      .meta({
        description:
          "Set if the http request info is diff encoded. The value of this field is the version number of the base revision. This is corresponding to Apiary's mediaDiffObjectVersion (//depot/google3/java/com/google/api/server/media/variable/DiffObjectVersionVariable.java). See go/esf-scotty-diff-upload for more information.",
      })
      .exactOptional(),
    finalStatus: z
      .int32()
      .meta({
        description:
          'The existence of the final_status field indicates that this is the last call to the agent for this request_id. http://google3/uploader/agent/scotty_agent.proto?l=737&rcl=347601929',
      })
      .exactOptional(),
    notificationType: z
      .enum(['START', 'PROGRESS', 'END', 'RESPONSE_SENT', 'ERROR'])
      .meta({ description: 'The type of notification received from Scotty.' })
      .exactOptional(),
    requestId: z.string().meta({ description: 'The Scotty request ID.' }).exactOptional(),
    totalBytes: z.string().meta({ description: 'The total size of the file.' }).exactOptional(),
    totalBytesIsEstimated: z
      .boolean()
      .meta({ description: 'Whether the total bytes field contains an estimated data.' })
      .exactOptional(),
  })
  .meta({
    description: 'Extra information added to operations that support Scotty media requests.',
  })

export type MediaRequestInfo = z.infer<typeof MediaRequestInfoSchema>

export const ModifyLinkedOfferObjectsSchema = z.object({
  addLinkedOfferObjectIds: z
    .array(z.string())
    .meta({ description: 'The linked offer object ids to add to the object.' })
    .exactOptional(),
  removeLinkedOfferObjectIds: z
    .array(z.string())
    .meta({ description: 'The linked offer object ids to remove from the object.' })
    .exactOptional(),
})

export type ModifyLinkedOfferObjects = z.infer<typeof ModifyLinkedOfferObjectsSchema>

export const ModifyLinkedOfferObjectsRequestSchema = z.object({
  linkedOfferObjectIds: ModifyLinkedOfferObjectsSchema.meta({
    description: 'The linked offer object ids to add or remove from the object.',
  }).exactOptional(),
})

export type ModifyLinkedOfferObjectsRequest = z.infer<typeof ModifyLinkedOfferObjectsRequestSchema>

export const OfferClassAddMessageResponseSchema = z.object({
  resource: OfferClassSchema.meta({
    description: 'The updated OfferClass resource.',
  }).exactOptional(),
})

export type OfferClassAddMessageResponse = z.infer<typeof OfferClassAddMessageResponseSchema>

export const OfferClassListResponseSchema = z.object({
  pagination: PaginationSchema.meta({ description: 'Pagination of the response.' }).exactOptional(),
  resources: z
    .array(OfferClassSchema)
    .meta({ description: 'Resources corresponding to the list request.' })
    .exactOptional(),
})

export type OfferClassListResponse = z.infer<typeof OfferClassListResponseSchema>

export const OfferObjectAddMessageResponseSchema = z.object({
  resource: OfferObjectSchema.meta({
    description: 'The updated OfferObject resource.',
  }).exactOptional(),
})

export type OfferObjectAddMessageResponse = z.infer<typeof OfferObjectAddMessageResponseSchema>

export const OfferObjectListResponseSchema = z.object({
  pagination: PaginationSchema.meta({ description: 'Pagination of the response.' }).exactOptional(),
  resources: z
    .array(OfferObjectSchema)
    .meta({ description: 'Resources corresponding to the list request.' })
    .exactOptional(),
})

export type OfferObjectListResponse = z.infer<typeof OfferObjectListResponseSchema>

export const PermissionSchema = z.object({
  emailAddress: z
    .string()
    .meta({
      description:
        'The email address of the user, group, or service account to which this permission refers to.',
    })
    .exactOptional(),
  role: z
    .enum(['ROLE_UNSPECIFIED', 'OWNER', 'owner', 'READER', 'reader', 'WRITER', 'writer'])
    .meta({ description: 'The role granted by this permission.' })
    .exactOptional(),
})

export type Permission = z.infer<typeof PermissionSchema>

export const PermissionsSchema = z.object({
  issuerId: z
    .string()
    .meta({ description: 'ID of the issuer the list of permissions refer to.' })
    .exactOptional(),
  permissions: z
    .array(PermissionSchema)
    .meta({ description: 'The complete list of permissions for the issuer account.' })
    .exactOptional(),
})

export type Permissions = z.infer<typeof PermissionsSchema>

export const PrivateTextSchema = z
  .object({
    body: LocalizedStringSchema.meta({
      description: 'Translated strings for the body.',
    }).exactOptional(),
    header: LocalizedStringSchema.meta({
      description: 'Translated strings for the header.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Private data for TextModule. This data will be rendered as a TextModule for a pass.',
  })

export type PrivateText = z.infer<typeof PrivateTextSchema>

export const PrivateUriSchema = z
  .object({
    description: LocalizedStringSchema.meta({
      description:
        "The URI's title appearing in the app as text and its translated strings. Recommended maximum is 20 characters to ensure the full string is displayed on smaller screens.",
    }).exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'The location of a web page, image, or other resource. URIs in the `LinksModuleData` can have different prefixes indicating the type of URI (a link to a web page, a link to a map, a telephone number, or an email address).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Private data for LinkModule. This data will be rendered as the LinkModule for a pass.',
  })

export type PrivateUri = z.infer<typeof PrivateUriSchema>

export const SmartTapSchema = z.object({
  id: z
    .string()
    .meta({
      description:
        'The unique identifier for a smart tap. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is the Smart Tap id. The Smart Tap id is a Base64 encoded string which represents the id which was generated by the Google Pay app.',
    })
    .exactOptional(),
  infos: z
    .array(IssuerToUserInfoSchema)
    .meta({ description: 'Communication from merchant to user.' })
    .exactOptional(),
  kind: z
    .string()
    .meta({
      description:
        'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#smartTap"`.',
    })
    .exactOptional(),
  merchantId: z
    .string()
    .meta({ description: 'Smart Tap merchant ID of who engaged in the Smart Tap interaction.' })
    .exactOptional(),
})

export type SmartTap = z.infer<typeof SmartTapSchema>

export const TransitClassAddMessageResponseSchema = z.object({
  resource: TransitClassSchema.meta({
    description: 'The updated TransitClass resource.',
  }).exactOptional(),
})

export type TransitClassAddMessageResponse = z.infer<typeof TransitClassAddMessageResponseSchema>

export const TransitClassListResponseSchema = z.object({
  pagination: PaginationSchema.meta({ description: 'Pagination of the response.' }).exactOptional(),
  resources: z
    .array(TransitClassSchema)
    .meta({ description: 'Resources corresponding to the list request.' })
    .exactOptional(),
})

export type TransitClassListResponse = z.infer<typeof TransitClassListResponseSchema>

export const TransitObjectAddMessageResponseSchema = z.object({
  resource: TransitObjectSchema.meta({
    description: 'The updated TransitObject resource.',
  }).exactOptional(),
})

export type TransitObjectAddMessageResponse = z.infer<typeof TransitObjectAddMessageResponseSchema>

export const TransitObjectListResponseSchema = z.object({
  pagination: PaginationSchema.meta({ description: 'Pagination of the response.' }).exactOptional(),
  resources: z
    .array(TransitObjectSchema)
    .meta({ description: 'Resources corresponding to the list request.' })
    .exactOptional(),
})

export type TransitObjectListResponse = z.infer<typeof TransitObjectListResponseSchema>

export const UploadPrivateDataRequestSchema = z
  .object({
    issuerId: z
      .string()
      .meta({ description: 'The ID of the issuer sending the data.' })
      .exactOptional(),
    text: PrivateTextSchema.meta({ description: 'Private text data of the user.' }).exactOptional(),
    uri: PrivateUriSchema.meta({ description: 'Private URIs of the user.' }).exactOptional(),
  })
  .meta({ description: 'Request for sending user private Text or URI by the Issuer.' })

export type UploadPrivateDataRequest = z.infer<typeof UploadPrivateDataRequestSchema>

export const UploadPrivateDataResponseSchema = z
  .object({
    privateContentId: z
      .string()
      .meta({
        description: 'A 64-bit content id for the private data that was uploaded by the Issuer.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for uploading user private data (text or URIs)' })

export type UploadPrivateDataResponse = z.infer<typeof UploadPrivateDataResponseSchema>

export const UploadPrivateImageRequestSchema = z
  .object({
    blob: MediaSchema.meta({
      description: 'A reference to the image payload that was uploaded by Scotty.',
    }).exactOptional(),
    mediaRequestInfo: MediaRequestInfoSchema.meta({
      description: 'Extra information about the uploaded media.',
    }).exactOptional(),
  })
  .meta({ description: "Request to upload user's private images by Issuers to be used in passes." })

export type UploadPrivateImageRequest = z.infer<typeof UploadPrivateImageRequestSchema>

export const UploadPrivateImageResponseSchema = z
  .object({
    privateContentId: z
      .string()
      .meta({ description: 'A 64-bit content id for the image that was uploaded by the Issuer.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for uploading the private image' })

export type UploadPrivateImageResponse = z.infer<typeof UploadPrivateImageResponseSchema>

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
    issuerId: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    token: z.string().exactOptional(),
  }),
  response: EventTicketClassListResponseSchema,
})

export const postWalletobjectsV1EventTicketClassHandler = defineHandler({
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
  json: EventTicketClassSchema,
  response: EventTicketClassSchema,
})

export const getWalletobjectsV1EventTicketClassResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  response: EventTicketClassSchema,
})

export const putWalletobjectsV1EventTicketClassResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: EventTicketClassSchema,
  response: EventTicketClassSchema,
})

export const patchWalletobjectsV1EventTicketClassResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: EventTicketClassSchema,
  response: EventTicketClassSchema,
})

export const postWalletobjectsV1EventTicketClassResourceIdAddMessageHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: AddMessageRequestSchema,
  response: EventTicketClassAddMessageResponseSchema,
})

export const getWalletobjectsV1EventTicketObjectHandler = defineHandler({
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
    classId: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    token: z.string().exactOptional(),
  }),
  response: EventTicketObjectListResponseSchema,
})

export const postWalletobjectsV1EventTicketObjectHandler = defineHandler({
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
  json: EventTicketObjectSchema,
  response: EventTicketObjectSchema,
})

export const getWalletobjectsV1EventTicketObjectResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  response: EventTicketObjectSchema,
})

export const putWalletobjectsV1EventTicketObjectResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: EventTicketObjectSchema,
  response: EventTicketObjectSchema,
})

export const patchWalletobjectsV1EventTicketObjectResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: EventTicketObjectSchema,
  response: EventTicketObjectSchema,
})

export const postWalletobjectsV1EventTicketObjectResourceIdAddMessageHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: AddMessageRequestSchema,
  response: EventTicketObjectAddMessageResponseSchema,
})

export const postWalletobjectsV1EventTicketObjectResourceIdModifyLinkedOfferObjectsHandler =
  defineHandler({
    param: z.object({ resourceId: z.string() }),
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
    json: ModifyLinkedOfferObjectsRequestSchema,
    response: EventTicketObjectSchema,
  })

export const getWalletobjectsV1FlightClassHandler = defineHandler({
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
    issuerId: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    token: z.string().exactOptional(),
  }),
  response: FlightClassListResponseSchema,
})

export const postWalletobjectsV1FlightClassHandler = defineHandler({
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
  json: FlightClassSchema,
  response: FlightClassSchema,
})

export const getWalletobjectsV1FlightClassResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  response: FlightClassSchema,
})

export const putWalletobjectsV1FlightClassResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: FlightClassSchema,
  response: FlightClassSchema,
})

export const patchWalletobjectsV1FlightClassResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: FlightClassSchema,
  response: FlightClassSchema,
})

export const postWalletobjectsV1FlightClassResourceIdAddMessageHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: AddMessageRequestSchema,
  response: FlightClassAddMessageResponseSchema,
})

export const getWalletobjectsV1FlightObjectHandler = defineHandler({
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
    classId: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    token: z.string().exactOptional(),
  }),
  response: FlightObjectListResponseSchema,
})

export const postWalletobjectsV1FlightObjectHandler = defineHandler({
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
  json: FlightObjectSchema,
  response: FlightObjectSchema,
})

export const getWalletobjectsV1FlightObjectResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  response: FlightObjectSchema,
})

export const putWalletobjectsV1FlightObjectResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: FlightObjectSchema,
  response: FlightObjectSchema,
})

export const patchWalletobjectsV1FlightObjectResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: FlightObjectSchema,
  response: FlightObjectSchema,
})

export const postWalletobjectsV1FlightObjectResourceIdAddMessageHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: AddMessageRequestSchema,
  response: FlightObjectAddMessageResponseSchema,
})

export const getWalletobjectsV1GenericClassHandler = defineHandler({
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
    issuerId: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    token: z.string().exactOptional(),
  }),
  response: GenericClassListResponseSchema,
})

export const postWalletobjectsV1GenericClassHandler = defineHandler({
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
  json: GenericClassSchema,
  response: GenericClassSchema,
})

export const getWalletobjectsV1GenericClassResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  response: GenericClassSchema,
})

export const putWalletobjectsV1GenericClassResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: GenericClassSchema,
  response: GenericClassSchema,
})

export const patchWalletobjectsV1GenericClassResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: GenericClassSchema,
  response: GenericClassSchema,
})

export const getWalletobjectsV1GenericObjectHandler = defineHandler({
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
    classId: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    token: z.string().exactOptional(),
  }),
  response: GenericObjectListResponseSchema,
})

export const postWalletobjectsV1GenericObjectHandler = defineHandler({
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
  json: GenericObjectSchema,
  response: GenericObjectSchema,
})

export const getWalletobjectsV1GenericObjectResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  response: GenericObjectSchema,
})

export const putWalletobjectsV1GenericObjectResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: GenericObjectSchema,
  response: GenericObjectSchema,
})

export const patchWalletobjectsV1GenericObjectResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: GenericObjectSchema,
  response: GenericObjectSchema,
})

export const getWalletobjectsV1GiftCardClassHandler = defineHandler({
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
    issuerId: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    token: z.string().exactOptional(),
  }),
  response: GiftCardClassListResponseSchema,
})

export const postWalletobjectsV1GiftCardClassHandler = defineHandler({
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
  json: GiftCardClassSchema,
  response: GiftCardClassSchema,
})

export const getWalletobjectsV1GiftCardClassResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  response: GiftCardClassSchema,
})

export const putWalletobjectsV1GiftCardClassResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: GiftCardClassSchema,
  response: GiftCardClassSchema,
})

export const patchWalletobjectsV1GiftCardClassResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: GiftCardClassSchema,
  response: GiftCardClassSchema,
})

export const postWalletobjectsV1GiftCardClassResourceIdAddMessageHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: AddMessageRequestSchema,
  response: GiftCardClassAddMessageResponseSchema,
})

export const getWalletobjectsV1GiftCardObjectHandler = defineHandler({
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
    classId: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    token: z.string().exactOptional(),
  }),
  response: GiftCardObjectListResponseSchema,
})

export const postWalletobjectsV1GiftCardObjectHandler = defineHandler({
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
  json: GiftCardObjectSchema,
  response: GiftCardObjectSchema,
})

export const getWalletobjectsV1GiftCardObjectResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  response: GiftCardObjectSchema,
})

export const putWalletobjectsV1GiftCardObjectResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: GiftCardObjectSchema,
  response: GiftCardObjectSchema,
})

export const patchWalletobjectsV1GiftCardObjectResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: GiftCardObjectSchema,
  response: GiftCardObjectSchema,
})

export const postWalletobjectsV1GiftCardObjectResourceIdAddMessageHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: AddMessageRequestSchema,
  response: GiftCardObjectAddMessageResponseSchema,
})

export const getWalletobjectsV1IssuerHandler = defineHandler({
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
  response: IssuerListResponseSchema,
})

export const postWalletobjectsV1IssuerHandler = defineHandler({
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
  json: IssuerSchema,
  response: IssuerSchema,
})

export const getWalletobjectsV1IssuerResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  response: IssuerSchema,
})

export const putWalletobjectsV1IssuerResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: IssuerSchema,
  response: IssuerSchema,
})

export const patchWalletobjectsV1IssuerResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: IssuerSchema,
  response: IssuerSchema,
})

export const postWalletobjectsV1JwtHandler = defineHandler({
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
  json: JwtResourceSchema,
  response: JwtInsertResponseSchema,
})

export const getWalletobjectsV1LoyaltyClassHandler = defineHandler({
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
    issuerId: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    token: z.string().exactOptional(),
  }),
  response: LoyaltyClassListResponseSchema,
})

export const postWalletobjectsV1LoyaltyClassHandler = defineHandler({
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
  json: LoyaltyClassSchema,
  response: LoyaltyClassSchema,
})

export const getWalletobjectsV1LoyaltyClassResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  response: LoyaltyClassSchema,
})

export const putWalletobjectsV1LoyaltyClassResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: LoyaltyClassSchema,
  response: LoyaltyClassSchema,
})

export const patchWalletobjectsV1LoyaltyClassResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: LoyaltyClassSchema,
  response: LoyaltyClassSchema,
})

export const postWalletobjectsV1LoyaltyClassResourceIdAddMessageHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: AddMessageRequestSchema,
  response: LoyaltyClassAddMessageResponseSchema,
})

export const getWalletobjectsV1LoyaltyObjectHandler = defineHandler({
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
    classId: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    token: z.string().exactOptional(),
  }),
  response: LoyaltyObjectListResponseSchema,
})

export const postWalletobjectsV1LoyaltyObjectHandler = defineHandler({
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
  json: LoyaltyObjectSchema,
  response: LoyaltyObjectSchema,
})

export const getWalletobjectsV1LoyaltyObjectResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  response: LoyaltyObjectSchema,
})

export const putWalletobjectsV1LoyaltyObjectResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: LoyaltyObjectSchema,
  response: LoyaltyObjectSchema,
})

export const patchWalletobjectsV1LoyaltyObjectResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: LoyaltyObjectSchema,
  response: LoyaltyObjectSchema,
})

export const postWalletobjectsV1LoyaltyObjectResourceIdAddMessageHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: AddMessageRequestSchema,
  response: LoyaltyObjectAddMessageResponseSchema,
})

export const postWalletobjectsV1LoyaltyObjectResourceIdModifyLinkedOfferObjectsHandler =
  defineHandler({
    param: z.object({ resourceId: z.string() }),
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
    json: ModifyLinkedOfferObjectsRequestSchema,
    response: LoyaltyObjectSchema,
  })

export const getWalletobjectsV1OfferClassHandler = defineHandler({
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
    issuerId: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    token: z.string().exactOptional(),
  }),
  response: OfferClassListResponseSchema,
})

export const postWalletobjectsV1OfferClassHandler = defineHandler({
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
  json: OfferClassSchema,
  response: OfferClassSchema,
})

export const getWalletobjectsV1OfferClassResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  response: OfferClassSchema,
})

export const putWalletobjectsV1OfferClassResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: OfferClassSchema,
  response: OfferClassSchema,
})

export const patchWalletobjectsV1OfferClassResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: OfferClassSchema,
  response: OfferClassSchema,
})

export const postWalletobjectsV1OfferClassResourceIdAddMessageHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: AddMessageRequestSchema,
  response: OfferClassAddMessageResponseSchema,
})

export const getWalletobjectsV1OfferObjectHandler = defineHandler({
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
    classId: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    token: z.string().exactOptional(),
  }),
  response: OfferObjectListResponseSchema,
})

export const postWalletobjectsV1OfferObjectHandler = defineHandler({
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
  json: OfferObjectSchema,
  response: OfferObjectSchema,
})

export const getWalletobjectsV1OfferObjectResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  response: OfferObjectSchema,
})

export const putWalletobjectsV1OfferObjectResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: OfferObjectSchema,
  response: OfferObjectSchema,
})

export const patchWalletobjectsV1OfferObjectResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: OfferObjectSchema,
  response: OfferObjectSchema,
})

export const postWalletobjectsV1OfferObjectResourceIdAddMessageHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: AddMessageRequestSchema,
  response: OfferObjectAddMessageResponseSchema,
})

export const getWalletobjectsV1PermissionsResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  response: PermissionsSchema,
})

export const putWalletobjectsV1PermissionsResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: PermissionsSchema,
  response: PermissionsSchema,
})

export const postWalletobjectsV1PrivateContentUploadPrivateDataHandler = defineHandler({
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
  json: UploadPrivateDataRequestSchema,
  response: UploadPrivateDataResponseSchema,
})

export const postWalletobjectsV1PrivateContentIssuerIdUploadPrivateImageHandler = defineHandler({
  param: z.object({ issuerId: z.string() }),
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
  response: UploadPrivateImageResponseSchema,
})

export const postWalletobjectsV1SmartTapHandler = defineHandler({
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
  json: SmartTapSchema,
  response: SmartTapSchema,
})

export const getWalletobjectsV1TransitClassHandler = defineHandler({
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
    issuerId: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    token: z.string().exactOptional(),
  }),
  response: TransitClassListResponseSchema,
})

export const postWalletobjectsV1TransitClassHandler = defineHandler({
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
  json: TransitClassSchema,
  response: TransitClassSchema,
})

export const getWalletobjectsV1TransitClassResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  response: TransitClassSchema,
})

export const putWalletobjectsV1TransitClassResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: TransitClassSchema,
  response: TransitClassSchema,
})

export const patchWalletobjectsV1TransitClassResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: TransitClassSchema,
  response: TransitClassSchema,
})

export const postWalletobjectsV1TransitClassResourceIdAddMessageHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: AddMessageRequestSchema,
  response: TransitClassAddMessageResponseSchema,
})

export const getWalletobjectsV1TransitObjectHandler = defineHandler({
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
    classId: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    token: z.string().exactOptional(),
  }),
  response: TransitObjectListResponseSchema,
})

export const postWalletobjectsV1TransitObjectHandler = defineHandler({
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
  json: TransitObjectSchema,
  response: TransitObjectSchema,
})

export const getWalletobjectsV1TransitObjectResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  response: TransitObjectSchema,
})

export const putWalletobjectsV1TransitObjectResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: TransitObjectSchema,
  response: TransitObjectSchema,
})

export const patchWalletobjectsV1TransitObjectResourceIdHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: TransitObjectSchema,
  response: TransitObjectSchema,
})

export const postWalletobjectsV1TransitObjectResourceIdAddMessageHandler = defineHandler({
  param: z.object({ resourceId: z.string() }),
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
  json: AddMessageRequestSchema,
  response: TransitObjectAddMessageResponseSchema,
})
