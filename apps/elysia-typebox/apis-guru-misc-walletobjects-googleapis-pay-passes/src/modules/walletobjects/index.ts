import { Elysia } from 'elysia'
import {
  ActivationOptionsSchema,
  ActivationStatusSchema,
  AddMessageRequestSchema,
  AirportInfoSchema,
  AppLinkDataSchema,
  AppLinkDataAppLinkInfoSchema,
  AppLinkDataAppLinkInfoAppTargetSchema,
  AuthenticationKeySchema,
  BarcodeSchema,
  BarcodeSectionDetailSchema,
  Blobstore2InfoSchema,
  BoardingAndSeatingInfoSchema,
  BoardingAndSeatingPolicySchema,
  CallbackOptionsSchema,
  CardBarcodeSectionDetailsSchema,
  CardRowOneItemSchema,
  CardRowTemplateInfoSchema,
  CardRowThreeItemsSchema,
  CardRowTwoItemsSchema,
  CardTemplateOverrideSchema,
  ClassTemplateInfoSchema,
  CompositeMediaSchema,
  ContentTypeInfoSchema,
  DateTimeSchema,
  DetailsItemInfoSchema,
  DetailsTemplateOverrideSchema,
  DeviceContextSchema,
  DiffChecksumsResponseSchema,
  DiffDownloadResponseSchema,
  DiffUploadRequestSchema,
  DiffUploadResponseSchema,
  DiffVersionResponseSchema,
  DiscoverableProgramSchema,
  DiscoverableProgramMerchantSigninInfoSchema,
  DiscoverableProgramMerchantSignupInfoSchema,
  DownloadParametersSchema,
  EventDateTimeSchema,
  EventReservationInfoSchema,
  EventSeatSchema,
  EventTicketClassSchema,
  EventTicketClassAddMessageResponseSchema,
  EventTicketClassListResponseSchema,
  EventTicketObjectSchema,
  EventTicketObjectAddMessageResponseSchema,
  EventTicketObjectListResponseSchema,
  EventVenueSchema,
  ExpiryNotificationSchema,
  FieldReferenceSchema,
  FieldSelectorSchema,
  FirstRowOptionSchema,
  FlightCarrierSchema,
  FlightClassSchema,
  FlightClassAddMessageResponseSchema,
  FlightClassListResponseSchema,
  FlightHeaderSchema,
  FlightObjectSchema,
  FlightObjectAddMessageResponseSchema,
  FlightObjectListResponseSchema,
  FrequentFlyerInfoSchema,
  GenericClassSchema,
  GenericClassListResponseSchema,
  GenericObjectSchema,
  GenericObjectListResponseSchema,
  GiftCardClassSchema,
  GiftCardClassAddMessageResponseSchema,
  GiftCardClassListResponseSchema,
  GiftCardObjectSchema,
  GiftCardObjectAddMessageResponseSchema,
  GiftCardObjectListResponseSchema,
  GroupingInfoSchema,
  ImageSchema,
  ImageModuleDataSchema,
  ImageUriSchema,
  InfoModuleDataSchema,
  IssuerSchema,
  IssuerContactInfoSchema,
  IssuerListResponseSchema,
  IssuerToUserInfoSchema,
  JwtInsertResponseSchema,
  JwtResourceSchema,
  LabelValueSchema,
  LabelValueRowSchema,
  LatLongPointSchema,
  LinksModuleDataSchema,
  ListTemplateOverrideSchema,
  LocalizedStringSchema,
  LoyaltyClassSchema,
  LoyaltyClassAddMessageResponseSchema,
  LoyaltyClassListResponseSchema,
  LoyaltyObjectSchema,
  LoyaltyObjectAddMessageResponseSchema,
  LoyaltyObjectListResponseSchema,
  LoyaltyPointsSchema,
  LoyaltyPointsBalanceSchema,
  MediaSchema,
  MediaRequestInfoSchema,
  MessageSchema,
  ModifyLinkedOfferObjectsSchema,
  ModifyLinkedOfferObjectsRequestSchema,
  MoneySchema,
  NotificationsSchema,
  ObjectIdSchema,
  OfferClassSchema,
  OfferClassAddMessageResponseSchema,
  OfferClassListResponseSchema,
  OfferObjectSchema,
  OfferObjectAddMessageResponseSchema,
  OfferObjectListResponseSchema,
  PaginationSchema,
  PassConstraintsSchema,
  PermissionSchema,
  PermissionsSchema,
  PrivateTextSchema,
  PrivateUriSchema,
  PurchaseDetailsSchema,
  ReservationInfoSchema,
  ResourcesSchema,
  ReviewSchema,
  RotatingBarcodeSchema,
  RotatingBarcodeTotpDetailsSchema,
  RotatingBarcodeTotpDetailsTotpParametersSchema,
  SecurityAnimationSchema,
  SignUpInfoSchema,
  SmartTapSchema,
  SmartTapMerchantDataSchema,
  TemplateItemSchema,
  TextModuleDataSchema,
  TicketCostSchema,
  TicketLegSchema,
  TicketRestrictionsSchema,
  TicketSeatSchema,
  TimeIntervalSchema,
  TransitClassSchema,
  TransitClassAddMessageResponseSchema,
  TransitClassListResponseSchema,
  TransitObjectSchema,
  TransitObjectAddMessageResponseSchema,
  TransitObjectListResponseSchema,
  TranslatedStringSchema,
  UpcomingNotificationSchema,
  UploadPrivateDataRequestSchema,
  UploadPrivateDataResponseSchema,
  UploadPrivateImageRequestSchema,
  UploadPrivateImageResponseSchema,
  UriSchema,
} from '../../components/schemas'
import { WalletobjectsModel } from './model'

export const walletobjects = new Elysia()
  .model({
    ActivationOptions: ActivationOptionsSchema,
    ActivationStatus: ActivationStatusSchema,
    AddMessageRequest: AddMessageRequestSchema,
    AirportInfo: AirportInfoSchema,
    AppLinkData: AppLinkDataSchema,
    AppLinkDataAppLinkInfo: AppLinkDataAppLinkInfoSchema,
    AppLinkDataAppLinkInfoAppTarget: AppLinkDataAppLinkInfoAppTargetSchema,
    AuthenticationKey: AuthenticationKeySchema,
    Barcode: BarcodeSchema,
    BarcodeSectionDetail: BarcodeSectionDetailSchema,
    Blobstore2Info: Blobstore2InfoSchema,
    BoardingAndSeatingInfo: BoardingAndSeatingInfoSchema,
    BoardingAndSeatingPolicy: BoardingAndSeatingPolicySchema,
    CallbackOptions: CallbackOptionsSchema,
    CardBarcodeSectionDetails: CardBarcodeSectionDetailsSchema,
    CardRowOneItem: CardRowOneItemSchema,
    CardRowTemplateInfo: CardRowTemplateInfoSchema,
    CardRowThreeItems: CardRowThreeItemsSchema,
    CardRowTwoItems: CardRowTwoItemsSchema,
    CardTemplateOverride: CardTemplateOverrideSchema,
    ClassTemplateInfo: ClassTemplateInfoSchema,
    CompositeMedia: CompositeMediaSchema,
    ContentTypeInfo: ContentTypeInfoSchema,
    DateTime: DateTimeSchema,
    DetailsItemInfo: DetailsItemInfoSchema,
    DetailsTemplateOverride: DetailsTemplateOverrideSchema,
    DeviceContext: DeviceContextSchema,
    DiffChecksumsResponse: DiffChecksumsResponseSchema,
    DiffDownloadResponse: DiffDownloadResponseSchema,
    DiffUploadRequest: DiffUploadRequestSchema,
    DiffUploadResponse: DiffUploadResponseSchema,
    DiffVersionResponse: DiffVersionResponseSchema,
    DiscoverableProgram: DiscoverableProgramSchema,
    DiscoverableProgramMerchantSigninInfo: DiscoverableProgramMerchantSigninInfoSchema,
    DiscoverableProgramMerchantSignupInfo: DiscoverableProgramMerchantSignupInfoSchema,
    DownloadParameters: DownloadParametersSchema,
    EventDateTime: EventDateTimeSchema,
    EventReservationInfo: EventReservationInfoSchema,
    EventSeat: EventSeatSchema,
    EventTicketClass: EventTicketClassSchema,
    EventTicketClassAddMessageResponse: EventTicketClassAddMessageResponseSchema,
    EventTicketClassListResponse: EventTicketClassListResponseSchema,
    EventTicketObject: EventTicketObjectSchema,
    EventTicketObjectAddMessageResponse: EventTicketObjectAddMessageResponseSchema,
    EventTicketObjectListResponse: EventTicketObjectListResponseSchema,
    EventVenue: EventVenueSchema,
    ExpiryNotification: ExpiryNotificationSchema,
    FieldReference: FieldReferenceSchema,
    FieldSelector: FieldSelectorSchema,
    FirstRowOption: FirstRowOptionSchema,
    FlightCarrier: FlightCarrierSchema,
    FlightClass: FlightClassSchema,
    FlightClassAddMessageResponse: FlightClassAddMessageResponseSchema,
    FlightClassListResponse: FlightClassListResponseSchema,
    FlightHeader: FlightHeaderSchema,
    FlightObject: FlightObjectSchema,
    FlightObjectAddMessageResponse: FlightObjectAddMessageResponseSchema,
    FlightObjectListResponse: FlightObjectListResponseSchema,
    FrequentFlyerInfo: FrequentFlyerInfoSchema,
    GenericClass: GenericClassSchema,
    GenericClassListResponse: GenericClassListResponseSchema,
    GenericObject: GenericObjectSchema,
    GenericObjectListResponse: GenericObjectListResponseSchema,
    GiftCardClass: GiftCardClassSchema,
    GiftCardClassAddMessageResponse: GiftCardClassAddMessageResponseSchema,
    GiftCardClassListResponse: GiftCardClassListResponseSchema,
    GiftCardObject: GiftCardObjectSchema,
    GiftCardObjectAddMessageResponse: GiftCardObjectAddMessageResponseSchema,
    GiftCardObjectListResponse: GiftCardObjectListResponseSchema,
    GroupingInfo: GroupingInfoSchema,
    Image: ImageSchema,
    ImageModuleData: ImageModuleDataSchema,
    ImageUri: ImageUriSchema,
    InfoModuleData: InfoModuleDataSchema,
    Issuer: IssuerSchema,
    IssuerContactInfo: IssuerContactInfoSchema,
    IssuerListResponse: IssuerListResponseSchema,
    IssuerToUserInfo: IssuerToUserInfoSchema,
    JwtInsertResponse: JwtInsertResponseSchema,
    JwtResource: JwtResourceSchema,
    LabelValue: LabelValueSchema,
    LabelValueRow: LabelValueRowSchema,
    LatLongPoint: LatLongPointSchema,
    LinksModuleData: LinksModuleDataSchema,
    ListTemplateOverride: ListTemplateOverrideSchema,
    LocalizedString: LocalizedStringSchema,
    LoyaltyClass: LoyaltyClassSchema,
    LoyaltyClassAddMessageResponse: LoyaltyClassAddMessageResponseSchema,
    LoyaltyClassListResponse: LoyaltyClassListResponseSchema,
    LoyaltyObject: LoyaltyObjectSchema,
    LoyaltyObjectAddMessageResponse: LoyaltyObjectAddMessageResponseSchema,
    LoyaltyObjectListResponse: LoyaltyObjectListResponseSchema,
    LoyaltyPoints: LoyaltyPointsSchema,
    LoyaltyPointsBalance: LoyaltyPointsBalanceSchema,
    Media: MediaSchema,
    MediaRequestInfo: MediaRequestInfoSchema,
    Message: MessageSchema,
    ModifyLinkedOfferObjects: ModifyLinkedOfferObjectsSchema,
    ModifyLinkedOfferObjectsRequest: ModifyLinkedOfferObjectsRequestSchema,
    Money: MoneySchema,
    Notifications: NotificationsSchema,
    ObjectId: ObjectIdSchema,
    OfferClass: OfferClassSchema,
    OfferClassAddMessageResponse: OfferClassAddMessageResponseSchema,
    OfferClassListResponse: OfferClassListResponseSchema,
    OfferObject: OfferObjectSchema,
    OfferObjectAddMessageResponse: OfferObjectAddMessageResponseSchema,
    OfferObjectListResponse: OfferObjectListResponseSchema,
    Pagination: PaginationSchema,
    PassConstraints: PassConstraintsSchema,
    Permission: PermissionSchema,
    Permissions: PermissionsSchema,
    PrivateText: PrivateTextSchema,
    PrivateUri: PrivateUriSchema,
    PurchaseDetails: PurchaseDetailsSchema,
    ReservationInfo: ReservationInfoSchema,
    Resources: ResourcesSchema,
    Review: ReviewSchema,
    RotatingBarcode: RotatingBarcodeSchema,
    RotatingBarcodeTotpDetails: RotatingBarcodeTotpDetailsSchema,
    RotatingBarcodeTotpDetailsTotpParameters: RotatingBarcodeTotpDetailsTotpParametersSchema,
    SecurityAnimation: SecurityAnimationSchema,
    SignUpInfo: SignUpInfoSchema,
    SmartTap: SmartTapSchema,
    SmartTapMerchantData: SmartTapMerchantDataSchema,
    TemplateItem: TemplateItemSchema,
    TextModuleData: TextModuleDataSchema,
    TicketCost: TicketCostSchema,
    TicketLeg: TicketLegSchema,
    TicketRestrictions: TicketRestrictionsSchema,
    TicketSeat: TicketSeatSchema,
    TimeInterval: TimeIntervalSchema,
    TransitClass: TransitClassSchema,
    TransitClassAddMessageResponse: TransitClassAddMessageResponseSchema,
    TransitClassListResponse: TransitClassListResponseSchema,
    TransitObject: TransitObjectSchema,
    TransitObjectAddMessageResponse: TransitObjectAddMessageResponseSchema,
    TransitObjectListResponse: TransitObjectListResponseSchema,
    TranslatedString: TranslatedStringSchema,
    UpcomingNotification: UpcomingNotificationSchema,
    UploadPrivateDataRequest: UploadPrivateDataRequestSchema,
    UploadPrivateDataResponse: UploadPrivateDataResponseSchema,
    UploadPrivateImageRequest: UploadPrivateImageRequestSchema,
    UploadPrivateImageResponse: UploadPrivateImageResponseSchema,
    Uri: UriSchema,
  })
  .get('/walletobjects/v1/eventTicketClass', ({ query }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsEventticketclassListQuery,
    response: { 200: 'EventTicketClassListResponse' },
    detail: {
      tags: ['eventticketclass'],
      description: 'Returns a list of all event ticket classes for a given issuer ID.',
      operationId: 'walletobjects.eventticketclass.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/eventTicketClass', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsEventticketclassInsertQuery,
    body: 'EventTicketClass',
    response: { 200: 'EventTicketClass' },
    detail: {
      tags: ['eventticketclass'],
      description: 'Inserts an event ticket class with the given ID and properties.',
      operationId: 'walletobjects.eventticketclass.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/eventTicketClass/:resourceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsEventticketclassGetParams,
    query: WalletobjectsModel.walletobjectsEventticketclassGetQuery,
    response: { 200: 'EventTicketClass' },
    detail: {
      tags: ['eventticketclass'],
      description: 'Returns the event ticket class with the given class ID.',
      operationId: 'walletobjects.eventticketclass.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .put('/walletobjects/v1/eventTicketClass/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsEventticketclassUpdateParams,
    query: WalletobjectsModel.walletobjectsEventticketclassUpdateQuery,
    body: 'EventTicketClass',
    response: { 200: 'EventTicketClass' },
    detail: {
      tags: ['eventticketclass'],
      description: 'Updates the event ticket class referenced by the given class ID.',
      operationId: 'walletobjects.eventticketclass.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .patch('/walletobjects/v1/eventTicketClass/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsEventticketclassPatchParams,
    query: WalletobjectsModel.walletobjectsEventticketclassPatchQuery,
    body: 'EventTicketClass',
    response: { 200: 'EventTicketClass' },
    detail: {
      tags: ['eventticketclass'],
      description:
        'Updates the event ticket class referenced by the given class ID. This method supports patch semantics.',
      operationId: 'walletobjects.eventticketclass.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post(
    '/walletobjects/v1/eventTicketClass/:resourceId/addMessage',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: WalletobjectsModel.walletobjectsEventticketclassAddmessageParams,
      query: WalletobjectsModel.walletobjectsEventticketclassAddmessageQuery,
      body: 'AddMessageRequest',
      response: { 200: 'EventTicketClassAddMessageResponse' },
      detail: {
        tags: ['eventticketclass'],
        description: 'Adds a message to the event ticket class referenced by the given class ID.',
        operationId: 'walletobjects.eventticketclass.addmessage',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
            Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          },
        ],
      },
    },
  )
  .get('/walletobjects/v1/eventTicketObject', ({ query }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsEventticketobjectListQuery,
    response: { 200: 'EventTicketObjectListResponse' },
    detail: {
      tags: ['eventticketobject'],
      description: 'Returns a list of all event ticket objects for a given issuer ID.',
      operationId: 'walletobjects.eventticketobject.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/eventTicketObject', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsEventticketobjectInsertQuery,
    body: 'EventTicketObject',
    response: { 200: 'EventTicketObject' },
    detail: {
      tags: ['eventticketobject'],
      description: 'Inserts an event ticket object with the given ID and properties.',
      operationId: 'walletobjects.eventticketobject.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/eventTicketObject/:resourceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsEventticketobjectGetParams,
    query: WalletobjectsModel.walletobjectsEventticketobjectGetQuery,
    response: { 200: 'EventTicketObject' },
    detail: {
      tags: ['eventticketobject'],
      description: 'Returns the event ticket object with the given object ID.',
      operationId: 'walletobjects.eventticketobject.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .put('/walletobjects/v1/eventTicketObject/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsEventticketobjectUpdateParams,
    query: WalletobjectsModel.walletobjectsEventticketobjectUpdateQuery,
    body: 'EventTicketObject',
    response: { 200: 'EventTicketObject' },
    detail: {
      tags: ['eventticketobject'],
      description: 'Updates the event ticket object referenced by the given object ID.',
      operationId: 'walletobjects.eventticketobject.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .patch('/walletobjects/v1/eventTicketObject/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsEventticketobjectPatchParams,
    query: WalletobjectsModel.walletobjectsEventticketobjectPatchQuery,
    body: 'EventTicketObject',
    response: { 200: 'EventTicketObject' },
    detail: {
      tags: ['eventticketobject'],
      description:
        'Updates the event ticket object referenced by the given object ID. This method supports patch semantics.',
      operationId: 'walletobjects.eventticketobject.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post(
    '/walletobjects/v1/eventTicketObject/:resourceId/addMessage',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: WalletobjectsModel.walletobjectsEventticketobjectAddmessageParams,
      query: WalletobjectsModel.walletobjectsEventticketobjectAddmessageQuery,
      body: 'AddMessageRequest',
      response: { 200: 'EventTicketObjectAddMessageResponse' },
      detail: {
        tags: ['eventticketobject'],
        description: 'Adds a message to the event ticket object referenced by the given object ID.',
        operationId: 'walletobjects.eventticketobject.addmessage',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
            Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          },
        ],
      },
    },
  )
  .post(
    '/walletobjects/v1/eventTicketObject/:resourceId/modifyLinkedOfferObjects',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: WalletobjectsModel.walletobjectsEventticketobjectModifylinkedofferobjectsParams,
      query: WalletobjectsModel.walletobjectsEventticketobjectModifylinkedofferobjectsQuery,
      body: 'ModifyLinkedOfferObjectsRequest',
      response: { 200: 'EventTicketObject' },
      detail: {
        tags: ['eventticketobject'],
        description: 'Modifies linked offer objects for the event ticket object with the given ID.',
        operationId: 'walletobjects.eventticketobject.modifylinkedofferobjects',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
            Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          },
        ],
      },
    },
  )
  .get('/walletobjects/v1/flightClass', ({ query }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsFlightclassListQuery,
    response: { 200: 'FlightClassListResponse' },
    detail: {
      tags: ['flightclass'],
      description: 'Returns a list of all flight classes for a given issuer ID.',
      operationId: 'walletobjects.flightclass.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/flightClass', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsFlightclassInsertQuery,
    body: 'FlightClass',
    response: { 200: 'FlightClass' },
    detail: {
      tags: ['flightclass'],
      description: 'Inserts an flight class with the given ID and properties.',
      operationId: 'walletobjects.flightclass.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/flightClass/:resourceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsFlightclassGetParams,
    query: WalletobjectsModel.walletobjectsFlightclassGetQuery,
    response: { 200: 'FlightClass' },
    detail: {
      tags: ['flightclass'],
      description: 'Returns the flight class with the given class ID.',
      operationId: 'walletobjects.flightclass.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .put('/walletobjects/v1/flightClass/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsFlightclassUpdateParams,
    query: WalletobjectsModel.walletobjectsFlightclassUpdateQuery,
    body: 'FlightClass',
    response: { 200: 'FlightClass' },
    detail: {
      tags: ['flightclass'],
      description: 'Updates the flight class referenced by the given class ID.',
      operationId: 'walletobjects.flightclass.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .patch('/walletobjects/v1/flightClass/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsFlightclassPatchParams,
    query: WalletobjectsModel.walletobjectsFlightclassPatchQuery,
    body: 'FlightClass',
    response: { 200: 'FlightClass' },
    detail: {
      tags: ['flightclass'],
      description:
        'Updates the flight class referenced by the given class ID. This method supports patch semantics.',
      operationId: 'walletobjects.flightclass.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/flightClass/:resourceId/addMessage', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsFlightclassAddmessageParams,
    query: WalletobjectsModel.walletobjectsFlightclassAddmessageQuery,
    body: 'AddMessageRequest',
    response: { 200: 'FlightClassAddMessageResponse' },
    detail: {
      tags: ['flightclass'],
      description: 'Adds a message to the flight class referenced by the given class ID.',
      operationId: 'walletobjects.flightclass.addmessage',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/flightObject', ({ query }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsFlightobjectListQuery,
    response: { 200: 'FlightObjectListResponse' },
    detail: {
      tags: ['flightobject'],
      description: 'Returns a list of all flight objects for a given issuer ID.',
      operationId: 'walletobjects.flightobject.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/flightObject', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsFlightobjectInsertQuery,
    body: 'FlightObject',
    response: { 200: 'FlightObject' },
    detail: {
      tags: ['flightobject'],
      description: 'Inserts an flight object with the given ID and properties.',
      operationId: 'walletobjects.flightobject.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/flightObject/:resourceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsFlightobjectGetParams,
    query: WalletobjectsModel.walletobjectsFlightobjectGetQuery,
    response: { 200: 'FlightObject' },
    detail: {
      tags: ['flightobject'],
      description: 'Returns the flight object with the given object ID.',
      operationId: 'walletobjects.flightobject.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .put('/walletobjects/v1/flightObject/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsFlightobjectUpdateParams,
    query: WalletobjectsModel.walletobjectsFlightobjectUpdateQuery,
    body: 'FlightObject',
    response: { 200: 'FlightObject' },
    detail: {
      tags: ['flightobject'],
      description: 'Updates the flight object referenced by the given object ID.',
      operationId: 'walletobjects.flightobject.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .patch('/walletobjects/v1/flightObject/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsFlightobjectPatchParams,
    query: WalletobjectsModel.walletobjectsFlightobjectPatchQuery,
    body: 'FlightObject',
    response: { 200: 'FlightObject' },
    detail: {
      tags: ['flightobject'],
      description:
        'Updates the flight object referenced by the given object ID. This method supports patch semantics.',
      operationId: 'walletobjects.flightobject.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/flightObject/:resourceId/addMessage', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsFlightobjectAddmessageParams,
    query: WalletobjectsModel.walletobjectsFlightobjectAddmessageQuery,
    body: 'AddMessageRequest',
    response: { 200: 'FlightObjectAddMessageResponse' },
    detail: {
      tags: ['flightobject'],
      description: 'Adds a message to the flight object referenced by the given object ID.',
      operationId: 'walletobjects.flightobject.addmessage',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/genericClass', ({ query }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsGenericclassListQuery,
    response: { 200: 'GenericClassListResponse' },
    detail: {
      tags: ['genericclass'],
      description: 'Returns a list of all generic classes for a given issuer ID.',
      operationId: 'walletobjects.genericclass.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/genericClass', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsGenericclassInsertQuery,
    body: 'GenericClass',
    response: { 200: 'GenericClass' },
    detail: {
      tags: ['genericclass'],
      description: 'Inserts a generic class with the given ID and properties.',
      operationId: 'walletobjects.genericclass.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/genericClass/:resourceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsGenericclassGetParams,
    query: WalletobjectsModel.walletobjectsGenericclassGetQuery,
    response: { 200: 'GenericClass' },
    detail: {
      tags: ['genericclass'],
      description: 'Returns the generic class with the given class ID.',
      operationId: 'walletobjects.genericclass.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .put('/walletobjects/v1/genericClass/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsGenericclassUpdateParams,
    query: WalletobjectsModel.walletobjectsGenericclassUpdateQuery,
    body: 'GenericClass',
    response: { 200: 'GenericClass' },
    detail: {
      tags: ['genericclass'],
      description: 'Updates the Generic class referenced by the given class ID.',
      operationId: 'walletobjects.genericclass.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .patch('/walletobjects/v1/genericClass/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsGenericclassPatchParams,
    query: WalletobjectsModel.walletobjectsGenericclassPatchQuery,
    body: 'GenericClass',
    response: { 200: 'GenericClass' },
    detail: {
      tags: ['genericclass'],
      description:
        'Updates the generic class referenced by the given class ID. This method supports patch semantics.',
      operationId: 'walletobjects.genericclass.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/genericObject', ({ query }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsGenericobjectListQuery,
    response: { 200: 'GenericObjectListResponse' },
    detail: {
      tags: ['genericobject'],
      description: 'Returns a list of all generic objects for a given issuer ID.',
      operationId: 'walletobjects.genericobject.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/genericObject', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsGenericobjectInsertQuery,
    body: 'GenericObject',
    response: { 200: 'GenericObject' },
    detail: {
      tags: ['genericobject'],
      description: 'Inserts a generic object with the given ID and properties.',
      operationId: 'walletobjects.genericobject.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/genericObject/:resourceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsGenericobjectGetParams,
    query: WalletobjectsModel.walletobjectsGenericobjectGetQuery,
    response: { 200: 'GenericObject' },
    detail: {
      tags: ['genericobject'],
      description: 'Returns the generic object with the given object ID.',
      operationId: 'walletobjects.genericobject.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .put('/walletobjects/v1/genericObject/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsGenericobjectUpdateParams,
    query: WalletobjectsModel.walletobjectsGenericobjectUpdateQuery,
    body: 'GenericObject',
    response: { 200: 'GenericObject' },
    detail: {
      tags: ['genericobject'],
      description: 'Updates the generic object referenced by the given object ID.',
      operationId: 'walletobjects.genericobject.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .patch('/walletobjects/v1/genericObject/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsGenericobjectPatchParams,
    query: WalletobjectsModel.walletobjectsGenericobjectPatchQuery,
    body: 'GenericObject',
    response: { 200: 'GenericObject' },
    detail: {
      tags: ['genericobject'],
      description:
        'Updates the generic object referenced by the given object ID. This method supports patch semantics.',
      operationId: 'walletobjects.genericobject.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/giftCardClass', ({ query }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsGiftcardclassListQuery,
    response: { 200: 'GiftCardClassListResponse' },
    detail: {
      tags: ['giftcardclass'],
      description: 'Returns a list of all gift card classes for a given issuer ID.',
      operationId: 'walletobjects.giftcardclass.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/giftCardClass', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsGiftcardclassInsertQuery,
    body: 'GiftCardClass',
    response: { 200: 'GiftCardClass' },
    detail: {
      tags: ['giftcardclass'],
      description: 'Inserts an gift card class with the given ID and properties.',
      operationId: 'walletobjects.giftcardclass.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/giftCardClass/:resourceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsGiftcardclassGetParams,
    query: WalletobjectsModel.walletobjectsGiftcardclassGetQuery,
    response: { 200: 'GiftCardClass' },
    detail: {
      tags: ['giftcardclass'],
      description: 'Returns the gift card class with the given class ID.',
      operationId: 'walletobjects.giftcardclass.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .put('/walletobjects/v1/giftCardClass/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsGiftcardclassUpdateParams,
    query: WalletobjectsModel.walletobjectsGiftcardclassUpdateQuery,
    body: 'GiftCardClass',
    response: { 200: 'GiftCardClass' },
    detail: {
      tags: ['giftcardclass'],
      description: 'Updates the gift card class referenced by the given class ID.',
      operationId: 'walletobjects.giftcardclass.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .patch('/walletobjects/v1/giftCardClass/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsGiftcardclassPatchParams,
    query: WalletobjectsModel.walletobjectsGiftcardclassPatchQuery,
    body: 'GiftCardClass',
    response: { 200: 'GiftCardClass' },
    detail: {
      tags: ['giftcardclass'],
      description:
        'Updates the gift card class referenced by the given class ID. This method supports patch semantics.',
      operationId: 'walletobjects.giftcardclass.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/giftCardClass/:resourceId/addMessage', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsGiftcardclassAddmessageParams,
    query: WalletobjectsModel.walletobjectsGiftcardclassAddmessageQuery,
    body: 'AddMessageRequest',
    response: { 200: 'GiftCardClassAddMessageResponse' },
    detail: {
      tags: ['giftcardclass'],
      description: 'Adds a message to the gift card class referenced by the given class ID.',
      operationId: 'walletobjects.giftcardclass.addmessage',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/giftCardObject', ({ query }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsGiftcardobjectListQuery,
    response: { 200: 'GiftCardObjectListResponse' },
    detail: {
      tags: ['giftcardobject'],
      description: 'Returns a list of all gift card objects for a given issuer ID.',
      operationId: 'walletobjects.giftcardobject.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/giftCardObject', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsGiftcardobjectInsertQuery,
    body: 'GiftCardObject',
    response: { 200: 'GiftCardObject' },
    detail: {
      tags: ['giftcardobject'],
      description: 'Inserts an gift card object with the given ID and properties.',
      operationId: 'walletobjects.giftcardobject.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/giftCardObject/:resourceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsGiftcardobjectGetParams,
    query: WalletobjectsModel.walletobjectsGiftcardobjectGetQuery,
    response: { 200: 'GiftCardObject' },
    detail: {
      tags: ['giftcardobject'],
      description: 'Returns the gift card object with the given object ID.',
      operationId: 'walletobjects.giftcardobject.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .put('/walletobjects/v1/giftCardObject/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsGiftcardobjectUpdateParams,
    query: WalletobjectsModel.walletobjectsGiftcardobjectUpdateQuery,
    body: 'GiftCardObject',
    response: { 200: 'GiftCardObject' },
    detail: {
      tags: ['giftcardobject'],
      description: 'Updates the gift card object referenced by the given object ID.',
      operationId: 'walletobjects.giftcardobject.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .patch('/walletobjects/v1/giftCardObject/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsGiftcardobjectPatchParams,
    query: WalletobjectsModel.walletobjectsGiftcardobjectPatchQuery,
    body: 'GiftCardObject',
    response: { 200: 'GiftCardObject' },
    detail: {
      tags: ['giftcardobject'],
      description:
        'Updates the gift card object referenced by the given object ID. This method supports patch semantics.',
      operationId: 'walletobjects.giftcardobject.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post(
    '/walletobjects/v1/giftCardObject/:resourceId/addMessage',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: WalletobjectsModel.walletobjectsGiftcardobjectAddmessageParams,
      query: WalletobjectsModel.walletobjectsGiftcardobjectAddmessageQuery,
      body: 'AddMessageRequest',
      response: { 200: 'GiftCardObjectAddMessageResponse' },
      detail: {
        tags: ['giftcardobject'],
        description: 'Adds a message to the gift card object referenced by the given object ID.',
        operationId: 'walletobjects.giftcardobject.addmessage',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
            Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          },
        ],
      },
    },
  )
  .get('/walletobjects/v1/issuer', ({ query }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsIssuerListQuery,
    response: { 200: 'IssuerListResponse' },
    detail: {
      tags: ['issuer'],
      description: 'Returns a list of all issuers shared to the caller.',
      operationId: 'walletobjects.issuer.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/issuer', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsIssuerInsertQuery,
    body: 'Issuer',
    response: { 200: 'Issuer' },
    detail: {
      tags: ['issuer'],
      description: 'Inserts an issuer with the given ID and properties.',
      operationId: 'walletobjects.issuer.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/issuer/:resourceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsIssuerGetParams,
    query: WalletobjectsModel.walletobjectsIssuerGetQuery,
    response: { 200: 'Issuer' },
    detail: {
      tags: ['issuer'],
      description: 'Returns the issuer with the given issuer ID.',
      operationId: 'walletobjects.issuer.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .put('/walletobjects/v1/issuer/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsIssuerUpdateParams,
    query: WalletobjectsModel.walletobjectsIssuerUpdateQuery,
    body: 'Issuer',
    response: { 200: 'Issuer' },
    detail: {
      tags: ['issuer'],
      description: 'Updates the issuer referenced by the given issuer ID.',
      operationId: 'walletobjects.issuer.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .patch('/walletobjects/v1/issuer/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsIssuerPatchParams,
    query: WalletobjectsModel.walletobjectsIssuerPatchQuery,
    body: 'Issuer',
    response: { 200: 'Issuer' },
    detail: {
      tags: ['issuer'],
      description:
        'Updates the issuer referenced by the given issuer ID. This method supports patch semantics.',
      operationId: 'walletobjects.issuer.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/jwt', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsJwtInsertQuery,
    body: 'JwtResource',
    response: { 200: 'JwtInsertResponse' },
    detail: {
      tags: ['jwt'],
      description: 'Inserts the resources in the JWT.',
      operationId: 'walletobjects.jwt.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/loyaltyClass', ({ query }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsLoyaltyclassListQuery,
    response: { 200: 'LoyaltyClassListResponse' },
    detail: {
      tags: ['loyaltyclass'],
      description: 'Returns a list of all loyalty classes for a given issuer ID.',
      operationId: 'walletobjects.loyaltyclass.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/loyaltyClass', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsLoyaltyclassInsertQuery,
    body: 'LoyaltyClass',
    response: { 200: 'LoyaltyClass' },
    detail: {
      tags: ['loyaltyclass'],
      description: 'Inserts an loyalty class with the given ID and properties.',
      operationId: 'walletobjects.loyaltyclass.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/loyaltyClass/:resourceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsLoyaltyclassGetParams,
    query: WalletobjectsModel.walletobjectsLoyaltyclassGetQuery,
    response: { 200: 'LoyaltyClass' },
    detail: {
      tags: ['loyaltyclass'],
      description: 'Returns the loyalty class with the given class ID.',
      operationId: 'walletobjects.loyaltyclass.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .put('/walletobjects/v1/loyaltyClass/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsLoyaltyclassUpdateParams,
    query: WalletobjectsModel.walletobjectsLoyaltyclassUpdateQuery,
    body: 'LoyaltyClass',
    response: { 200: 'LoyaltyClass' },
    detail: {
      tags: ['loyaltyclass'],
      description: 'Updates the loyalty class referenced by the given class ID.',
      operationId: 'walletobjects.loyaltyclass.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .patch('/walletobjects/v1/loyaltyClass/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsLoyaltyclassPatchParams,
    query: WalletobjectsModel.walletobjectsLoyaltyclassPatchQuery,
    body: 'LoyaltyClass',
    response: { 200: 'LoyaltyClass' },
    detail: {
      tags: ['loyaltyclass'],
      description:
        'Updates the loyalty class referenced by the given class ID. This method supports patch semantics.',
      operationId: 'walletobjects.loyaltyclass.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/loyaltyClass/:resourceId/addMessage', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsLoyaltyclassAddmessageParams,
    query: WalletobjectsModel.walletobjectsLoyaltyclassAddmessageQuery,
    body: 'AddMessageRequest',
    response: { 200: 'LoyaltyClassAddMessageResponse' },
    detail: {
      tags: ['loyaltyclass'],
      description: 'Adds a message to the loyalty class referenced by the given class ID.',
      operationId: 'walletobjects.loyaltyclass.addmessage',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/loyaltyObject', ({ query }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsLoyaltyobjectListQuery,
    response: { 200: 'LoyaltyObjectListResponse' },
    detail: {
      tags: ['loyaltyobject'],
      description: 'Returns a list of all loyalty objects for a given issuer ID.',
      operationId: 'walletobjects.loyaltyobject.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/loyaltyObject', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsLoyaltyobjectInsertQuery,
    body: 'LoyaltyObject',
    response: { 200: 'LoyaltyObject' },
    detail: {
      tags: ['loyaltyobject'],
      description: 'Inserts an loyalty object with the given ID and properties.',
      operationId: 'walletobjects.loyaltyobject.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/loyaltyObject/:resourceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsLoyaltyobjectGetParams,
    query: WalletobjectsModel.walletobjectsLoyaltyobjectGetQuery,
    response: { 200: 'LoyaltyObject' },
    detail: {
      tags: ['loyaltyobject'],
      description: 'Returns the loyalty object with the given object ID.',
      operationId: 'walletobjects.loyaltyobject.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .put('/walletobjects/v1/loyaltyObject/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsLoyaltyobjectUpdateParams,
    query: WalletobjectsModel.walletobjectsLoyaltyobjectUpdateQuery,
    body: 'LoyaltyObject',
    response: { 200: 'LoyaltyObject' },
    detail: {
      tags: ['loyaltyobject'],
      description: 'Updates the loyalty object referenced by the given object ID.',
      operationId: 'walletobjects.loyaltyobject.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .patch('/walletobjects/v1/loyaltyObject/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsLoyaltyobjectPatchParams,
    query: WalletobjectsModel.walletobjectsLoyaltyobjectPatchQuery,
    body: 'LoyaltyObject',
    response: { 200: 'LoyaltyObject' },
    detail: {
      tags: ['loyaltyobject'],
      description:
        'Updates the loyalty object referenced by the given object ID. This method supports patch semantics.',
      operationId: 'walletobjects.loyaltyobject.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/loyaltyObject/:resourceId/addMessage', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsLoyaltyobjectAddmessageParams,
    query: WalletobjectsModel.walletobjectsLoyaltyobjectAddmessageQuery,
    body: 'AddMessageRequest',
    response: { 200: 'LoyaltyObjectAddMessageResponse' },
    detail: {
      tags: ['loyaltyobject'],
      description: 'Adds a message to the loyalty object referenced by the given object ID.',
      operationId: 'walletobjects.loyaltyobject.addmessage',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post(
    '/walletobjects/v1/loyaltyObject/:resourceId/modifyLinkedOfferObjects',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: WalletobjectsModel.walletobjectsLoyaltyobjectModifylinkedofferobjectsParams,
      query: WalletobjectsModel.walletobjectsLoyaltyobjectModifylinkedofferobjectsQuery,
      body: 'ModifyLinkedOfferObjectsRequest',
      response: { 200: 'LoyaltyObject' },
      detail: {
        tags: ['loyaltyobject'],
        description: 'Modifies linked offer objects for the loyalty object with the given ID.',
        operationId: 'walletobjects.loyaltyobject.modifylinkedofferobjects',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
            Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          },
        ],
      },
    },
  )
  .get('/walletobjects/v1/offerClass', ({ query }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsOfferclassListQuery,
    response: { 200: 'OfferClassListResponse' },
    detail: {
      tags: ['offerclass'],
      description: 'Returns a list of all offer classes for a given issuer ID.',
      operationId: 'walletobjects.offerclass.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/offerClass', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsOfferclassInsertQuery,
    body: 'OfferClass',
    response: { 200: 'OfferClass' },
    detail: {
      tags: ['offerclass'],
      description: 'Inserts an offer class with the given ID and properties.',
      operationId: 'walletobjects.offerclass.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/offerClass/:resourceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsOfferclassGetParams,
    query: WalletobjectsModel.walletobjectsOfferclassGetQuery,
    response: { 200: 'OfferClass' },
    detail: {
      tags: ['offerclass'],
      description: 'Returns the offer class with the given class ID.',
      operationId: 'walletobjects.offerclass.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .put('/walletobjects/v1/offerClass/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsOfferclassUpdateParams,
    query: WalletobjectsModel.walletobjectsOfferclassUpdateQuery,
    body: 'OfferClass',
    response: { 200: 'OfferClass' },
    detail: {
      tags: ['offerclass'],
      description: 'Updates the offer class referenced by the given class ID.',
      operationId: 'walletobjects.offerclass.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .patch('/walletobjects/v1/offerClass/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsOfferclassPatchParams,
    query: WalletobjectsModel.walletobjectsOfferclassPatchQuery,
    body: 'OfferClass',
    response: { 200: 'OfferClass' },
    detail: {
      tags: ['offerclass'],
      description:
        'Updates the offer class referenced by the given class ID. This method supports patch semantics.',
      operationId: 'walletobjects.offerclass.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/offerClass/:resourceId/addMessage', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsOfferclassAddmessageParams,
    query: WalletobjectsModel.walletobjectsOfferclassAddmessageQuery,
    body: 'AddMessageRequest',
    response: { 200: 'OfferClassAddMessageResponse' },
    detail: {
      tags: ['offerclass'],
      description: 'Adds a message to the offer class referenced by the given class ID.',
      operationId: 'walletobjects.offerclass.addmessage',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/offerObject', ({ query }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsOfferobjectListQuery,
    response: { 200: 'OfferObjectListResponse' },
    detail: {
      tags: ['offerobject'],
      description: 'Returns a list of all offer objects for a given issuer ID.',
      operationId: 'walletobjects.offerobject.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/offerObject', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsOfferobjectInsertQuery,
    body: 'OfferObject',
    response: { 200: 'OfferObject' },
    detail: {
      tags: ['offerobject'],
      description: 'Inserts an offer object with the given ID and properties.',
      operationId: 'walletobjects.offerobject.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/offerObject/:resourceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsOfferobjectGetParams,
    query: WalletobjectsModel.walletobjectsOfferobjectGetQuery,
    response: { 200: 'OfferObject' },
    detail: {
      tags: ['offerobject'],
      description: 'Returns the offer object with the given object ID.',
      operationId: 'walletobjects.offerobject.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .put('/walletobjects/v1/offerObject/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsOfferobjectUpdateParams,
    query: WalletobjectsModel.walletobjectsOfferobjectUpdateQuery,
    body: 'OfferObject',
    response: { 200: 'OfferObject' },
    detail: {
      tags: ['offerobject'],
      description: 'Updates the offer object referenced by the given object ID.',
      operationId: 'walletobjects.offerobject.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .patch('/walletobjects/v1/offerObject/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsOfferobjectPatchParams,
    query: WalletobjectsModel.walletobjectsOfferobjectPatchQuery,
    body: 'OfferObject',
    response: { 200: 'OfferObject' },
    detail: {
      tags: ['offerobject'],
      description:
        'Updates the offer object referenced by the given object ID. This method supports patch semantics.',
      operationId: 'walletobjects.offerobject.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/offerObject/:resourceId/addMessage', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsOfferobjectAddmessageParams,
    query: WalletobjectsModel.walletobjectsOfferobjectAddmessageQuery,
    body: 'AddMessageRequest',
    response: { 200: 'OfferObjectAddMessageResponse' },
    detail: {
      tags: ['offerobject'],
      description: 'Adds a message to the offer object referenced by the given object ID.',
      operationId: 'walletobjects.offerobject.addmessage',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/permissions/:resourceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsPermissionsGetParams,
    query: WalletobjectsModel.walletobjectsPermissionsGetQuery,
    response: { 200: 'Permissions' },
    detail: {
      tags: ['permissions'],
      description: 'Returns the permissions for the given issuer id.',
      operationId: 'walletobjects.permissions.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .put('/walletobjects/v1/permissions/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsPermissionsUpdateParams,
    query: WalletobjectsModel.walletobjectsPermissionsUpdateQuery,
    body: 'Permissions',
    response: { 200: 'Permissions' },
    detail: {
      tags: ['permissions'],
      description: 'Updates the permissions for the given issuer.',
      operationId: 'walletobjects.permissions.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/privateContent/uploadPrivateData', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsWalletobjectsV1PrivateContentUploadPrivateDataQuery,
    body: 'UploadPrivateDataRequest',
    response: { 200: 'UploadPrivateDataResponse' },
    detail: {
      tags: ['walletobjects'],
      description: 'Upload private data (text or URI) and returns an Id to be used in its place.',
      operationId: 'walletobjects.walletobjects.v1.privateContent.uploadPrivateData',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post(
    '/walletobjects/v1/privateContent/:issuerId/uploadPrivateImage',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: WalletobjectsModel.walletobjectsMediaUploadParams,
      query: WalletobjectsModel.walletobjectsMediaUploadQuery,
      body: 'UploadPrivateImageRequest',
      response: { 200: 'UploadPrivateImageResponse' },
      detail: {
        tags: ['media'],
        description: 'Uploads a private image and returns an Id to be used in its place.',
        operationId: 'walletobjects.media.upload',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
            Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          },
        ],
      },
    },
  )
  .post('/walletobjects/v1/smartTap', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsSmarttapInsertQuery,
    body: 'SmartTap',
    response: { 200: 'SmartTap' },
    detail: {
      tags: ['smarttap'],
      description: 'Inserts the smart tap.',
      operationId: 'walletobjects.smarttap.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/transitClass', ({ query }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsTransitclassListQuery,
    response: { 200: 'TransitClassListResponse' },
    detail: {
      tags: ['transitclass'],
      description: 'Returns a list of all transit classes for a given issuer ID.',
      operationId: 'walletobjects.transitclass.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/transitClass', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsTransitclassInsertQuery,
    body: 'TransitClass',
    response: { 200: 'TransitClass' },
    detail: {
      tags: ['transitclass'],
      description: 'Inserts a transit class with the given ID and properties.',
      operationId: 'walletobjects.transitclass.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/transitClass/:resourceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsTransitclassGetParams,
    query: WalletobjectsModel.walletobjectsTransitclassGetQuery,
    response: { 200: 'TransitClass' },
    detail: {
      tags: ['transitclass'],
      description: 'Returns the transit class with the given class ID.',
      operationId: 'walletobjects.transitclass.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .put('/walletobjects/v1/transitClass/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsTransitclassUpdateParams,
    query: WalletobjectsModel.walletobjectsTransitclassUpdateQuery,
    body: 'TransitClass',
    response: { 200: 'TransitClass' },
    detail: {
      tags: ['transitclass'],
      description: 'Updates the transit class referenced by the given class ID.',
      operationId: 'walletobjects.transitclass.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .patch('/walletobjects/v1/transitClass/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsTransitclassPatchParams,
    query: WalletobjectsModel.walletobjectsTransitclassPatchQuery,
    body: 'TransitClass',
    response: { 200: 'TransitClass' },
    detail: {
      tags: ['transitclass'],
      description:
        'Updates the transit class referenced by the given class ID. This method supports patch semantics.',
      operationId: 'walletobjects.transitclass.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/transitClass/:resourceId/addMessage', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsTransitclassAddmessageParams,
    query: WalletobjectsModel.walletobjectsTransitclassAddmessageQuery,
    body: 'AddMessageRequest',
    response: { 200: 'TransitClassAddMessageResponse' },
    detail: {
      tags: ['transitclass'],
      description: 'Adds a message to the transit class referenced by the given class ID.',
      operationId: 'walletobjects.transitclass.addmessage',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/transitObject', ({ query }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsTransitobjectListQuery,
    response: { 200: 'TransitObjectListResponse' },
    detail: {
      tags: ['transitobject'],
      description: 'Returns a list of all transit objects for a given issuer ID.',
      operationId: 'walletobjects.transitobject.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/transitObject', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WalletobjectsModel.walletobjectsTransitobjectInsertQuery,
    body: 'TransitObject',
    response: { 200: 'TransitObject' },
    detail: {
      tags: ['transitobject'],
      description: 'Inserts an transit object with the given ID and properties.',
      operationId: 'walletobjects.transitobject.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .get('/walletobjects/v1/transitObject/:resourceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsTransitobjectGetParams,
    query: WalletobjectsModel.walletobjectsTransitobjectGetQuery,
    response: { 200: 'TransitObject' },
    detail: {
      tags: ['transitobject'],
      description: 'Returns the transit object with the given object ID.',
      operationId: 'walletobjects.transitobject.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .put('/walletobjects/v1/transitObject/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsTransitobjectUpdateParams,
    query: WalletobjectsModel.walletobjectsTransitobjectUpdateQuery,
    body: 'TransitObject',
    response: { 200: 'TransitObject' },
    detail: {
      tags: ['transitobject'],
      description: 'Updates the transit object referenced by the given object ID.',
      operationId: 'walletobjects.transitobject.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .patch('/walletobjects/v1/transitObject/:resourceId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsTransitobjectPatchParams,
    query: WalletobjectsModel.walletobjectsTransitobjectPatchQuery,
    body: 'TransitObject',
    response: { 200: 'TransitObject' },
    detail: {
      tags: ['transitobject'],
      description:
        'Updates the transit object referenced by the given object ID. This method supports patch semantics.',
      operationId: 'walletobjects.transitobject.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
  .post('/walletobjects/v1/transitObject/:resourceId/addMessage', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WalletobjectsModel.walletobjectsTransitobjectAddmessageParams,
    query: WalletobjectsModel.walletobjectsTransitobjectAddmessageQuery,
    body: 'AddMessageRequest',
    response: { 200: 'TransitObjectAddMessageResponse' },
    detail: {
      tags: ['transitobject'],
      description: 'Adds a message to the transit object referenced by the given object ID.',
      operationId: 'walletobjects.transitobject.addmessage',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/wallet_object.issuer'],
          Oauth2c: ['https://www.googleapis.com/auth/wallet_object.issuer'],
        },
      ],
    },
  })
