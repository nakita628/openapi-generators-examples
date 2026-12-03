import { t } from 'elysia'
import {
  APIKeySchema,
  AssetSchema,
  BillingSchema,
  EmailTokenSchema,
  FindingBulkIdsSchema,
  FindingBulkRetestSchema,
  FindingBulkUpdateSchema,
  FindingUpdateSchema,
  JiraFindingSchema,
  JiraScopeSchema,
  LabelSchema,
  LoginSchema,
  PasswordSchema,
  RecurrenceSchema,
  ScanDateTimeSchema,
  SiteSchema,
  SlackSchema,
  SubscriptionSchema,
  TargetIdsSchema,
  TargetSchema,
  TokenBodySchema,
  UserEmailSchema,
  UserIsAdminSchema,
  UserNameSchema,
  UserTitleSchema,
  UsernameSchema,
  VerificationTypeSchema,
  WebhookSchema,
} from './schemas'

export const APIKeyRequestBodySchema = APIKeySchema

export const AssetRequestBodySchema = AssetSchema

export const BillingRequestBodySchema = BillingSchema

export const EmailRequestBodySchema = t.Object({ email: UsernameSchema })

export const EmailTokenRequestBodySchema = t.Object({ token: EmailTokenSchema })

export const FindingRequestBodySchema = FindingUpdateSchema

export const FindingBulkIdsRequestBodySchema = FindingBulkIdsSchema

export const FindingBulkRetestRequestBodySchema = FindingBulkRetestSchema

export const FindingBulkUpdateRequestBodySchema = FindingBulkUpdateSchema

export const JiraCloudFindingRequestBodySchema = JiraFindingSchema

export const JiraCloudScopeRequestBodySchema = JiraScopeSchema

export const JiraServerFindingRequestBodySchema = JiraFindingSchema

export const JiraServerScopeRequestBodySchema = JiraScopeSchema

export const LabelRequestBodySchema = LabelSchema

export const LoginRequestBodySchema = LoginSchema

export const PasswordChangeRequestBodySchema = t.Object({
  confpassword: t.Intersect([t.Unknown(), PasswordSchema]),
  current_password: t.Intersect([t.Unknown(), PasswordSchema]),
  password: t.Intersect([t.Unknown(), PasswordSchema]),
})

export const PasswordSetRequestBodySchema = t.Object({
  confpassword: t.Intersect([t.Unknown(), PasswordSchema]),
  password: t.Intersect([t.Unknown(), PasswordSchema]),
  token: EmailTokenSchema,
})

export const ScanOptionsRequestBodySchema = t.Object({
  scan_profile: t.Optional(
    t.UnionEnum(['safe', 'normal', 'full', 'lightning'], {
      description: "Override the target's `scan_profile`.\n",
      default: undefined,
    }),
  ),
})

export const ScheduledRequestBodySchema = t.Object({
  date_time: ScanDateTimeSchema,
  recurrence: t.Optional(RecurrenceSchema),
})

export const SiteRequestBodySchema = SiteSchema

export const SiteVerifyRequestBodySchema = t.Object({ type: VerificationTypeSchema })

export const SlackRequestBodySchema = SlackSchema

export const SubscriptionRequestBodySchema = SubscriptionSchema

export const TargetRequestBodySchema = TargetSchema

export const TargetIdsRequestBodySchema = TargetIdsSchema

export const TokenRequestBodySchema = t.Object({ token: t.Optional(TokenBodySchema) })

export const UserRequestBodySchema = t.Object({
  email: UserEmailSchema,
  is_admin: t.Optional(UserIsAdminSchema),
  name: UserNameSchema,
  title: t.Optional(UserTitleSchema),
})

export const WebhookRequestBodySchema = WebhookSchema
