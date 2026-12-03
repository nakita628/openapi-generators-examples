import { Elysia, t } from 'elysia'
import {
  AddAttendeeInput20240813Schema,
  AddAttendeeOutput20240813Schema,
  AddGuestsInput20240813Schema,
  AddGuestsOutput20240813Schema,
  AddressFieldInput20240614Schema,
  AddressFieldOutput20240614Schema,
  ApiKeyOutputSchema,
  BaseBookingLimitsCount20240614Schema,
  BaseBookingLimitsDuration20240614Schema,
  BaseConfirmationPolicy20240614Schema,
  BookerActiveBookingsLimitOutput20240614Schema,
  BookerActiveBookingsLimit20240614Schema,
  BookerLayouts20240614Schema,
  BookingAttendeeSchema,
  BookingAttendeeOutput20240813Schema,
  BookingAttendeeWithId20240813Schema,
  BookingHostSchema,
  BookingInputAddressLocation20240813Schema,
  BookingInputAttendeeAddressLocation20240813Schema,
  BookingInputAttendeeDefinedLocation20240813Schema,
  BookingInputAttendeePhoneLocation20240813Schema,
  BookingInputIntegrationLocation20240813Schema,
  BookingInputLinkLocation20240813Schema,
  BookingInputOrganizersDefaultAppLocation20240813Schema,
  BookingInputPhoneLocation20240813Schema,
  BookingOutput20240813Schema,
  BookingReferenceSchema,
  BookingReferencesOutput20240813Schema,
  BooleanFieldInput20240614Schema,
  BooleanFieldOutput20240614Schema,
  BusinessDaysWindow20240614Schema,
  BusyTimesOutputSchema,
  CalMeetingParticipantSchema,
  CalMeetingSessionSchema,
  CalVideoSettingsSchema,
  CalendarSchema,
  CalendarConnectionItemSchema,
  CalendarDaysWindow20240614Schema,
  CalendarEventAttendeeSchema,
  CalendarEventHostSchema,
  CalendarEventMoreLocationSchema,
  CalendarEventPhoneLocationSchema,
  CalendarEventResponseStatusSchema,
  CalendarEventSipLocationSchema,
  CalendarEventStatusSchema,
  CalendarEventVideoLocationSchema,
  CalendarLinkSchema,
  CalendarLinksOutput20240813Schema,
  CalendarSourceSchema,
  CancelBookingInput20240813Schema,
  CancelBookingOutput20240813Schema,
  CancelSeatedBookingInput20240813Schema,
  CheckboxGroupFieldInput20240614Schema,
  CheckboxGroupFieldOutput20240614Schema,
  ConferencingAppOutputResponseDtoSchema,
  ConferencingAppsOutputDtoSchema,
  ConferencingAppsOutputResponseDtoSchema,
  ConnectedCalendarSchema,
  ConnectedCalendarsDataSchema,
  ConnectedCalendarsOutputSchema,
  CreateBookingAttendeeSchema,
  CreateBookingInput20240813Schema,
  CreateBookingOutput20240813Schema,
  CreateCalendarCredentialsInputSchema,
  CreateEventAttendeeSchema,
  CreateEventDateTimeWithZoneSchema,
  CreateEventTypeInput20240614Schema,
  CreateEventTypeOutput20240614Schema,
  CreateIcsFeedInputDtoSchema,
  CreateIcsFeedOutputSchema,
  CreateIcsFeedOutputResponseDtoSchema,
  CreateManagedUserDataSchema,
  CreateManagedUserInputSchema,
  CreateManagedUserOutputSchema,
  CreateOAuthClientInputSchema,
  CreateOAuthClientOutputSchema,
  CreateOAuthClientResponseDtoSchema,
  CreatePrivateLinkInputSchema,
  CreatePrivateLinkOutputSchema,
  CreateRecurringBookingInput20240813Schema,
  CreateRecurringSeatedBookingOutput20240813Schema,
  CreateScheduleInput20240611Schema,
  CreateScheduleOutput20240611Schema,
  CreateSeatedBookingOutput20240813Schema,
  CreateUnifiedCalendarEventInputSchema,
  CreateWebhookInputDtoSchema,
  DeclineBookingInput20240813Schema,
  DefaultConferencingAppsOutputDtoSchema,
  DeleteCalendarCredentialsInputBodyDtoSchema,
  DeleteData20240614Schema,
  DeleteEventTypeOutput20240614Schema,
  DeleteManyWebhooksOutputResponseDtoSchema,
  DeletePrivateLinkOutputSchema,
  DeleteScheduleOutput20240611Schema,
  DeletedCalendarCredentialsOutputDtoSchema,
  DeletedCalendarCredentialsOutputResponseDtoSchema,
  DestinationCalendarSchema,
  DestinationCalendar20240614Schema,
  DestinationCalendarsInputBodyDtoSchema,
  DestinationCalendarsOutputDtoSchema,
  DestinationCalendarsOutputResponseDtoSchema,
  DisableCancellingOutput20240614Schema,
  DisableCancelling20240614Schema,
  DisableReschedulingOutput20240614Schema,
  DisableRescheduling20240614Schema,
  Disabled20240614Schema,
  DisconnectConferencingAppOutputResponseDtoSchema,
  EmailDefaultFieldInput20240614Schema,
  EmailDefaultFieldOutput20240614Schema,
  EmailSettings20240614Schema,
  EventTypeSchema,
  EventTypeColor20240614Schema,
  EventTypeOutput20240614Schema,
  EventTypeTeamSchema,
  EventTypeWebhookOutputDtoSchema,
  EventTypeWebhookOutputResponseDtoSchema,
  EventTypeWebhooksOutputResponseDtoSchema,
  GetBookingAttendeeOutput20240813Schema,
  GetBookingAttendeesOutput20240813Schema,
  GetBookingOutput20240813Schema,
  GetBookingRecordingsOutputSchema,
  GetBookingTranscriptsOutputSchema,
  GetBookingVideoSessionsOutputSchema,
  GetBookingsOutput20240813Schema,
  GetBusyTimesOutputSchema,
  GetConferencingAppsOauthUrlResponseDtoSchema,
  GetDefaultConferencingAppOutputResponseDtoSchema,
  GetDefaultScheduleOutput20240611Schema,
  GetEventTypeOutput20240614Schema,
  GetEventTypesOutput20240614Schema,
  GetManagedUserOutputSchema,
  GetManagedUsersOutputSchema,
  GetMeOutputSchema,
  GetOAuthClientResponseDtoSchema,
  GetOAuthClientsResponseDtoSchema,
  GetPrivateLinksOutputSchema,
  GetRecurringSeatedBookingOutput20240813Schema,
  GetReservedSlotOutput20240904Schema,
  GetScheduleOutput20240611Schema,
  GetSchedulesOutput20240611Schema,
  GetSeatedBookingOutput20240813Schema,
  GetUnifiedCalendarEventOutputSchema,
  GuestSchema,
  GuestsDefaultFieldInput20240614Schema,
  GuestsDefaultFieldOutput20240614Schema,
  InputAddressLocation20240614Schema,
  InputAttendeeAddressLocation20240614Schema,
  InputAttendeeDefinedLocation20240614Schema,
  InputAttendeePhoneLocation20240614Schema,
  InputIntegrationLocation20240614Schema,
  InputLinkLocation20240614Schema,
  InputPhoneLocation20240614Schema,
  IntegrationSchema,
  KeysDtoSchema,
  KeysResponseDtoSchema,
  ListConnectionsDataSchema,
  ListConnectionsOutputSchema,
  ListUnifiedCalendarEventsOutputSchema,
  LocationDefaultFieldInput20240614Schema,
  LocationDefaultFieldOutput20240614Schema,
  ManagedUserOutputSchema,
  MarkAbsentAttendeeSchema,
  MarkAbsentBookingInput20240813Schema,
  MarkAbsentBookingOutput20240813Schema,
  MeOrgOutputSchema,
  MeOutputSchema,
  MultiEmailFieldInput20240614Schema,
  MultiEmailFieldOutput20240614Schema,
  MultiSelectFieldInput20240614Schema,
  MultiSelectFieldOutput20240614Schema,
  NameDefaultFieldInput20240614Schema,
  NameDefaultFieldOutput20240614Schema,
  NotesDefaultFieldInput20240614Schema,
  NotesDefaultFieldOutput20240614Schema,
  NoticeThreshold20240614Schema,
  NumberFieldInput20240614Schema,
  NumberFieldOutput20240614Schema,
  OAuth2ClientDtoSchema,
  OAuth2ClientResponseDtoSchema,
  OAuth2ExchangeConfidentialInputSchema,
  OAuth2ExchangePublicInputSchema,
  OAuth2RefreshConfidentialInputSchema,
  OAuth2RefreshPublicInputSchema,
  OAuth2TokensDtoSchema,
  OAuthClientWebhookOutputDtoSchema,
  OAuthClientWebhookOutputResponseDtoSchema,
  OAuthClientWebhooksOutputResponseDtoSchema,
  OutputAddressLocation20240614Schema,
  OutputIntegrationLocation20240614Schema,
  OutputLinkLocation20240614Schema,
  OutputOrganizersDefaultAppLocation20240614Schema,
  OutputPhoneLocation20240614Schema,
  OutputUnknownLocation20240614Schema,
  PaginationMetaDtoSchema,
  PhoneFieldInput20240614Schema,
  PhoneFieldOutput20240614Schema,
  PlatformOAuthClientDtoSchema,
  PrimarySchema,
  RadioGroupFieldInput20240614Schema,
  RadioGroupFieldOutput20240614Schema,
  RangeWindow20240614Schema,
  ReassignBookingOutput20240813Schema,
  ReassignToUserBookingInput20240813Schema,
  RecordingItemSchema,
  Recurrence20240614Schema,
  RecurringBookingOutput20240813Schema,
  RefreshApiKeyInputSchema,
  RefreshApiKeyOutputSchema,
  RefreshTokenInputSchema,
  RemoveAttendeeOutput20240813Schema,
  RemovedAttendeeOutput20240813Schema,
  RequestEmailVerificationInputSchema,
  RequestEmailVerificationOutputSchema,
  RequestPhoneVerificationInputSchema,
  RequestPhoneVerificationOutputSchema,
  RescheduleBookingInput20240813Schema,
  RescheduleBookingOutput20240813Schema,
  RescheduleReasonDefaultFieldInput20240614Schema,
  RescheduleReasonDefaultFieldOutput20240614Schema,
  RescheduleSeatedBookingInput20240813Schema,
  ReserveSlotInput20240904Schema,
  ReserveSlotOutputResponse20240904Schema,
  ReserveSlotOutput20240904Schema,
  RoutingSchema,
  ScheduleAvailabilityInput20240611Schema,
  ScheduleOutput20240611Schema,
  ScheduleOverrideInput20240611Schema,
  SeatedAttendeeSchema,
  Seats20240614Schema,
  SelectFieldInput20240614Schema,
  SelectFieldOutput20240614Schema,
  SelectedCalendarOutputDtoSchema,
  SelectedCalendarOutputResponseDtoSchema,
  SelectedCalendarsInputDtoSchema,
  SetDefaultConferencingAppOutputResponseDtoSchema,
  StripConnectOutputDtoSchema,
  StripConnectOutputResponseDtoSchema,
  StripCredentialsCheckOutputResponseDtoSchema,
  StripCredentialsSaveOutputResponseDtoSchema,
  TeamEventTypeOutput20240614Schema,
  TextAreaFieldInput20240614Schema,
  TextAreaFieldOutput20240614Schema,
  TextFieldInput20240614Schema,
  TextFieldOutput20240614Schema,
  TimeBasedPrivateLinkOutputSchema,
  TitleDefaultFieldInput20240614Schema,
  TitleDefaultFieldOutput20240614Schema,
  UnifiedCalendarEventOutputSchema,
  UpdateBookingInputAttendeeAddressLocation20240813Schema,
  UpdateBookingInputAttendeeDefinedLocation20240813Schema,
  UpdateBookingInputAttendeePhoneLocation20240813Schema,
  UpdateBookingInputIntegrationLocation20240813Schema,
  UpdateBookingInputLinkLocation20240813Schema,
  UpdateBookingInputPhoneLocation20240813Schema,
  UpdateBookingLocationInput20240813Schema,
  UpdateBookingLocationOutput20240813Schema,
  UpdateCalendarEventAttendeeSchema,
  UpdateEventTypeInput20240614Schema,
  UpdateEventTypeOutput20240614Schema,
  UpdateInputAddressLocation20240813Schema,
  UpdateManagedUserInputSchema,
  UpdateMeOutputSchema,
  UpdateOAuthClientInputSchema,
  UpdatePrivateLinkBodySchema,
  UpdatePrivateLinkOutputSchema,
  UpdateScheduleInput20240611Schema,
  UpdateScheduleOutput20240611Schema,
  UpdateUnifiedCalendarEventInputSchema,
  UpdateWebhookInputDtoSchema,
  UrlFieldInput20240614Schema,
  UrlFieldOutput20240614Schema,
  UsageBasedPrivateLinkOutputSchema,
  UserVerifiedEmailOutputSchema,
  UserVerifiedEmailOutputDataSchema,
  UserVerifiedEmailsOutputSchema,
  UserVerifiedPhoneOutputSchema,
  UserVerifiedPhoneOutputDataSchema,
  UserVerifiedPhonesOutputSchema,
  UserWebhookOutputDtoSchema,
  UserWebhookOutputResponseDtoSchema,
  UserWebhooksOutputResponseDtoSchema,
  VerifyEmailInputSchema,
  VerifyPhoneInputSchema,
  CalendarEventOwnerSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    AddAttendeeInput20240813: AddAttendeeInput20240813Schema,
    AddAttendeeOutput20240813: AddAttendeeOutput20240813Schema,
    AddGuestsInput20240813: AddGuestsInput20240813Schema,
    AddGuestsOutput20240813: AddGuestsOutput20240813Schema,
    AddressFieldInput20240614: AddressFieldInput20240614Schema,
    AddressFieldOutput20240614: AddressFieldOutput20240614Schema,
    ApiKeyOutput: ApiKeyOutputSchema,
    BaseBookingLimitsCount20240614: BaseBookingLimitsCount20240614Schema,
    BaseBookingLimitsDuration20240614: BaseBookingLimitsDuration20240614Schema,
    BaseConfirmationPolicy20240614: BaseConfirmationPolicy20240614Schema,
    BookerActiveBookingsLimitOutput20240614: BookerActiveBookingsLimitOutput20240614Schema,
    BookerActiveBookingsLimit20240614: BookerActiveBookingsLimit20240614Schema,
    BookerLayouts20240614: BookerLayouts20240614Schema,
    BookingAttendee: BookingAttendeeSchema,
    BookingAttendeeOutput20240813: BookingAttendeeOutput20240813Schema,
    BookingAttendeeWithId20240813: BookingAttendeeWithId20240813Schema,
    BookingHost: BookingHostSchema,
    BookingInputAddressLocation20240813: BookingInputAddressLocation20240813Schema,
    BookingInputAttendeeAddressLocation20240813: BookingInputAttendeeAddressLocation20240813Schema,
    BookingInputAttendeeDefinedLocation20240813: BookingInputAttendeeDefinedLocation20240813Schema,
    BookingInputAttendeePhoneLocation20240813: BookingInputAttendeePhoneLocation20240813Schema,
    BookingInputIntegrationLocation20240813: BookingInputIntegrationLocation20240813Schema,
    BookingInputLinkLocation20240813: BookingInputLinkLocation20240813Schema,
    BookingInputOrganizersDefaultAppLocation20240813:
      BookingInputOrganizersDefaultAppLocation20240813Schema,
    BookingInputPhoneLocation20240813: BookingInputPhoneLocation20240813Schema,
    BookingOutput20240813: BookingOutput20240813Schema,
    BookingReference: BookingReferenceSchema,
    BookingReferencesOutput20240813: BookingReferencesOutput20240813Schema,
    BooleanFieldInput20240614: BooleanFieldInput20240614Schema,
    BooleanFieldOutput20240614: BooleanFieldOutput20240614Schema,
    BusinessDaysWindow20240614: BusinessDaysWindow20240614Schema,
    BusyTimesOutput: BusyTimesOutputSchema,
    CalMeetingParticipant: CalMeetingParticipantSchema,
    CalMeetingSession: CalMeetingSessionSchema,
    CalVideoSettings: CalVideoSettingsSchema,
    Calendar: CalendarSchema,
    CalendarConnectionItem: CalendarConnectionItemSchema,
    CalendarDaysWindow20240614: CalendarDaysWindow20240614Schema,
    CalendarEventAttendee: CalendarEventAttendeeSchema,
    CalendarEventHost: CalendarEventHostSchema,
    CalendarEventMoreLocation: CalendarEventMoreLocationSchema,
    CalendarEventPhoneLocation: CalendarEventPhoneLocationSchema,
    CalendarEventResponseStatus: CalendarEventResponseStatusSchema,
    CalendarEventSipLocation: CalendarEventSipLocationSchema,
    CalendarEventStatus: CalendarEventStatusSchema,
    CalendarEventVideoLocation: CalendarEventVideoLocationSchema,
    CalendarLink: CalendarLinkSchema,
    CalendarLinksOutput20240813: CalendarLinksOutput20240813Schema,
    CalendarSource: CalendarSourceSchema,
    CancelBookingInput20240813: CancelBookingInput20240813Schema,
    CancelBookingOutput20240813: CancelBookingOutput20240813Schema,
    CancelSeatedBookingInput20240813: CancelSeatedBookingInput20240813Schema,
    CheckboxGroupFieldInput20240614: CheckboxGroupFieldInput20240614Schema,
    CheckboxGroupFieldOutput20240614: CheckboxGroupFieldOutput20240614Schema,
    ConferencingAppOutputResponseDto: ConferencingAppOutputResponseDtoSchema,
    ConferencingAppsOutputDto: ConferencingAppsOutputDtoSchema,
    ConferencingAppsOutputResponseDto: ConferencingAppsOutputResponseDtoSchema,
    ConnectedCalendar: ConnectedCalendarSchema,
    ConnectedCalendarsData: ConnectedCalendarsDataSchema,
    ConnectedCalendarsOutput: ConnectedCalendarsOutputSchema,
    CreateBookingAttendee: CreateBookingAttendeeSchema,
    CreateBookingInput20240813: CreateBookingInput20240813Schema,
    CreateBookingOutput20240813: CreateBookingOutput20240813Schema,
    CreateCalendarCredentialsInput: CreateCalendarCredentialsInputSchema,
    CreateEventAttendee: CreateEventAttendeeSchema,
    CreateEventDateTimeWithZone: CreateEventDateTimeWithZoneSchema,
    CreateEventTypeInput20240614: CreateEventTypeInput20240614Schema,
    CreateEventTypeOutput20240614: CreateEventTypeOutput20240614Schema,
    CreateIcsFeedInputDto: CreateIcsFeedInputDtoSchema,
    CreateIcsFeedOutput: CreateIcsFeedOutputSchema,
    CreateIcsFeedOutputResponseDto: CreateIcsFeedOutputResponseDtoSchema,
    CreateManagedUserData: CreateManagedUserDataSchema,
    CreateManagedUserInput: CreateManagedUserInputSchema,
    CreateManagedUserOutput: CreateManagedUserOutputSchema,
    CreateOAuthClientInput: CreateOAuthClientInputSchema,
    CreateOAuthClientOutput: CreateOAuthClientOutputSchema,
    CreateOAuthClientResponseDto: CreateOAuthClientResponseDtoSchema,
    CreatePrivateLinkInput: CreatePrivateLinkInputSchema,
    CreatePrivateLinkOutput: CreatePrivateLinkOutputSchema,
    CreateRecurringBookingInput20240813: CreateRecurringBookingInput20240813Schema,
    CreateRecurringSeatedBookingOutput20240813: CreateRecurringSeatedBookingOutput20240813Schema,
    CreateScheduleInput20240611: CreateScheduleInput20240611Schema,
    CreateScheduleOutput20240611: CreateScheduleOutput20240611Schema,
    CreateSeatedBookingOutput20240813: CreateSeatedBookingOutput20240813Schema,
    CreateUnifiedCalendarEventInput: CreateUnifiedCalendarEventInputSchema,
    CreateWebhookInputDto: CreateWebhookInputDtoSchema,
    DeclineBookingInput20240813: DeclineBookingInput20240813Schema,
    DefaultConferencingAppsOutputDto: DefaultConferencingAppsOutputDtoSchema,
    DeleteCalendarCredentialsInputBodyDto: DeleteCalendarCredentialsInputBodyDtoSchema,
    DeleteData20240614: DeleteData20240614Schema,
    DeleteEventTypeOutput20240614: DeleteEventTypeOutput20240614Schema,
    DeleteManyWebhooksOutputResponseDto: DeleteManyWebhooksOutputResponseDtoSchema,
    DeletePrivateLinkOutput: DeletePrivateLinkOutputSchema,
    DeleteScheduleOutput20240611: DeleteScheduleOutput20240611Schema,
    DeletedCalendarCredentialsOutputDto: DeletedCalendarCredentialsOutputDtoSchema,
    DeletedCalendarCredentialsOutputResponseDto: DeletedCalendarCredentialsOutputResponseDtoSchema,
    DestinationCalendar: DestinationCalendarSchema,
    DestinationCalendar20240614: DestinationCalendar20240614Schema,
    DestinationCalendarsInputBodyDto: DestinationCalendarsInputBodyDtoSchema,
    DestinationCalendarsOutputDto: DestinationCalendarsOutputDtoSchema,
    DestinationCalendarsOutputResponseDto: DestinationCalendarsOutputResponseDtoSchema,
    DisableCancellingOutput20240614: DisableCancellingOutput20240614Schema,
    DisableCancelling20240614: DisableCancelling20240614Schema,
    DisableReschedulingOutput20240614: DisableReschedulingOutput20240614Schema,
    DisableRescheduling20240614: DisableRescheduling20240614Schema,
    Disabled20240614: Disabled20240614Schema,
    DisconnectConferencingAppOutputResponseDto: DisconnectConferencingAppOutputResponseDtoSchema,
    EmailDefaultFieldInput20240614: EmailDefaultFieldInput20240614Schema,
    EmailDefaultFieldOutput20240614: EmailDefaultFieldOutput20240614Schema,
    EmailSettings20240614: EmailSettings20240614Schema,
    EventType: EventTypeSchema,
    EventTypeColor20240614: EventTypeColor20240614Schema,
    EventTypeOutput20240614: EventTypeOutput20240614Schema,
    EventTypeTeam: EventTypeTeamSchema,
    EventTypeWebhookOutputDto: EventTypeWebhookOutputDtoSchema,
    EventTypeWebhookOutputResponseDto: EventTypeWebhookOutputResponseDtoSchema,
    EventTypeWebhooksOutputResponseDto: EventTypeWebhooksOutputResponseDtoSchema,
    GetBookingAttendeeOutput20240813: GetBookingAttendeeOutput20240813Schema,
    GetBookingAttendeesOutput20240813: GetBookingAttendeesOutput20240813Schema,
    GetBookingOutput20240813: GetBookingOutput20240813Schema,
    GetBookingRecordingsOutput: GetBookingRecordingsOutputSchema,
    GetBookingTranscriptsOutput: GetBookingTranscriptsOutputSchema,
    GetBookingVideoSessionsOutput: GetBookingVideoSessionsOutputSchema,
    GetBookingsOutput20240813: GetBookingsOutput20240813Schema,
    GetBusyTimesOutput: GetBusyTimesOutputSchema,
    GetConferencingAppsOauthUrlResponseDto: GetConferencingAppsOauthUrlResponseDtoSchema,
    GetDefaultConferencingAppOutputResponseDto: GetDefaultConferencingAppOutputResponseDtoSchema,
    GetDefaultScheduleOutput20240611: GetDefaultScheduleOutput20240611Schema,
    GetEventTypeOutput20240614: GetEventTypeOutput20240614Schema,
    GetEventTypesOutput20240614: GetEventTypesOutput20240614Schema,
    GetManagedUserOutput: GetManagedUserOutputSchema,
    GetManagedUsersOutput: GetManagedUsersOutputSchema,
    GetMeOutput: GetMeOutputSchema,
    GetOAuthClientResponseDto: GetOAuthClientResponseDtoSchema,
    GetOAuthClientsResponseDto: GetOAuthClientsResponseDtoSchema,
    GetPrivateLinksOutput: GetPrivateLinksOutputSchema,
    GetRecurringSeatedBookingOutput20240813: GetRecurringSeatedBookingOutput20240813Schema,
    GetReservedSlotOutput20240904: GetReservedSlotOutput20240904Schema,
    GetScheduleOutput20240611: GetScheduleOutput20240611Schema,
    GetSchedulesOutput20240611: GetSchedulesOutput20240611Schema,
    GetSeatedBookingOutput20240813: GetSeatedBookingOutput20240813Schema,
    GetUnifiedCalendarEventOutput: GetUnifiedCalendarEventOutputSchema,
    Guest: GuestSchema,
    GuestsDefaultFieldInput20240614: GuestsDefaultFieldInput20240614Schema,
    GuestsDefaultFieldOutput20240614: GuestsDefaultFieldOutput20240614Schema,
    InputAddressLocation20240614: InputAddressLocation20240614Schema,
    InputAttendeeAddressLocation20240614: InputAttendeeAddressLocation20240614Schema,
    InputAttendeeDefinedLocation20240614: InputAttendeeDefinedLocation20240614Schema,
    InputAttendeePhoneLocation20240614: InputAttendeePhoneLocation20240614Schema,
    InputIntegrationLocation20240614: InputIntegrationLocation20240614Schema,
    InputLinkLocation20240614: InputLinkLocation20240614Schema,
    InputPhoneLocation20240614: InputPhoneLocation20240614Schema,
    Integration: IntegrationSchema,
    KeysDto: KeysDtoSchema,
    KeysResponseDto: KeysResponseDtoSchema,
    ListConnectionsData: ListConnectionsDataSchema,
    ListConnectionsOutput: ListConnectionsOutputSchema,
    ListUnifiedCalendarEventsOutput: ListUnifiedCalendarEventsOutputSchema,
    LocationDefaultFieldInput20240614: LocationDefaultFieldInput20240614Schema,
    LocationDefaultFieldOutput20240614: LocationDefaultFieldOutput20240614Schema,
    ManagedUserOutput: ManagedUserOutputSchema,
    MarkAbsentAttendee: MarkAbsentAttendeeSchema,
    MarkAbsentBookingInput20240813: MarkAbsentBookingInput20240813Schema,
    MarkAbsentBookingOutput20240813: MarkAbsentBookingOutput20240813Schema,
    MeOrgOutput: MeOrgOutputSchema,
    MeOutput: MeOutputSchema,
    MultiEmailFieldInput20240614: MultiEmailFieldInput20240614Schema,
    MultiEmailFieldOutput20240614: MultiEmailFieldOutput20240614Schema,
    MultiSelectFieldInput20240614: MultiSelectFieldInput20240614Schema,
    MultiSelectFieldOutput20240614: MultiSelectFieldOutput20240614Schema,
    NameDefaultFieldInput20240614: NameDefaultFieldInput20240614Schema,
    NameDefaultFieldOutput20240614: NameDefaultFieldOutput20240614Schema,
    NotesDefaultFieldInput20240614: NotesDefaultFieldInput20240614Schema,
    NotesDefaultFieldOutput20240614: NotesDefaultFieldOutput20240614Schema,
    NoticeThreshold20240614: NoticeThreshold20240614Schema,
    NumberFieldInput20240614: NumberFieldInput20240614Schema,
    NumberFieldOutput20240614: NumberFieldOutput20240614Schema,
    OAuth2ClientDto: OAuth2ClientDtoSchema,
    OAuth2ClientResponseDto: OAuth2ClientResponseDtoSchema,
    OAuth2ExchangeConfidentialInput: OAuth2ExchangeConfidentialInputSchema,
    OAuth2ExchangePublicInput: OAuth2ExchangePublicInputSchema,
    OAuth2RefreshConfidentialInput: OAuth2RefreshConfidentialInputSchema,
    OAuth2RefreshPublicInput: OAuth2RefreshPublicInputSchema,
    OAuth2TokensDto: OAuth2TokensDtoSchema,
    OAuthClientWebhookOutputDto: OAuthClientWebhookOutputDtoSchema,
    OAuthClientWebhookOutputResponseDto: OAuthClientWebhookOutputResponseDtoSchema,
    OAuthClientWebhooksOutputResponseDto: OAuthClientWebhooksOutputResponseDtoSchema,
    OutputAddressLocation20240614: OutputAddressLocation20240614Schema,
    OutputIntegrationLocation20240614: OutputIntegrationLocation20240614Schema,
    OutputLinkLocation20240614: OutputLinkLocation20240614Schema,
    OutputOrganizersDefaultAppLocation20240614: OutputOrganizersDefaultAppLocation20240614Schema,
    OutputPhoneLocation20240614: OutputPhoneLocation20240614Schema,
    OutputUnknownLocation20240614: OutputUnknownLocation20240614Schema,
    PaginationMetaDto: PaginationMetaDtoSchema,
    PhoneFieldInput20240614: PhoneFieldInput20240614Schema,
    PhoneFieldOutput20240614: PhoneFieldOutput20240614Schema,
    PlatformOAuthClientDto: PlatformOAuthClientDtoSchema,
    Primary: PrimarySchema,
    RadioGroupFieldInput20240614: RadioGroupFieldInput20240614Schema,
    RadioGroupFieldOutput20240614: RadioGroupFieldOutput20240614Schema,
    RangeWindow20240614: RangeWindow20240614Schema,
    ReassignBookingOutput20240813: ReassignBookingOutput20240813Schema,
    ReassignToUserBookingInput20240813: ReassignToUserBookingInput20240813Schema,
    RecordingItem: RecordingItemSchema,
    Recurrence20240614: Recurrence20240614Schema,
    RecurringBookingOutput20240813: RecurringBookingOutput20240813Schema,
    RefreshApiKeyInput: RefreshApiKeyInputSchema,
    RefreshApiKeyOutput: RefreshApiKeyOutputSchema,
    RefreshTokenInput: RefreshTokenInputSchema,
    RemoveAttendeeOutput20240813: RemoveAttendeeOutput20240813Schema,
    RemovedAttendeeOutput20240813: RemovedAttendeeOutput20240813Schema,
    RequestEmailVerificationInput: RequestEmailVerificationInputSchema,
    RequestEmailVerificationOutput: RequestEmailVerificationOutputSchema,
    RequestPhoneVerificationInput: RequestPhoneVerificationInputSchema,
    RequestPhoneVerificationOutput: RequestPhoneVerificationOutputSchema,
    RescheduleBookingInput20240813: RescheduleBookingInput20240813Schema,
    RescheduleBookingOutput20240813: RescheduleBookingOutput20240813Schema,
    RescheduleReasonDefaultFieldInput20240614: RescheduleReasonDefaultFieldInput20240614Schema,
    RescheduleReasonDefaultFieldOutput20240614: RescheduleReasonDefaultFieldOutput20240614Schema,
    RescheduleSeatedBookingInput20240813: RescheduleSeatedBookingInput20240813Schema,
    ReserveSlotInput20240904: ReserveSlotInput20240904Schema,
    ReserveSlotOutputResponse20240904: ReserveSlotOutputResponse20240904Schema,
    ReserveSlotOutput20240904: ReserveSlotOutput20240904Schema,
    Routing: RoutingSchema,
    ScheduleAvailabilityInput20240611: ScheduleAvailabilityInput20240611Schema,
    ScheduleOutput20240611: ScheduleOutput20240611Schema,
    ScheduleOverrideInput20240611: ScheduleOverrideInput20240611Schema,
    SeatedAttendee: SeatedAttendeeSchema,
    Seats20240614: Seats20240614Schema,
    SelectFieldInput20240614: SelectFieldInput20240614Schema,
    SelectFieldOutput20240614: SelectFieldOutput20240614Schema,
    SelectedCalendarOutputDto: SelectedCalendarOutputDtoSchema,
    SelectedCalendarOutputResponseDto: SelectedCalendarOutputResponseDtoSchema,
    SelectedCalendarsInputDto: SelectedCalendarsInputDtoSchema,
    SetDefaultConferencingAppOutputResponseDto: SetDefaultConferencingAppOutputResponseDtoSchema,
    StripConnectOutputDto: StripConnectOutputDtoSchema,
    StripConnectOutputResponseDto: StripConnectOutputResponseDtoSchema,
    StripCredentialsCheckOutputResponseDto: StripCredentialsCheckOutputResponseDtoSchema,
    StripCredentialsSaveOutputResponseDto: StripCredentialsSaveOutputResponseDtoSchema,
    TeamEventTypeOutput20240614: TeamEventTypeOutput20240614Schema,
    TextAreaFieldInput20240614: TextAreaFieldInput20240614Schema,
    TextAreaFieldOutput20240614: TextAreaFieldOutput20240614Schema,
    TextFieldInput20240614: TextFieldInput20240614Schema,
    TextFieldOutput20240614: TextFieldOutput20240614Schema,
    TimeBasedPrivateLinkOutput: TimeBasedPrivateLinkOutputSchema,
    TitleDefaultFieldInput20240614: TitleDefaultFieldInput20240614Schema,
    TitleDefaultFieldOutput20240614: TitleDefaultFieldOutput20240614Schema,
    UnifiedCalendarEventOutput: UnifiedCalendarEventOutputSchema,
    UpdateBookingInputAttendeeAddressLocation20240813:
      UpdateBookingInputAttendeeAddressLocation20240813Schema,
    UpdateBookingInputAttendeeDefinedLocation20240813:
      UpdateBookingInputAttendeeDefinedLocation20240813Schema,
    UpdateBookingInputAttendeePhoneLocation20240813:
      UpdateBookingInputAttendeePhoneLocation20240813Schema,
    UpdateBookingInputIntegrationLocation20240813:
      UpdateBookingInputIntegrationLocation20240813Schema,
    UpdateBookingInputLinkLocation20240813: UpdateBookingInputLinkLocation20240813Schema,
    UpdateBookingInputPhoneLocation20240813: UpdateBookingInputPhoneLocation20240813Schema,
    UpdateBookingLocationInput20240813: UpdateBookingLocationInput20240813Schema,
    UpdateBookingLocationOutput20240813: UpdateBookingLocationOutput20240813Schema,
    UpdateCalendarEventAttendee: UpdateCalendarEventAttendeeSchema,
    UpdateEventTypeInput20240614: UpdateEventTypeInput20240614Schema,
    UpdateEventTypeOutput20240614: UpdateEventTypeOutput20240614Schema,
    UpdateInputAddressLocation20240813: UpdateInputAddressLocation20240813Schema,
    UpdateManagedUserInput: UpdateManagedUserInputSchema,
    UpdateMeOutput: UpdateMeOutputSchema,
    UpdateOAuthClientInput: UpdateOAuthClientInputSchema,
    UpdatePrivateLinkBody: UpdatePrivateLinkBodySchema,
    UpdatePrivateLinkOutput: UpdatePrivateLinkOutputSchema,
    UpdateScheduleInput20240611: UpdateScheduleInput20240611Schema,
    UpdateScheduleOutput20240611: UpdateScheduleOutput20240611Schema,
    UpdateUnifiedCalendarEventInput: UpdateUnifiedCalendarEventInputSchema,
    UpdateWebhookInputDto: UpdateWebhookInputDtoSchema,
    UrlFieldInput20240614: UrlFieldInput20240614Schema,
    UrlFieldOutput20240614: UrlFieldOutput20240614Schema,
    UsageBasedPrivateLinkOutput: UsageBasedPrivateLinkOutputSchema,
    UserVerifiedEmailOutput: UserVerifiedEmailOutputSchema,
    UserVerifiedEmailOutputData: UserVerifiedEmailOutputDataSchema,
    UserVerifiedEmailsOutput: UserVerifiedEmailsOutputSchema,
    UserVerifiedPhoneOutput: UserVerifiedPhoneOutputSchema,
    UserVerifiedPhoneOutputData: UserVerifiedPhoneOutputDataSchema,
    UserVerifiedPhonesOutput: UserVerifiedPhonesOutputSchema,
    UserWebhookOutputDto: UserWebhookOutputDtoSchema,
    UserWebhookOutputResponseDto: UserWebhookOutputResponseDtoSchema,
    UserWebhooksOutputResponseDto: UserWebhooksOutputResponseDtoSchema,
    VerifyEmailInput: VerifyEmailInputSchema,
    VerifyPhoneInput: VerifyPhoneInputSchema,
    CalendarEventOwner: CalendarEventOwnerSchema,
  })
  .post('/v2/api-keys/refresh', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.ApiKeysController_refreshHeaders,
    body: 'RefreshApiKeyInput',
    response: { 200: 'RefreshApiKeyOutput' },
    detail: {
      tags: ['Api Keys'],
      summary: 'Refresh API Key',
      description:
        'Generate a new API key and delete the current one. Provide API key to refresh as a Bearer token in the Authorization header (e.g. "Authorization: Bearer <apiKey>").',
      operationId: 'ApiKeysController_refresh',
    },
  })
  .get('/v2/bookings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.BookingsController_2024_08_13_getBookingsQuery,
    headers: V2Model.BookingsController_2024_08_13_getBookingsHeaders,
    response: { 200: 'GetBookingsOutput20240813' },
    detail: {
      tags: ['Bookings'],
      summary: 'Get all bookings',
      description:
        '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
      operationId: 'BookingsController_2024_08_13_getBookings',
    },
  })
  .post('/v2/bookings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.BookingsController_2024_08_13_createBookingHeaders,
    body: V2Model.BookingsController_2024_08_13_createBookingBody,
    response: { 201: 'CreateBookingOutput20240813' },
    detail: {
      tags: ['Bookings'],
      summary: 'Create a booking',
      description:
        "\n      POST /v2/bookings is used to create regular bookings, recurring bookings and instant bookings. The request bodies for all 3 are almost the same except:\n      If eventTypeId in the request body is id of a regular event, then regular booking is created.\n\n      If it is an id of a recurring event type, then recurring booking is created.\n\n      Meaning that the request bodies are equal but the outcome depends on what kind of event type it is with the goal of making it as seamless for developers as possible.\n\n      The start needs to be in UTC aka if the timezone is GMT+2 in Rome and meeting should start at 11, then UTC time should have hours 09:00 aka without time zone.\n\n      Finally, there are 2 ways to book an event type belonging to an individual user:\n      1. Provide `eventTypeId` in the request body.\n      2. Provide `eventTypeSlug` and `username` and optionally `organizationSlug` if the user with the username is within an organization.\n\n      And 2 ways to book and event type belonging to a team:\n      1. Provide `eventTypeId` in the request body.\n      2. Provide `eventTypeSlug` and `teamSlug` and optionally `organizationSlug` if the team with the teamSlug is within an organization.\n\n      If you are creating a seated booking for an event type with 'show attendees' disabled, then to retrieve attendees in the response either set 'show attendees' to true on event type level or\n      you have to provide an authentication method of event type owner, host, team admin or owner or org admin or owner.\n\n      For event types that have SMS reminders enabled, you need to pass the attendee's phone number in the request body via `attendee.phoneNumber` (e.g., \"+19876543210\" in international format). This is an optional field, but becomes required when SMS reminders are enabled for the event type. For the complete attendee object structure, see the attendee schema in the `/docs` Swagger endpoint.\n\n      <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ",
      operationId: 'BookingsController_2024_08_13_createBooking',
    },
  })
  .get('/v2/bookings/by-seat/:seatUid', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.BookingsController_2024_08_13_getBookingBySeatUidParams,
    headers: V2Model.BookingsController_2024_08_13_getBookingBySeatUidHeaders,
    response: { 200: 'GetBookingOutput20240813' },
    detail: {
      tags: ['Bookings'],
      summary: 'Get a booking by seat UID',
      description:
        "Get a seated booking by its seat reference UID. This is useful when you have a seatUid from a seated booking and want to retrieve the full booking details.\n\n      If you are fetching a seated booking for an event type with 'show attendees' disabled, then to retrieve attendees in the response either set 'show attendees' to true on event type level or\n      you have to provide an authentication method of event type owner, host, team admin or owner or org admin or owner.\n\n      <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ",
      operationId: 'BookingsController_2024_08_13_getBookingBySeatUid',
    },
  })
  .get('/v2/bookings/:bookingUid', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.BookingsController_2024_08_13_getBookingParams,
    headers: V2Model.BookingsController_2024_08_13_getBookingHeaders,
    response: { 200: 'GetBookingOutput20240813' },
    detail: {
      tags: ['Bookings'],
      summary: 'Get a booking',
      description:
        "`:bookingUid` can be\n\n      1. uid of a normal booking\n\n      2. uid of one of the recurring booking recurrences\n\n      3. uid of recurring booking which will return an array of all recurring booking recurrences (stored as recurringBookingUid on one of the individual recurrences).\n\n      If you are fetching a seated booking for an event type with 'show attendees' disabled, then to retrieve attendees in the response either set 'show attendees' to true on event type level or\n      you have to provide an authentication method of event type owner, host, team admin or owner or org admin or owner.\n\n      <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ",
      operationId: 'BookingsController_2024_08_13_getBooking',
    },
  })
  .get('/v2/bookings/:bookingUid/recordings', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.BookingsController_2024_08_13_getBookingRecordingsParams,
    headers: V2Model.BookingsController_2024_08_13_getBookingRecordingsHeaders,
    response: { 200: 'GetBookingRecordingsOutput' },
    detail: {
      tags: ['Bookings'],
      summary: 'Get all the recordings for the booking',
      description:
        'Fetches all the recordings for the booking `:bookingUid`. Requires authentication and proper authorization. Access is granted if you are the booking organizer, team admin or org admin/owner.\n\n    <Note>cal-api-version: `2024-08-13` is required in the request header.</Note>\n    ',
      operationId: 'BookingsController_2024_08_13_getBookingRecordings',
    },
  })
  .get('/v2/bookings/:bookingUid/transcripts', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.BookingsController_2024_08_13_getBookingTranscriptsParams,
    headers: V2Model.BookingsController_2024_08_13_getBookingTranscriptsHeaders,
    response: { 200: 'GetBookingTranscriptsOutput' },
    detail: {
      tags: ['Bookings'],
      summary: 'Get Cal Video real time transcript download links for the booking',
      description:
        'Fetches all the transcript download links for the booking `:bookingUid`\n\n    <Note>\n    Transcripts are generated when clicking "Transcribe" during a Cal Video meeting. Download links are valid for 1 hour only - make a new request to generate fresh links after expiration.\n\n    Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.\n    </Note>\n    ',
      operationId: 'BookingsController_2024_08_13_getBookingTranscripts',
    },
  })
  .post('/v2/bookings/:bookingUid/reschedule', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.BookingsController_2024_08_13_rescheduleBookingParams,
    headers: V2Model.BookingsController_2024_08_13_rescheduleBookingHeaders,
    body: V2Model.BookingsController_2024_08_13_rescheduleBookingBody,
    response: { 201: 'RescheduleBookingOutput20240813' },
    detail: {
      tags: ['Bookings'],
      summary: 'Reschedule a booking',
      description:
        'Reschedule a booking or seated booking\n\n    <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    ',
      operationId: 'BookingsController_2024_08_13_rescheduleBooking',
    },
  })
  .post('/v2/bookings/:bookingUid/cancel', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.BookingsController_2024_08_13_cancelBookingParams,
    headers: V2Model.BookingsController_2024_08_13_cancelBookingHeaders,
    body: V2Model.BookingsController_2024_08_13_cancelBookingBody,
    response: { 200: 'CancelBookingOutput20240813' },
    detail: {
      tags: ['Bookings'],
      summary: 'Cancel a booking',
      description:
        ':bookingUid can be :bookingUid of an usual booking, individual recurrence or recurring booking to cancel all recurrences.\n\n    \nCancelling normal bookings:\n    If the booking is not seated and not recurring, simply pass :bookingUid in the request URL `/bookings/:bookingUid/cancel` and optionally cancellationReason in the request body `{"cancellationReason": "Will travel"}`.\n\n    \nCancelling seated bookings:\n    It is possible to cancel specific seat within a booking as an attendee or all of the seats as the host.\n    \n1. As an attendee - provide :bookingUid in the request URL `/bookings/:bookingUid/cancel` and seatUid in the request body `{"seatUid": "123-123-123"}` . This will remove this particular attendance from the booking.\n    \n2. As the host or org admin of host - host can cancel booking for all attendees aka for every seat, this also applies to org admins. Provide :bookingUid in the request URL `/bookings/:bookingUid/cancel` and cancellationReason in the request body `{"cancellationReason": "Will travel"}` and `Authorization: Bearer token` request header where token is event type owner (host) credential. This will cancel the booking for all attendees.\n\n    \nCancelling recurring seated bookings:\n    For recurring seated bookings it is not possible to cancel all of them with 1 call\n    like with non-seated recurring bookings by providing recurring bookind uid - you have to cancel each recurrence booking by its bookingUid + seatUid.\n\n    If you are cancelling a seated booking for an event type with \'show attendees\' disabled, then to retrieve attendees in the response either set \'show attendees\' to true on event type level or\n    you have to provide an authentication method of event type owner, host, team admin or owner or org admin or owner.\n\n    <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    ',
      operationId: 'BookingsController_2024_08_13_cancelBooking',
    },
  })
  .post('/v2/bookings/:bookingUid/mark-absent', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.BookingsController_2024_08_13_markNoShowParams,
    headers: V2Model.BookingsController_2024_08_13_markNoShowHeaders,
    body: 'MarkAbsentBookingInput20240813',
    response: { 200: 'MarkAbsentBookingOutput20240813' },
    detail: {
      tags: ['Bookings'],
      summary: 'Mark a booking absence',
      description:
        'The provided authorization header refers to the owner of the booking.\n\n    <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    ',
      operationId: 'BookingsController_2024_08_13_markNoShow',
    },
  })
  .post('/v2/bookings/:bookingUid/reassign', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.BookingsController_2024_08_13_reassignBookingParams,
    headers: V2Model.BookingsController_2024_08_13_reassignBookingHeaders,
    response: { 200: 'ReassignBookingOutput20240813' },
    detail: {
      tags: ['Bookings'],
      summary: 'Reassign a booking to auto-selected host',
      description:
        'Currently only supports reassigning host for round robin bookings. The provided authorization header refers to the owner of the booking.\n\n       <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ',
      operationId: 'BookingsController_2024_08_13_reassignBooking',
    },
  })
  .post('/v2/bookings/:bookingUid/reassign/:userId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.BookingsController_2024_08_13_reassignBookingToUserParams,
    headers: V2Model.BookingsController_2024_08_13_reassignBookingToUserHeaders,
    body: 'ReassignToUserBookingInput20240813',
    response: { 200: 'ReassignBookingOutput20240813' },
    detail: {
      tags: ['Bookings'],
      summary: 'Reassign a booking to a specific host',
      description:
        'Currently only supports reassigning host for round robin bookings. The provided authorization header refers to the owner of the booking.\n\n      <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ',
      operationId: 'BookingsController_2024_08_13_reassignBookingToUser',
    },
  })
  .post('/v2/bookings/:bookingUid/confirm', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.BookingsController_2024_08_13_confirmBookingParams,
    headers: V2Model.BookingsController_2024_08_13_confirmBookingHeaders,
    response: { 200: 'GetBookingOutput20240813' },
    detail: {
      tags: ['Bookings'],
      summary: 'Confirm a booking',
      description:
        'The provided authorization header refers to the owner of the booking.\n\n    <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    ',
      operationId: 'BookingsController_2024_08_13_confirmBooking',
    },
  })
  .post('/v2/bookings/:bookingUid/decline', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.BookingsController_2024_08_13_declineBookingParams,
    headers: V2Model.BookingsController_2024_08_13_declineBookingHeaders,
    body: 'DeclineBookingInput20240813',
    response: { 200: 'GetBookingOutput20240813' },
    detail: {
      tags: ['Bookings'],
      summary: 'Decline a booking',
      description:
        'The provided authorization header refers to the owner of the booking.\n\n    <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    ',
      operationId: 'BookingsController_2024_08_13_declineBooking',
    },
  })
  .get('/v2/bookings/:bookingUid/calendar-links', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.BookingsController_2024_08_13_getCalendarLinksParams,
    headers: V2Model.BookingsController_2024_08_13_getCalendarLinksHeaders,
    response: { 200: 'CalendarLinksOutput20240813' },
    detail: {
      tags: ['Bookings'],
      summary: "Get 'Add to Calendar' links for a booking",
      description:
        'Retrieve calendar links for a booking that can be used to add the event to various calendar services. Returns links for Google Calendar, Microsoft Office, Microsoft Outlook, and a downloadable ICS file.\n\n      <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ',
      operationId: 'BookingsController_2024_08_13_getCalendarLinks',
    },
  })
  .get('/v2/bookings/:bookingUid/references', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.BookingsController_2024_08_13_getBookingReferencesParams,
    query: V2Model.BookingsController_2024_08_13_getBookingReferencesQuery,
    headers: V2Model.BookingsController_2024_08_13_getBookingReferencesHeaders,
    response: { 200: 'BookingReferencesOutput20240813' },
    detail: {
      tags: ['Bookings'],
      summary: 'Get booking references',
      description:
        '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
      operationId: 'BookingsController_2024_08_13_getBookingReferences',
    },
  })
  .get('/v2/bookings/:bookingUid/conferencing-sessions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.BookingsController_2024_08_13_getVideoSessionsParams,
    headers: V2Model.BookingsController_2024_08_13_getVideoSessionsHeaders,
    response: { 200: 'GetBookingVideoSessionsOutput' },
    detail: {
      tags: ['Bookings'],
      summary: 'Get Video Meeting Sessions. Only supported for Cal Video',
      description:
        'Requires authentication and proper authorization. Access is granted if you are the booking organizer, team admin or org admin/owner.\n\n    <Note>cal-api-version: `2024-08-13` is required in the request header.</Note>',
      operationId: 'BookingsController_2024_08_13_getVideoSessions',
    },
  })
  .patch('/v2/bookings/:bookingUid/location', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.BookingLocationController_2024_08_13_updateBookingLocationParams,
    headers: V2Model.BookingLocationController_2024_08_13_updateBookingLocationHeaders,
    body: 'UpdateBookingLocationInput20240813',
    response: { 200: 'UpdateBookingLocationOutput20240813' },
    detail: {
      tags: ['Bookings'],
      summary: 'Update booking location for an existing booking',
      description:
        'Updates the location for an existing booking.\n\n**Integration Fallback Behavior:**\n- **Google Meet**: Requires Google Calendar to be connected. If the booking has no Google Calendar event, it will automatically fall back to Cal Video.\n- **MS Teams**: If Office 365 Calendar is connected, generates the meeting link via calendar. Otherwise, uses the MS Teams video integration directly.\n\n<Note>The cal-api-version header is required for this endpoint. Without it, the request will fail with a 404 error.</Note>',
      operationId: 'BookingLocationController_2024_08_13_updateBookingLocation',
    },
  })
  .get('/v2/bookings/:bookingUid/attendees', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.BookingAttendeesController_2024_08_13_getBookingAttendeesParams,
    headers: V2Model.BookingAttendeesController_2024_08_13_getBookingAttendeesHeaders,
    response: { 200: 'GetBookingAttendeesOutput20240813' },
    detail: {
      tags: ['Bookings / Attendees'],
      summary: 'Get all attendees for a booking',
      description:
        'Retrieve all attendees for a specific booking by its UID.\n    \n    <Note>The cal-api-version header is required for this endpoint. Without it, the request will fail with a 404 error.</Note>\n    ',
      operationId: 'BookingAttendeesController_2024_08_13_getBookingAttendees',
    },
  })
  .post('/v2/bookings/:bookingUid/attendees', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.BookingAttendeesController_2024_08_13_addAttendeeParams,
    headers: V2Model.BookingAttendeesController_2024_08_13_addAttendeeHeaders,
    body: 'AddAttendeeInput20240813',
    response: { 201: 'AddAttendeeOutput20240813' },
    detail: {
      tags: ['Bookings / Attendees'],
      summary: 'Add an attendee to a booking',
      description:
        "Add a new attendee to an existing booking by its UID.\n\n      **Side effects:**\n      - The booking's attendee list is updated in the database\n      - The calendar event is updated on connected calendars (Google Calendar, Outlook, etc.) to include the new attendee\n      - An email notification is sent to the new attendee with the booking details\n\n      **Permissions:**\n      - The authenticated user must be either the booking organizer, an existing attendee, or have the `booking.update` permission for the team\n\n      <Note>The cal-api-version header is required for this endpoint. Without it, the request will fail with a 404 error.</Note>\n      ",
      operationId: 'BookingAttendeesController_2024_08_13_addAttendee',
    },
  })
  .get('/v2/bookings/:bookingUid/attendees/:attendeeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.BookingAttendeesController_2024_08_13_getBookingAttendeeParams,
    headers: V2Model.BookingAttendeesController_2024_08_13_getBookingAttendeeHeaders,
    response: { 200: 'GetBookingAttendeeOutput20240813' },
    detail: {
      tags: ['Bookings / Attendees'],
      summary: 'Get a specific attendee for a booking',
      description:
        'Retrieve a specific attendee by their ID for a booking identified by its UID.\n        \n      <Note>The cal-api-version header is required for this endpoint. Without it, the request will fail with a 404 error.</Note>\n      ',
      operationId: 'BookingAttendeesController_2024_08_13_getBookingAttendee',
    },
  })
  .delete('/v2/bookings/:bookingUid/attendees/:attendeeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.BookingAttendeesController_2024_08_13_removeAttendeeParams,
    headers: V2Model.BookingAttendeesController_2024_08_13_removeAttendeeHeaders,
    response: { 200: 'RemoveAttendeeOutput20240813' },
    detail: {
      tags: ['Bookings / Attendees'],
      summary: 'Remove an attendee from a booking',
      description:
        'Remove an attendee from an existing booking by their attendee ID. The primary attendee (first attendee) cannot be removed — to remove them, cancel the booking instead. The removed attendee will receive a cancellation email notification.\n\n    <Note>The cal-api-version header is required for this endpoint. Without it, the request will fail with a 404 error.</Note>\n    ',
      operationId: 'BookingAttendeesController_2024_08_13_removeAttendee',
    },
  })
  .post('/v2/bookings/:bookingUid/guests', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.BookingGuestsController_2024_08_13_addGuestsParams,
    headers: V2Model.BookingGuestsController_2024_08_13_addGuestsHeaders,
    body: 'AddGuestsInput20240813',
    response: { 200: 'AddGuestsOutput20240813' },
    detail: {
      tags: ['Bookings / Guests'],
      summary: 'Add guests to an existing booking',
      description:
        'Add one or more guests to an existing booking. Maximum 10 guests per request, with a limit of 30 total guests per booking.\n    \n    **Rate Limiting:**\n    This endpoint is rate limited to 5 requests per minute to prevent abuse.\n    \n    **Email Notifications:**\n    When guests are added, the following notifications are sent (unless disabled by event type settings):\n    \n    - **Organizer & Team Members:** Receive an "Add Guests" notification email informing them that new guests have been added to the booking.\n    \n    - **New Guests:** Receive a "Scheduled Event" email with full booking details and calendar invite. If they have a phone number, they also receive an SMS notification.\n    \n    - **Existing Guests:** Receive an "Add Guests" notification email informing them that additional guests have been added to the booking.\n    \n    <Note>The cal-api-version header is required for this endpoint. Without it, the request will fail with a 404 error.</Note>\n    ',
      operationId: 'BookingGuestsController_2024_08_13_addGuests',
    },
  })
  .get('/v2/calendars/connections', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.CalUnifiedCalendarsController_listConnectionsHeaders,
    response: { 200: 'ListConnectionsOutput' },
    detail: {
      tags: ['Cal Unified Calendars'],
      summary: 'List calendar connections',
      description:
        'Returns all calendar connections for the authenticated user (Google, Office 365, Apple). Use connectionId in connection-scoped endpoints. Note: Event CRUD (list/create/get/update/delete events) is currently only supported for Google Calendar connections; other types will return 400.',
      operationId: 'CalUnifiedCalendarsController_listConnections',
    },
  })
  .get('/v2/calendars/connections/:connectionId/events', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.CalUnifiedCalendarsController_listConnectionEventsParams,
    query: V2Model.CalUnifiedCalendarsController_listConnectionEventsQuery,
    headers: V2Model.CalUnifiedCalendarsController_listConnectionEventsHeaders,
    response: { 200: 'ListUnifiedCalendarEventsOutput' },
    detail: {
      tags: ['Cal Unified Calendars'],
      summary: 'List events for a connection',
      description:
        'List events in a date range for a specific calendar connection. Only supported for Google Calendar connections; other connection types return 400.',
      operationId: 'CalUnifiedCalendarsController_listConnectionEvents',
    },
  })
  .post(
    '/v2/calendars/connections/:connectionId/events',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.CalUnifiedCalendarsController_createConnectionEventParams,
      query: V2Model.CalUnifiedCalendarsController_createConnectionEventQuery,
      headers: V2Model.CalUnifiedCalendarsController_createConnectionEventHeaders,
      body: 'CreateUnifiedCalendarEventInput',
      response: { 201: 'GetUnifiedCalendarEventOutput' },
      detail: {
        tags: ['Cal Unified Calendars'],
        summary: 'Create event on a connection',
        description:
          'Create a new event on the specified calendar connection. Only supported for Google Calendar connections; other connection types return 400.',
        operationId: 'CalUnifiedCalendarsController_createConnectionEvent',
      },
    },
  )
  .get(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.CalUnifiedCalendarsController_getConnectionEventParams,
      query: V2Model.CalUnifiedCalendarsController_getConnectionEventQuery,
      headers: V2Model.CalUnifiedCalendarsController_getConnectionEventHeaders,
      response: { 200: 'GetUnifiedCalendarEventOutput' },
      detail: {
        tags: ['Cal Unified Calendars'],
        summary: 'Get event for a connection',
        description:
          'Get a single event by ID for the specified calendar connection. Only supported for Google Calendar connections; other connection types return 400.',
        operationId: 'CalUnifiedCalendarsController_getConnectionEvent',
      },
    },
  )
  .delete(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.CalUnifiedCalendarsController_deleteConnectionEventParams,
      query: V2Model.CalUnifiedCalendarsController_deleteConnectionEventQuery,
      headers: V2Model.CalUnifiedCalendarsController_deleteConnectionEventHeaders,
      response: { 204: t.Void() },
      detail: {
        tags: ['Cal Unified Calendars'],
        summary: 'Delete event for a connection',
        description:
          'Delete/cancel an event on the specified calendar connection. Only supported for Google Calendar connections; other connection types return 400.',
        operationId: 'CalUnifiedCalendarsController_deleteConnectionEvent',
      },
    },
  )
  .patch(
    '/v2/calendars/connections/:connectionId/events/:eventId',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V2Model.CalUnifiedCalendarsController_updateConnectionEventParams,
      query: V2Model.CalUnifiedCalendarsController_updateConnectionEventQuery,
      headers: V2Model.CalUnifiedCalendarsController_updateConnectionEventHeaders,
      body: 'UpdateUnifiedCalendarEventInput',
      response: { 200: 'GetUnifiedCalendarEventOutput' },
      detail: {
        tags: ['Cal Unified Calendars'],
        summary: 'Update event for a connection',
        description:
          'Update an event on the specified calendar connection. Only supported for Google Calendar connections; other connection types return 400.',
        operationId: 'CalUnifiedCalendarsController_updateConnectionEvent',
      },
    },
  )
  .get('/v2/calendars/connections/:connectionId/freebusy', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.CalUnifiedCalendarsController_getConnectionFreeBusyParams,
    query: V2Model.CalUnifiedCalendarsController_getConnectionFreeBusyQuery,
    headers: V2Model.CalUnifiedCalendarsController_getConnectionFreeBusyHeaders,
    response: { 200: 'GetBusyTimesOutput' },
    detail: {
      tags: ['Cal Unified Calendars'],
      summary: 'Get free/busy for a connection',
      description: 'Get busy time slots for the specified calendar connection.',
      operationId: 'CalUnifiedCalendarsController_getConnectionFreeBusy',
    },
  })
  .get('/v2/calendars/:calendar/events/:eventUid', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.CalUnifiedCalendarsController_getCalendarEventDetailsParams,
    headers: V2Model.CalUnifiedCalendarsController_getCalendarEventDetailsHeaders,
    response: { 200: 'GetUnifiedCalendarEventOutput' },
    detail: {
      tags: ['Cal Unified Calendars'],
      summary: 'Get meeting details from calendar',
      description:
        'Returns detailed information about a meeting including attendance metrics. The singular /event/ path is deprecated — use /events/ (plural) instead. For connection-scoped access use GET /connections/{connectionId}/events/{eventId}.',
      operationId: 'CalUnifiedCalendarsController_getCalendarEventDetails',
    },
  })
  .delete('/v2/calendars/:calendar/events/:eventUid', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.CalUnifiedCalendarsController_deleteCalendarEventParams,
    headers: V2Model.CalUnifiedCalendarsController_deleteCalendarEventHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['Cal Unified Calendars'],
      summary: 'Delete a calendar event',
      description:
        "Delete/cancel an event on the authenticated user's calendar. Currently only Google Calendar is supported.",
      operationId: 'CalUnifiedCalendarsController_deleteCalendarEvent',
    },
  })
  .patch('/v2/calendars/:calendar/events/:eventUid', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.CalUnifiedCalendarsController_updateCalendarEventParams,
    headers: V2Model.CalUnifiedCalendarsController_updateCalendarEventHeaders,
    body: 'UpdateUnifiedCalendarEventInput',
    response: { 200: 'GetUnifiedCalendarEventOutput' },
    detail: {
      tags: ['Cal Unified Calendars'],
      summary: 'Update meeting details in calendar',
      description:
        'Updates event information in the specified calendar provider. The singular /event/ path is deprecated — use /events/ (plural) instead. For connection-scoped access use PATCH /connections/{connectionId}/events/{eventId}.',
      operationId: 'CalUnifiedCalendarsController_updateCalendarEvent',
    },
  })
  .get('/v2/calendars/:calendar/event/:eventUid', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.CalUnifiedCalendarsController_getCalendarEventDetailsParams,
    headers: V2Model.CalUnifiedCalendarsController_getCalendarEventDetailsHeaders,
    response: { 200: 'GetUnifiedCalendarEventOutput' },
    detail: {
      tags: ['Cal Unified Calendars'],
      summary: 'Get meeting details from calendar',
      description:
        'Returns detailed information about a meeting including attendance metrics. The singular /event/ path is deprecated — use /events/ (plural) instead. For connection-scoped access use GET /connections/{connectionId}/events/{eventId}.',
      operationId: 'CalUnifiedCalendarsController_getCalendarEventDetails',
    },
  })
  .patch('/v2/calendars/:calendar/event/:eventUid', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.CalUnifiedCalendarsController_updateCalendarEventParams,
    headers: V2Model.CalUnifiedCalendarsController_updateCalendarEventHeaders,
    body: 'UpdateUnifiedCalendarEventInput',
    response: { 200: 'GetUnifiedCalendarEventOutput' },
    detail: {
      tags: ['Cal Unified Calendars'],
      summary: 'Update meeting details in calendar',
      description:
        'Updates event information in the specified calendar provider. The singular /event/ path is deprecated — use /events/ (plural) instead. For connection-scoped access use PATCH /connections/{connectionId}/events/{eventId}.',
      operationId: 'CalUnifiedCalendarsController_updateCalendarEvent',
    },
  })
  .get('/v2/calendars/:calendar/events', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.CalUnifiedCalendarsController_listCalendarEventsParams,
    query: V2Model.CalUnifiedCalendarsController_listCalendarEventsQuery,
    headers: V2Model.CalUnifiedCalendarsController_listCalendarEventsHeaders,
    response: { 200: 'ListUnifiedCalendarEventsOutput' },
    detail: {
      tags: ['Cal Unified Calendars'],
      summary: 'List calendar events',
      description:
        "List events in a date range for the authenticated user's calendar. Currently only Google Calendar is supported.",
      operationId: 'CalUnifiedCalendarsController_listCalendarEvents',
    },
  })
  .post('/v2/calendars/:calendar/events', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.CalUnifiedCalendarsController_createCalendarEventParams,
    headers: V2Model.CalUnifiedCalendarsController_createCalendarEventHeaders,
    body: 'CreateUnifiedCalendarEventInput',
    response: { 201: 'GetUnifiedCalendarEventOutput' },
    detail: {
      tags: ['Cal Unified Calendars'],
      summary: 'Create a calendar event',
      description:
        "Create a new event on the authenticated user's calendar. Currently only Google Calendar is supported.",
      operationId: 'CalUnifiedCalendarsController_createCalendarEvent',
    },
  })
  .get('/v2/calendars/:calendar/freebusy', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.CalUnifiedCalendarsController_getFreeBusyParams,
    query: V2Model.CalUnifiedCalendarsController_getFreeBusyQuery,
    headers: V2Model.CalUnifiedCalendarsController_getFreeBusyHeaders,
    response: { 200: 'GetBusyTimesOutput' },
    detail: {
      tags: ['Cal Unified Calendars'],
      summary: 'Get free/busy times',
      description:
        "Get busy time slots for the authenticated user's selected calendars in the given date range. Currently only Google Calendar is supported.",
      operationId: 'CalUnifiedCalendarsController_getFreeBusy',
    },
  })
  .post('/v2/calendars/ics-feed/save', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.CalendarsController_createIcsFeedHeaders,
    body: 'CreateIcsFeedInputDto',
    response: { 201: 'CreateIcsFeedOutputResponseDto' },
    detail: {
      tags: ['Calendars'],
      summary: 'Save an ICS feed',
      operationId: 'CalendarsController_createIcsFeed',
    },
  })
  .get('/v2/calendars/ics-feed/check', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.CalendarsController_checkIcsFeedHeaders,
    response: { 200: V2Model.CalendarsController_checkIcsFeedResponse200 },
    detail: {
      tags: ['Calendars'],
      summary: 'Check an ICS feed',
      operationId: 'CalendarsController_checkIcsFeed',
    },
  })
  .get('/v2/calendars/busy-times', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.CalendarsController_getBusyTimesQuery,
    headers: V2Model.CalendarsController_getBusyTimesHeaders,
    response: { 200: 'GetBusyTimesOutput' },
    detail: {
      tags: ['Calendars'],
      summary: 'Get busy times',
      description:
        'Get busy times from a calendar. Example request URL is `https://api.cal.com/v2/calendars/busy-times?timeZone=Europe%2FMadrid&dateFrom=2024-12-18&dateTo=2024-12-18&calendarsToLoad[0][credentialId]=135&calendarsToLoad[0][externalId]=skrauciz%40gmail.com`. Note: loggedInUsersTz is deprecated, use timeZone instead.',
      operationId: 'CalendarsController_getBusyTimes',
    },
  })
  .get('/v2/calendars', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.CalendarsController_getCalendarsHeaders,
    response: { 200: 'ConnectedCalendarsOutput' },
    detail: {
      tags: ['Calendars'],
      summary: 'Get all calendars',
      operationId: 'CalendarsController_getCalendars',
    },
  })
  .get('/v2/calendars/:calendar/connect', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.CalendarsController_redirectParams,
    query: V2Model.CalendarsController_redirectQuery,
    headers: V2Model.CalendarsController_redirectHeaders,
    response: { 200: V2Model.CalendarsController_redirectResponse200 },
    detail: {
      tags: ['Calendars'],
      summary: 'Get OAuth connect URL',
      operationId: 'CalendarsController_redirect',
    },
  })
  .get('/v2/calendars/:calendar/save', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.CalendarsController_saveParams,
    query: V2Model.CalendarsController_saveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Calendars'],
      summary: 'Save Google or Outlook calendar credentials',
      operationId: 'CalendarsController_save',
    },
  })
  .post('/v2/calendars/:calendar/credentials', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.CalendarsController_syncCredentialsParams,
    headers: V2Model.CalendarsController_syncCredentialsHeaders,
    body: 'CreateCalendarCredentialsInput',
    response: { 201: t.Void() },
    detail: {
      tags: ['Calendars'],
      summary: 'Save Apple calendar credentials',
      operationId: 'CalendarsController_syncCredentials',
    },
  })
  .get('/v2/calendars/:calendar/check', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.CalendarsController_checkParams,
    headers: V2Model.CalendarsController_checkHeaders,
    response: { 200: V2Model.CalendarsController_checkResponse200 },
    detail: {
      tags: ['Calendars'],
      summary: 'Check a calendar connection',
      operationId: 'CalendarsController_check',
    },
  })
  .post('/v2/calendars/:calendar/disconnect', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.CalendarsController_deleteCalendarCredentialsParams,
    headers: V2Model.CalendarsController_deleteCalendarCredentialsHeaders,
    body: 'DeleteCalendarCredentialsInputBodyDto',
    response: { 200: 'DeletedCalendarCredentialsOutputResponseDto' },
    detail: {
      tags: ['Calendars'],
      summary: 'Disconnect a calendar',
      operationId: 'CalendarsController_deleteCalendarCredentials',
    },
  })
  .post('/v2/conferencing/:app/connect', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.ConferencingController_connectParams,
    headers: V2Model.ConferencingController_connectHeaders,
    response: { 200: 'ConferencingAppOutputResponseDto' },
    detail: {
      tags: ['Conferencing'],
      summary: 'Connect your conferencing application',
      operationId: 'ConferencingController_connect',
    },
  })
  .get('/v2/conferencing/:app/oauth/auth-url', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.ConferencingController_redirectParams,
    query: V2Model.ConferencingController_redirectQuery,
    headers: V2Model.ConferencingController_redirectHeaders,
    response: { 200: 'GetConferencingAppsOauthUrlResponseDto' },
    detail: {
      tags: ['Conferencing'],
      summary: 'Get OAuth conferencing app auth URL',
      operationId: 'ConferencingController_redirect',
    },
  })
  .get('/v2/conferencing/:app/oauth/callback', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.ConferencingController_saveParams,
    query: V2Model.ConferencingController_saveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Conferencing'],
      summary: 'Conferencing app OAuth callback',
      operationId: 'ConferencingController_save',
    },
  })
  .get('/v2/conferencing', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.ConferencingController_listInstalledConferencingAppsHeaders,
    response: { 200: 'ConferencingAppsOutputResponseDto' },
    detail: {
      tags: ['Conferencing'],
      summary: 'List your conferencing applications',
      operationId: 'ConferencingController_listInstalledConferencingApps',
    },
  })
  .post('/v2/conferencing/:app/default', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.ConferencingController_defaultParams,
    headers: V2Model.ConferencingController_defaultHeaders,
    response: { 200: 'SetDefaultConferencingAppOutputResponseDto' },
    detail: {
      tags: ['Conferencing'],
      summary: 'Set your default conferencing application',
      operationId: 'ConferencingController_default',
    },
  })
  .get('/v2/conferencing/default', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.ConferencingController_getDefaultHeaders,
    response: { 200: 'GetDefaultConferencingAppOutputResponseDto' },
    detail: {
      tags: ['Conferencing'],
      summary: 'Get your default conferencing application',
      operationId: 'ConferencingController_getDefault',
    },
  })
  .delete('/v2/conferencing/:app/disconnect', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.ConferencingController_disconnectParams,
    headers: V2Model.ConferencingController_disconnectHeaders,
    response: { 200: 'DisconnectConferencingAppOutputResponseDto' },
    detail: {
      tags: ['Conferencing'],
      summary: 'Disconnect your conferencing application',
      operationId: 'ConferencingController_disconnect',
    },
  })
  .get('/v2/oauth-clients/:clientId/users', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.OAuthClientUsersController_getManagedUsersParams,
    query: V2Model.OAuthClientUsersController_getManagedUsersQuery,
    headers: V2Model.OAuthClientUsersController_getManagedUsersHeaders,
    response: { 200: 'GetManagedUsersOutput' },
    detail: {
      tags: ['Deprecated: Platform / Managed Users'],
      summary: 'Get all managed users',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      operationId: 'OAuthClientUsersController_getManagedUsers',
    },
  })
  .post('/v2/oauth-clients/:clientId/users', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.OAuthClientUsersController_createUserParams,
    headers: V2Model.OAuthClientUsersController_createUserHeaders,
    body: 'CreateManagedUserInput',
    response: { 201: 'CreateManagedUserOutput' },
    detail: {
      tags: ['Deprecated: Platform / Managed Users'],
      summary: 'Create a managed user',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      operationId: 'OAuthClientUsersController_createUser',
    },
  })
  .get('/v2/oauth-clients/:clientId/users/:userId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.OAuthClientUsersController_getUserByIdParams,
    headers: V2Model.OAuthClientUsersController_getUserByIdHeaders,
    response: { 200: 'GetManagedUserOutput' },
    detail: {
      tags: ['Deprecated: Platform / Managed Users'],
      summary: 'Get a managed user',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      operationId: 'OAuthClientUsersController_getUserById',
    },
  })
  .delete('/v2/oauth-clients/:clientId/users/:userId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.OAuthClientUsersController_deleteUserParams,
    headers: V2Model.OAuthClientUsersController_deleteUserHeaders,
    response: { 200: 'GetManagedUserOutput' },
    detail: {
      tags: ['Deprecated: Platform / Managed Users'],
      summary: 'Delete a managed user',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      operationId: 'OAuthClientUsersController_deleteUser',
    },
  })
  .patch('/v2/oauth-clients/:clientId/users/:userId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.OAuthClientUsersController_updateUserParams,
    headers: V2Model.OAuthClientUsersController_updateUserHeaders,
    body: 'UpdateManagedUserInput',
    response: { 200: 'GetManagedUserOutput' },
    detail: {
      tags: ['Deprecated: Platform / Managed Users'],
      summary: 'Update a managed user',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      operationId: 'OAuthClientUsersController_updateUser',
    },
  })
  .post('/v2/oauth-clients/:clientId/users/:userId/force-refresh', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.OAuthClientUsersController_forceRefreshParams,
    headers: V2Model.OAuthClientUsersController_forceRefreshHeaders,
    response: { 200: 'KeysResponseDto' },
    detail: {
      tags: ['Deprecated: Platform / Managed Users'],
      summary: 'Force refresh tokens',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning> If you have lost managed user access or refresh token, then you can get new ones by using OAuth credentials. Access token is valid for 60 minutes and refresh token for 1 year. Make sure to store them in your database, for example, in your User database model `calAccessToken` and `calRefreshToken` fields.\nResponse also contains `accessTokenExpiresAt` and `refreshTokenExpiresAt` fields, but if you decode the jwt token the payload will contain `clientId` (OAuth client ID), `ownerId` (user to whom token belongs ID), `iat` (issued at time) and `expiresAt` (when does the token expire) fields.',
      operationId: 'OAuthClientUsersController_forceRefresh',
    },
  })
  .post('/v2/oauth/:clientId/refresh', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.OAuthFlowController_refreshTokensParams,
    headers: V2Model.OAuthFlowController_refreshTokensHeaders,
    body: 'RefreshTokenInput',
    response: { 200: 'KeysResponseDto' },
    detail: {
      tags: ['Deprecated: Platform / Managed Users'],
      summary: 'Refresh managed user tokens',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning> If managed user access token is expired then get a new one using this endpoint - it will also refresh the refresh token, because we use\n    "refresh token rotation" mechanism. Access token is valid for 60 minutes and refresh token for 1 year. Make sure to store them in your database, for example, in your User database model `calAccessToken` and `calRefreshToken` fields.\nResponse also contains `accessTokenExpiresAt` and `refreshTokenExpiresAt` fields, but if you decode the jwt token the payload will contain `clientId` (OAuth client ID), `ownerId` (user to whom token belongs ID), `iat` (issued at time) and `expiresAt` (when does the token expire) fields.',
      operationId: 'OAuthFlowController_refreshTokens',
    },
  })
  .get('/v2/oauth-clients/:clientId/webhooks', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.OAuthClientWebhooksController_getOAuthClientWebhooksParams,
    query: V2Model.OAuthClientWebhooksController_getOAuthClientWebhooksQuery,
    headers: V2Model.OAuthClientWebhooksController_getOAuthClientWebhooksHeaders,
    response: { 200: 'OAuthClientWebhooksOutputResponseDto' },
    detail: {
      tags: ['Deprecated: Platform / Webhooks'],
      summary: 'Get all webhooks',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      operationId: 'OAuthClientWebhooksController_getOAuthClientWebhooks',
    },
  })
  .post('/v2/oauth-clients/:clientId/webhooks', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.OAuthClientWebhooksController_createOAuthClientWebhookParams,
    headers: V2Model.OAuthClientWebhooksController_createOAuthClientWebhookHeaders,
    body: 'CreateWebhookInputDto',
    response: { 201: 'OAuthClientWebhookOutputResponseDto' },
    detail: {
      tags: ['Deprecated: Platform / Webhooks'],
      summary: 'Create a webhook',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      operationId: 'OAuthClientWebhooksController_createOAuthClientWebhook',
    },
  })
  .delete('/v2/oauth-clients/:clientId/webhooks', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.OAuthClientWebhooksController_deleteAllOAuthClientWebhooksParams,
    headers: V2Model.OAuthClientWebhooksController_deleteAllOAuthClientWebhooksHeaders,
    response: { 200: 'DeleteManyWebhooksOutputResponseDto' },
    detail: {
      tags: ['Deprecated: Platform / Webhooks'],
      summary: 'Delete all webhooks',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      operationId: 'OAuthClientWebhooksController_deleteAllOAuthClientWebhooks',
    },
  })
  .get('/v2/oauth-clients/:clientId/webhooks/:webhookId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.OAuthClientWebhooksController_getOAuthClientWebhookParams,
    headers: V2Model.OAuthClientWebhooksController_getOAuthClientWebhookHeaders,
    response: { 200: 'OAuthClientWebhookOutputResponseDto' },
    detail: {
      tags: ['Deprecated: Platform / Webhooks'],
      summary: 'Get a webhook',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      operationId: 'OAuthClientWebhooksController_getOAuthClientWebhook',
    },
  })
  .delete('/v2/oauth-clients/:clientId/webhooks/:webhookId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.OAuthClientWebhooksController_deleteOAuthClientWebhookParams,
    headers: V2Model.OAuthClientWebhooksController_deleteOAuthClientWebhookHeaders,
    response: { 200: 'OAuthClientWebhookOutputResponseDto' },
    detail: {
      tags: ['Deprecated: Platform / Webhooks'],
      summary: 'Delete a webhook',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      operationId: 'OAuthClientWebhooksController_deleteOAuthClientWebhook',
    },
  })
  .patch('/v2/oauth-clients/:clientId/webhooks/:webhookId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.OAuthClientWebhooksController_updateOAuthClientWebhookParams,
    headers: V2Model.OAuthClientWebhooksController_updateOAuthClientWebhookHeaders,
    body: 'UpdateWebhookInputDto',
    response: { 200: 'OAuthClientWebhookOutputResponseDto' },
    detail: {
      tags: ['Deprecated: Platform / Webhooks'],
      summary: 'Update a webhook',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      operationId: 'OAuthClientWebhooksController_updateOAuthClientWebhook',
    },
  })
  .get('/v2/oauth-clients', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.OAuthClientsController_getOAuthClientsHeaders,
    response: { 200: 'GetOAuthClientsResponseDto' },
    detail: {
      tags: ['Deprecated: Platform OAuth Clients'],
      summary: 'Get all OAuth clients',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      operationId: 'OAuthClientsController_getOAuthClients',
    },
  })
  .post('/v2/oauth-clients', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.OAuthClientsController_createOAuthClientHeaders,
    body: 'CreateOAuthClientInput',
    response: { 201: 'CreateOAuthClientResponseDto' },
    detail: {
      tags: ['Deprecated: Platform OAuth Clients'],
      summary: 'Create an OAuth client',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      operationId: 'OAuthClientsController_createOAuthClient',
    },
  })
  .get('/v2/oauth-clients/:clientId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.OAuthClientsController_getOAuthClientByIdParams,
    headers: V2Model.OAuthClientsController_getOAuthClientByIdHeaders,
    response: { 200: 'GetOAuthClientResponseDto' },
    detail: {
      tags: ['Deprecated: Platform OAuth Clients'],
      summary: 'Get an OAuth client',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      operationId: 'OAuthClientsController_getOAuthClientById',
    },
  })
  .delete('/v2/oauth-clients/:clientId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.OAuthClientsController_deleteOAuthClientParams,
    headers: V2Model.OAuthClientsController_deleteOAuthClientHeaders,
    response: { 200: 'GetOAuthClientResponseDto' },
    detail: {
      tags: ['Deprecated: Platform OAuth Clients'],
      summary: 'Delete an OAuth client',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      operationId: 'OAuthClientsController_deleteOAuthClient',
    },
  })
  .patch('/v2/oauth-clients/:clientId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.OAuthClientsController_updateOAuthClientParams,
    headers: V2Model.OAuthClientsController_updateOAuthClientHeaders,
    body: 'UpdateOAuthClientInput',
    response: { 200: 'GetOAuthClientResponseDto' },
    detail: {
      tags: ['Deprecated: Platform OAuth Clients'],
      summary: 'Update an OAuth client',
      description:
        '<Warning>These endpoints are deprecated and will be removed in the future.</Warning>',
      operationId: 'OAuthClientsController_updateOAuthClient',
    },
  })
  .put('/v2/destination-calendars', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.DestinationCalendarsController_updateDestinationCalendarsHeaders,
    body: 'DestinationCalendarsInputBodyDto',
    response: { 200: 'DestinationCalendarsOutputResponseDto' },
    detail: {
      tags: ['Destination Calendars'],
      summary: 'Update destination calendars',
      operationId: 'DestinationCalendarsController_updateDestinationCalendars',
    },
  })
  .get('/v2/event-types', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.EventTypesController_2024_06_14_getEventTypesQuery,
    headers: V2Model.EventTypesController_2024_06_14_getEventTypesHeaders,
    response: { 200: 'GetEventTypesOutput20240614' },
    detail: {
      tags: ['Event Types'],
      summary: 'Get all event types',
      description:
        'Hidden event types are returned only if authentication is provided and it belongs to the event type owner.\n      \n      Use the optional `sortCreatedAt` query parameter to order results by creation date (by ID). Accepts "asc" (oldest first) or "desc" (newest first). When not provided, no explicit ordering is applied.\n      \n      <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ',
      operationId: 'EventTypesController_2024_06_14_getEventTypes',
    },
  })
  .post('/v2/event-types', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.EventTypesController_2024_06_14_createEventTypeHeaders,
    body: 'CreateEventTypeInput20240614',
    response: { 201: 'CreateEventTypeOutput20240614' },
    detail: {
      tags: ['Event Types'],
      summary: 'Create an event type',
      description:
        '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
      operationId: 'EventTypesController_2024_06_14_createEventType',
    },
  })
  .get('/v2/event-types/:eventTypeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.EventTypesController_2024_06_14_getEventTypeByIdParams,
    headers: V2Model.EventTypesController_2024_06_14_getEventTypeByIdHeaders,
    response: { 200: 'GetEventTypeOutput20240614' },
    detail: {
      tags: ['Event Types'],
      summary: 'Get an event type',
      description:
        "<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    \n    Access control: This endpoint fetches an event type by ID and returns it only if the authenticated user is authorized. Authorization is granted to:\n    - System admins\n    - The event type owner\n    - Hosts of the event type or users assigned to the event type\n    - Team admins/owners of the team that owns the team event type\n    - Organization admins/owners of the event type owner's organization\n    - Organization admins/owners of the team's parent organization\n\n    Note: Update and delete endpoints remain restricted to the event type owner only.",
      operationId: 'EventTypesController_2024_06_14_getEventTypeById',
    },
  })
  .delete('/v2/event-types/:eventTypeId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.EventTypesController_2024_06_14_deleteEventTypeParams,
    headers: V2Model.EventTypesController_2024_06_14_deleteEventTypeHeaders,
    response: { 200: 'DeleteEventTypeOutput20240614' },
    detail: {
      tags: ['Event Types'],
      summary: 'Delete an event type',
      description:
        '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
      operationId: 'EventTypesController_2024_06_14_deleteEventType',
    },
  })
  .patch('/v2/event-types/:eventTypeId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.EventTypesController_2024_06_14_updateEventTypeParams,
    headers: V2Model.EventTypesController_2024_06_14_updateEventTypeHeaders,
    body: 'UpdateEventTypeInput20240614',
    response: { 200: 'UpdateEventTypeOutput20240614' },
    detail: {
      tags: ['Event Types'],
      summary: 'Update an event type',
      description:
        '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
      operationId: 'EventTypesController_2024_06_14_updateEventType',
    },
  })
  .get('/v2/event-types/:eventTypeId/webhooks', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.EventTypeWebhooksController_getEventTypeWebhooksParams,
    query: V2Model.EventTypeWebhooksController_getEventTypeWebhooksQuery,
    headers: V2Model.EventTypeWebhooksController_getEventTypeWebhooksHeaders,
    response: { 200: 'EventTypeWebhooksOutputResponseDto' },
    detail: {
      tags: ['Event Types / Webhooks'],
      summary: 'Get all webhooks',
      operationId: 'EventTypeWebhooksController_getEventTypeWebhooks',
    },
  })
  .post('/v2/event-types/:eventTypeId/webhooks', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.EventTypeWebhooksController_createEventTypeWebhookParams,
    headers: V2Model.EventTypeWebhooksController_createEventTypeWebhookHeaders,
    body: 'CreateWebhookInputDto',
    response: { 201: 'EventTypeWebhookOutputResponseDto' },
    detail: {
      tags: ['Event Types / Webhooks'],
      summary: 'Create a webhook',
      operationId: 'EventTypeWebhooksController_createEventTypeWebhook',
    },
  })
  .delete('/v2/event-types/:eventTypeId/webhooks', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.EventTypeWebhooksController_deleteAllEventTypeWebhooksParams,
    headers: V2Model.EventTypeWebhooksController_deleteAllEventTypeWebhooksHeaders,
    response: { 200: 'DeleteManyWebhooksOutputResponseDto' },
    detail: {
      tags: ['Event Types / Webhooks'],
      summary: 'Delete all webhooks',
      operationId: 'EventTypeWebhooksController_deleteAllEventTypeWebhooks',
    },
  })
  .get('/v2/event-types/:eventTypeId/webhooks/:webhookId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.EventTypeWebhooksController_getEventTypeWebhookParams,
    headers: V2Model.EventTypeWebhooksController_getEventTypeWebhookHeaders,
    response: { 200: 'EventTypeWebhookOutputResponseDto' },
    detail: {
      tags: ['Event Types / Webhooks'],
      summary: 'Get a webhook',
      operationId: 'EventTypeWebhooksController_getEventTypeWebhook',
    },
  })
  .delete('/v2/event-types/:eventTypeId/webhooks/:webhookId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.EventTypeWebhooksController_deleteEventTypeWebhookParams,
    headers: V2Model.EventTypeWebhooksController_deleteEventTypeWebhookHeaders,
    response: { 200: 'EventTypeWebhookOutputResponseDto' },
    detail: {
      tags: ['Event Types / Webhooks'],
      summary: 'Delete a webhook',
      operationId: 'EventTypeWebhooksController_deleteEventTypeWebhook',
    },
  })
  .patch('/v2/event-types/:eventTypeId/webhooks/:webhookId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.EventTypeWebhooksController_updateEventTypeWebhookParams,
    headers: V2Model.EventTypeWebhooksController_updateEventTypeWebhookHeaders,
    body: 'UpdateWebhookInputDto',
    response: { 200: 'EventTypeWebhookOutputResponseDto' },
    detail: {
      tags: ['Event Types / Webhooks'],
      summary: 'Update a webhook',
      operationId: 'EventTypeWebhooksController_updateEventTypeWebhook',
    },
  })
  .get('/v2/event-types/:eventTypeId/private-links', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.EventTypesPrivateLinksController_getPrivateLinksParams,
    headers: V2Model.EventTypesPrivateLinksController_getPrivateLinksHeaders,
    response: { 200: 'GetPrivateLinksOutput' },
    detail: {
      tags: ['Event Types Private Links'],
      summary: 'Get all private links for an event type',
      operationId: 'EventTypesPrivateLinksController_getPrivateLinks',
    },
  })
  .post('/v2/event-types/:eventTypeId/private-links', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.EventTypesPrivateLinksController_createPrivateLinkParams,
    headers: V2Model.EventTypesPrivateLinksController_createPrivateLinkHeaders,
    body: 'CreatePrivateLinkInput',
    response: { 201: 'CreatePrivateLinkOutput' },
    detail: {
      tags: ['Event Types Private Links'],
      summary: 'Create a private link for an event type',
      operationId: 'EventTypesPrivateLinksController_createPrivateLink',
    },
  })
  .delete('/v2/event-types/:eventTypeId/private-links/:linkId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.EventTypesPrivateLinksController_deletePrivateLinkParams,
    headers: V2Model.EventTypesPrivateLinksController_deletePrivateLinkHeaders,
    response: { 200: 'DeletePrivateLinkOutput' },
    detail: {
      tags: ['Event Types Private Links'],
      summary: 'Delete a private link for an event type',
      operationId: 'EventTypesPrivateLinksController_deletePrivateLink',
    },
  })
  .patch('/v2/event-types/:eventTypeId/private-links/:linkId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.EventTypesPrivateLinksController_updatePrivateLinkParams,
    headers: V2Model.EventTypesPrivateLinksController_updatePrivateLinkHeaders,
    body: 'UpdatePrivateLinkBody',
    response: { 200: 'UpdatePrivateLinkOutput' },
    detail: {
      tags: ['Event Types Private Links'],
      summary: 'Update a private link for an event type',
      operationId: 'EventTypesPrivateLinksController_updatePrivateLink',
    },
  })
  .get('/v2/me', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.MeController_getMeHeaders,
    response: { 200: 'GetMeOutput' },
    detail: { tags: ['Me'], summary: 'Get my profile', operationId: 'MeController_getMe' },
  })
  .patch('/v2/me', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.MeController_updateMeHeaders,
    body: 'UpdateManagedUserInput',
    response: { 200: 'UpdateMeOutput' },
    detail: {
      tags: ['Me'],
      summary: 'Update my profile',
      description:
        "Updates the authenticated user's profile. Email changes require verification and the primary email stays unchanged until verification completes, unless the new email is already a verified secondary email or the user is platform-managed.",
      operationId: 'MeController_updateMe',
    },
  })
  .get('/v2/auth/oauth2/clients/:clientId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.OAuth2Controller_getClientParams,
    response: { 200: 'OAuth2ClientResponseDto' },
    detail: {
      tags: ['OAuth2'],
      summary: 'Get OAuth2 client',
      description: 'Returns the OAuth2 client information for the given client ID',
      operationId: 'OAuth2Controller_getClient',
    },
  })
  .post('/v2/auth/oauth2/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: V2Model.OAuth2Controller_tokenBody,
    response: { 200: 'OAuth2TokensDto' },
    detail: {
      tags: ['OAuth2'],
      summary: 'Exchange authorization code or refresh token for tokens',
      description:
        "RFC 6749-compliant token endpoint. Pass client_id in the request body (Section 2.3.1). Use grant_type 'authorization_code' to exchange an auth code for tokens, or 'refresh_token' to refresh an access token. Accepts both application/x-www-form-urlencoded (standard per RFC 6749 Section 4.1.3) and application/json content types.",
      operationId: 'OAuth2Controller_token',
    },
  })
  .get('/v2/schedules', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.SchedulesController_2024_06_11_getSchedulesHeaders,
    response: { 200: 'GetSchedulesOutput20240611' },
    detail: {
      tags: ['Schedules'],
      summary: 'Get all schedules',
      description:
        'Get all schedules of the authenticated user.\n    \n     <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    ',
      operationId: 'SchedulesController_2024_06_11_getSchedules',
    },
  })
  .post('/v2/schedules', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.SchedulesController_2024_06_11_createScheduleHeaders,
    body: 'CreateScheduleInput20240611',
    response: { 201: 'CreateScheduleOutput20240611' },
    detail: {
      tags: ['Schedules'],
      summary: 'Create a schedule',
      description:
        '\n      Create a schedule for the authenticated user.\n\n      The point of creating schedules is for event types to be available at specific times.\n\n      The first goal of schedules is to have a default schedule. If you are platform customer and created managed users, then it is important to note that each managed user should have a default schedule.\n      1. If you passed `timeZone` when creating managed user, then the default schedule from Monday to Friday from 9AM to 5PM will be created with that timezone. The managed user can then change the default schedule via the `AvailabilitySettings` atom.\n      2. If you did not, then we assume you want the user to have this specific schedule right away. You should create a default schedule by specifying\n      `"isDefault": true` in the request body. Until the user has a default schedule the user can\'t be booked nor manage their schedule via the AvailabilitySettings atom.\n\n      The second goal of schedules is to create another schedule that event types can point to. This is useful for when an event is booked because availability is not checked against the default schedule but instead against that specific schedule.\n      After creating a non-default schedule, you can update an event type to point to that schedule via the PATCH `event-types/{eventTypeId}` endpoint.\n\n      When specifying start time and end time for each day use the 24 hour format e.g. 08:00, 15:00 etc.\n\n      <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ',
      operationId: 'SchedulesController_2024_06_11_createSchedule',
    },
  })
  .get('/v2/schedules/default', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.SchedulesController_2024_06_11_getDefaultScheduleHeaders,
    response: { 200: 'GetDefaultScheduleOutput20240611' },
    detail: {
      tags: ['Schedules'],
      summary: 'Get default schedule',
      description:
        'Get the default schedule of the authenticated user.\n    \n    <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n    ',
      operationId: 'SchedulesController_2024_06_11_getDefaultSchedule',
    },
  })
  .get('/v2/schedules/:scheduleId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.SchedulesController_2024_06_11_getScheduleParams,
    headers: V2Model.SchedulesController_2024_06_11_getScheduleHeaders,
    response: { 200: 'GetScheduleOutput20240611' },
    detail: {
      tags: ['Schedules'],
      summary: 'Get a schedule',
      description:
        '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
      operationId: 'SchedulesController_2024_06_11_getSchedule',
    },
  })
  .delete('/v2/schedules/:scheduleId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.SchedulesController_2024_06_11_deleteScheduleParams,
    headers: V2Model.SchedulesController_2024_06_11_deleteScheduleHeaders,
    response: { 200: 'DeleteScheduleOutput20240611' },
    detail: {
      tags: ['Schedules'],
      summary: 'Delete a schedule',
      description:
        '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
      operationId: 'SchedulesController_2024_06_11_deleteSchedule',
    },
  })
  .patch('/v2/schedules/:scheduleId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.SchedulesController_2024_06_11_updateScheduleParams,
    headers: V2Model.SchedulesController_2024_06_11_updateScheduleHeaders,
    body: 'UpdateScheduleInput20240611',
    response: { 200: 'UpdateScheduleOutput20240611' },
    detail: {
      tags: ['Schedules'],
      summary: 'Update a schedule',
      description:
        '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
      operationId: 'SchedulesController_2024_06_11_updateSchedule',
    },
  })
  .post('/v2/selected-calendars', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.SelectedCalendarsController_addSelectedCalendarHeaders,
    body: 'SelectedCalendarsInputDto',
    response: { 201: 'SelectedCalendarOutputResponseDto' },
    detail: {
      tags: ['Selected Calendars'],
      summary: 'Add a selected calendar',
      operationId: 'SelectedCalendarsController_addSelectedCalendar',
    },
  })
  .delete('/v2/selected-calendars', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.SelectedCalendarsController_deleteSelectedCalendarQuery,
    headers: V2Model.SelectedCalendarsController_deleteSelectedCalendarHeaders,
    response: { 200: 'SelectedCalendarOutputResponseDto' },
    detail: {
      tags: ['Selected Calendars'],
      summary: 'Delete a selected calendar',
      operationId: 'SelectedCalendarsController_deleteSelectedCalendar',
    },
  })
  .get('/v2/slots', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.SlotsController_2024_09_04_getAvailableSlotsQuery,
    headers: V2Model.SlotsController_2024_09_04_getAvailableSlotsHeaders,
    response: { 200: V2Model.SlotsController_2024_09_04_getAvailableSlotsResponse200 },
    detail: {
      tags: ['Slots'],
      summary: 'Get available time slots for an event type',
      description:
        "\n      There are 4 ways to get available slots for event type of an individual user:\n\n      1. By event type id. Example '/v2/slots?eventTypeId=10&start=2050-09-05&end=2050-09-06&timeZone=Europe/Rome'\n\n      2. By event type slug + username. Example '/v2/slots?eventTypeSlug=intro&username=bob&start=2050-09-05&end=2050-09-06'\n\n      3. By event type slug + username + organization slug when searching within an organization. Example '/v2/slots?organizationSlug=org-slug&eventTypeSlug=intro&username=bob&start=2050-09-05&end=2050-09-06'\n\n      4. By usernames only (used for dynamic event type - there is no specific event but you want to know when 2 or more people are available). Example '/v2/slots?usernames=alice,bob&username=bob&organizationSlug=org-slug&start=2050-09-05&end=2050-09-06'. As you see you also need to provide the slug of the organization to which each user in the 'usernames' array belongs.\n\n      And 3 ways to get available slots for team event type:\n\n      1. By team event type id. Example '/v2/slots?eventTypeId=10&start=2050-09-05&end=2050-09-06&timeZone=Europe/Rome'.\n         **Note for managed event types**: Managed event types are templates that create individual child event types for each team member. You cannot fetch slots for the parent managed event type directly. Instead, you must:\n         - Find the child event type IDs (the ones assigned to specific users)\n         - Use those child event type IDs to fetch slots as individual user event types using as described in the individual user section above.\n\n      2. By team event type slug + team slug. Example '/v2/slots?eventTypeSlug=intro&teamSlug=team-slug&start=2050-09-05&end=2050-09-06'\n\n      3. By team event type slug + team slug + organization slug when searching within an organization. Example '/v2/slots?organizationSlug=org-slug&eventTypeSlug=intro&teamSlug=team-slug&start=2050-09-05&end=2050-09-06'\n\n      All of them require \"start\" and \"end\" query parameters which define the time range for which available slots should be checked.\n      Optional parameters are:\n      - timeZone: Time zone in which the available slots should be returned. Defaults to UTC.\n      - duration: Only use for event types that allow multiple durations or for dynamic event types. If not passed for multiple duration event types defaults to default duration. For dynamic event types defaults to 30 aka each returned slot is 30 minutes long. So duration=60 means that returned slots will be each 60 minutes long.\n      - format: Format of the slots. By default return is an object where each key is date and value is array of slots as string. If you want to get start and end of each slot use \"range\" as value.\n      - bookingUidToReschedule: When rescheduling an existing booking, provide the booking's unique identifier to exclude its time slot from busy time calculations. This ensures the original booking time appears as available for rescheduling.\n\n       <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>\n      ",
      operationId: 'SlotsController_2024_09_04_getAvailableSlots',
    },
  })
  .post('/v2/slots/reservations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.SlotsController_2024_09_04_reserveSlotHeaders,
    body: 'ReserveSlotInput20240904',
    response: { 201: 'ReserveSlotOutputResponse20240904' },
    detail: {
      tags: ['Slots'],
      summary: 'Reserve a slot',
      description:
        'Make a slot not available for others to book for a certain period of time. If you authenticate using oAuth credentials, api key or access token\n    then you can also specify custom duration for how long the slot should be reserved for (defaults to 5 minutes).\n    \n    <Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>    \n    ',
      operationId: 'SlotsController_2024_09_04_reserveSlot',
    },
  })
  .get('/v2/slots/reservations/:uid', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.SlotsController_2024_09_04_getReservedSlotParams,
    headers: V2Model.SlotsController_2024_09_04_getReservedSlotHeaders,
    response: { 200: 'GetReservedSlotOutput20240904' },
    detail: {
      tags: ['Slots'],
      summary: 'Get reserved slot',
      description:
        '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
      operationId: 'SlotsController_2024_09_04_getReservedSlot',
    },
  })
  .delete('/v2/slots/reservations/:uid', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.SlotsController_2024_09_04_deleteReservedSlotParams,
    headers: V2Model.SlotsController_2024_09_04_deleteReservedSlotHeaders,
    response: { 200: V2Model.SlotsController_2024_09_04_deleteReservedSlotResponse200 },
    detail: {
      tags: ['Slots'],
      summary: 'Delete a reserved slot',
      description:
        '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
      operationId: 'SlotsController_2024_09_04_deleteReservedSlot',
    },
  })
  .patch('/v2/slots/reservations/:uid', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.SlotsController_2024_09_04_updateReservedSlotParams,
    headers: V2Model.SlotsController_2024_09_04_updateReservedSlotHeaders,
    body: 'ReserveSlotInput20240904',
    response: { 200: 'ReserveSlotOutputResponse20240904' },
    detail: {
      tags: ['Slots'],
      summary: 'Update a reserved slot',
      description:
        '<Note>Please make sure to pass in the cal-api-version header value as mentioned in the Headers section. Not passing the correct value will default to an older version of this endpoint.</Note>',
      operationId: 'SlotsController_2024_09_04_updateReservedSlot',
    },
  })
  .get('/v2/stripe/connect', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.StripeController_redirectHeaders,
    response: { 200: 'StripConnectOutputResponseDto' },
    detail: {
      tags: ['Stripe'],
      summary: 'Get Stripe connect URL',
      operationId: 'StripeController_redirect',
    },
  })
  .get('/v2/stripe/save', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.StripeController_saveQuery,
    response: { 200: 'StripCredentialsSaveOutputResponseDto' },
    detail: {
      tags: ['Stripe'],
      summary: 'Save Stripe credentials',
      operationId: 'StripeController_save',
    },
  })
  .get('/v2/stripe/check', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V2Model.StripeController_checkHeaders,
    response: { 200: 'StripCredentialsCheckOutputResponseDto' },
    detail: {
      tags: ['Stripe'],
      summary: 'Check Stripe connection',
      operationId: 'StripeController_check',
    },
  })
  .post('/v2/verified-resources/emails/verification-code/request', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.UserVerifiedResourcesController_requestEmailVerificationCodeHeaders,
    body: 'RequestEmailVerificationInput',
    response: { 200: 'RequestEmailVerificationOutput' },
    detail: {
      tags: ['Verified Resources'],
      summary: 'Request email verification code',
      description: 'Sends a verification code to the email',
      operationId: 'UserVerifiedResourcesController_requestEmailVerificationCode',
    },
  })
  .post('/v2/verified-resources/phones/verification-code/request', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.UserVerifiedResourcesController_requestPhoneVerificationCodeHeaders,
    body: 'RequestPhoneVerificationInput',
    response: { 200: 'RequestPhoneVerificationOutput' },
    detail: {
      tags: ['Verified Resources'],
      summary: 'Request phone number verification code',
      description: 'Sends a verification code to the phone number',
      operationId: 'UserVerifiedResourcesController_requestPhoneVerificationCode',
    },
  })
  .post('/v2/verified-resources/emails/verification-code/verify', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.UserVerifiedResourcesController_verifyEmailHeaders,
    body: 'VerifyEmailInput',
    response: { 200: 'UserVerifiedEmailOutput' },
    detail: {
      tags: ['Verified Resources'],
      summary: 'Verify an email',
      description: 'Use code to verify an email',
      operationId: 'UserVerifiedResourcesController_verifyEmail',
    },
  })
  .post('/v2/verified-resources/phones/verification-code/verify', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.UserVerifiedResourcesController_verifyPhoneNumberHeaders,
    body: 'VerifyPhoneInput',
    response: { 200: 'UserVerifiedPhoneOutput' },
    detail: {
      tags: ['Verified Resources'],
      summary: 'Verify a phone number',
      description: 'Use code to verify a phone number',
      operationId: 'UserVerifiedResourcesController_verifyPhoneNumber',
    },
  })
  .get('/v2/verified-resources/emails', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.UserVerifiedResourcesController_getVerifiedEmailsQuery,
    headers: V2Model.UserVerifiedResourcesController_getVerifiedEmailsHeaders,
    response: { 200: 'UserVerifiedEmailsOutput' },
    detail: {
      tags: ['Verified Resources'],
      summary: 'Get list of verified emails',
      operationId: 'UserVerifiedResourcesController_getVerifiedEmails',
    },
  })
  .get('/v2/verified-resources/phones', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.UserVerifiedResourcesController_getVerifiedPhoneNumbersQuery,
    headers: V2Model.UserVerifiedResourcesController_getVerifiedPhoneNumbersHeaders,
    response: { 200: 'UserVerifiedPhonesOutput' },
    detail: {
      tags: ['Verified Resources'],
      summary: 'Get list of verified phone numbers',
      operationId: 'UserVerifiedResourcesController_getVerifiedPhoneNumbers',
    },
  })
  .get('/v2/verified-resources/emails/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.UserVerifiedResourcesController_getVerifiedEmailByIdParams,
    headers: V2Model.UserVerifiedResourcesController_getVerifiedEmailByIdHeaders,
    response: { 200: 'UserVerifiedEmailOutput' },
    detail: {
      tags: ['Verified Resources'],
      summary: 'Get verified email by id',
      operationId: 'UserVerifiedResourcesController_getVerifiedEmailById',
    },
  })
  .get('/v2/verified-resources/phones/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.UserVerifiedResourcesController_getVerifiedPhoneByIdParams,
    headers: V2Model.UserVerifiedResourcesController_getVerifiedPhoneByIdHeaders,
    response: { 200: 'UserVerifiedPhoneOutput' },
    detail: {
      tags: ['Verified Resources'],
      summary: 'Get verified phone number by id',
      operationId: 'UserVerifiedResourcesController_getVerifiedPhoneById',
    },
  })
  .get('/v2/webhooks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.WebhooksController_getWebhooksQuery,
    headers: V2Model.WebhooksController_getWebhooksHeaders,
    response: { 200: 'UserWebhooksOutputResponseDto' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get all webhooks',
      description: 'Gets a paginated list of webhooks for the authenticated user.',
      operationId: 'WebhooksController_getWebhooks',
    },
  })
  .post('/v2/webhooks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V2Model.WebhooksController_createWebhookHeaders,
    body: 'CreateWebhookInputDto',
    response: { 201: 'UserWebhookOutputResponseDto' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Create a webhook',
      operationId: 'WebhooksController_createWebhook',
    },
  })
  .get('/v2/webhooks/:webhookId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.WebhooksController_getWebhookParams,
    headers: V2Model.WebhooksController_getWebhookHeaders,
    response: { 200: 'UserWebhookOutputResponseDto' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get a webhook',
      operationId: 'WebhooksController_getWebhook',
    },
  })
  .delete('/v2/webhooks/:webhookId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.WebhooksController_deleteWebhookParams,
    headers: V2Model.WebhooksController_deleteWebhookHeaders,
    response: { 200: 'UserWebhookOutputResponseDto' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Delete a webhook',
      operationId: 'WebhooksController_deleteWebhook',
    },
  })
  .patch('/v2/webhooks/:webhookId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.WebhooksController_updateWebhookParams,
    headers: V2Model.WebhooksController_updateWebhookHeaders,
    body: 'UpdateWebhookInputDto',
    response: { 200: 'UserWebhookOutputResponseDto' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Update a webhook',
      operationId: 'WebhooksController_updateWebhook',
    },
  })
