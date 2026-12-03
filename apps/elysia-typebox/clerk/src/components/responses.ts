import { t } from 'elysia'
import {
  ActorTokenSchema,
  AllowlistIdentifierSchema,
  BlocklistIdentifierSchema,
  BlocklistIdentifiersSchema,
  ClerkErrorsSchema,
  Client2Schema,
  ClientSchema,
  CommerceSubscriptionItemSchema,
  CommerceSubscriptionSchema,
  DeletedObjectSchema,
  DomainSchema,
  DomainsSchema,
  EmailAddressSchema,
  EnterpriseConnectionSchema,
  EnterpriseConnectionTestRunsSchema,
  EnterpriseConnectionsSchema,
  InstanceCommunicationSchema,
  InstanceProtectSchema,
  InstanceRestrictionsSchema,
  InstanceSchema,
  InvitationSchema,
  JWKSSchema,
  JWTTemplateSchema,
  LogGroupSchema,
  LogSchema,
  LogSchemaListSchema,
  LogSchemaSchema,
  LogWithPayloadSchema,
  MachineSchema,
  MachineScopeSchema,
  OAuthAccessTokenSchema,
  OAuthApplicationSchema,
  OAuthApplicationSettingsSchema,
  OAuthApplicationWithSecretSchema,
  OAuthApplicationsSchema,
  OrganizationDomainSchema,
  OrganizationDomainsSchema,
  OrganizationInvitationSchema,
  OrganizationInvitationsSchema,
  OrganizationInvitationsWithPublicOrganizationDataSchema,
  OrganizationMembershipSchema,
  OrganizationMembershipsSchema,
  OrganizationSchema,
  OrganizationSettingsSchema,
  OrganizationWithLogoSchema,
  OrganizationsSchema,
  PaginatedCommercePlanResponseSchema,
  PaginatedCommerceSubscriptionItemResponseSchema,
  PermissionSchema,
  PermissionsSchema,
  PhoneNumberSchema,
  ProxyCheckSchema,
  RedirectURLSchema,
  ReverificationSchema,
  RoleSchema,
  RoleSetSchema,
  RoleSetsSchema,
  RolesSchema,
  SAMLConnectionSchema,
  SAMLConnectionsSchema,
  SessionRefreshSchema,
  SessionSchema,
  SignInTokenSchema,
  SignUpSchema,
  SvixURLSchema,
  TemplateSchema,
  TestingTokenSchema,
  TotalCountSchema,
  TrustedDeviceSchema,
  UserCursorPageSchema,
  UserSchema,
  WaitlistEntrySchema,
} from './schemas'

export const WellKnownJWKSResponseSchema = JWKSSchema

export const ClientListResponseSchema = t.Array(ClientSchema)

export const ClerkErrorsResponseSchema = ClerkErrorsSchema

export const AuthenticationInvalidResponseSchema = ClerkErrorsSchema

export const DeprecatedEndpointResponseSchema = ClerkErrorsSchema

export const UnprocessableEntityResponseSchema = ClerkErrorsSchema

export const ClientResponseSchema = ClientSchema

export const ResourceNotFoundResponseSchema = ClerkErrorsSchema

export const Client2ResponseSchema = Client2Schema

export const EmailAddressResponseSchema = EmailAddressSchema

export const AuthorizationInvalidResponseSchema = ClerkErrorsSchema

export const ConflictResponseSchema = ClerkErrorsSchema

export const DeletedObjectResponseSchema = DeletedObjectSchema

export const VerificationResponseResponseSchema = t.Object(
  {
    object: t.Optional(t.String({ description: 'The type of the verification object.' })),
    id: t.Optional(
      t.String({ description: 'The ID of the verification. Pass this to attempt_verification.' }),
    ),
    status: t.Optional(
      t.String({
        description: 'The status of the verification (unverified, verified, expired, or failed).',
      }),
    ),
    strategy: t.Optional(
      t.String({ description: 'The verification strategy (email_code or phone_code).' }),
    ),
    attempts: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of attempts made against this verification.',
        }),
        t.Null(),
      ]),
    ),
    expire_at: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp (milliseconds) at which the code expires.',
        }),
        t.Null(),
      ]),
    ),
    channel: t.Optional(
      t.Union([
        t.String({ description: 'The channel the code was sent over (phone numbers only).' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const PhoneNumberResponseSchema = PhoneNumberSchema

export const SessionListResponseSchema = t.Array(SessionSchema)

export const SessionResponseSchema = SessionSchema

export const PaymentRequiredResponseSchema = ClerkErrorsSchema

export const SessionRefreshResponseSchema = SessionRefreshSchema

export const ReverificationResponseSchema = ReverificationSchema

export const TemplateListResponseSchema = t.Array(TemplateSchema)

export const TemplateResponseSchema = TemplateSchema

export const LockedResponseSchema = ClerkErrorsSchema

export const TooManyRequestsResponseSchema = ClerkErrorsSchema

export const UserListOrCursorPageResponseSchema = t.Union([
  t.Array(UserSchema),
  UserCursorPageSchema,
])

export const FeatureNotEnabledResponseSchema = ClerkErrorsSchema

export const UserResponseSchema = UserSchema

export const UserCountResponseSchema = TotalCountSchema

export const UserListResponseSchema = t.Array(UserSchema)

export const CommerceSubscriptionResponseSchema = CommerceSubscriptionSchema

export const CommerceCreditBalanceResponseSchema = CommerceCreditBalanceResponseSchema

export const CommerceCreditLedgerResponseSchema = CommerceCreditLedgerResponseSchema

export const OAuthAccessTokenResponseSchema = OAuthAccessTokenSchema

export const OrganizationMembershipsResponseSchema = OrganizationMembershipsSchema

export const OrganizationInvitationsWithPublicOrganizationDataResponseSchema =
  OrganizationInvitationsWithPublicOrganizationDataSchema

export const TrustedDeviceListResponseSchema = t.Object({
  data: t.Array(TrustedDeviceSchema),
  total_count: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Total number of trusted devices',
  }),
})

export const TrustedDeviceResponseSchema = TrustedDeviceSchema

export const InvitationListResponseSchema = t.Array(InvitationSchema)

export const InvitationResponseSchema = InvitationSchema

export const InvitationRevokedResponseSchema = t.Intersect([
  InvitationSchema,
  t.Object({
    revoked: t.Optional(t.Literal(true, { example: true })),
    status: t.Optional(t.Literal('revoked', { example: 'revoked' })),
  }),
])

export const AllowlistIdentifierListResponseSchema = t.Array(AllowlistIdentifierSchema)

export const AllowlistIdentifierResponseSchema = AllowlistIdentifierSchema

export const BlocklistIdentifierListResponseSchema = BlocklistIdentifiersSchema

export const BlocklistIdentifierResponseSchema = BlocklistIdentifierSchema

export const InstanceSettingsResponseSchema = t.Object({
  object: t.Optional(
    t.Literal('instance_settings', {
      description:
        "String representing the object's type. Objects of the same type share the same value.",
    }),
  ),
  id: t.Optional(t.String()),
  restricted_to_allowlist: t.Optional(t.Boolean()),
  from_email_address: t.Optional(t.String()),
  progressive_sign_up: t.Optional(t.Boolean()),
  enhanced_email_deliverability: t.Optional(
    t.Boolean({
      description:
        "Deprecated. This setting is retired and no longer affects email delivery; all email is sent through the instance's configured email sending domain. The field is preserved for API compatibility only and will be removed in a future version.\n",
      deprecated: true,
    }),
  ),
})

export const ActorTokenResponseSchema = ActorTokenSchema

export const DomainsResponseSchema = DomainsSchema

export const DomainResponseSchema = DomainSchema

export const InstanceResponseSchema = InstanceSchema

export const InstanceRestrictionsResponseSchema = InstanceRestrictionsSchema

export const InstanceProtectResponseSchema = InstanceProtectSchema

export const InstanceCommunicationResponseSchema = InstanceCommunicationSchema

export const InstanceOAuthApplicationSettingsResponseSchema = OAuthApplicationSettingsSchema

export const OrganizationSettingsResponseSchema = OrganizationSettingsSchema

export const SvixURLResponseSchema = SvixURLSchema

export const JWTTemplateListResponseSchema = t.Array(JWTTemplateSchema)

export const JWTTemplateResponseSchema = JWTTemplateSchema

export const MachineListResponseSchema = t.Object({
  data: t.Array(MachineSchema),
  total_count: t.Integer({ maximum: 9007199254740991, description: 'Total number of machines' }),
})

export const MachineCreatedResponseSchema = t.Intersect([
  MachineSchema,
  t.Object({
    secret_key: t.Readonly(
      t.String({
        description: 'The secret key for the machine, only returned upon creation.',
        readOnly: true,
      }),
    ),
  }),
])

export const MachineResponseSchema = MachineSchema

export const MachineDeletedResponseSchema = t.Object({
  object: t.Literal('machine', { description: "String representing the object's type." }),
  id: t.String({ description: 'The ID of the deleted machine' }),
  deleted: t.Literal(true, { description: 'Whether the machine was successfully deleted' }),
})

export const MachineSecretKeyResponseSchema = t.Object({
  object: t.Literal('machine_secret_key', {
    description: "String representing the object's type.",
  }),
  secret: t.Readonly(t.String({ description: 'The secret key for the machine.', readOnly: true })),
})

export const MachineScopeResponseSchema = MachineScopeSchema

export const MachineScopeDeletedResponseSchema = t.Object({
  object: t.Literal('machine_scope', { description: "String representing the object's type." }),
  from_machine_id: t.String({
    description: 'The ID of the machine that had access to the target machine',
  }),
  to_machine_id: t.String({ description: 'The ID of the machine that was being accessed' }),
  deleted: t.Literal(true, { description: 'Whether the machine scope was successfully deleted' }),
})

export const OrganizationsResponseSchema = OrganizationsSchema

export const OrganizationResponseSchema = OrganizationSchema

export const OrganizationWithLogoResponseSchema = OrganizationWithLogoSchema

export const OrganizationInvitationsResponseSchema = OrganizationInvitationsSchema

export const OrganizationInvitationResponseSchema = OrganizationInvitationSchema

export const RolesResponseSchema = RolesSchema

export const RoleResponseSchema = RoleSchema

export const OrganizationMembershipResponseSchema = OrganizationMembershipSchema

export const OrganizationDomainsResponseSchema = OrganizationDomainsSchema

export const OrganizationDomainResponseSchema = OrganizationDomainSchema

export const ProxyCheckResponseSchema = ProxyCheckSchema

export const RedirectURLListResponseSchema = t.Array(RedirectURLSchema)

export const RedirectURLResponseSchema = RedirectURLSchema

export const SignInTokenResponseSchema = SignInTokenSchema

export const SignUpResponseSchema = SignUpSchema

export const OAuthApplicationsResponseSchema = OAuthApplicationsSchema

export const OAuthApplicationWithSecretResponseSchema = OAuthApplicationWithSecretSchema

export const OAuthApplicationResponseSchema = OAuthApplicationSchema

export const SAMLConnectionsResponseSchema = SAMLConnectionsSchema

export const SAMLConnectionResponseSchema = SAMLConnectionSchema

export const EnterpriseConnectionsResponseSchema = EnterpriseConnectionsSchema

export const EnterpriseConnectionResponseSchema = EnterpriseConnectionSchema

export const EnterpriseConnectionTestRunsResponseSchema = EnterpriseConnectionTestRunsSchema

export const EnterpriseConnectionTestRunResponseSchema = EnterpriseConnectionTestRunResponseSchema

export const TestingTokenResponseSchema = TestingTokenSchema

export const WaitlistEntriesResponseSchema = t.Object({
  data: t.Array(WaitlistEntrySchema),
  total_count: t.Integer({
    maximum: 9007199254740991,
    description: 'Total number of waitlist entries',
  }),
})

export const WaitlistEntryResponseSchema = WaitlistEntrySchema

export const CommercePlanListResponseSchema = PaginatedCommercePlanResponseSchema

export const CommerceSubscriptionItemListResponseSchema =
  PaginatedCommerceSubscriptionItemResponseSchema

export const CommerceSubscriptionItemResponseSchema = CommerceSubscriptionItemSchema

export const CommercePriceTransitionResponseSchema = CommercePriceTransitionResponseSchema

export const CommerceDiscountRedemptionResponseSchema = CommerceDiscountRedemptionResponseSchema

export const PermissionsResponseSchema = PermissionsSchema

export const PermissionResponseSchema = PermissionSchema

export const RoleSetsResponseSchema = RoleSetsSchema

export const RoleSetResponseSchema = RoleSetSchema

export const LogListResponseSchema = t.Object({
  data: t.Array(t.Union([LogSchema, LogGroupSchema]), {
    description:
      'The log entries. In the grouped view (the default), each\nitem is either an event group or a log entry outside any\ngroup, told apart by `object`. With `view=flat`, every item\nis a log entry.',
  }),
  cursor: t.Optional(
    t.Object(
      {
        starting_after: t.Optional(
          t.Union([
            t.String({ description: 'Cursor to fetch the next page of results.' }),
            t.Null(),
          ]),
        ),
        ending_before: t.Optional(
          t.Union([
            t.String({ description: 'Cursor to fetch the previous page of results.' }),
            t.Null(),
          ]),
        ),
        has_next_page: t.Optional(
          t.Boolean({
            description:
              'Deprecated: use next_page_status instead. If true, more results may be fetched using the starting_after cursor. True when next_page_status is "true", or when it is "unknown" and the page returned data.',
          }),
        ),
        next_page_status: t.Optional(
          t.UnionEnum(['true', 'false', 'unknown'], {
            description:
              'Pagination status. "true" means more results exist, "false" means no more results, "unknown" means the query was time-windowed and more results may exist beyond the window.',
            default: undefined,
          }),
        ),
        retention_limit_reached: t.Optional(
          t.Boolean({
            description:
              'When true, next_page_status is "false" because event_time_after was clamped to the plan\'s retention floor. Extending event_time_after further back will not yield additional results.',
          }),
        ),
        retention_days: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              "The plan's log retention window, in days. Events older than this are not kept and cannot be returned at any page size.",
          }),
        ),
        retention_floor: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'The oldest timestamp this plan can return, in Unix milliseconds: `retention_days` before the time the request was served. `searched_from` is never earlier than this, whatever `event_time_after` asked for.\n\nCompare your own `event_time_after` against it to tell whether part of the range you asked for is unavailable.',
          }),
        ),
        searched_from: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'Lower bound of the time range this page was actually read from, in Unix milliseconds.\n\nA request is not served by scanning the whole range you ask for. The endpoint picks a sub-window of it per request and pages through your range one sub-window at a time, which is why `next_page_status` can be `"unknown"` on a page that looks short. `searched_from` and `searched_to` are that sub-window, so you can tell where in your requested range a page sits without decoding the cursor.\n\nNever earlier than `event_time_after`, or than the plan\'s retention floor when that is later.',
          }),
        ),
        searched_to: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description:
              'Upper bound of the time range this page was actually read from, in Unix milliseconds. See `searched_from`.\n\nOn a first page with no `event_time_before`, this sits a few minutes ahead of the current time on purpose: events can arrive with timestamps marginally ahead of the service clock, and this is the bound the query ran with.',
          }),
        ),
      },
      { description: 'Cursor information for pagination.' },
    ),
  ),
})

export const LogSchemaResponseSchema = LogSchemaSchema

export const LogTypeListResponseSchema = LogSchemaListSchema

export const LogReadResponseSchema = LogWithPayloadSchema
