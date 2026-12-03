import { t } from 'elysia'
import {
  APIKeySchema,
  AccountSchema,
  ActionSchema,
  ActionsSchema,
  ActivitySchema,
  AssetSchema,
  BillingSchema,
  EventSchema,
  FindingSchema,
  FrameworkSchema,
  IntegrationsSchema,
  InvoiceSchema,
  JiraFindingSchema,
  JiraIssuePrioritySchema,
  JiraIssueStatusSchema,
  JiraIssueTypeSchema,
  JiraProjectSchema,
  JiraScopeSchema,
  KeySchema,
  LabelSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
  PlanSchema,
  ScanSchema,
  ScheduledSchema,
  SiteSchema,
  SlackSchema,
  TargetIdsSchema,
  TargetSchema,
  TokenSchema,
  TtlSchema,
  UserSchema,
  VulnerabilityDefinitionSchema,
  WebhookSchema,
} from './schemas'

export const APIKeyResponseSchema = APIKeySchema

export const APIKeyListResponseSchema = t.Object({
  count: t.Optional(PaginationCountSchema),
  length: t.Optional(PaginationLengthSchema),
  page: t.Optional(PaginationPageSchema),
  page_total: t.Optional(PaginationPageTotalSchema),
  results: t.Optional(t.Array(KeySchema, { description: 'API key objects' })),
})

export const AccountResponseSchema = AccountSchema

export const ActionResponseSchema = ActionSchema

export const ActionsResponseSchema = ActionsSchema

export const ActivityResponseSchema = t.Array(ActivitySchema)

export const AssetResponseSchema = AssetSchema

export const AssetListResponseSchema = t.Object({
  count: t.Optional(PaginationCountSchema),
  length: t.Optional(PaginationLengthSchema),
  page: t.Optional(PaginationPageSchema),
  page_total: t.Optional(PaginationPageTotalSchema),
  results: t.Optional(t.Array(AssetSchema, { description: 'Asset objects.' })),
})

export const AverageFixTimeResponseSchema = t.Object({
  results: t.Optional(
    t.Object({
      high: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 2,
          description: 'Average fix time in seconds for high severity findings',
        }),
      ),
      low: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 3,
          description: 'Average fix time in seconds for low severity findings',
        }),
      ),
      medium: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 5,
          description: 'Average fix time in seconds for medium severity findings',
        }),
      ),
    }),
  ),
})

export const BadRequestErrorResponseSchema = t.Object({
  '<field name>': t.Optional(t.Array(t.String({ description: 'Error message' }))),
  non_field_errors: t.Optional(t.Array(t.String({ description: 'Error message' }))),
})

export const BadRequestErrorMessageResponseSchema = t.Object({
  error: t.Optional(t.String({ description: 'Error message' })),
})

export const BillingResponseSchema = BillingSchema

export const DatePageResponseSchema = t.Object({
  page: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Page number' })),
})

export const EndpointCSVResponseSchema = t.Void()

export const EventResponseSchema = EventSchema

export const EventListResponseSchema = t.Object({
  count: t.Optional(PaginationCountSchema),
  length: t.Optional(PaginationLengthSchema),
  page: t.Optional(PaginationPageSchema),
  page_total: t.Optional(PaginationPageTotalSchema),
  results: t.Optional(t.Array(EventSchema, { description: 'Event objects' })),
})

export const FindingResponseSchema = FindingSchema

export const FindingListResponseSchema = t.Object({
  count: t.Optional(PaginationCountSchema),
  length: t.Optional(PaginationLengthSchema),
  page: t.Optional(PaginationPageSchema),
  page_total: t.Optional(PaginationPageTotalSchema),
  results: t.Optional(t.Array(FindingSchema, { description: 'Finding objects.' })),
})

export const ForbiddenErrorResponseSchema = t.Object({
  detail: t.Optional(t.String({ description: 'Error message.' })),
})

export const FrameworkResponseSchema = FrameworkSchema

export const FrameworkListResponseSchema = t.Object({
  count: t.Optional(PaginationCountSchema),
  length: t.Optional(PaginationLengthSchema),
  page: t.Optional(PaginationPageSchema),
  page_total: t.Optional(PaginationPageTotalSchema),
  results: t.Optional(t.Array(FrameworkSchema, { description: 'Framework objects' })),
})

export const IntegrationsAccountResponseSchema = IntegrationsSchema

export const IntegrationsTargetResponseSchema = IntegrationsSchema

export const InternalServerErrorResponseSchema = t.Object(
  { detail: t.Optional(t.String()) },
  { example: { detail: 'Internal server error.' } },
)

export const InvoiceResponseSchema = InvoiceSchema

export const JiraCloudFindingResponseSchema = JiraFindingSchema

export const JiraCloudScopeResponseSchema = JiraScopeSchema

export const JiraIssuePriorityListResponseSchema = t.Array(JiraIssuePrioritySchema)

export const JiraIssueStatusListResponseSchema = t.Array(JiraIssueStatusSchema)

export const JiraIssueTypeListResponseSchema = t.Array(JiraIssueTypeSchema)

export const JiraProjectListResponseSchema = t.Array(JiraProjectSchema)

export const JiraServerFindingResponseSchema = JiraFindingSchema

export const JiraServerScopeResponseSchema = JiraScopeSchema

export const LabelResponseSchema = LabelSchema

export const LabelListResponseSchema = t.Object({
  count: t.Optional(PaginationCountSchema),
  length: t.Optional(PaginationLengthSchema),
  page: t.Optional(PaginationPageSchema),
  page_total: t.Optional(PaginationPageTotalSchema),
  results: t.Optional(t.Array(LabelSchema, { description: 'label objects.' })),
})

export const NeedsAttentionPieResponseSchema = t.Object({
  '0': t.Optional(
    t.Object(
      {
        '0': t.Optional(
          t.String({ description: 'needing attention', default: 'needing attention' }),
        ),
        '1': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Number of targets' })),
        '2': t.Optional(t.String({ description: 'needs_atention', default: 'needs_atention' })),
      },
      {
        description:
          'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
      },
    ),
  ),
  '1': t.Optional(
    t.Object(
      {
        '0': t.Optional(t.String({ description: 'no issues found', default: 'no issues found' })),
        '1': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Number of targets' })),
        '2': t.Optional(t.String({ description: 'no_issues_found', default: 'no_issues_found' })),
      },
      {
        description:
          'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
      },
    ),
  ),
})

export const NeedsAttentionTopResponseSchema = t.Array(
  t.Object({
    highs: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description: 'Number of high severity findings',
      }),
    ),
    id: t.Optional(t.String({ example: 'QJxMvgPebu0e', description: 'Target id' })),
    lows: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 4,
        description: 'Number of low severity findings',
      }),
    ),
    mediums: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 8,
        description: 'Number of medium severity findings',
      }),
    ),
    name: t.Optional(t.String({ example: 'Probely', description: 'Name' })),
    url: t.Optional(t.String({ example: 'https://probely.com', description: "Target's site URL" })),
  }),
)

export const NoContentResponseSchema = t.Void()

export const NotFoundErrorResponseSchema = t.Object({
  detail: t.Optional(t.String({ description: 'Not found.' })),
})

export const PlanListResponseSchema = t.Array(PlanSchema)

export const ReportResponseSchema = t.Void()

export const RiskTrendResponseSchema = t.Array(
  t.Object({
    '0': t.Optional(t.Date({ description: 'Date time' })),
    '1': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Risk score' })),
  }),
)

export const ScanResponseSchema = ScanSchema

export const ScanDatesResponseSchema = t.Array(t.Date(), {
  example: ['2017-06-12', '2017-06-22'],
  description: 'Dates for which there are scans',
})

export const ScanListResponseSchema = t.Object({
  count: t.Optional(PaginationCountSchema),
  length: t.Optional(PaginationLengthSchema),
  page: t.Optional(PaginationPageSchema),
  page_total: t.Optional(PaginationPageTotalSchema),
  results: t.Optional(t.Array(ScanSchema, { description: 'Scan objects' })),
})

export const ScheduledResponseSchema = ScheduledSchema

export const ScheduledArrayResponseSchema = t.Object({
  results: t.Optional(t.Array(ScheduledSchema, { description: 'Scheduled scan objects' })),
})

export const ScheduledListResponseSchema = t.Object({
  count: t.Optional(PaginationCountSchema),
  length: t.Optional(PaginationLengthSchema),
  page: t.Optional(PaginationPageSchema),
  page_total: t.Optional(PaginationPageTotalSchema),
  results: t.Optional(t.Array(ScheduledSchema, { description: 'Scheduled scan objects' })),
})

export const SeverityTrendResponseSchema = t.Object({
  results: t.Optional(
    t.Object({
      high: t.Optional(
        t.Array(
          t.Object({
            '0': t.Optional(t.Date({ description: 'Date time' })),
            '1': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Risk score' })),
          }),
        ),
      ),
      low: t.Optional(
        t.Array(
          t.Object({
            '0': t.Optional(t.Date({ description: 'Date time' })),
            '1': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Risk score' })),
          }),
        ),
      ),
      medium: t.Optional(
        t.Array(
          t.Object({
            '0': t.Optional(t.Date({ description: 'Date time' })),
            '1': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Risk score' })),
          }),
        ),
      ),
    }),
  ),
  step: t.Optional(t.Number({ format: 'float', example: 86400, description: '' })),
})

export const SiteResponseSchema = SiteSchema

export const SlackResponseSchema = SlackSchema

export const SuccessResponseSchema = t.Void()

export const SuccessMessageResponseSchema = t.Object({
  message: t.Optional(t.String({ description: 'Message' })),
})

export const TargetResponseSchema = TargetSchema

export const TargetIdsResponseSchema = TargetIdsSchema

export const TargetListResponseSchema = t.Object({
  length: t.Optional(PaginationLengthSchema),
  page: t.Optional(PaginationPageSchema),
  page_total: t.Optional(PaginationPageTotalSchema),
  pagination_count: t.Optional(PaginationCountSchema),
  results: t.Optional(t.Array(TargetSchema, { description: 'Target objects' })),
})

export const TokenResponseSchema = t.Object({
  token: t.Optional(TokenSchema),
  ttl: t.Optional(TtlSchema),
})

export const TopVulnsResponseSchema = t.Array(
  t.Object({
    '0': t.Optional(t.String({ description: 'Vulnerability name' })),
    '1': t.Optional(t.String({ description: 'Vulnerability count' })),
  }),
)

export const UnauthorizedErrorResponseSchema = t.Object(
  { detail: t.Optional(t.String()) },
  { example: { detail: 'Authentication credentials were not provided.' } },
)

export const UserResponseSchema = UserSchema

export const UserListResponseSchema = t.Object({
  count: t.Optional(PaginationCountSchema),
  length: t.Optional(PaginationLengthSchema),
  page: t.Optional(PaginationPageSchema),
  page_total: t.Optional(PaginationPageTotalSchema),
  results: t.Optional(t.Array(UserSchema, { description: 'User objects' })),
})

export const VulnerabilityDefinitionResponseSchema = VulnerabilityDefinitionSchema

export const VulnerabilityDefinitionListResponseSchema = t.Object({
  count: t.Optional(PaginationCountSchema),
  length: t.Optional(PaginationLengthSchema),
  page: t.Optional(PaginationPageSchema),
  page_total: t.Optional(PaginationPageTotalSchema),
  results: t.Optional(
    t.Array(VulnerabilityDefinitionSchema, { description: 'Vulnerability definition objects.' }),
  ),
})

export const WebhookResponseSchema = WebhookSchema

export const WebhookListResponseSchema = t.Object({
  count: t.Optional(PaginationCountSchema),
  length: t.Optional(PaginationLengthSchema),
  page: t.Optional(PaginationPageSchema),
  page_total: t.Optional(PaginationPageTotalSchema),
  results: t.Optional(t.Array(WebhookSchema, { description: 'Webhook objects' })),
})
