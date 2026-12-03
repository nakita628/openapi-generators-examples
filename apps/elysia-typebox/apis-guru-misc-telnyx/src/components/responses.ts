import { t } from 'elysia'
import {
  AddressSchema,
  AuthenticationProviderSchema,
  AvailablePhoneNumberBlockSchema,
  AvailablePhoneNumberSchema,
  AvailablePhoneNumbersMetadataSchema,
  BillingGroupSchema,
  CallControlApplicationSchema,
  CallControlCommandResultSchema,
  CallEventSchema,
  CallSchema,
  CheckContactSchema,
  CommentSchema,
  CompleteOTAUpdateSchema,
  ConferenceCommandResultSchema,
  ConferenceSchema,
  ConnectionSchema,
  CredentialConnectionSchema,
  CsvDownloadSchema,
  DocReqsRequirementListSchema,
  DocReqsRequirementSchema,
  DocReqsRequirementTypeListSchema,
  DocReqsRequirementTypeSchema,
  DocServiceDocumentLinkSchema,
  DocServiceDocumentSchema,
  ErrorSchema,
  ErrorsSchema,
  FaxApplicationSchema,
  FaxSchema,
  FqdnConnectionSchema,
  FqdnSchema,
  HostedNumberSchema,
  InventoryCoverageMetadataSchema,
  InventoryCoverageSchema,
  IpConnectionSchema,
  IpSchema,
  LedgerBillingGroupReportSchema,
  ManagedAccountSchema,
  MediaResourceSchema,
  MessageSchema,
  MessagingHostedNumberOrderSchema,
  MessagingProfileDetailedMetricsSchema,
  MessagingProfileHighLevelMetricsSchema,
  MessagingProfileSchema,
  MessagingUrlDomainSchema,
  MetadataSchema,
  MobileOperatorNetworkSchema,
  NumberBlockOrderSchema,
  NumberLookupRecordSchema,
  NumberOrderDocumentSchema,
  NumberOrderPhoneNumberSchema,
  NumberOrderSchema,
  NumberOrderWithPhoneNumbersSchema,
  NumberReservationSchema,
  OutboundMessagePayloadSchema,
  OutboundVoiceProfileSchema,
  PaginationMetaSchema,
  PaginationMetaSimpleSchema,
  ParticipantSchema,
  PhoneNumberBlocksJobSchema,
  PhoneNumberDeletedDetailedSchema,
  PhoneNumberDetailedSchema,
  PhoneNumberSchema,
  PhoneNumberWithMessagingSettingsSchema,
  PhoneNumberWithVoiceSettingsSchema,
  PhoneNumbersJobSchema,
  PortabilityCheckDetailsSchema,
  PortingOrderSchema,
  PortingOrdersActivationJobSchema,
  PortingOrdersCommentSchema,
  PortingOrdersExceptionTypeSchema,
  PortoutCommentSchema,
  PortoutDetailsSchema,
  PrivateWirelessGatewaySchema,
  QueueCallSchema,
  QueueSchema,
  ReadCommentSchema,
  RecordingSchema,
  RoomParticipantSchema,
  RoomSchema,
  RoomSessionSchema,
  SIMCardGroupActionSchema,
  SIMCardGroupSchema,
  SIMCardNetworkPreferenceSchema,
  SIMCardNetworkPreferenceWithOTAUpdatesSchema,
  SIMCardOrderPreviewSchema,
  SIMCardOrderSchema,
  SIMCardPublicIPSchema,
  SIMCardSchema,
  ShortCodeSchema,
  SimpleSIMCardSchema,
  SimplifiedOTAUpdateSchema,
  SubNumberOrderSchema,
  TelephonyCredentialSchema,
  TexmlApplicationSchema,
  UnprocessableEntityErrorSchema,
  UploadMediaSchema,
  UserBalanceSchema,
  ValidateAddressResultSchema,
  WdrReportSchema,
  WebhookDeliverySchema,
  WhatsAppUserSchema,
  WirelessConnectivityLogSchema,
} from './schemas'

export const AddressResponseResponseSchema = t.Object({ data: t.Optional(AddressSchema) })

export const AuthenticationProviderResponseResponseSchema = t.Object({
  data: t.Optional(AuthenticationProviderSchema),
})

export const BulkCredentialResponseResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Object({
        credentials: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 0,
            description: 'Amount of credentials affected',
          }),
        ),
      }),
    ),
  },
  { title: 'Bulk Credential Response' },
)

export const BulkSIMCardNetworkPreferenceResponseResponseSchema = t.Object({
  data: t.Optional(
    t.Array(SIMCardNetworkPreferenceWithOTAUpdatesSchema, {
      description: 'Multi requested SIM cards network preferences.',
    }),
  ),
  errors: t.Optional(t.Array(ErrorSchema)),
})

export const BulkUploadDocServiceDocumentsResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(DocServiceDocumentSchema)),
})

export const CallControlApplicationResponseResponseSchema = t.Object(
  { data: t.Optional(CallControlApplicationSchema) },
  { title: 'Call Control Application Response' },
)

export const CallControlCommandResponseResponseSchema = t.Object(
  { data: t.Optional(CallControlCommandResultSchema) },
  { title: 'Call Control Command Response' },
)

export const CheckContactResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(CheckContactSchema)) },
  { title: 'Check Contact Response' },
)

export const CommentResponseResponseSchema = t.Object({
  data: t.Optional(t.Intersect([CommentSchema, t.Object({})])),
})

export const ConferenceCommandResponseResponseSchema = t.Object(
  { data: t.Optional(ConferenceCommandResultSchema) },
  { title: 'Conference Command Response' },
)

export const ConferenceResponseResponseSchema = t.Object(
  { data: t.Optional(ConferenceSchema) },
  { title: 'Conference Response' },
)

export const ConnectionResponseResponseSchema = t.Object(
  { data: t.Optional(ConnectionSchema) },
  { title: 'Connection Response' },
)

export const CreateBillingGroupResponseResponseSchema = t.Object({
  data: t.Optional(BillingGroupSchema),
})

export const CreateLedgerBillingGroupReportResponseResponseSchema = t.Object({
  data: t.Optional(LedgerBillingGroupReportSchema),
})

export const CreatePrivateWirelessGatewayResponseResponseSchema = t.Object({
  data: t.Optional(PrivateWirelessGatewaySchema),
})

export const CreateRoomClientTokenResponseResponseSchema = t.Object({
  data: t.Optional(
    t.Object(
      {
        refresh_token: t.Optional(
          t.String({
            example:
              'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
          }),
        ),
        refresh_token_expires_at: t.Optional(
          t.String({
            example: '2021-03-26T17:51:59Z',
            description: 'ISO 8601 timestamp when the refresh token expires.',
          }),
        ),
        token: t.Optional(
          t.String({
            example:
              'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
          }),
        ),
        token_expires_at: t.Optional(
          t.String({
            example: '2021-03-26T17:51:59Z',
            description: 'ISO 8601 timestamp when the token expires.',
          }),
        ),
      },
      {
        example: {
          refresh_token:
            'eyJhbGciOiJFZDI1NTE5IiwidHlwIjoiSldUIn0.eyJhdWQiOiJ0ZWxueXhfYWNjZXNzX3Rva2VuIiwiZXhwIjoxNjE5MDkzNzA1LCJncmFudHMiOlt7ImFjdGlvbnMiOlsiam9pbiJdLCJyZXNvdXJjZXMiOlsidGVsbnl4OnZpZGVvOnJvb21zOjllMmEwY2JlLWNlNjYtNDExZS1hMWFjLTQ2OGYwYjEwM2M5YSJdLCJzdWJqZWN0cyI6WyJ0ZWxueXg6dXNlcnM6NzgyYjJjYmUtODQ2Ni00ZTNmLWE0ZDMtOTc4MWViNTc3ZTUwIl19XSwiZ3JhbnRzX3ZlcnNpb24iOiIxLjAuMCIsImlhdCI6MTYxOTA5MzY5NSwiaXNzIjoidGVsbnl4X2FjY2Vzc190b2tlbiIsImp0aSI6ImQ3OWJlMzhjLWFkNTQtNGQ5ZC1hODc4LWExNjVjNTk0MGQwNyIsIm5iZiI6MTYxOTA5MzY5NCwic3ViIjoibnVsbCIsInR5cCI6InJlZnJlc2gifQ.FHsp7KlVXn1E5tTUiKZzmQ4of39gi57AakeQeqI0oAa8hzjFMVb0RGj-mxWTvHVen4GpgsUW_epqqaxK16viCA',
          refresh_token_expires_at: '2021-04-22T12:15:05Z',
          token:
            'eyJhbGciOiJFZDI1NTE5IiwidHlwIjoiSldUIn0.eyJhdWQiOiJ0ZWxueXhfYWNjZXNzX3Rva2VuIiwiZXhwIjoxNjE5MDk0Mjk1LCJncmFudHMiOlt7ImFjdGlvbnMiOlsiam9pbiJdLCJyZXNvdXJjZXMiOlsidGVsbnl4OnZpZGVvOnJvb21zOjllMmEwY2JlLWNlNjYtNDExZS1hMWFjLTQ2OGYwYjEwM2M5YSJdLCJzdWJqZWN0cyI6WyJ0ZWxueXg6dXNlcnM6NzgyYjJjYmUtODQ2Ni00ZTNmLWE0ZDMtOTc4MWViNTc3ZTUwIl19XSwiZ3JhbnRzX3ZlcnNpb24iOiIxLjAuMCIsImlhdCI6MTYxOTA5MzY5NSwiaXNzIjoidGVsbnl4X2FjY2Vzc190b2tlbiIsImp0aSI6IjllNjIyOTA2LTc1ZTctNDBiNi1iOTAwLTc1NGIxZjNlZDMyZiIsIm5iZiI6MTYxOTA5MzY5NCwic3ViIjoibnVsbCIsInR5cCI6ImFjY2VzcyJ9.1JGK9PyHkTtoP_iMu-8TzXH_fhmnsDtZZOAJLDzLW6DDtAb80wZ93l1VH5yNx5tFqwIFG0t48dRiBKWlW-nzDA',
          token_expires_at: '2021-04-22T12:24:55Z',
        },
      },
    ),
  ),
})

export const CreateRoomResponseResponseSchema = t.Object({ data: t.Optional(RoomSchema) })

export const CreateSimCardGroupResponseResponseSchema = t.Object({
  data: t.Optional(SIMCardGroupSchema),
})

export const CreateSimCardOrderResponseResponseSchema = t.Object({
  data: t.Optional(SIMCardOrderSchema),
})

export const CreateWdrReportResponseResponseSchema = t.Object({ data: t.Optional(WdrReportSchema) })

export const CredentialConnectionResponseResponseSchema = t.Object(
  { data: t.Optional(CredentialConnectionSchema) },
  { title: 'Credential Connection Response' },
)

export const CsvDownloadResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(CsvDownloadSchema)) },
  { title: 'CSV Download Response' },
)

export const DELETESIMCardNetworkPreferenceResponseResponseSchema = t.Object({
  data: t.Optional(SIMCardNetworkPreferenceWithOTAUpdatesSchema),
})

export const DecommissionedSIMCardPublicIPResponseResponseSchema = t.Object({
  data: t.Optional(SIMCardPublicIPSchema),
})

export const DeleteBillingGroupResponseResponseSchema = t.Object({
  data: t.Optional(BillingGroupSchema),
})

export const DeletePhoneNumberResponseResponseSchema = t.Object(
  { data: t.Optional(PhoneNumberDeletedDetailedSchema) },
  { title: 'Phone Number Response' },
)

export const DeletePrivateWirelessGatewayResponseResponseSchema = t.Object({
  data: t.Optional(PrivateWirelessGatewaySchema),
})

export const DeleteSimCardGroupResponseResponseSchema = t.Object({
  data: t.Optional(SIMCardGroupSchema),
})

export const DeleteSimCardResponseResponseSchema = t.Object({ data: t.Optional(SIMCardSchema) })

export const DeleteWdrReportResponseResponseSchema = t.Object({ data: t.Optional(WdrReportSchema) })

export const DocReqsListRequirementTypesResponseResponseSchema = t.Object({
  data: t.Optional(DocReqsRequirementTypeListSchema),
  meta: t.Optional(PaginationMetaSchema),
})

export const DocReqsRequirementResponseResponseSchema = t.Object({
  data: t.Optional(DocReqsRequirementSchema),
})

export const DocReqsRequirementTypeResponseResponseSchema = t.Object({
  data: t.Optional(DocReqsRequirementTypeSchema),
})

export const DocServiceDocumentResponseResponseSchema = t.Object({
  data: t.Optional(DocServiceDocumentSchema),
})

export const DownloadDocServiceDocumentResponseResponseSchema = t.Void()

export const DownloadLOATemplateResponseSchema = t.Void()

export const FaxApplicationResponseResponseSchema = t.Object(
  { data: t.Optional(FaxApplicationSchema) },
  { title: 'Fax Application Response' },
)

export const ForbiddenResponseSchema = ErrorSchema

export const FqdnConnectionResponseResponseSchema = t.Object(
  { data: t.Optional(FqdnConnectionSchema) },
  { title: 'FQDN Connection Response' },
)

export const FqdnResponseResponseSchema = t.Object(
  { data: t.Optional(FqdnSchema) },
  { title: 'FQDN Response' },
)

export const GenericErrorResponseResponseSchema = ErrorsSchema

export const GetAllAddressResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(AddressSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const GetAllAuthenticationProviderResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(AuthenticationProviderSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const GetAllFaxApplicationsResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(FaxApplicationSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'Get All Fax Applications Response' },
)

export const GetAllPrivateWirelessGatewaysResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(PrivateWirelessGatewaySchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const GetAllSimCardGroupsResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(SIMCardGroupSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const GetAllSimCardOrdersResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(SIMCardOrderSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const GetAllTelephonyCredentialResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(TelephonyCredentialSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'Get All Telephony Credential Response' },
)

export const GetAllTexmlApplicationsResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(TexmlApplicationSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'Get All Texml Applications Response' },
)

export const GetFaxResponseResponseSchema = t.Object(
  { data: t.Optional(FaxSchema) },
  { title: 'Get Fax Response' },
)

export const GetPrivateWirelessGatewayResponseResponseSchema = t.Object({
  data: t.Optional(PrivateWirelessGatewaySchema),
})

export const GetRoomParticipantResponseResponseSchema = t.Object({
  data: t.Optional(RoomParticipantSchema),
})

export const GetRoomResponseResponseSchema = t.Object({ data: t.Optional(RoomSchema) })

export const GetRoomSessionResponseResponseSchema = t.Object({
  data: t.Optional(RoomSessionSchema),
})

export const GetSimCardGroupResponseResponseSchema = t.Object({
  data: t.Optional(SIMCardGroupSchema),
})

export const GetSimCardOrderResponseResponseSchema = t.Object({
  data: t.Optional(SIMCardOrderSchema),
})

export const GetSimCardResponseResponseSchema = t.Object({ data: t.Optional(SIMCardSchema) })

export const GetWdrReportResponseResponseSchema = t.Object({ data: t.Optional(WdrReportSchema) })

export const GetWdrReportsResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(WdrReportSchema)),
})

export const InventoryCoverageResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(InventoryCoverageSchema)),
  meta: t.Optional(InventoryCoverageMetadataSchema),
})

export const IpConnectionResponseResponseSchema = t.Object(
  { data: t.Optional(IpConnectionSchema) },
  { title: 'Ip Connection Response' },
)

export const IpResponseResponseSchema = t.Object(
  { data: t.Optional(IpSchema) },
  { title: 'Ip Response' },
)

export const ListAvailablePhoneNumbersBlockResponseResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(AvailablePhoneNumberBlockSchema)),
    meta: t.Optional(AvailablePhoneNumbersMetadataSchema),
  },
  { title: 'List Available Phone Numbers Blocks Response' },
)

export const ListAvailablePhoneNumbersResponseResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(AvailablePhoneNumberSchema)),
    meta: t.Optional(AvailablePhoneNumbersMetadataSchema),
  },
  { title: 'List Available Phone Numbers Response' },
)

export const ListBillingGroupsResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(BillingGroupSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const ListCallControlApplicationsResponseResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(CallControlApplicationSchema)),
    meta: t.Optional(PaginationMetaSchema),
  },
  { title: 'List Call Control Applications Response' },
)

export const ListCallEventsResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(CallEventSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List Call Events Response' },
)

export const ListConferencesResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(ConferenceSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List Conferences Response' },
)

export const ListConnectionsResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(ConnectionSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List Connections Response' },
)

export const ListCredentialConnectionsResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(CredentialConnectionSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List Credential Connections Response' },
)

export const ListCsvDownloadsResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(CsvDownloadSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List CSV Downloads Response' },
)

export const ListDocServiceDocumentLinksResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(DocServiceDocumentLinkSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const ListDocServiceDocumentsResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(DocServiceDocumentSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const ListFaxesResponseResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(FaxSchema)),
    meta: t.Optional(
      t.Object({}, { example: { page_number: 2, page_size: 1, total_pages: 3, total_results: 3 } }),
    ),
  },
  { title: 'List Faxes Response' },
)

export const ListFqdnConnectionsResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(FqdnConnectionSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List FQDN Connections Response' },
)

export const ListFqdnsResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(FqdnSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List FQDNs Response' },
)

export const ListIpConnectionsResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(IpConnectionSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List Ip Connections Response' },
)

export const ListIpsResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(IpSchema)) },
  { title: 'List Ips Response' },
)

export const ListManagedAccountsResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(ManagedAccountSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const ListMediaResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(MediaResourceSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List of media resources response' },
)

export const ListMessagingHostedNumberOrdersResponseResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(MessagingHostedNumberOrderSchema)),
    meta: t.Optional(PaginationMetaSchema),
  },
  { title: 'List Messaging Hosted Number Order Response' },
)

export const ListMessagingProfileMetricsResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(MessagingProfileHighLevelMetricsSchema)),
    meta: t.Optional(PaginationMetaSchema),
  },
  { title: 'List Messaging Profile Metrics Response' },
)

export const ListMessagingProfilePhoneNumbersResponseResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(PhoneNumberWithMessagingSettingsSchema)),
    meta: t.Optional(PaginationMetaSchema),
  },
  { title: 'List Messaging Profile Phone Numbers Response' },
)

export const ListMessagingProfileShortCodesResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(ShortCodeSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List Messaging Profile Short Codes Response' },
)

export const ListMessagingProfilesResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(MessagingProfileSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List Messaging Profiles Response' },
)

export const ListMessagingUrlDomainsResponseSchema = t.Object(
  { data: t.Optional(t.Array(MessagingUrlDomainSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List Messaging Profile Url Domains Response' },
)

export const ListNumberBlockOrdersResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(NumberBlockOrderSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List Number Block Orders Response' },
)

export const ListNumberOrderDocumentsResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(NumberOrderDocumentSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List Number Order Documents Response' },
)

export const ListNumberOrderPhoneNumbersResponseResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(NumberOrderPhoneNumberSchema)),
    meta: t.Optional(PaginationMetaSchema),
  },
  { title: 'List Number Order Phone Numbers Response' },
)

export const ListNumberOrdersResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(NumberOrderSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List Number Orders Response' },
)

export const ListNumberReservationsResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(NumberReservationSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List Number Reservations Response' },
)

export const ListOutboundVoiceProfilesResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(OutboundVoiceProfileSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List Outbound Voice Profiles Response' },
)

export const ListParticipantsResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(ParticipantSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List Participants Response' },
)

export const ListPhoneNumberBlocksJobsResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(PhoneNumberBlocksJobSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List Phone Number Blocks Background Jobs Response' },
)

export const ListPhoneNumbersResponseSchema = t.Object({
  data: t.Optional(t.Array(PhoneNumberSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const ListPhoneNumbersJobsResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(PhoneNumbersJobSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List Phone Numbers Background Jobs Response' },
)

export const ListPhoneNumbersResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(PhoneNumberDetailedSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List Phone Numbers Response' },
)

export const ListPhoneNumbersWithMessagingSettingsResponseResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(PhoneNumberWithMessagingSettingsSchema)),
    meta: t.Optional(PaginationMetaSchema),
  },
  { title: 'List Messaging Settings Response' },
)

export const ListPhoneNumbersWithVoiceSettingsResponseResponseSchema = t.Object(
  {
    data: t.Optional(t.Array(PhoneNumberWithVoiceSettingsSchema)),
    meta: t.Optional(PaginationMetaSchema),
  },
  { title: 'List Phone Numbers With Voice Settings Response' },
)

export const ListPortingOrderResponseSchema = t.Object({
  data: t.Optional(t.Array(PortingOrderSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const ListPortingOrderWithoutPaginationResponseSchema = t.Object({
  data: t.Optional(t.Array(PortingOrderSchema)),
})

export const ListPortingOrdersActivationJobsResponseSchema = t.Object({
  data: t.Optional(t.Array(PortingOrdersActivationJobSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const ListPortingOrdersCommentsResponseSchema = t.Object({
  data: t.Optional(t.Array(PortingOrdersCommentSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const ListPortingOrdersExceptionTypesResponseSchema = t.Object({
  data: t.Optional(t.Array(PortingOrdersExceptionTypeSchema)),
})

export const ListPortoutCommentsResponseSchema = t.Object({
  data: t.Optional(t.Array(PortoutCommentSchema)),
  meta: t.Optional(MetadataSchema),
})

export const ListPortoutResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(PortoutDetailsSchema)),
  meta: t.Optional(MetadataSchema),
})

export const ListQueueCallsResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(QueueCallSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List Queue Calls Response' },
)

export const ListRecordingsResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(RecordingSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List Recordings Response' },
)

export const ListRequirementsResponseResponseSchema = t.Object({
  data: t.Optional(DocReqsRequirementListSchema),
  meta: t.Optional(PaginationMetaSchema),
})

export const ListRoomParticipantsResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(RoomParticipantSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const ListRoomSessionsResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(RoomSessionSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const ListRoomsResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(RoomSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const ListShortCodesResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(ShortCodeSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List Short Codes Response' },
)

export const ListSubNumberOrdersResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(SubNumberOrderSchema)), meta: t.Optional(PaginationMetaSchema) },
  { title: 'List Sub Number Orders Response' },
)

export const ListTagsResponseResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(
        t.Object({
          amount: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
          tag: t.Optional(t.String({ example: 'a_tag' })),
        }),
      ),
    ),
    meta: t.Optional(PaginationMetaSchema),
  },
  { title: 'List Tags Response' },
)

export const ListWebhookDeliveriesResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(WebhookDeliverySchema)),
  meta: t.Optional(PaginationMetaSimpleSchema),
})

export const ManagedAccountResponseResponseSchema = t.Object({
  data: t.Optional(ManagedAccountSchema),
})

export const MediaDownloadResponseResponseSchema = t.Void()

export const MediaResponseResponseSchema = t.Object(
  { data: t.Optional(MediaResourceSchema) },
  { title: 'Media resource response' },
)

export const MessageResponseResponseSchema = t.Object(
  { data: t.Optional(OutboundMessagePayloadSchema) },
  { title: 'Message Response' },
)

export const MessagingHostedNumberOrderResponseResponseSchema = t.Object(
  { data: t.Optional(MessagingHostedNumberOrderSchema) },
  { title: 'Retrieve Messaging Hosted Number Order Response' },
)

export const MessagingHostedNumberResponseResponseSchema = t.Object(
  { data: t.Optional(HostedNumberSchema) },
  { title: 'Retrieve Messaging Hosted Number Response' },
)

export const MessagingProfileResponseResponseSchema = t.Object(
  { data: t.Optional(MessagingProfileSchema) },
  { title: 'Messaging Profile Response' },
)

export const NotFoundResponseResponseSchema = t.Void()

export const NumberBlockOrderResponseResponseSchema = t.Object(
  { data: t.Optional(NumberBlockOrderSchema) },
  { title: 'Number Block Order Response' },
)

export const NumberLookupResponseResponseSchema = t.Object(
  { data: t.Optional(NumberLookupRecordSchema) },
  { title: 'Number Lookup Response' },
)

export const NumberOrderDocumentResponseResponseSchema = t.Object(
  { data: t.Optional(NumberOrderDocumentSchema) },
  { title: 'Number Order Document Response' },
)

export const NumberOrderPhoneNumberResponseResponseSchema = t.Object(
  { data: t.Optional(NumberOrderPhoneNumberSchema) },
  { title: 'Number Order Phone Number Response' },
)

export const NumberOrderResponseResponseSchema = t.Object(
  { data: t.Optional(NumberOrderWithPhoneNumbersSchema) },
  { title: 'Number Order Response' },
)

export const NumberReservationResponseResponseSchema = t.Object(
  { data: t.Optional(NumberReservationSchema) },
  { title: 'Number Reservation Response' },
)

export const OTAUpdateResponseResponseSchema = t.Object({
  data: t.Optional(CompleteOTAUpdateSchema),
})

export const OutboundVoiceProfileResponseResponseSchema = t.Object(
  { data: t.Optional(OutboundVoiceProfileSchema) },
  { title: 'Outbound Voice Profile Response' },
)

export const PUTSIMCardNetworkPreferenceResponseResponseSchema = t.Object({
  data: t.Optional(SIMCardNetworkPreferenceWithOTAUpdatesSchema),
})

export const PhoneNumberResponseResponseSchema = t.Object(
  { data: t.Optional(PhoneNumberDetailedSchema) },
  { title: 'Phone Number Response' },
)

export const PhoneNumberWithMessagingSettingsResponseResponseSchema = t.Object(
  { data: t.Optional(PhoneNumberWithMessagingSettingsSchema) },
  { title: 'Retrieve Messaging Settings Response' },
)

export const PhoneNumberWithVoiceSettingsResponseResponseSchema = t.Object(
  { data: t.Optional(PhoneNumberWithVoiceSettingsSchema) },
  { title: 'Retrieve Phone Number Voice Response' },
)

export const PortabilityCheckResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(PortabilityCheckDetailsSchema)),
})

export const PortoutCommentResponseResponseSchema = t.Object({
  data: t.Optional(PortoutCommentSchema),
})

export const PortoutResponseResponseSchema = t.Object({ data: t.Optional(PortoutDetailsSchema) })

export const QueueCallResponseResponseSchema = t.Object(
  { data: t.Optional(QueueCallSchema) },
  { title: 'Queue Call Response' },
)

export const QueueResponseResponseSchema = t.Object(
  { data: t.Optional(QueueSchema) },
  { title: 'Queue Response' },
)

export const ReadCommentResponseResponseSchema = t.Object({
  data: t.Optional(t.Intersect([ReadCommentSchema, t.Object({})])),
})

export const ReceivedSIMCardPublicIPResponseResponseSchema = t.Object({
  data: t.Optional(SIMCardPublicIPSchema),
})

export const RecordingResponseResponseSchema = t.Object(
  { data: t.Optional(RecordingSchema) },
  { title: 'Get Recording Response' },
)

export const RefreshFaxResponseResponseSchema = t.Object(
  { result: t.Optional(t.String({ example: 'ok' })) },
  { example: { data: { result: 'ok' } }, title: 'Refresh Fax Response' },
)

export const RefreshRoomClientTokenResponseResponseSchema = t.Object({
  data: t.Optional(
    t.Object(
      {
        token: t.Optional(
          t.String({
            example:
              'eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJhdWQiOiJ0ZWxueXhfdGVsZXBob255IiwiZXhwIjoxNTkwMDEwMTQzLCJpYXQiOjE1ODc1OTA5NDMsImlzcyI6InRlbG55eF90ZWxlcGhvbnkiLCJqdGkiOiJiOGM3NDgzNy1kODllLTRhNjUtOWNmMi0zNGM3YTZmYTYwYzgiLCJuYmYiOjE1ODc1OTA5NDIsInN1YiI6IjVjN2FjN2QwLWRiNjUtNGYxMS05OGUxLWVlYzBkMWQ1YzZhZSIsInRlbF90b2tlbiI6InJqX1pra1pVT1pNeFpPZk9tTHBFVUIzc2lVN3U2UmpaRmVNOXMtZ2JfeENSNTZXRktGQUppTXlGMlQ2Q0JSbWxoX1N5MGlfbGZ5VDlBSThzRWlmOE1USUlzenl6U2xfYURuRzQ4YU81MHlhSEd1UlNZYlViU1ltOVdJaVEwZz09IiwidHlwIjoiYWNjZXNzIn0.gNEwzTow5MLLPLQENytca7pUN79PmPj6FyqZWW06ZeEmesxYpwKh0xRtA0TzLh6CDYIRHrI8seofOO0YFGDhpQ',
          }),
        ),
        token_expires_at: t.Optional(
          t.String({
            example: '2021-03-26T17:51:59Z',
            description: 'ISO 8601 timestamp when the token expires.',
          }),
        ),
      },
      {
        example: {
          token:
            'eyJhbGciOiJFZDI1NTE5IiwidHlwIjoiSldUIn0.eyJhdWQiOiJ0ZWxueXhfYWNjZXNzX3Rva2VuIiwiZXhwIjoxNjE5MDk0Mjk1LCJncmFudHMiOlt7ImFjdGlvbnMiOlsiam9pbiJdLCJyZXNvdXJjZXMiOlsidGVsbnl4OnZpZGVvOnJvb21zOjllMmEwY2JlLWNlNjYtNDExZS1hMWFjLTQ2OGYwYjEwM2M5YSJdLCJzdWJqZWN0cyI6WyJ0ZWxueXg6dXNlcnM6NzgyYjJjYmUtODQ2Ni00ZTNmLWE0ZDMtOTc4MWViNTc3ZTUwIl19XSwiZ3JhbnRzX3ZlcnNpb24iOiIxLjAuMCIsImlhdCI6MTYxOTA5MzY5NSwiaXNzIjoidGVsbnl4X2FjY2Vzc190b2tlbiIsImp0aSI6IjllNjIyOTA2LTc1ZTctNDBiNi1iOTAwLTc1NGIxZjNlZDMyZiIsIm5iZiI6MTYxOTA5MzY5NCwic3ViIjoibnVsbCIsInR5cCI6ImFjY2VzcyJ9.1JGK9PyHkTtoP_iMu-8TzXH_fhmnsDtZZOAJLDzLW6DDtAb80wZ93l1VH5yNx5tFqwIFG0t48dRiBKWlW-nzDA',
          token_expires_at: '2021-04-22T12:24:55Z',
        },
      },
    ),
  ),
})

export const RegisterSimCardsResponseResponseSchema = t.Object({
  data: t.Optional(
    t.Array(SimpleSIMCardSchema, { description: 'Successfully registered SIM cards.' }),
  ),
  errors: t.Optional(t.Array(ErrorSchema)),
})

export const ResourceNotFoundResponseSchema = ErrorSchema

export const RetrieveBillingGroupResponseResponseSchema = t.Object({
  data: t.Optional(BillingGroupSchema),
})

export const RetrieveCallStatusResponseResponseSchema = t.Object(
  { data: t.Optional(CallSchema) },
  { title: 'Retrieve Call Status Response' },
)

export const RetrieveLedgerBillingGroupReportResponseResponseSchema = t.Object({
  data: t.Optional(LedgerBillingGroupReportSchema),
})

export const RetrieveMessagingProfileMetricsResponseSchema = t.Object(
  { data: t.Optional(MessagingProfileDetailedMetricsSchema) },
  { title: 'Retrieve Messaging Profile Metrics Response' },
)

export const RetrievePortoutResponseResponseSchema = t.Object({
  data: t.Optional(PortoutDetailsSchema),
})

export const SIMCardGroupActionResponseResponseSchema = t.Object({
  data: t.Optional(SIMCardGroupActionSchema),
})

export const SIMCardNetworkPreferenceResponseResponseSchema = t.Object({
  data: t.Optional(SIMCardNetworkPreferenceSchema),
})

export const SIMCardNetworkPreferenceWithOTAUpdatesResponseResponseSchema = t.Object({
  data: t.Optional(SIMCardNetworkPreferenceWithOTAUpdatesSchema),
})

export const SIMCardOrdersPreviewResponseResponseSchema = t.Object({
  data: t.Optional(SIMCardOrderPreviewSchema),
})

export const SIMCardPublicIPResponseResponseSchema = t.Object({
  data: t.Optional(SIMCardPublicIPSchema),
})

export const SearchMobileOperatorNetworksResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(MobileOperatorNetworkSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const SearchOTAUpdateResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(SimplifiedOTAUpdateSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const SearchSimCardsResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(SimpleSIMCardSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const SendFaxResponseResponseSchema = t.Object(
  { data: t.Optional(FaxSchema) },
  { title: 'Send Fax Response' },
)

export const ShortCodeResponseResponseSchema = t.Object(
  { data: t.Optional(ShortCodeSchema) },
  { title: 'Short Code Response' },
)

export const ShowPhoneNumberResponseSchema = t.Object({
  data: t.Optional(PhoneNumberSchema),
  meta: t.Optional(
    t.Object({
      porting_order_url: t.Optional(
        t.String({
          format: 'uri',
          example: '/porting_orders/a700d03c-4062-4091-8189-1b75216cf7a2',
          description: 'Link to list porting order',
        }),
      ),
    }),
  ),
})

export const ShowPortingOrderResponseSchema = t.Object({
  data: t.Optional(PortingOrderSchema),
  meta: t.Optional(
    t.Object({
      phone_numbers_url: t.Optional(
        t.String({
          example:
            '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
          description: 'Link to list all phone numbers',
        }),
      ),
    }),
  ),
})

export const ShowPortingOrdersActivationJobResponseSchema = t.Object({
  data: t.Optional(PortingOrdersActivationJobSchema),
})

export const ShowPortingOrdersCommentResponseSchema = t.Object({
  data: t.Optional(PortingOrdersCommentSchema),
})

export const SimCardGroupActionCollectionResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(SIMCardGroupActionSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const SimpleSimCardResponseResponseSchema = t.Object({
  data: t.Optional(SimpleSIMCardSchema),
})

export const SubNumberOrderResponseResponseSchema = t.Object(
  { data: t.Optional(SubNumberOrderSchema) },
  { title: 'Sub Number Order Response' },
)

export const TelephonyCredentialResponseResponseSchema = t.Object(
  { data: t.Optional(TelephonyCredentialSchema) },
  { title: 'Telephony Credential Response' },
)

export const TexmlApplicationResponseResponseSchema = t.Object(
  { data: t.Optional(TexmlApplicationSchema) },
  { title: 'Texml Application Response' },
)

export const UnauthorizedResponseResponseSchema = t.Void()

export const UnprocessableEntityResponseSchema = ErrorsSchema

export const UnprocessableEntityResponseResponseSchema = t.Void()

export const UnprocessableManagedAccountEntityResponseSchema = t.Object({
  errors: t.Optional(t.Array(UnprocessableEntityErrorSchema)),
})

export const UpdateBillingGroupResponseResponseSchema = t.Object({
  data: t.Optional(BillingGroupSchema),
})

export const UpdatePortoutResponseResponseSchema = t.Object({
  data: t.Optional(PortoutDetailsSchema),
})

export const UpdateSimCardGroupResponseResponseSchema = t.Object({
  data: t.Optional(SIMCardGroupSchema),
})

export const UpdateSimCardResponseResponseSchema = t.Object({ data: t.Optional(SIMCardSchema) })

export const UploadMediaResponseResponseSchema = t.Object(
  { data: t.Optional(t.Array(UploadMediaSchema)) },
  { title: 'Upload Media.' },
)

export const UploadedMediaResponseResponseSchema = t.Void()

export const UserBalanceResponseResponseSchema = t.Object({ data: t.Optional(UserBalanceSchema) })

export const ValidateAddressResponseResponseSchema = t.Object(
  { data: t.Optional(ValidateAddressResultSchema) },
  { title: 'Validate address action response' },
)

export const WhatsAppMessageResponseResponseSchema = t.Object(
  { data: t.Optional(MessageSchema) },
  { title: 'Successful response with details about the WhatsApp message sent.' },
)

export const WhatsAppUserResponseResponseSchema = t.Object(
  { data: t.Optional(WhatsAppUserSchema) },
  { title: 'Successful response with details about the WhatsApp message sent.' },
)

export const WirelessConnectivityLogCollectionResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(WirelessConnectivityLogSchema)),
  meta: t.Optional(PaginationMetaSchema),
})

export const ListCommentsResponseResponseSchema = t.Object({
  data: t.Optional(t.Array(CommentSchema)),
  meta: t.Optional(PaginationMetaSchema),
})
