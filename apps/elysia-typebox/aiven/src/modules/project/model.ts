import { t, type UnwrapSchema } from 'elysia'

export const ProjectModel = {
  AIGatewayKeyListParams: t.Object({ project: t.String() }),
  AIGatewayKeyListQuery: t.Object({
    include_revoked: t.Optional(t.Boolean()),
    include_expired: t.Optional(t.Boolean()),
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 30, maximum: 999 })),
    order_by: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    owner_user_id: t.Optional(t.String()),
    owner_type: t.Optional(t.UnionEnum(['human', 'application_user'], { default: undefined })),
  }),
  AIGatewayKeyListResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('bad_request', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'bad_request: Bad request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayKeyListResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('feature_not_enabled', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayKeyListResponse503: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('ai_gateway_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'ai_gateway_unavailable: The AI Gateway cannot answer right now, try again later',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayKeyCreateParams: t.Object({ project: t.String() }),
  AIGatewayKeyCreateResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['bad_request', 'ai_gateway_invalid_key_owner'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'bad_request: Bad request. ai_gateway_invalid_key_owner: The user is not an active member of this organization',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayKeyCreateResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(
              [
                'request_forbidden',
                'feature_not_enabled',
                'ai_gateway_key_budget_above_default',
                'ai_gateway_key_budget_unlimited_needs_organization_admin',
                'ai_gateway_key_budget_exception_needs_organization_admin',
                'ai_gateway_key_budget_reset_needs_organization_admin',
              ],
              {
                title:
                  'Machine processable error code. Clients must be prepared to handle new codes.',
                description:
                  "request_forbidden: Not authorized to view the request. feature_not_enabled: This feature is not enabled in your context, please contact support to enable it. ai_gateway_key_budget_above_default: Only an organization admin can set an AI Gateway key budget above the organization's default key budget. ai_gateway_key_budget_unlimited_needs_organization_admin: Only an organization admin can exempt an AI Gateway key from the organization's default key budget. ai_gateway_key_budget_exception_needs_organization_admin: Only an organization admin can change an AI Gateway key budget that an organization admin set. ai_gateway_key_budget_reset_needs_organization_admin: Only an organization admin can reset an AI Gateway key budget to the organization's default",
                default: undefined,
              },
            ),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayKeyCreateResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('ai_gateway_budget_setup_required', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                "ai_gateway_budget_setup_required: The organization's AI Gateway budgets are not set up: an organization admin must set a monthly default key budget first",
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayKeyCreateResponse503: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('ai_gateway_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'ai_gateway_unavailable: The AI Gateway cannot answer right now, try again later',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayKeyGetParams: t.Object({ project: t.String(), key_id: t.String() }),
  AIGatewayKeyGetResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('feature_not_enabled', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayKeyGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('ai_gateway_key_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'ai_gateway_key_not_found: No such AI Gateway key exists in the project',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayKeyGetResponse503: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('ai_gateway_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'ai_gateway_unavailable: The AI Gateway cannot answer right now, try again later',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayKeyRevokeParams: t.Object({ project: t.String(), key_id: t.String() }),
  AIGatewayKeyRevokeResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('feature_not_enabled', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayKeyRevokeResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('ai_gateway_key_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'ai_gateway_key_not_found: No such AI Gateway key exists in the project',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayKeyRevokeResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('ai_gateway_key_not_active', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'ai_gateway_key_not_active: The AI Gateway key has expired or has been revoked',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayKeyRevokeResponse503: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('ai_gateway_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'ai_gateway_unavailable: The AI Gateway cannot answer right now, try again later',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayKeyUpdateParams: t.Object({ project: t.String(), key_id: t.String() }),
  AIGatewayKeyUpdateResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['bad_request', 'ai_gateway_invalid_key_owner'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'bad_request: Bad request. ai_gateway_invalid_key_owner: The user is not an active member of this organization',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayKeyUpdateResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(
              [
                'request_forbidden',
                'feature_not_enabled',
                'ai_gateway_key_budget_above_default',
                'ai_gateway_key_budget_unlimited_needs_organization_admin',
                'ai_gateway_key_budget_exception_needs_organization_admin',
                'ai_gateway_key_budget_reset_needs_organization_admin',
              ],
              {
                title:
                  'Machine processable error code. Clients must be prepared to handle new codes.',
                description:
                  "request_forbidden: Not authorized to view the request. feature_not_enabled: This feature is not enabled in your context, please contact support to enable it. ai_gateway_key_budget_above_default: Only an organization admin can set an AI Gateway key budget above the organization's default key budget. ai_gateway_key_budget_unlimited_needs_organization_admin: Only an organization admin can exempt an AI Gateway key from the organization's default key budget. ai_gateway_key_budget_exception_needs_organization_admin: Only an organization admin can change an AI Gateway key budget that an organization admin set. ai_gateway_key_budget_reset_needs_organization_admin: Only an organization admin can reset an AI Gateway key budget to the organization's default",
                default: undefined,
              },
            ),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayKeyUpdateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('ai_gateway_key_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'ai_gateway_key_not_found: No such AI Gateway key exists in the project',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayKeyUpdateResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['ai_gateway_key_not_active', 'ai_gateway_budget_setup_required'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                "ai_gateway_key_not_active: The AI Gateway key has expired or has been revoked. ai_gateway_budget_setup_required: The organization's AI Gateway budgets are not set up: an organization admin must set a monthly default key budget first",
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayKeyUpdateResponse503: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('ai_gateway_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'ai_gateway_unavailable: The AI Gateway cannot answer right now, try again later',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayKeyOwnerListParams: t.Object({ project: t.String() }),
  AIGatewayKeyOwnerListQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 30, maximum: 999 })),
    order_by: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
  }),
  AIGatewayKeyOwnerListResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('bad_request', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'bad_request: Bad request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayKeyOwnerListResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['request_forbidden', 'feature_not_enabled'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'request_forbidden: Not authorized to view the request. feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayModelListParams: t.Object({ project: t.String() }),
  AIGatewayModelListResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('feature_not_enabled', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayModelListResponse503: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('ai_gateway_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'ai_gateway_unavailable: The AI Gateway cannot answer right now, try again later',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayProjectBudgetGetParams: t.Object({ project: t.String() }),
  AIGatewayProjectBudgetGetResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('feature_not_enabled', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayProjectBudgetGetResponse503: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('ai_gateway_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'ai_gateway_unavailable: The AI Gateway cannot answer right now, try again later',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayProjectBudgetSetParams: t.Object({ project: t.String() }),
  AIGatewayProjectBudgetSetResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('bad_request', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'bad_request: Bad request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayProjectBudgetSetResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(
              ['feature_not_enabled', 'ai_gateway_project_budget_needs_organization_admin'],
              {
                title:
                  'Machine processable error code. Clients must be prepared to handle new codes.',
                description:
                  'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it. ai_gateway_project_budget_needs_organization_admin: Only an organization admin can set an AI Gateway project budget',
                default: undefined,
              },
            ),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayProjectBudgetSetResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(
              ['ai_gateway_budget_setup_required', 'ai_gateway_project_in_other_organization'],
              {
                title:
                  'Machine processable error code. Clients must be prepared to handle new codes.',
                description:
                  "ai_gateway_budget_setup_required: The organization's AI Gateway budgets are not set up: an organization admin must set a monthly default key budget first. ai_gateway_project_in_other_organization: The project still has an AI Gateway budget in the organization it belonged to before",
                default: undefined,
              },
            ),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayProjectBudgetSetResponse503: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('ai_gateway_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'ai_gateway_unavailable: The AI Gateway cannot answer right now, try again later',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayUsageGetParams: t.Object({ project: t.String() }),
  AIGatewayUsageGetQuery: t.Object({
    key_id: t.Optional(t.String()),
    starting_time: t.Optional(t.String()),
    ending_time: t.Optional(t.String()),
    granularity: t.Optional(t.UnionEnum(['minute', 'hour', 'day'], { default: 'day' })),
  }),
  AIGatewayUsageGetResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['invalid_granularity', 'invalid_time_range'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'invalid_granularity: The requested granularity is not one the endpoint supports. invalid_time_range: The requested time range is malformed, reversed or longer than the endpoint allows',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayUsageGetResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('feature_not_enabled', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayUsageGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('ai_gateway_key_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'ai_gateway_key_not_found: No such AI Gateway key exists in the project',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayUsageGetResponse503: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('ai_gateway_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'ai_gateway_unavailable: The AI Gateway cannot answer right now, try again later',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ListProjectCloudsParams: t.Object({ project: t.String() }),
  ListProjectCloudsQuery: t.Object({ sort_by_proximity: t.Optional(t.Boolean({ default: true })) }),
  ListProjectVpcPeeringConnectionTypesParams: t.Object({ project: t.String() }),
  ProjectAlertsListParams: t.Object({ project: t.String() }),
  ProjectCreateResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('project_already_exists', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'project_already_exists: Project already exists',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ProjectGetParams: t.Object({ project: t.String() }),
  ProjectUpdateParams: t.Object({ project: t.String() }),
  ProjectDeleteParams: t.Object({ project: t.String() }),
  ProjectDownloadSBOMReportParams: t.Object({
    project: t.String(),
    file_format: t.String(),
    download_cookie: t.String(),
  }),
  ProjectGenerateSbomDownloadUrlParams: t.Object({ project: t.String(), file_format: t.String() }),
  ProjectGetEventLogsParams: t.Object({ project: t.String() }),
  ProjectInviteParams: t.Object({ project: t.String() }),
  ProjectInviteAcceptParams: t.Object({
    project: t.String(),
    invite_verification_code: t.String(),
  }),
  ProjectInviteDeleteParams: t.Object({
    project: t.String(),
    invite_verification_code: t.String(),
  }),
  ProjectPrivatelinkAvailabilityListParams: t.Object({ project: t.String() }),
  ProjectServicePlanListParams: t.Object({ project: t.String(), service_type: t.String() }),
  ProjectServicePlanPriceGetParams: t.Object({
    project: t.String(),
    service_type: t.String(),
    service_plan: t.String(),
    cloud: t.String(),
  }),
  ProjectServicePlanSpecsGetParams: t.Object({
    project: t.String(),
    service_type: t.String(),
    service_plan: t.String(),
  }),
  ProjectServiceTypesGetParams: t.Object({ project: t.String(), service_type: t.String() }),
  ProjectServiceTypesListParams: t.Object({ project: t.String() }),
  ProjectTagsListParams: t.Object({ project: t.String() }),
  ProjectTagsReplaceParams: t.Object({ project: t.String() }),
  ProjectTagsUpdateParams: t.Object({ project: t.String() }),
  ProjectUserListParams: t.Object({ project: t.String() }),
  ProjectUserUpdateParams: t.Object({ project: t.String(), user_email: t.String() }),
  ProjectUserRemoveParams: t.Object({ project: t.String(), user_email: t.String() }),
  VpcListParams: t.Object({ project: t.String() }),
  VpcCreateParams: t.Object({ project: t.String() }),
  VpcGetParams: t.Object({ project: t.String(), project_vpc_id: t.String() }),
  VpcDeleteParams: t.Object({ project: t.String(), project_vpc_id: t.String() }),
  VpcPeeringConnectionCreateParams: t.Object({ project: t.String(), project_vpc_id: t.String() }),
  VpcPeeringConnectionDeleteParams: t.Object({
    project: t.String(),
    project_vpc_id: t.String(),
    peer_cloud_account: t.String(),
    peer_vpc: t.String(),
  }),
  VpcPeeringConnectionUpdateParams: t.Object({ project: t.String(), project_vpc_id: t.String() }),
  VpcPeeringConnectionWithRegionDeleteParams: t.Object({
    project: t.String(),
    project_vpc_id: t.String(),
    peer_cloud_account: t.String(),
    peer_vpc: t.String(),
    peer_region: t.String(),
  }),
  VpcPeeringConnectionWithResourceGroupDeleteParams: t.Object({
    project: t.String(),
    project_vpc_id: t.String(),
    peer_cloud_account: t.String(),
    peer_resource_group: t.String(),
    peer_vpc: t.String(),
  }),
  VpcPeeringConnectionsRefreshParams: t.Object({ project: t.String(), project_vpc_id: t.String() }),
  ProjectCreditsListParams: t.Object({ project: t.String() }),
  ProjectCreditsListResponse410: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('retired_api_endpoint', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'retired_api_endpoint: This endpoint has been removed.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ProjectCreditsClaimParams: t.Object({ project: t.String() }),
  ProjectInvoiceGetParams: t.Object({
    project: t.String(),
    invoice_number: t.String(),
    download_cookie: t.String(),
  }),
  ProjectInvoiceGetResponse410: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('retired_api_endpoint', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'retired_api_endpoint: This endpoint has been removed.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ProjectInvoiceListParams: t.Object({ project: t.String() }),
  ProjectInvoiceListResponse410: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('retired_api_endpoint', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'retired_api_endpoint: This endpoint has been removed.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ProjectKmsGetCAParams: t.Object({ project: t.String() }),
  CMKAccessCheckTriggerParams: t.Object({ project: t.String(), cmk_id: t.String() }),
  CMKAccessCheckTriggerResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('invalid_cmk_id', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'invalid_cmk_id: Invalid CMK ID format',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CMKAccessCheckTriggerResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('feature_not_enabled', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CMKAccessCheckTriggerResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('project_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'project_not_found: Project not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CMKAccessorsListParams: t.Object({ project: t.String() }),
  CMKAccessorsListResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('feature_not_enabled', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CMKAccessorsListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('project_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'project_not_found: Project not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CMKListParams: t.Object({ project: t.String() }),
  CMKListResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('feature_not_enabled', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CMKListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('project_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'project_not_found: Project not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CMKCreateParams: t.Object({ project: t.String() }),
  CMKCreateResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('feature_not_enabled', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CMKCreateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('project_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'project_not_found: Project not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CMKGetParams: t.Object({ project: t.String(), cmk_id: t.String() }),
  CMKGetResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('invalid_cmk_id', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'invalid_cmk_id: Invalid CMK ID format',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CMKGetResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('feature_not_enabled', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CMKGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('project_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'project_not_found: Project not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CMKUpdateParams: t.Object({ project: t.String(), cmk_id: t.String() }),
  CMKUpdateResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('invalid_cmk_id', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'invalid_cmk_id: Invalid CMK ID format',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CMKUpdateResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('feature_not_enabled', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CMKUpdateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('project_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'project_not_found: Project not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CMKDeleteParams: t.Object({ project: t.String(), cmk_id: t.String() }),
  CMKDeleteResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('invalid_cmk_id', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'invalid_cmk_id: Invalid CMK ID format',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CMKDeleteResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('feature_not_enabled', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CMKDeleteResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('project_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'project_not_found: Project not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CMKServiceAssociationsListParams: t.Object({ project: t.String(), cmk_id: t.String() }),
  CMKServiceAssociationsListResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('invalid_cmk_id', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'invalid_cmk_id: Invalid CMK ID format',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CMKServiceAssociationsListResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('feature_not_enabled', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CMKServiceAssociationsListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('project_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'project_not_found: Project not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceApplicationRedeployParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceApplicationRedeployResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('invalid_service', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'invalid_service: Operation not permitted for service',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceApplicationRedeployResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('user_role_not_allowed_to_perform_operation', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'user_role_not_allowed_to_perform_operation: User is not allowed to perform the operation with their current role.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceApplicationRedeployResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('invalid_service_type', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'invalid_service_type: Invalid service type for this operation',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceClickHouseCurrentQueriesParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceClickHouseQueryParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceClickHouseDatabaseListParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceClickHouseDatabaseCreateParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceClickHouseDatabaseDeleteParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    database: t.String(),
  }),
  ServiceClickHousePasswordResetParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    user_uuid: t.String(),
  }),
  ServiceClickHouseQueryStatsParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceClickHouseQueryStatsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    order_by: t.Optional(
      t.UnionEnum(
        [
          'calls:asc',
          'calls:desc',
          'min_time:asc',
          'min_time:desc',
          'max_time:asc',
          'max_time:desc',
          'mean_time:asc',
          'mean_time:desc',
          'p95_time:asc',
          'p95_time:desc',
          'stddev_time:asc',
          'stddev_time:desc',
          'total_time:asc',
          'total_time:desc',
        ],
        { default: 'total_time:desc' },
      ),
    ),
  }),
  ServiceClickHouseRoleDeleteParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    role_uuid: t.String(),
  }),
  ServiceClickHouseRoleListParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceClickHouseTieredStorageSummaryParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceClickHouseUserListParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceClickHouseUserCreateParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceClickHouseUserDeleteParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    user_uuid: t.String(),
  }),
  ServiceFlinkCancelApplicationDeploymentParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
    deployment_id: t.String(),
  }),
  ServiceFlinkCancelJarApplicationDeploymentParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
    deployment_id: t.String(),
  }),
  ServiceFlinkListApplicationsParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceFlinkCreateApplicationParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceFlinkListApplicationDeploymentsParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
  }),
  ServiceFlinkCreateApplicationDeploymentParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
  }),
  ServiceFlinkCreateApplicationVersionParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
  }),
  ServiceFlinkListJarApplicationsParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceFlinkCreateJarApplicationParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceFlinkListJarApplicationDeploymentsParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
  }),
  ServiceFlinkCreateJarApplicationDeploymentParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
  }),
  ServiceFlinkCreateJarApplicationVersionParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
  }),
  ServiceFlinkGetApplicationParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
  }),
  ServiceFlinkUpdateApplicationParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
  }),
  ServiceFlinkDeleteApplicationParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
  }),
  ServiceFlinkGetApplicationDeploymentParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
    deployment_id: t.String(),
  }),
  ServiceFlinkDeleteApplicationDeploymentParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
    deployment_id: t.String(),
  }),
  ServiceFlinkGetApplicationVersionParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
    application_version_id: t.String(),
  }),
  ServiceFlinkDeleteApplicationVersionParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
    application_version_id: t.String(),
  }),
  ServiceFlinkGetJarApplicationParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
  }),
  ServiceFlinkUpdateJarApplicationParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
  }),
  ServiceFlinkDeleteJarApplicationParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
  }),
  ServiceFlinkGetJarApplicationDeploymentParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
    deployment_id: t.String(),
  }),
  ServiceFlinkDeleteJarApplicationDeploymentParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
    deployment_id: t.String(),
  }),
  ServiceFlinkGetJarApplicationVersionParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
    application_version_id: t.String(),
  }),
  ServiceFlinkDeleteJarApplicationVersionParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
    application_version_id: t.String(),
  }),
  ServiceFlinkJobDetailsParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    job_id: t.String(),
  }),
  ServiceFlinkJobsListParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceFlinkOverviewParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceFlinkStopApplicationDeploymentParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
    deployment_id: t.String(),
  }),
  ServiceFlinkStopJarApplicationDeploymentParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
    deployment_id: t.String(),
  }),
  ServiceFlinkValidateApplicationVersionParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    application_id: t.String(),
  }),
  ServiceKafkaAclListParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceKafkaAclListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'service_not_found: Service not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaAclAddParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceKafkaAclAddResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_acl_too_many', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'service_acl_too_many: Maximum number of service ACLs reached',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaAclDeleteParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    kafka_acl_id: t.String(),
  }),
  ServiceKafkaAclDeleteResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_acl_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'service_acl_not_found: No such service ACL exists',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaConnectListParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceKafkaConnectCreateConnectorParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceKafkaConnectEditConnectorParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    connector_name: t.String(),
  }),
  ServiceKafkaConnectDeleteConnectorParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    connector_name: t.String(),
  }),
  ServiceKafkaConnectGetAvailableConnectorsParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceKafkaConnectGetConnectorConfigurationParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    connector_name: t.String(),
  }),
  ServiceKafkaConnectGetConnectorStatusParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    connector_name: t.String(),
  }),
  ServiceKafkaConnectPauseConnectorParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    connector_name: t.String(),
  }),
  ServiceKafkaConnectRestartConnectorParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    connector_name: t.String(),
  }),
  ServiceKafkaConnectRestartConnectorTaskParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    connector_name: t.String(),
    task_id: t.String(),
  }),
  ServiceKafkaConnectResumeConnectorParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    connector_name: t.String(),
  }),
  ServiceKafkaConnectStopConnectorParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    connector_name: t.String(),
  }),
  ServiceKafkaConnectValidateCustomPluginClassesParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceKafkaConnectValidateCustomPluginClassesResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('bad_request', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'bad_request: Bad request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaConnectValidateCustomPluginClassesResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('permission_denied', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'permission_denied: Permission denied',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaConnectValidateCustomPluginClassesResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('custom_plugin_file_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'custom_plugin_file_not_found: Custom plugin file not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaNativeAclListParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceKafkaNativeAclListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'service_not_found: Service not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaNativeAclListResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_maintenance_required', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'service_maintenance_required: The service does not support the functionality. A maintenance update is required.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaNativeAclAddParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceKafkaNativeAclAddResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_acl_too_many', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'service_acl_too_many: Maximum number of service ACLs reached',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaNativeAclAddResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('kafka_acl_not_supported', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'kafka_acl_not_supported: Unsupported Kafka-native ACL',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaNativeAclGetParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    kafka_acl_id: t.String(),
  }),
  ServiceKafkaNativeAclGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_acl_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'service_acl_not_found: No such service ACL exists',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaNativeAclDeleteParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    kafka_acl_id: t.String(),
  }),
  ServiceKafkaNativeAclDeleteResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_acl_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'service_acl_not_found: No such service ACL exists',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaQuotaListParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceKafkaQuotaCreateParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceKafkaQuotaDeleteParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceKafkaQuotaDeleteQuery: t.Object({
    'client-id': t.Optional(t.String()),
    user: t.Optional(t.String()),
  }),
  ServiceKafkaQuotaDescribeParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceKafkaQuotaDescribeQuery: t.Object({
    'client-id': t.Optional(t.String()),
    user: t.Optional(t.String()),
  }),
  ServiceKafkaTieredStorageStorageUsageByTopicParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceKafkaTieredStorageStorageUsageTotalParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceKafkaTieredStorageSummaryParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceKafkaTopicListParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceKafkaTopicCreateParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceKafkaTopicCreateResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('kafka_topic_invalid_config', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'kafka_topic_invalid_config: Topic configuration either invalid or conflicting with kafka setup',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaTopicCreateResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('kafka_topic_already_exists', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'kafka_topic_already_exists: Topic already exists and cannot be created',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaTopicCreateResponse503: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('kafka_service_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'kafka_service_unavailable: Kafka service is currently unavailable',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaTopicGetParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    topic_name: t.String(),
  }),
  ServiceKafkaTopicGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('kafka_topic_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'kafka_topic_not_found: No such topic exists',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaTopicGetResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('kafka_topic_not_synchronized', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'kafka_topic_not_synchronized: Topic state is not synchronized',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaTopicUpdateParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    topic_name: t.String(),
  }),
  ServiceKafkaTopicUpdateResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('kafka_topic_invalid_config', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'kafka_topic_invalid_config: Topic configuration either invalid or conflicting with kafka setup',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaTopicUpdateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('kafka_topic_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'kafka_topic_not_found: No such topic exists',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaTopicUpdateResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('kafka_partition_reassignment_in_progress', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'kafka_partition_reassignment_in_progress: Unable to update partitions during partition reassignment',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaTopicUpdateResponse503: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('kafka_service_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'kafka_service_unavailable: Kafka service is currently unavailable',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaTopicDeleteParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    topic_name: t.String(),
  }),
  ServiceKafkaTopicDeleteResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('kafka_topic_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'kafka_topic_not_found: No such topic exists',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaTopicDeleteResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('kafka_topic_reserved', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'kafka_topic_reserved: Topic is reserved for internal use',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaTopicDeleteResponse503: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('kafka_service_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'kafka_service_unavailable: Kafka service is currently unavailable',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceKafkaTopicMessageListParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    topic_name: t.String(),
  }),
  ServiceKafkaTopicMessageProduceParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    topic_name: t.String(),
  }),
  ServiceSchemaRegistryAclListParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceSchemaRegistryAclAddParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceSchemaRegistryAclAddResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_acl_too_many', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'service_acl_too_many: Maximum number of service ACLs reached',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceSchemaRegistryAclDeleteParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    schema_registry_acl_id: t.String(),
  }),
  ServiceSchemaRegistryCompatibilityParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    subject_name: t.String(),
    version_id: t.String(),
  }),
  ServiceSchemaRegistryGlobalConfigGetParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceSchemaRegistryGlobalConfigPutParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceSchemaRegistrySchemaGetParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    schema_id: t.String(),
  }),
  ServiceSchemaRegistrySubjectConfigGetParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    subject_name: t.String(),
  }),
  ServiceSchemaRegistrySubjectConfigPutParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    subject_name: t.String(),
  }),
  ServiceSchemaRegistrySubjectDeleteParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    subject_name: t.String(),
  }),
  ServiceSchemaRegistrySubjectVersionGetParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    subject_name: t.String(),
    version_id: t.String(),
  }),
  ServiceSchemaRegistrySubjectVersionDeleteParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    subject_name: t.String(),
    version_id: t.String(),
  }),
  ServiceSchemaRegistrySubjectVersionsGetParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    subject_name: t.String(),
  }),
  ServiceSchemaRegistrySubjectVersionPostParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    subject_name: t.String(),
  }),
  ServiceSchemaRegistrySubjectVersionSchemaGetParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    subject_name: t.String(),
    version_id: t.String(),
  }),
  ServiceSchemaRegistrySubjectsParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceKafkaMirrorMakerGetReplicationFlowsParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceKafkaMirrorMakerCreateReplicationFlowParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceKafkaMirrorMakerGetReplicationFlowParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    source_cluster: t.String(),
    target_cluster: t.String(),
  }),
  ServiceKafkaMirrorMakerPatchReplicationFlowParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    source_cluster: t.String(),
    target_cluster: t.String(),
  }),
  ServiceKafkaMirrorMakerDeleteReplicationFlowParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    source_cluster: t.String(),
    target_cluster: t.String(),
  }),
  MySQLServiceQueryStatisticsParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceOpenSearchAclGetParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceOpenSearchAclUpdateParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceOpenSearchAclSetParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceOpenSearchIndexCloseParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    index_pattern: t.String(),
  }),
  ServiceOpenSearchIndexCloseResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('index_close_failed', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'index_close_failed: Index close failed',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpenSearchIndexCloseResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('not_powered', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'not_powered: Service is not powered',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpenSearchIndexCloseResponse429: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_too_many_requests', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpenSearchIndexCloseResponse502: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_service_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpenSearchIndexCloseMultipleParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceOpenSearchIndexCloseMultipleResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('not_powered', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'not_powered: Service is not powered',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpenSearchIndexDeleteParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    index_pattern: t.String(),
  }),
  ServiceOpenSearchIndexDeleteResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_delete_system_index', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_delete_system_index: Index can not be deleted through Aiven API',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpenSearchIndexDeleteResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('index_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'index_not_found: Index not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpenSearchIndexDeleteResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('not_powered', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'not_powered: Service is not powered',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpenSearchIndexDeleteResponse429: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_too_many_requests', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpenSearchIndexDeleteResponse502: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_service_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpenSearchIndexListParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceOpenSearchIndexListResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('not_powered', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'not_powered: Service is not powered',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpenSearchIndexOpenParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    index_pattern: t.String(),
  }),
  ServiceOpenSearchIndexOpenResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('not_powered', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'not_powered: Service is not powered',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpenSearchIndexOpenResponse429: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_too_many_requests', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpenSearchIndexOpenResponse502: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_service_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpenSearchIndexOpenMultipleParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceOpenSearchIndexOpenMultipleResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('not_powered', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'not_powered: Service is not powered',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpenSearchSecurityGetParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceOpenSearchSecurityResetParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceOpenSearchSecuritySetParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceOpensearchCustomRepoShowSnapshotParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    repository_name: t.String(),
    snapshot_name: t.String(),
  }),
  ServiceOpensearchCustomRepoShowSnapshotResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('repository_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'repository_not_found: Repository not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoShowSnapshotResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('not_powered', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'not_powered: Service is not powered',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoShowSnapshotResponse429: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_too_many_requests', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoShowSnapshotResponse502: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_service_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoCreateSnapshotParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    repository_name: t.String(),
    snapshot_name: t.String(),
  }),
  ServiceOpensearchCustomRepoCreateSnapshotResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('snapshot_creation_failed', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'snapshot_creation_failed: Snapshot creation failed',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoCreateSnapshotResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('repository_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'repository_not_found: Repository not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoCreateSnapshotResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('not_powered', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'not_powered: Service is not powered',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoCreateSnapshotResponse429: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_too_many_requests', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoCreateSnapshotResponse502: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_service_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoDeleteSnapshotParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    repository_name: t.String(),
    snapshot_name: t.String(),
  }),
  ServiceOpensearchCustomRepoDeleteSnapshotResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('snapshot_deletion_failed', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'snapshot_deletion_failed: Unable to delete snapshot',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoDeleteSnapshotResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('repository_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'repository_not_found: Repository not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoDeleteSnapshotResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('not_powered', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'not_powered: Service is not powered',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoDeleteSnapshotResponse429: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_too_many_requests', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoDeleteSnapshotResponse502: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_service_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoListSnapshotsParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    repository_name: t.String(),
  }),
  ServiceOpensearchCustomRepoListSnapshotsResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('repository_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'repository_not_found: Repository not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoListSnapshotsResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('not_powered', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'not_powered: Service is not powered',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoListSnapshotsResponse429: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_too_many_requests', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoListSnapshotsResponse502: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_service_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoNameVerifyParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    repository_name: t.String(),
  }),
  ServiceOpensearchCustomRepoNameVerifyResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('snapshot_deletion_failed', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'snapshot_deletion_failed: Unable to delete snapshot',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoNameVerifyResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('repository_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'repository_not_found: Repository not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoNameVerifyResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('not_powered', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'not_powered: Service is not powered',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoNameVerifyResponse429: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_too_many_requests', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoNameVerifyResponse502: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_service_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoRestoreSnapshotParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    repository_name: t.String(),
    snapshot_name: t.String(),
  }),
  ServiceOpensearchCustomRepoRestoreSnapshotResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('snapshot_restoration_failed', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'snapshot_restoration_failed: Snapshot restoration failed',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoRestoreSnapshotResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('repository_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'repository_not_found: Repository not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoRestoreSnapshotResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('not_powered', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'not_powered: Service is not powered',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoRestoreSnapshotResponse429: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_too_many_requests', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoRestoreSnapshotResponse500: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_internal_server_error', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_internal_server_error: OpenSearch service is not able to process the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoRestoreSnapshotResponse502: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_service_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoRestoreSnapshotCheckParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    repository_name: t.String(),
    snapshot_name: t.String(),
  }),
  ServiceOpensearchCustomRepoRestoreSnapshotCheckResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('snapshot_restoration_failed', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'snapshot_restoration_failed: Snapshot restoration failed',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoRestoreSnapshotCheckResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('repository_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'repository_not_found: Repository not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoRestoreSnapshotCheckResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('not_powered', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'not_powered: Service is not powered',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoRestoreSnapshotCheckResponse429: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_too_many_requests', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoRestoreSnapshotCheckResponse500: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_internal_server_error', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_internal_server_error: OpenSearch service is not able to process the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoRestoreSnapshotCheckResponse502: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_service_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoShowSnapshotStatusParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    repository_name: t.String(),
    snapshot_name: t.String(),
  }),
  ServiceOpensearchCustomRepoShowSnapshotStatusResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('repository_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'repository_not_found: Repository not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoShowSnapshotStatusResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('not_powered', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'not_powered: Service is not powered',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoShowSnapshotStatusResponse429: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_too_many_requests', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoShowSnapshotStatusResponse502: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_service_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoSnapshotsInProgressParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    repository_name: t.String(),
  }),
  ServiceOpensearchCustomRepoSnapshotsInProgressResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('repository_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'repository_not_found: Repository not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoSnapshotsInProgressResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('not_powered', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'not_powered: Service is not powered',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoSnapshotsInProgressResponse429: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_too_many_requests', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchCustomRepoSnapshotsInProgressResponse502: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_service_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchListCustomReposParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceOpensearchListCustomReposResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('not_powered', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'not_powered: Service is not powered',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchListCustomReposResponse429: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_too_many_requests', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchListCustomReposResponse502: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_service_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchListRestorationsInProgressParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceOpensearchListRestorationsInProgressResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('repository_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'repository_not_found: Repository not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchListRestorationsInProgressResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('not_powered', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'not_powered: Service is not powered',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchListRestorationsInProgressResponse429: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_too_many_requests', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_too_many_requests: OpenSearch service is not able to process the request due to too many requests',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchListRestorationsInProgressResponse502: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('opensearch_service_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'opensearch_service_unavailable: OpenSearch service is not able to process the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceOpensearchTieredStorageSummaryParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceOpensearchTieredStorageSummaryResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['project_does_not_exist', 'service_does_not_exist'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'project_does_not_exist: Project does not exist. service_does_not_exist: Service does not exist',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  PGServiceAvailableExtensionsParams: t.Object({ project: t.String(), service_name: t.String() }),
  PGServiceQueryStatisticsParams: t.Object({ project: t.String(), service_name: t.String() }),
  PGServiceQueryStatisticsDeprecatedParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServicePGBouncerCreateParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServicePGBouncerUpdateParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    pool_name: t.String(),
  }),
  ServicePGBouncerDeleteParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    pool_name: t.String(),
  }),
  ServiceThanosStorageSummaryParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceThanosStorageSummaryResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['project_does_not_exist', 'service_does_not_exist'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'project_does_not_exist: Project does not exist. service_does_not_exist: Service does not exist',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ListProjectServiceTypesParams: t.Object({ project: t.String() }),
  ProjectGetServiceLogsParams: t.Object({ project: t.String(), service_name: t.String() }),
  ProjectServiceTagsListParams: t.Object({ project: t.String(), service_name: t.String() }),
  ProjectServiceTagsReplaceParams: t.Object({ project: t.String(), service_name: t.String() }),
  ProjectServiceTagsUpdateParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceAlertsListParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceBackupToAnotherRegionReportParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceBackupsGetParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceCancelQueryParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceListParams: t.Object({ project: t.String() }),
  ServiceListQuery: t.Object({ include_secrets: t.Optional(t.Boolean()) }),
  ServiceCreateParams: t.Object({ project: t.String() }),
  ServiceDataHubRotateInternalSecretsParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceDataHubRotateInternalSecretsResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'service_not_found: Service not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceDataHubRotateInternalSecretsResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_type_not_allowed', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'service_type_not_allowed: Service type not allowed',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceDataHubRotateSecretServiceEncryptionKeyParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceDataHubRotateSecretServiceEncryptionKeyResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'service_not_found: Service not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceDataHubRotateSecretServiceEncryptionKeyResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_type_not_allowed', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'service_type_not_allowed: Service type not allowed',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceDataHubRotateTokenServiceSecretsParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceDataHubRotateTokenServiceSecretsResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'service_not_found: Service not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceDataHubRotateTokenServiceSecretsResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_type_not_allowed', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'service_type_not_allowed: Service type not allowed',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceDatabaseListParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceDatabaseListQuery: t.Object({
    maxItems: t.Optional(t.Integer({ maximum: 9007199254740991, default: 250 })),
    after: t.Optional(t.String()),
  }),
  ServiceDatabaseCreateParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceDatabaseDeleteParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    dbname: t.String(),
  }),
  ServiceGetParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceGetQuery: t.Object({ include_secrets: t.Optional(t.Boolean()) }),
  ServiceUpdateParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceUpdateQuery: t.Object({
    allow_unclean_poweroff: t.Optional(t.Boolean({ default: true })),
  }),
  ServiceDeleteParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceEnableWritesParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceGetMigrationStatusParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceMaintenanceStartParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceMetricsFetchParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServicePrivatelinkAWSConnectionListParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServicePrivatelinkAWSGetParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServicePrivatelinkAWSUpdateParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServicePrivatelinkAWSCreateParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServicePrivatelinkAWSDeleteParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServicePrivatelinkAzureConnectionApprovalParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    privatelink_connection_id: t.String(),
  }),
  ServicePrivatelinkAzureConnectionListParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServicePrivatelinkAzureConnectionUpdateParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    privatelink_connection_id: t.String(),
  }),
  ServicePrivatelinkAzureGetParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServicePrivatelinkAzureUpdateParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServicePrivatelinkAzureCreateParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServicePrivatelinkAzureDeleteParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServicePrivatelinkAzureRefreshParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServicePrivatelinkGoogleConnectionCreateParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    privatelink_connection_id: t.String(),
  }),
  ServicePrivatelinkGoogleConnectionListParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServicePrivatelinkGoogleGetParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServicePrivatelinkGoogleCreateParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServicePrivatelinkGoogleDeleteParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServicePrivatelinkGoogleRefreshParams: t.Object({
    project: t.String(),
    service_name: t.String(),
  }),
  ServiceQueryActivityParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceQueryStatisticsResetParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceServiceTypeUpdateParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceServiceTypeUpdateResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_type_not_allowed', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'service_type_not_allowed: Service type not allowed',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceServiceTypeUpdateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'service_not_found: Service not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceServiceTypeUpdateResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_maintenance_required', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'service_maintenance_required: The service does not support the functionality. A maintenance update is required.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceServiceTypeUpdateResponse410: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('retired_api_endpoint', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'retired_api_endpoint: This endpoint has been removed.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ServiceTaskCreateParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceTaskGetParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    task_id: t.String(),
  }),
  ServiceUserCreateParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceUserGetParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    service_username: t.String(),
  }),
  ServiceUserGetQuery: t.Object({ include_secrets: t.Optional(t.Boolean()) }),
  ServiceUserCredentialsModifyParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    service_username: t.String(),
  }),
  ServiceUserDeleteParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    service_username: t.String(),
  }),
  ServiceUserCredentialsResetParams: t.Object({
    project: t.String(),
    service_name: t.String(),
    service_username: t.String(),
  }),
  ServiceIntegrationCreateParams: t.Object({ project: t.String() }),
  ServiceIntegrationGetParams: t.Object({ project: t.String(), integration_id: t.String() }),
  ServiceIntegrationUpdateParams: t.Object({ project: t.String(), integration_id: t.String() }),
  ServiceIntegrationDeleteParams: t.Object({ project: t.String(), integration_id: t.String() }),
  ServiceIntegrationEndpointListParams: t.Object({ project: t.String() }),
  ServiceIntegrationEndpointCreateParams: t.Object({ project: t.String() }),
  ServiceIntegrationEndpointGetParams: t.Object({
    project: t.String(),
    integration_endpoint_id: t.String(),
  }),
  ServiceIntegrationEndpointGetQuery: t.Object({ include_secrets: t.Optional(t.Boolean()) }),
  ServiceIntegrationEndpointUpdateParams: t.Object({
    project: t.String(),
    integration_endpoint_id: t.String(),
  }),
  ServiceIntegrationEndpointDeleteParams: t.Object({
    project: t.String(),
    integration_endpoint_id: t.String(),
  }),
  ServiceIntegrationEndpointTypesParams: t.Object({ project: t.String() }),
  ServiceIntegrationListParams: t.Object({ project: t.String(), service_name: t.String() }),
  ServiceIntegrationTypesParams: t.Object({ project: t.String() }),
  ProjectStaticIPAssociateParams: t.Object({
    project: t.String(),
    static_ip_address_id: t.String(),
  }),
  ProjectStaticIPDissociateParams: t.Object({
    project: t.String(),
    static_ip_address_id: t.String(),
  }),
  ProjectStaticIPAvailabilityListParams: t.Object({ project: t.String() }),
  StaticIPDeleteParams: t.Object({ project: t.String(), static_ip_address_id: t.String() }),
  StaticIPDeleteResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('project_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'project_not_found: Project not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ProjectStaticIPPatchParams: t.Object({ project: t.String(), static_ip_address_id: t.String() }),
  StaticIPListParams: t.Object({ project: t.String() }),
  StaticIPCreateParams: t.Object({ project: t.String() }),
  UpgradePipelineStepValidateParams: t.Object({ project: t.String(), service_name: t.String() }),
  UpgradePipelineStepValidateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('project_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'project_not_found: Project not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  UpgradePipelineStepValidateResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('upgrade_step_validation_not_possible_due_to_service_state', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'upgrade_step_validation_not_possible_due_to_service_state: Upgrade step validation not possible due to service state',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
} as const

export type ProjectModel = {
  [k in keyof typeof ProjectModel]: UnwrapSchema<(typeof ProjectModel)[k]>
}
