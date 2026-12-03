import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActivationOptionsSchema,
  ActivationStatusSchema,
  AirportInfoSchema,
  AppLinkDataSchema,
  BarcodeSchema,
  BoardingAndSeatingInfoSchema,
  BoardingAndSeatingPolicySchema,
  CallbackOptionsSchema,
  ClassTemplateInfoSchema,
  DateTimeSchema,
  DeviceContextSchema,
  DiscoverableProgramSchema,
  EventDateTimeSchema,
  EventReservationInfoSchema,
  EventSeatSchema,
  EventTicketClassAddMessageResponseSchema,
  EventTicketClassListResponseSchema,
  EventTicketClassSchema,
  EventTicketObjectAddMessageResponseSchema,
  EventTicketObjectListResponseSchema,
  EventTicketObjectSchema,
  EventVenueSchema,
  FlightClassAddMessageResponseSchema,
  FlightClassListResponseSchema,
  FlightClassSchema,
  FlightHeaderSchema,
  FlightObjectAddMessageResponseSchema,
  FlightObjectListResponseSchema,
  FlightObjectSchema,
  GenericClassListResponseSchema,
  GenericClassSchema,
  GenericObjectListResponseSchema,
  GenericObjectSchema,
  GiftCardClassAddMessageResponseSchema,
  GiftCardClassListResponseSchema,
  GiftCardClassSchema,
  GiftCardObjectAddMessageResponseSchema,
  GiftCardObjectListResponseSchema,
  GiftCardObjectSchema,
  GroupingInfoSchema,
  ImageModuleDataSchema,
  ImageSchema,
  InfoModuleDataSchema,
  IssuerContactInfoSchema,
  IssuerListResponseSchema,
  IssuerSchema,
  IssuerToUserInfoSchema,
  JwtInsertResponseSchema,
  LatLongPointSchema,
  LinksModuleDataSchema,
  LocalizedStringSchema,
  LoyaltyClassAddMessageResponseSchema,
  LoyaltyClassListResponseSchema,
  LoyaltyClassSchema,
  LoyaltyObjectAddMessageResponseSchema,
  LoyaltyObjectListResponseSchema,
  LoyaltyObjectSchema,
  LoyaltyPointsSchema,
  MessageSchema,
  ModifyLinkedOfferObjectsSchema,
  MoneySchema,
  NotificationsSchema,
  OfferClassAddMessageResponseSchema,
  OfferClassListResponseSchema,
  OfferClassSchema,
  OfferObjectAddMessageResponseSchema,
  OfferObjectListResponseSchema,
  OfferObjectSchema,
  PassConstraintsSchema,
  PermissionSchema,
  PermissionsSchema,
  PrivateTextSchema,
  PrivateUriSchema,
  PurchaseDetailsSchema,
  ReservationInfoSchema,
  ReviewSchema,
  RotatingBarcodeSchema,
  SecurityAnimationSchema,
  SmartTapMerchantDataSchema,
  SmartTapSchema,
  TextModuleDataSchema,
  TicketLegSchema,
  TicketRestrictionsSchema,
  TimeIntervalSchema,
  TransitClassAddMessageResponseSchema,
  TransitClassListResponseSchema,
  TransitClassSchema,
  TransitObjectAddMessageResponseSchema,
  TransitObjectListResponseSchema,
  TransitObjectSchema,
  UploadPrivateDataResponseSchema,
  UploadPrivateImageResponseSchema,
  UriSchema,
} from '../components'

const t = initTRPC.create()

export const walletobjectsRouter = t.router({
  getWalletobjectsV1EventTicketClass: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'issuerId?': 'string',
        'maxResults?': 'number.integer',
        'token?': 'string',
      }),
    )
    .output(EventTicketClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1EventTicketClass: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(EventTicketClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1EventTicketClassResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
      }),
    )
    .output(EventTicketClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1EventTicketClassResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(EventTicketClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1EventTicketClassResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(EventTicketClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1EventTicketClassResourceIdAddMessage: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'message?': MessageSchema,
      }),
    )
    .output(EventTicketClassAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1EventTicketObject: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'classId?': 'string',
        'maxResults?': 'number.integer',
        'token?': 'string',
      }),
    )
    .output(EventTicketObjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1EventTicketObject: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'appLinkData?': AppLinkDataSchema.describe(
          'Optional information about the partner app link.',
        ),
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(EventTicketObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1EventTicketObjectResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
      }),
    )
    .output(EventTicketObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1EventTicketObjectResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'appLinkData?': AppLinkDataSchema.describe(
          'Optional information about the partner app link.',
        ),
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(EventTicketObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1EventTicketObjectResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'appLinkData?': AppLinkDataSchema.describe(
          'Optional information about the partner app link.',
        ),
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(EventTicketObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1EventTicketObjectResourceIdAddMessage: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'message?': MessageSchema,
      }),
    )
    .output(EventTicketObjectAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1EventTicketObjectResourceIdModifyLinkedOfferObjects: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'linkedOfferObjectIds?': ModifyLinkedOfferObjectsSchema.describe(
          'The linked offer object ids to add or remove from the object.',
        ),
      }),
    )
    .output(EventTicketObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1FlightClass: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'issuerId?': 'string',
        'maxResults?': 'number.integer',
        'token?': 'string',
      }),
    )
    .output(FlightClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1FlightClass: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(FlightClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1FlightClassResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
      }),
    )
    .output(FlightClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1FlightClassResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(FlightClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1FlightClassResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(FlightClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1FlightClassResourceIdAddMessage: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'message?': MessageSchema,
      }),
    )
    .output(FlightClassAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1FlightObject: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'classId?': 'string',
        'maxResults?': 'number.integer',
        'token?': 'string',
      }),
    )
    .output(FlightObjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1FlightObject: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'appLinkData?': AppLinkDataSchema.describe(
          'Optional information about the partner app link.',
        ),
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(FlightObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1FlightObjectResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
      }),
    )
    .output(FlightObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1FlightObjectResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'appLinkData?': AppLinkDataSchema.describe(
          'Optional information about the partner app link.',
        ),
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(FlightObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1FlightObjectResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'appLinkData?': AppLinkDataSchema.describe(
          'Optional information about the partner app link.',
        ),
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(FlightObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1FlightObjectResourceIdAddMessage: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'message?': MessageSchema,
      }),
    )
    .output(FlightObjectAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GenericClass: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'issuerId?': 'string',
        'maxResults?': 'number.integer',
        'token?': 'string',
      }),
    )
    .output(GenericClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GenericClass: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
      }),
    )
    .output(GenericClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GenericClassResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
      }),
    )
    .output(GenericClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1GenericClassResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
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
      }),
    )
    .output(GenericClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1GenericClassResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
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
      }),
    )
    .output(GenericClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GenericObject: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'classId?': 'string',
        'maxResults?': 'number.integer',
        'token?': 'string',
      }),
    )
    .output(GenericObjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GenericObject: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
        'rotatingBarcode?': RotatingBarcodeSchema.describe(
          'The rotating barcode settings/details.',
        ),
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
      }),
    )
    .output(GenericObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GenericObjectResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
      }),
    )
    .output(GenericObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1GenericObjectResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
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
        'rotatingBarcode?': RotatingBarcodeSchema.describe(
          'The rotating barcode settings/details.',
        ),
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
      }),
    )
    .output(GenericObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1GenericObjectResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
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
        'rotatingBarcode?': RotatingBarcodeSchema.describe(
          'The rotating barcode settings/details.',
        ),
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
      }),
    )
    .output(GenericObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GiftCardClass: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'issuerId?': 'string',
        'maxResults?': 'number.integer',
        'token?': 'string',
      }),
    )
    .output(GiftCardClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GiftCardClass: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
        'localizedPinLabel?': LocalizedStringSchema.describe(
          'Translated strings for the pin_label.',
        ),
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
        'pinLabel?': type('string').describe(
          'The label to display for the PIN, such as "4-digit PIN".',
        ),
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
      }),
    )
    .output(GiftCardClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GiftCardClassResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
      }),
    )
    .output(GiftCardClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1GiftCardClassResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
        'localizedPinLabel?': LocalizedStringSchema.describe(
          'Translated strings for the pin_label.',
        ),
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
        'pinLabel?': type('string').describe(
          'The label to display for the PIN, such as "4-digit PIN".',
        ),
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
      }),
    )
    .output(GiftCardClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1GiftCardClassResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
        'localizedPinLabel?': LocalizedStringSchema.describe(
          'Translated strings for the pin_label.',
        ),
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
        'pinLabel?': type('string').describe(
          'The label to display for the PIN, such as "4-digit PIN".',
        ),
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
      }),
    )
    .output(GiftCardClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GiftCardClassResourceIdAddMessage: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'message?': MessageSchema,
      }),
    )
    .output(GiftCardClassAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GiftCardObject: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'classId?': 'string',
        'maxResults?': 'number.integer',
        'token?': 'string',
      }),
    )
    .output(GiftCardObjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GiftCardObject: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'appLinkData?': AppLinkDataSchema.describe(
          'Optional information about the partner app link.',
        ),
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(GiftCardObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1GiftCardObjectResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
      }),
    )
    .output(GiftCardObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1GiftCardObjectResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'appLinkData?': AppLinkDataSchema.describe(
          'Optional information about the partner app link.',
        ),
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(GiftCardObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1GiftCardObjectResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'appLinkData?': AppLinkDataSchema.describe(
          'Optional information about the partner app link.',
        ),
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(GiftCardObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1GiftCardObjectResourceIdAddMessage: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'message?': MessageSchema,
      }),
    )
    .output(GiftCardObjectAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1Issuer: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    )
    .output(IssuerListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1Issuer: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'contactInfo?': IssuerContactInfoSchema.describe('Issuer contact information.'),
        'homepageUrl?': type('string').describe("URL for the issuer's home page."),
        'issuerId?': type('string').describe(
          'The unique identifier for an issuer account. This is automatically generated when the issuer is inserted.',
        ),
        'name?': type('string').describe('The account name of the issuer.'),
        'smartTapMerchantData?': SmartTapMerchantDataSchema.describe(
          'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
        ),
      }),
    )
    .output(IssuerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1IssuerResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
      }),
    )
    .output(IssuerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1IssuerResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'contactInfo?': IssuerContactInfoSchema.describe('Issuer contact information.'),
        'homepageUrl?': type('string').describe("URL for the issuer's home page."),
        'issuerId?': type('string').describe(
          'The unique identifier for an issuer account. This is automatically generated when the issuer is inserted.',
        ),
        'name?': type('string').describe('The account name of the issuer.'),
        'smartTapMerchantData?': SmartTapMerchantDataSchema.describe(
          'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
        ),
      }),
    )
    .output(IssuerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1IssuerResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'contactInfo?': IssuerContactInfoSchema.describe('Issuer contact information.'),
        'homepageUrl?': type('string').describe("URL for the issuer's home page."),
        'issuerId?': type('string').describe(
          'The unique identifier for an issuer account. This is automatically generated when the issuer is inserted.',
        ),
        'name?': type('string').describe('The account name of the issuer.'),
        'smartTapMerchantData?': SmartTapMerchantDataSchema.describe(
          'Available only to Smart Tap enabled partners. Contact support for additional guidance.',
        ),
      }),
    )
    .output(IssuerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1Jwt: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'jwt?': type('string').describe(
          'A string representing a JWT of the format described at https://developers.google.com/pay/passes/reference/s2w-reference#google-pay-api-for-passes-jwt',
        ),
      }),
    )
    .output(JwtInsertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1LoyaltyClass: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'issuerId?': 'string',
        'maxResults?': 'number.integer',
        'token?': 'string',
      }),
    )
    .output(LoyaltyClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1LoyaltyClass: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(LoyaltyClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1LoyaltyClassResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
      }),
    )
    .output(LoyaltyClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1LoyaltyClassResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(LoyaltyClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1LoyaltyClassResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(LoyaltyClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1LoyaltyClassResourceIdAddMessage: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'message?': MessageSchema,
      }),
    )
    .output(LoyaltyClassAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1LoyaltyObject: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'classId?': 'string',
        'maxResults?': 'number.integer',
        'token?': 'string',
      }),
    )
    .output(LoyaltyObjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1LoyaltyObject: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'accountId?': type('string').describe(
          'The loyalty account identifier. Recommended maximum length is 20 characters.',
        ),
        'accountName?': type('string').describe(
          'The loyalty account holder name, such as "John Smith." Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
        ),
        'appLinkData?': AppLinkDataSchema.describe(
          'Optional information about the partner app link.',
        ),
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(LoyaltyObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1LoyaltyObjectResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
      }),
    )
    .output(LoyaltyObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1LoyaltyObjectResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'accountId?': type('string').describe(
          'The loyalty account identifier. Recommended maximum length is 20 characters.',
        ),
        'accountName?': type('string').describe(
          'The loyalty account holder name, such as "John Smith." Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
        ),
        'appLinkData?': AppLinkDataSchema.describe(
          'Optional information about the partner app link.',
        ),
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(LoyaltyObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1LoyaltyObjectResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'accountId?': type('string').describe(
          'The loyalty account identifier. Recommended maximum length is 20 characters.',
        ),
        'accountName?': type('string').describe(
          'The loyalty account holder name, such as "John Smith." Recommended maximum length is 20 characters to ensure full string is displayed on smaller screens.',
        ),
        'appLinkData?': AppLinkDataSchema.describe(
          'Optional information about the partner app link.',
        ),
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(LoyaltyObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1LoyaltyObjectResourceIdAddMessage: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'message?': MessageSchema,
      }),
    )
    .output(LoyaltyObjectAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1LoyaltyObjectResourceIdModifyLinkedOfferObjects: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'linkedOfferObjectIds?': ModifyLinkedOfferObjectsSchema.describe(
          'The linked offer object ids to add or remove from the object.',
        ),
      }),
    )
    .output(LoyaltyObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1OfferClass: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'issuerId?': 'string',
        'maxResults?': 'number.integer',
        'token?': 'string',
      }),
    )
    .output(OfferClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1OfferClass: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
        'localizedFinePrint?': LocalizedStringSchema.describe(
          'Translated strings for the fine_print.',
        ),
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
      }),
    )
    .output(OfferClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1OfferClassResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
      }),
    )
    .output(OfferClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1OfferClassResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
        'localizedFinePrint?': LocalizedStringSchema.describe(
          'Translated strings for the fine_print.',
        ),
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
      }),
    )
    .output(OfferClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1OfferClassResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
        'localizedFinePrint?': LocalizedStringSchema.describe(
          'Translated strings for the fine_print.',
        ),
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
      }),
    )
    .output(OfferClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1OfferClassResourceIdAddMessage: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'message?': MessageSchema,
      }),
    )
    .output(OfferClassAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1OfferObject: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'classId?': 'string',
        'maxResults?': 'number.integer',
        'token?': 'string',
      }),
    )
    .output(OfferObjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1OfferObject: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'appLinkData?': AppLinkDataSchema.describe(
          'Optional information about the partner app link.',
        ),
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(OfferObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1OfferObjectResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
      }),
    )
    .output(OfferObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1OfferObjectResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'appLinkData?': AppLinkDataSchema.describe(
          'Optional information about the partner app link.',
        ),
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(OfferObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1OfferObjectResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'appLinkData?': AppLinkDataSchema.describe(
          'Optional information about the partner app link.',
        ),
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(OfferObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1OfferObjectResourceIdAddMessage: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'message?': MessageSchema,
      }),
    )
    .output(OfferObjectAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1PermissionsResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
      }),
    )
    .output(PermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1PermissionsResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'issuerId?': type('string').describe('ID of the issuer the list of permissions refer to.'),
        'permissions?': type(PermissionSchema)
          .array()
          .describe('The complete list of permissions for the issuer account.'),
      }),
    )
    .output(PermissionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1PrivateContentUploadPrivateData: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'issuerId?': type('string').describe('The ID of the issuer sending the data.'),
        'text?': PrivateTextSchema.describe('Private text data of the user.'),
        'uri?': PrivateUriSchema.describe('Private URIs of the user.'),
      }),
    )
    .output(UploadPrivateDataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1PrivateContentIssuerIdUploadPrivateImage: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        issuerId: 'string',
      }),
    )
    .output(UploadPrivateImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1SmartTap: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'id?': type('string').describe(
          'The unique identifier for a smart tap. This value should follow the format issuer ID.identifier where the former is issued by Google and latter is the Smart Tap id. The Smart Tap id is a Base64 encoded string which represents the id which was generated by the Google Pay app.',
        ),
        'infos?': type(IssuerToUserInfoSchema)
          .array()
          .describe('Communication from merchant to user.'),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string `"walletobjects#smartTap"`.',
        ),
        'merchantId?': type('string').describe(
          'Smart Tap merchant ID of who engaged in the Smart Tap interaction.',
        ),
      }),
    )
    .output(SmartTapSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1TransitClass: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'issuerId?': 'string',
        'maxResults?': 'number.integer',
        'token?': 'string',
      }),
    )
    .output(TransitClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1TransitClass: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(TransitClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1TransitClassResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
      }),
    )
    .output(TransitClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1TransitClassResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(TransitClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1TransitClassResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
        ),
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
      }),
    )
    .output(TransitClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1TransitClassResourceIdAddMessage: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'message?': MessageSchema,
      }),
    )
    .output(TransitClassAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1TransitObject: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'classId?': 'string',
        'maxResults?': 'number.integer',
        'token?': 'string',
      }),
    )
    .output(TransitObjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1TransitObject: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'activationStatus?': ActivationStatusSchema.describe(
          'The activation status for the object. Required if the class has `activationOptions` set.',
        ),
        'appLinkData?': AppLinkDataSchema.describe(
          'Optional information about the partner app link.',
        ),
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
        'deviceContext?': DeviceContextSchema.describe(
          'Device context associated with the object.',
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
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
      }),
    )
    .output(TransitObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWalletobjectsV1TransitObjectResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
      }),
    )
    .output(TransitObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWalletobjectsV1TransitObjectResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'activationStatus?': ActivationStatusSchema.describe(
          'The activation status for the object. Required if the class has `activationOptions` set.',
        ),
        'appLinkData?': AppLinkDataSchema.describe(
          'Optional information about the partner app link.',
        ),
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
        'deviceContext?': DeviceContextSchema.describe(
          'Device context associated with the object.',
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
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
      }),
    )
    .output(TransitObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWalletobjectsV1TransitObjectResourceId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'activationStatus?': ActivationStatusSchema.describe(
          'The activation status for the object. Required if the class has `activationOptions` set.',
        ),
        'appLinkData?': AppLinkDataSchema.describe(
          'Optional information about the partner app link.',
        ),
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
        'deviceContext?': DeviceContextSchema.describe(
          'Device context associated with the object.',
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
        'infoModuleData?': InfoModuleDataSchema.describe(
          'Deprecated. Use textModulesData instead.',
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
      }),
    )
    .output(TransitObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWalletobjectsV1TransitObjectResourceIdAddMessage: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceId: 'string',
        'message?': MessageSchema,
      }),
    )
    .output(TransitObjectAddMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
