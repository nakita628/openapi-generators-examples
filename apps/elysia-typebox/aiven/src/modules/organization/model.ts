import { t, type UnwrapSchema } from 'elysia'

export const OrganizationModel = {
  AIGatewayOrganizationBudgetSetParams: t.Object({ organization_id: t.String() }),
  AIGatewayOrganizationBudgetSetResponse400: t.Object({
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
  AIGatewayOrganizationBudgetSetResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['feature_not_enabled', 'user_not_organization_admin'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it. user_not_organization_admin: User is not organization administrator.',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayOrganizationBudgetSetResponse422: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('ai_gateway_key_default_monthly_required', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'ai_gateway_key_default_monthly_required: The default AI Gateway key budget needs a finite monthly cap',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayOrganizationBudgetSetResponse503: t.Object({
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
  AIGatewayOrganizationBudgetsGetParams: t.Object({ organization_id: t.String() }),
  AIGatewayOrganizationBudgetsGetResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['feature_not_enabled', 'user_not_organization_admin'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it. user_not_organization_admin: User is not organization administrator.',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayOrganizationBudgetsGetResponse503: t.Object({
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
  AIGatewayOrganizationKeyBudgetsUpdateParams: t.Object({ organization_id: t.String() }),
  AIGatewayOrganizationKeyBudgetsUpdateResponse400: t.Object({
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
  AIGatewayOrganizationKeyBudgetsUpdateResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['feature_not_enabled', 'user_not_organization_admin'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it. user_not_organization_admin: User is not organization administrator.',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayOrganizationKeyBudgetsUpdateResponse503: t.Object({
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
  AIGatewayOrganizationKeyListParams: t.Object({ organization_id: t.String() }),
  AIGatewayOrganizationKeyListQuery: t.Object({
    project_name: t.Optional(t.String()),
    owner_user_id: t.Optional(t.String()),
    owner_type: t.Optional(t.UnionEnum(['human', 'application_user'], { default: undefined })),
    include_revoked: t.Optional(t.Boolean()),
    include_expired: t.Optional(t.Boolean()),
  }),
  AIGatewayOrganizationKeyListResponse400: t.Object({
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
  AIGatewayOrganizationKeyListResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['feature_not_enabled', 'user_not_organization_admin'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it. user_not_organization_admin: User is not organization administrator.',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayOrganizationKeyListResponse503: t.Object({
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
  AIGatewayOrganizationOwnerBudgetSetParams: t.Object({
    organization_id: t.String(),
    owner_user_id: t.String(),
  }),
  AIGatewayOrganizationOwnerBudgetSetResponse400: t.Object({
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
  AIGatewayOrganizationOwnerBudgetSetResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['feature_not_enabled', 'user_not_organization_admin'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'feature_not_enabled: This feature is not enabled in your context, please contact support to enable it. user_not_organization_admin: User is not organization administrator.',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  AIGatewayOrganizationOwnerBudgetSetResponse503: t.Object({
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
  ApplicationUserAccessTokensListParams: t.Object({
    organization_id: t.String(),
    user_id: t.String(),
  }),
  ApplicationUserAccessTokenCreateParams: t.Object({
    organization_id: t.String(),
    user_id: t.String(),
  }),
  ApplicationUserAccessTokenDeleteParams: t.Object({
    organization_id: t.String(),
    user_id: t.String(),
    token_prefix: t.String(),
  }),
  ApplicationUsersListParams: t.Object({ organization_id: t.String() }),
  ApplicationUserCreateParams: t.Object({ organization_id: t.String() }),
  ApplicationUserGetParams: t.Object({ organization_id: t.String(), user_id: t.String() }),
  ApplicationUserGetResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('user_not_application_user', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'user_not_application_user: User is not an application user',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ApplicationUserGetResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('user_is_internal_user', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'user_is_internal_user: User is internal',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ApplicationUserGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['organization_not_found', 'organization_user_not_found'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'organization_not_found: Organization not found.. organization_user_not_found: User not in organization',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ApplicationUserDeleteParams: t.Object({ organization_id: t.String(), user_id: t.String() }),
  ApplicationUserUpdateParams: t.Object({ organization_id: t.String(), user_id: t.String() }),
  ApplicationUserUpdateResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('user_not_application_user', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'user_not_application_user: User is not an application user',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ApplicationUserUpdateResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('user_is_internal_user', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'user_is_internal_user: User is internal',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ApplicationUserUpdateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['organization_not_found', 'organization_user_not_found'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'organization_not_found: Organization not found.. organization_user_not_found: User not in organization',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationAuthDomainListParams: t.Object({
    organization_id: t.String(),
    authentication_method_id: t.String(),
  }),
  OrganizationAuthDomainListResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('user_not_organization_admin', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'user_not_organization_admin: User is not organization administrator.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationAuthDomainLinkParams: t.Object({
    organization_id: t.String(),
    authentication_method_id: t.String(),
  }),
  OrganizationAuthDomainLinkResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_mismatch', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_mismatch: Resources must belong to the same organization.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationAuthDomainLinkResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('user_not_organization_admin', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'user_not_organization_admin: User is not organization administrator.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationAuthDomainLinkResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationAuthDomainUnlinkParams: t.Object({
    organization_id: t.String(),
    authentication_method_id: t.String(),
    domain_id: t.String(),
  }),
  OrganizationAuthDomainUnlinkResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('user_not_organization_admin', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'user_not_organization_admin: User is not organization administrator.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationAuthDomainUnlinkResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  BillingGroupFeeBreakdownAggregateParams: t.Object({
    organization_id: t.String(),
    billing_group_id: t.String(),
  }),
  BillingGroupFeeBreakdownAggregateQuery: t.Object({ since: t.Optional(t.String()) }),
  BillingGroupFeeBreakdownAggregateResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('invalid_date_format', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'invalid_date_format: Invalid date format',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  BillingGroupFeeBreakdownAggregateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['billing_group_not_found', 'organization_not_found'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'billing_group_not_found: Billing group not found. organization_not_found: Organization not found.',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  BillingGroupFeeBreakdownDownloadParams: t.Object({
    organization_id: t.String(),
    billing_group_id: t.String(),
  }),
  BillingGroupFeeBreakdownDownloadQuery: t.Object({ since: t.Optional(t.String()) }),
  BillingGroupFeeBreakdownDownloadResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('invalid_date_format', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'invalid_date_format: Invalid date format',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  BillingGroupFeeBreakdownDownloadResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['billing_group_not_found', 'organization_not_found'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'billing_group_not_found: Billing group not found. organization_not_found: Organization not found.',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  BillingGroupFeeBreakdownDownloadResponse422: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('too_many_records_to_download', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'too_many_records_to_download: This file is too large to download. To get the CSV file, contact Aiven.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationAddressListParams: t.Object({ organization_id: t.String() }),
  OrganizationAddressListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationAddressCreateParams: t.Object({ organization_id: t.String() }),
  OrganizationAddressCreateResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('user_not_organization_admin', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'user_not_organization_admin: User is not organization administrator.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationAddressCreateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationAddressGetParams: t.Object({ organization_id: t.String(), address_id: t.String() }),
  OrganizationAddressGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationAddressDeleteParams: t.Object({
    organization_id: t.String(),
    address_id: t.String(),
  }),
  OrganizationAddressDeleteResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('user_not_organization_admin', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'user_not_organization_admin: User is not organization administrator.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationAddressDeleteResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationAddressUpdateParams: t.Object({
    organization_id: t.String(),
    address_id: t.String(),
  }),
  OrganizationAddressUpdateResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('user_not_organization_admin', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'user_not_organization_admin: User is not organization administrator.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationAddressUpdateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CustomCloudEnvironmentCreateParams: t.Object({ organization_id: t.String() }),
  CustomCloudEnvironmentGetParams: t.Object({
    organization_id: t.String(),
    custom_cloud_environment_id: t.String(),
  }),
  CustomCloudEnvironmentGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('custom_cloud_environment_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'custom_cloud_environment_not_found: Custom cloud environment not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CustomCloudEnvironmentUpdateParams: t.Object({
    organization_id: t.String(),
    custom_cloud_environment_id: t.String(),
  }),
  CustomCloudEnvironmentUpdateResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('request_forbidden', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'request_forbidden: Not authorized to view the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CustomCloudEnvironmentUpdateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('custom_cloud_environment_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'custom_cloud_environment_not_found: Custom cloud environment not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CustomCloudEnvironmentDeleteParams: t.Object({
    organization_id: t.String(),
    custom_cloud_environment_id: t.String(),
  }),
  CustomCloudEnvironmentDeleteResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('request_forbidden', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'request_forbidden: Not authorized to view the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CustomCloudEnvironmentDeleteResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('custom_cloud_environment_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'custom_cloud_environment_not_found: Custom cloud environment not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CustomCloudEnvironmentPermissionsGetParams: t.Object({
    organization_id: t.String(),
    custom_cloud_environment_id: t.String(),
  }),
  CustomCloudEnvironmentPermissionsGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('custom_cloud_environment_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'custom_cloud_environment_not_found: Custom cloud environment not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CustomCloudEnvironmentPermissionsSetParams: t.Object({
    organization_id: t.String(),
    custom_cloud_environment_id: t.String(),
  }),
  CustomCloudEnvironmentPermissionsSetResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('request_forbidden', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'request_forbidden: Not authorized to view the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CustomCloudEnvironmentPermissionsSetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('custom_cloud_environment_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'custom_cloud_environment_not_found: Custom cloud environment not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CustomCloudEnvironmentProvisionParams: t.Object({
    organization_id: t.String(),
    custom_cloud_environment_id: t.String(),
  }),
  CustomCloudEnvironmentProvisionResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('custom_cloud_environment_cloud_not_supported', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'custom_cloud_environment_cloud_not_supported: Provisioning a custom cloud in this cloud is not supported.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CustomCloudEnvironmentProvisionResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('request_forbidden', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'request_forbidden: Not authorized to view the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CustomCloudEnvironmentProvisionResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('custom_cloud_environment_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'custom_cloud_environment_not_found: Custom cloud environment not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationDomainsListParams: t.Object({ organization_id: t.String() }),
  OrganizationDomainAddParams: t.Object({ organization_id: t.String() }),
  OrganizationDomainsRemoveParams: t.Object({ organization_id: t.String(), domain_id: t.String() }),
  OrganizationDomainUpdateParams: t.Object({ organization_id: t.String(), domain_id: t.String() }),
  OrganizationDomainVerifyParams: t.Object({ organization_id: t.String(), domain_id: t.String() }),
  UserGroupsListParams: t.Object({ organization_id: t.String() }),
  UserGroupCreateParams: t.Object({ organization_id: t.String() }),
  UserGroupGetParams: t.Object({ organization_id: t.String(), user_group_id: t.String() }),
  UserGroupDeleteParams: t.Object({ organization_id: t.String(), user_group_id: t.String() }),
  UserGroupDeleteResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('resource_managed_by_scim', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'resource_managed_by_scim: Cannot perform operation on SCIM managed resource',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  UserGroupUpdateParams: t.Object({ organization_id: t.String(), user_group_id: t.String() }),
  UserGroupUpdateResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('resource_managed_by_scim', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'resource_managed_by_scim: Cannot perform operation on SCIM managed resource',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  UserGroupMemberListParams: t.Object({ organization_id: t.String(), user_group_id: t.String() }),
  UserGroupMembersUpdateParams: t.Object({
    organization_id: t.String(),
    user_group_id: t.String(),
  }),
  UserGroupMembersUpdateResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('resource_managed_by_scim', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'resource_managed_by_scim: Cannot perform operation on SCIM managed resource',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  KafkaConnectCustomConnectorsListParams: t.Object({ organization_id: t.String() }),
  KafkaConnectCustomConnectorsListQuery: t.Object({ plugin_name: t.Optional(t.String()) }),
  KafkaConnectCustomConnectorsListResponse403: t.Object({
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
  KafkaConnectCustomPluginClassGetParams: t.Object({
    organization_id: t.String(),
    plugin_class_name: t.String(),
  }),
  KafkaConnectCustomPluginClassGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('custom_plugin_class_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'custom_plugin_class_not_found: Custom plugin class not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  KafkaConnectCustomPluginClassUpdateParams: t.Object({
    organization_id: t.String(),
    plugin_class_name: t.String(),
  }),
  KafkaConnectCustomPluginClassUpdateResponse400: t.Object({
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
  KafkaConnectCustomPluginClassUpdateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('custom_plugin_class_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'custom_plugin_class_not_found: Custom plugin class not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  KafkaConnectCustomPluginClassListParams: t.Object({ organization_id: t.String() }),
  KafkaConnectCustomPluginClassListResponse403: t.Object({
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
  KafkaConnectCustomPluginClassListByNameParams: t.Object({
    organization_id: t.String(),
    plugin_name: t.String(),
  }),
  KafkaConnectCustomPluginClassListByNameResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('custom_plugin_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'custom_plugin_not_found: Custom plugin not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  KafkaConnectCustomPluginGetParams: t.Object({
    organization_id: t.String(),
    plugin_name: t.String(),
  }),
  KafkaConnectCustomPluginGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('custom_plugin_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'custom_plugin_not_found: Custom plugin not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  KafkaConnectCustomPluginUpdateParams: t.Object({
    organization_id: t.String(),
    plugin_name: t.String(),
  }),
  KafkaConnectCustomPluginUpdateResponse400: t.Object({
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
  KafkaConnectCustomPluginUpdateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('custom_plugin_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'custom_plugin_not_found: Custom plugin not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  KafkaConnectCustomPluginDeleteParams: t.Object({
    organization_id: t.String(),
    plugin_name: t.String(),
  }),
  KafkaConnectCustomPluginDeleteResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('custom_plugin_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'custom_plugin_not_found: Custom plugin not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  KafkaConnectCustomPluginDeleteResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('custom_plugin_has_active_deployments', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'custom_plugin_has_active_deployments: Custom plugin has active deployments',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  KafkaConnectCustomPluginFileClassListParams: t.Object({
    organization_id: t.String(),
    plugin_file_id: t.String(),
  }),
  KafkaConnectCustomPluginFileClassListResponse404: t.Object({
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
  KafkaConnectCustomPluginFileListParams: t.Object({ organization_id: t.String() }),
  KafkaConnectCustomPluginFileListResponse403: t.Object({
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
  KafkaConnectCustomPluginFileCreateParams: t.Object({ organization_id: t.String() }),
  KafkaConnectCustomPluginFileCreateResponse400: t.Object({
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
  KafkaConnectCustomPluginFileCreateResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('custom_plugin_file_already_exists', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'custom_plugin_file_already_exists: A custom plugin file with this name and version already exists',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  KafkaConnectCustomPluginFileGetParams: t.Object({
    organization_id: t.String(),
    plugin_file_id: t.String(),
  }),
  KafkaConnectCustomPluginFileGetResponse404: t.Object({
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
  KafkaConnectCustomPluginFileUpdateParams: t.Object({
    organization_id: t.String(),
    plugin_file_id: t.String(),
  }),
  KafkaConnectCustomPluginFileUpdateResponse400: t.Object({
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
  KafkaConnectCustomPluginFileUpdateResponse404: t.Object({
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
  KafkaConnectCustomPluginFileDeleteParams: t.Object({
    organization_id: t.String(),
    plugin_file_id: t.String(),
  }),
  KafkaConnectCustomPluginFileDeleteResponse404: t.Object({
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
  KafkaConnectCustomPluginFileDeleteResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('custom_plugin_file_has_active_deployments', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'custom_plugin_file_has_active_deployments: Custom plugin file has active deployments',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  KafkaConnectCustomPluginFileGetLatestParams: t.Object({
    organization_id: t.String(),
    plugin_name: t.String(),
  }),
  KafkaConnectCustomPluginFileGetLatestResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('custom_plugin_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'custom_plugin_not_found: Custom plugin not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  KafkaConnectCustomPluginFileListByNameParams: t.Object({
    organization_id: t.String(),
    plugin_name: t.String(),
  }),
  KafkaConnectCustomPluginFileListByNameResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('custom_plugin_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'custom_plugin_not_found: Custom plugin not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  KafkaConnectCustomPluginListParams: t.Object({ organization_id: t.String() }),
  KafkaConnectCustomPluginListResponse403: t.Object({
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
  KafkaConnectPluginDeploymentsListParams: t.Object({ organization_id: t.String() }),
  KafkaConnectPluginDeploymentsListResponse403: t.Object({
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
  OrganizationBillingGroupListParams: t.Object({ organization_id: t.String() }),
  OrganizationBillingGroupListQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 30, maximum: 999 })),
  }),
  OrganizationBillingGroupListResponse400: t.Object({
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
  OrganizationBillingGroupListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationBillingGroupCreateParams: t.Object({ organization_id: t.String() }),
  OrganizationBillingGroupCreateResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('invalid_email_format', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'invalid_email_format: Invalid email format',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationBillingGroupCreateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationBillingGroupGetParams: t.Object({
    organization_id: t.String(),
    billing_group_id: t.String(),
  }),
  OrganizationBillingGroupGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('billing_group_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'billing_group_not_found: Billing group not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationBillingGroupUpdateParams: t.Object({
    organization_id: t.String(),
    billing_group_id: t.String(),
  }),
  OrganizationBillingGroupUpdateResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('action_forbidden_for_marketplace_users', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'action_forbidden_for_marketplace_users: Requested action not allowed for marketplace users',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationBillingGroupUpdateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('billing_group_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'billing_group_not_found: Billing group not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationBillingGroupDeleteParams: t.Object({
    organization_id: t.String(),
    billing_group_id: t.String(),
  }),
  OrganizationBillingGroupDeleteResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('billing_group_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'billing_group_not_found: Billing group not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationBillingInvoiceCsvGetParams: t.Object({
    organization_id: t.String(),
    invoice_number: t.String(),
  }),
  OrganizationBillingInvoiceCsvGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('invoice_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'invoice_not_found: Invoice not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationBillingInvoiceCsvGetResponse501: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('invoice_lines_not_supported', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'invoice_lines_not_supported: Invoice lines not supported for this specific invoice. Please contact Aiven support for assistance.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationBillingInvoiceGetParams: t.Object({
    organization_id: t.String(),
    invoice_number: t.String(),
  }),
  OrganizationBillingInvoiceGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('invoice_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'invoice_not_found: Invoice not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationBillingInvoiceLinesListParams: t.Object({
    organization_id: t.String(),
    invoice_number: t.String(),
  }),
  OrganizationBillingInvoiceLinesListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationBillingInvoiceLinesListResponse501: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('invoice_lines_not_supported', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'invoice_lines_not_supported: Invoice lines not supported for this specific invoice. Please contact Aiven support for assistance.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationBillingInvoiceListParams: t.Object({ organization_id: t.String() }),
  OrganizationBillingInvoiceListQuery: t.Object({
    billing_group_ids: t.Optional(t.Array(t.Unknown())),
    state: t.Optional(t.Array(t.Unknown())),
    starting_date: t.Optional(t.String()),
    ending_date: t.Optional(t.String()),
  }),
  OrganizationBillingInvoiceListResponse400: t.Object({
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
  OrganizationBillingInvoiceListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationBillingInvoicePdfGetParams: t.Object({
    organization_id: t.String(),
    invoice_number: t.String(),
  }),
  OrganizationBillingInvoicePdfGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationEmissionsGetParams: t.Object({ organization_id: t.String() }),
  OrganizationEmissionsGetQuery: t.Object({
    project_id: t.Optional(t.Array(t.Unknown())),
    billing_group_id: t.Optional(t.Array(t.Unknown())),
    starting_time: t.Optional(t.String()),
    ending_time: t.Optional(t.String()),
    granularity: t.Optional(t.UnionEnum(['day', 'month'], { default: undefined })),
    group_by: t.Optional(t.UnionEnum(['none', 'project', 'billing_group'], { default: undefined })),
  }),
  OrganizationEmissionsGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  BankTransferGetParams: t.Object({ organization_id: t.String(), payment_method_id: t.String() }),
  BankTransferGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  BankTransferListParams: t.Object({ organization_id: t.String() }),
  BankTransferListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CreditCardListParams: t.Object({ organization_id: t.String() }),
  CreditCardListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CreditCardCreateParams: t.Object({ organization_id: t.String() }),
  CreditCardCreateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CreditCardGetParams: t.Object({ organization_id: t.String(), payment_method_id: t.String() }),
  CreditCardGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  CreditCardDeleteParams: t.Object({ organization_id: t.String(), payment_method_id: t.String() }),
  CreditCardDeleteResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  PaymentMethodCustomGetParams: t.Object({
    organization_id: t.String(),
    payment_method_id: t.String(),
  }),
  PaymentMethodCustomGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  PaymentMethodCustomListParams: t.Object({ organization_id: t.String() }),
  PaymentMethodCustomListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  PaymentMethodsListParams: t.Object({ organization_id: t.String() }),
  PaymentMethodsListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationVpcCloudsListParams: t.Object({ organization_id: t.String() }),
  OrganizationVpcCloudsListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationVpcListParams: t.Object({ organization_id: t.String() }),
  OrganizationVpcListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationVpcCreateParams: t.Object({ organization_id: t.String() }),
  OrganizationVpcCreateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationVpcGetParams: t.Object({
    organization_id: t.String(),
    organization_vpc_id: t.String(),
  }),
  OrganizationVpcGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationVpcUpdateParams: t.Object({
    organization_id: t.String(),
    organization_vpc_id: t.String(),
  }),
  OrganizationVpcUpdateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationVpcDeleteParams: t.Object({
    organization_id: t.String(),
    organization_vpc_id: t.String(),
  }),
  OrganizationVpcDeleteResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationVpcPeeringConnectionCreateParams: t.Object({
    organization_id: t.String(),
    organization_vpc_id: t.String(),
  }),
  OrganizationVpcPeeringConnectionCreateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationVpcPeeringConnectionDeleteByIdParams: t.Object({
    organization_id: t.String(),
    organization_vpc_id: t.String(),
    peering_connection_id: t.String(),
  }),
  OrganizationVpcPeeringConnectionDeleteByIdResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateParams: t.Object({
    organization_id: t.String(),
    organization_vpc_id: t.String(),
    peering_connection_id: t.String(),
  }),
  OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2Params: t.Object({
    organization_id: t.String(),
    organization_vpc_id: t.String(),
  }),
  OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2Response404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationVpcPeeringConnectionTypesListParams: t.Object({ organization_id: t.String() }),
  OrganizationVpcPeeringConnectionTypesListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationVpcPeeringConnectionsRefreshParams: t.Object({
    organization_id: t.String(),
    organization_vpc_id: t.String(),
  }),
  OrganizationVpcPeeringConnectionsRefreshResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  DiscoveredOrganizationListParams: t.Object({ organization_id: t.String() }),
  DiscoveredOrganizationListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationAuthenticationConfigGetParams: t.Object({ organization_id: t.String() }),
  OrganizationAuthenticationConfigUpdateParams: t.Object({ organization_id: t.String() }),
  OrganizationBillingReportReadParams: t.Object({ organization_id: t.String() }),
  OrganizationBillingReportReadResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationGetParams: t.Object({ organization_id: t.String() }),
  OrganizationDeleteParams: t.Object({ organization_id: t.String() }),
  OrganizationDeleteQuery: t.Object({ recursive: t.Boolean() }),
  OrganizationDeleteResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationUpdateParams: t.Object({ organization_id: t.String() }),
  OrganizationEventLogsDownloadParams: t.Object({ organization_id: t.String() }),
  OrganizationEventLogsDownloadResponse400: t.Object({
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
  OrganizationEventLogsDownloadResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationEventLogsDownloadResponse503: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('event_logs_backend_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'event_logs_backend_unavailable: Event log backend is unavailable. Try again later.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationEventLogsDownloadResponse504: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('event_logs_backend_timeout', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'event_logs_backend_timeout: Event log query timed out. Try a narrower time range or retry.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationEventLogsGetParams: t.Object({ organization_id: t.String() }),
  OrganizationEventLogsGetResponse400: t.Object({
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
  OrganizationEventLogsGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationEventLogsGetResponse503: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('event_logs_backend_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'event_logs_backend_unavailable: Event log backend is unavailable. Try again later.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationEventLogsGetResponse504: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('event_logs_backend_timeout', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'event_logs_backend_timeout: Event log query timed out. Try a narrower time range or retry.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationGovernanceAccessListParams: t.Object({ organization_id: t.String() }),
  OrganizationGovernanceAccessListQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 30, maximum: 999 })),
    resource_name: t.Optional(t.String()),
    owner_user_group_id: t.Optional(t.String()),
  }),
  OrganizationGovernanceAccessListResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('kafka_governance_not_enabled', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'kafka_governance_not_enabled: Governance on Kafka is not enabled for organization',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationGovernanceAccessListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationGovernanceAccessCreateParams: t.Object({ organization_id: t.String() }),
  OrganizationGovernanceAccessCreateResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['kafka_governance_not_enabled', 'kafka_console_governance_enabled'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'kafka_governance_not_enabled: Governance on Kafka is not enabled for organization. kafka_console_governance_enabled: Console Governance is enabled for this kafka service',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationGovernanceAccessCreateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationGovernanceAccessCredentialsGetParams: t.Object({
    organization_id: t.String(),
    access_id: t.String(),
  }),
  OrganizationGovernanceAccessCredentialsGetResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('kafka_governance_not_enabled', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'kafka_governance_not_enabled: Governance on Kafka is not enabled for organization',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationGovernanceAccessCredentialsGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationGovernanceAccessGetParams: t.Object({
    organization_id: t.String(),
    access_id: t.String(),
  }),
  OrganizationGovernanceAccessGetResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('kafka_governance_not_enabled', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'kafka_governance_not_enabled: Governance on Kafka is not enabled for organization',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationGovernanceAccessGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['organization_not_found', 'governance_access_not_found'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'organization_not_found: Organization not found.. governance_access_not_found: Governance access not found',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationGovernanceAccessDeleteParams: t.Object({
    organization_id: t.String(),
    access_id: t.String(),
  }),
  OrganizationGovernanceAccessDeleteResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['kafka_governance_not_enabled', 'kafka_console_governance_enabled'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'kafka_governance_not_enabled: Governance on Kafka is not enabled for organization. kafka_console_governance_enabled: Console Governance is enabled for this kafka service',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationGovernanceAccessDeleteResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationIPAllowListGetParams: t.Object({ organization_id: t.String() }),
  OrganizationIPAllowListGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationIPAllowListSetParams: t.Object({ organization_id: t.String() }),
  OrganizationIPAllowListSetResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('api_client_ip_allowlist_blocks_caller', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'api_client_ip_allowlist_blocks_caller: The IP allowlist provided would lock out the caller of the update.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationIPAllowListSetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationProjectsListParams: t.Object({ organization_id: t.String() }),
  OrganizationProjectsListQuery: t.Object({ billing_group_id: t.Optional(t.String()) }),
  OrganizationProjectsListResponse404: t.Object({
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
  OrganizationProjectsCreateParams: t.Object({ organization_id: t.String() }),
  OrganizationProjectsCreateResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('user_not_organization_admin', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'user_not_organization_admin: User is not organization administrator.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationProjectsCreateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['project_not_found', 'organization_not_found'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'project_not_found: Project not found. organization_not_found: Organization not found.',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationProjectsCreateResponse409: t.Object({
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
  OrganizationProjectsGetParams: t.Object({ organization_id: t.String(), project_id: t.String() }),
  OrganizationProjectsGetResponse404: t.Object({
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
  OrganizationProjectsDeleteParams: t.Object({
    organization_id: t.String(),
    project_id: t.String(),
  }),
  OrganizationProjectsDeleteResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('user_not_organization_admin', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'user_not_organization_admin: User is not organization administrator.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationProjectsDeleteResponse404: t.Object({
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
  OrganizationProjectsUpdateParams: t.Object({
    organization_id: t.String(),
    project_id: t.String(),
  }),
  OrganizationProjectsUpdateResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(
              [
                'user_not_organization_admin',
                'project_move_organizations_internal_config_not_match',
              ],
              {
                title:
                  'Machine processable error code. Clients must be prepared to handle new codes.',
                description:
                  'user_not_organization_admin: User is not organization administrator.. project_move_organizations_internal_config_not_match: Project internal configuration does not match between organizations',
                default: undefined,
              },
            ),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationProjectsUpdateResponse404: t.Object({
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
  OrganizationServiceLogCountsGetParams: t.Object({
    organization_id: t.String(),
    project_id: t.String(),
    service_id: t.String(),
  }),
  OrganizationServiceLogCountsGetResponse400: t.Object({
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
  OrganizationServiceLogCountsGetResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_logs_disabled', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'service_logs_disabled: Logging is disabled for this service. Set service_log=true in user_config to enable it.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationServiceLogCountsGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationServiceLogCountsGetResponse503: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_logs_backend_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'service_logs_backend_unavailable: Log backend is unavailable. Try again later.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationServiceLogCountsGetResponse504: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_logs_backend_timeout', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'service_logs_backend_timeout: Log query timed out. Try a narrower time range or retry.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationServiceLogsGetParams: t.Object({
    organization_id: t.String(),
    project_id: t.String(),
    service_id: t.String(),
  }),
  OrganizationServiceLogsGetResponse400: t.Object({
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
  OrganizationServiceLogsGetResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_logs_disabled', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'service_logs_disabled: Logging is disabled for this service. Set service_log=true in user_config to enable it.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationServiceLogsGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationServiceLogsGetResponse503: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_logs_backend_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'service_logs_backend_unavailable: Log backend is unavailable. Try again later.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationServiceLogsGetResponse504: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('service_logs_backend_timeout', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'service_logs_backend_timeout: Log query timed out. Try a narrower time range or retry.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationUserInvitationAcceptParams: t.Object({
    organization_id: t.String(),
    user_email: t.String(),
  }),
  OrganizationUserInvitationDeleteParams: t.Object({
    organization_id: t.String(),
    user_email: t.String(),
  }),
  OrganizationUserInvitationsListParams: t.Object({ organization_id: t.String() }),
  OrganizationUserInviteParams: t.Object({ organization_id: t.String() }),
  ProjectEventLogsDownloadParams: t.Object({ organization_id: t.String(), project_id: t.String() }),
  ProjectEventLogsDownloadResponse400: t.Object({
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
  ProjectEventLogsDownloadResponse404: t.Object({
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
  ProjectEventLogsDownloadResponse503: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('event_logs_backend_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'event_logs_backend_unavailable: Event log backend is unavailable. Try again later.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ProjectEventLogsDownloadResponse504: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('event_logs_backend_timeout', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'event_logs_backend_timeout: Event log query timed out. Try a narrower time range or retry.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ProjectEventLogsGetParams: t.Object({ organization_id: t.String(), project_id: t.String() }),
  ProjectEventLogsGetResponse400: t.Object({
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
  ProjectEventLogsGetResponse404: t.Object({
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
  ProjectEventLogsGetResponse503: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('event_logs_backend_unavailable', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'event_logs_backend_unavailable: Event log backend is unavailable. Try again later.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ProjectEventLogsGetResponse504: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('event_logs_backend_timeout', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'event_logs_backend_timeout: Event log query timed out. Try a narrower time range or retry.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  VcsIntegrationListParams: t.Object({ organization_id: t.String() }),
  VcsIntegrationListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  VcsIntegrationRepositoryBranchListParams: t.Object({
    organization_id: t.String(),
    vcs_integration_id: t.String(),
    remote_repository_id: t.String(),
  }),
  VcsIntegrationRepositoryBranchListQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 30, maximum: 100 })),
  }),
  VcsIntegrationRepositoryBranchListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['organization_not_found', 'vcs_integration_not_found'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'organization_not_found: Organization not found.. vcs_integration_not_found: VCS integration not found.',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  VcsIntegrationRepositoryBranchListResponse500: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('internal_server_error', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'internal_server_error: Internal server error',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  VcsIntegrationRepositoryBranchListResponse501: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('invalid_vcs_type', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'invalid_vcs_type: The requested VCS type is not supported. Only GitHub is currently supported.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  VcsIntegrationRepositoryContainerManifestFilesListParams: t.Object({
    organization_id: t.String(),
    vcs_integration_id: t.String(),
    remote_repository_id: t.String(),
    commit_sha: t.String(),
  }),
  VcsIntegrationRepositoryContainerManifestFilesListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['organization_not_found', 'vcs_integration_not_found'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'organization_not_found: Organization not found.. vcs_integration_not_found: VCS integration not found.',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  VcsIntegrationRepositoryContainerManifestFilesListResponse500: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('internal_server_error', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'internal_server_error: Internal server error',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  VcsIntegrationRepositoryContainerManifestFilesListResponse501: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('invalid_vcs_type', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'invalid_vcs_type: The requested VCS type is not supported. Only GitHub is currently supported.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  VcsIntegrationRepositoryFileScanParams: t.Object({
    organization_id: t.String(),
    vcs_integration_id: t.String(),
    remote_repository_id: t.String(),
    commit_sha: t.String(),
  }),
  VcsIntegrationRepositoryFileScanResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['organization_not_found', 'vcs_integration_not_found'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'organization_not_found: Organization not found.. vcs_integration_not_found: VCS integration not found.',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  VcsIntegrationRepositoryFileScanResponse500: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('internal_server_error', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'internal_server_error: Internal server error',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  VcsIntegrationRepositoryFileScanResponse501: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('invalid_vcs_type', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'invalid_vcs_type: The requested VCS type is not supported. Only GitHub is currently supported.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  VcsIntegrationRepositoryListParams: t.Object({
    organization_id: t.String(),
    vcs_integration_id: t.String(),
  }),
  VcsIntegrationRepositoryListQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 30, maximum: 100 })),
    search: t.Optional(t.String({ maxLength: 256 })),
  }),
  VcsIntegrationRepositoryListResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(
              [
                'vcs_integration_repository_pagination_parameters_conflict',
                'vcs_integration_repository_search_too_long',
              ],
              {
                title:
                  'Machine processable error code. Clients must be prepared to handle new codes.',
                description:
                  'vcs_integration_repository_pagination_parameters_conflict: Cannot combine cursor with limit or search parameters. vcs_integration_repository_search_too_long: Search must be at most 256 characters',
                default: undefined,
              },
            ),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  VcsIntegrationRepositoryListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(['organization_not_found', 'vcs_integration_not_found'], {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'organization_not_found: Organization not found.. vcs_integration_not_found: VCS integration not found.',
              default: undefined,
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  VcsIntegrationRepositoryListResponse500: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('internal_server_error', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'internal_server_error: Internal server error',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  VcsIntegrationRepositoryListResponse501: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('invalid_vcs_type', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'invalid_vcs_type: The requested VCS type is not supported. Only GitHub is currently supported.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  PermissionsGetParams: t.Object({
    organization_id: t.String(),
    resource_type: t.UnionEnum(['project', 'organization', 'organization_unit'], {
      default: undefined,
    }),
    resource_id: t.String(),
  }),
  PermissionsGetResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('unsupported_resource_type', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'unsupported_resource_type: The resource type is not supported for the current operation',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  PermissionsSetParams: t.Object({
    organization_id: t.String(),
    resource_type: t.UnionEnum(['project', 'organization', 'organization_unit'], {
      default: undefined,
    }),
    resource_id: t.String(),
  }),
  PermissionsSetResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('unsupported_resource_type', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'unsupported_resource_type: The resource type is not supported for the current operation',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  PermissionsUpdateParams: t.Object({
    organization_id: t.String(),
    resource_type: t.UnionEnum(['project', 'organization', 'organization_unit'], {
      default: undefined,
    }),
    resource_id: t.String(),
  }),
  PermissionsUpdateResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('unsupported_resource_type', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'unsupported_resource_type: The resource type is not supported for the current operation',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ManagedAgentsAgentListParams: t.Object({ organization_id: t.String(), project_id: t.String() }),
  ManagedAgentsAgentListResponse400: t.Object({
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
  ManagedAgentsAgentListResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('request_forbidden', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'request_forbidden: Not authorized to view the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ManagedAgentsAgentCreateParams: t.Object({ organization_id: t.String(), project_id: t.String() }),
  ManagedAgentsAgentCreateResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('request_forbidden', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'request_forbidden: Not authorized to view the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ManagedAgentsAgentCreateResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('request_already_exists', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'request_already_exists: Request already exists',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ManagedAgentsAgentScheduleCreateParams: t.Object({
    organization_id: t.String(),
    project_id: t.String(),
    agent_id: t.String(),
  }),
  ManagedAgentsAgentScheduleCreateResponse400: t.Object({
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
  ManagedAgentsAgentScheduleCreateResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('request_forbidden', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'request_forbidden: Not authorized to view the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ManagedAgentsAgentScheduleCreateResponse404: t.Object({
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
  ManagedAgentsAgentScheduleUpdateParams: t.Object({
    organization_id: t.String(),
    project_id: t.String(),
    agent_id: t.String(),
    schedule_id: t.String(),
  }),
  ManagedAgentsAgentScheduleUpdateResponse400: t.Object({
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
  ManagedAgentsAgentScheduleUpdateResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('request_forbidden', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'request_forbidden: Not authorized to view the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ManagedAgentsAgentScheduleUpdateResponse404: t.Object({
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
  ManagedAgentsAgentUpdateParams: t.Object({
    organization_id: t.String(),
    project_id: t.String(),
    agent_id: t.String(),
  }),
  ManagedAgentsAgentUpdateResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('request_forbidden', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'request_forbidden: Not authorized to view the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ManagedAgentsAgentUpdateResponse404: t.Object({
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
  ManagedAgentsEnvIntegrationCreateParams: t.Object({
    organization_id: t.String(),
    project_id: t.String(),
    environment: t.String(),
  }),
  ManagedAgentsEnvIntegrationCreateResponse400: t.Object({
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
  ManagedAgentsEnvIntegrationCreateResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('request_forbidden', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'request_forbidden: Not authorized to view the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ManagedAgentsIntegrationCatalogParams: t.Object({
    organization_id: t.String(),
    project_id: t.String(),
  }),
  ManagedAgentsIntegrationCatalogResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('request_forbidden', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'request_forbidden: Not authorized to view the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ManagedAgentsMessageListParams: t.Object({
    organization_id: t.String(),
    project_id: t.String(),
    agent_id: t.String(),
    session_id: t.String(),
  }),
  ManagedAgentsMessageListResponse400: t.Object({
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
  ManagedAgentsMessageListResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('request_forbidden', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'request_forbidden: Not authorized to view the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ManagedAgentsMessageSendParams: t.Object({
    organization_id: t.String(),
    project_id: t.String(),
    agent_id: t.String(),
    session_id: t.String(),
  }),
  ManagedAgentsMessageSendResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('request_forbidden', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'request_forbidden: Not authorized to view the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ManagedAgentsSessionListParams: t.Object({
    organization_id: t.String(),
    project_id: t.String(),
    agent_id: t.String(),
  }),
  ManagedAgentsSessionListQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
  }),
  ManagedAgentsSessionListResponse400: t.Object({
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
  ManagedAgentsSessionListResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('request_forbidden', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'request_forbidden: Not authorized to view the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  ManagedAgentsSessionCreateParams: t.Object({
    organization_id: t.String(),
    project_id: t.String(),
    agent_id: t.String(),
  }),
  ManagedAgentsSessionCreateResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('request_forbidden', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'request_forbidden: Not authorized to view the request',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  UpgradePipelineStepListParams: t.Object({ organization_id: t.String() }),
  UpgradePipelineStepListQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 30, maximum: 999 })),
    source_project_name: t.Optional(t.String({ maxLength: 63 })),
    source_service_name: t.Optional(t.String({ maxLength: 36 })),
    destination_project_name: t.Optional(t.String({ maxLength: 63 })),
    destination_service_name: t.Optional(t.String({ maxLength: 36 })),
  }),
  UpgradePipelineStepListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  UpgradePipelineStepCreateParams: t.Object({ organization_id: t.String() }),
  UpgradePipelineStepCreateResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('upgrade_pipeline_not_enabled_for_project', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'upgrade_pipeline_not_enabled_for_project: Upgrade pipeline is not enabled for the destination project',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  UpgradePipelineStepCreateResponse404: t.Object({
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
  UpgradePipelineStepCreateResponse409: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('upgrade_step_destination_already_has_source', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'upgrade_step_destination_already_has_source: Destination service already has a source service',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  UpgradePipelineStepGetParams: t.Object({
    organization_id: t.String(),
    step_id: t.String({ minLength: 36, maxLength: 36 }),
  }),
  UpgradePipelineStepGetResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('upgrade_step_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'upgrade_step_not_found: Upgrade step not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  UpgradePipelineStepDeleteParams: t.Object({
    organization_id: t.String(),
    step_id: t.String({ minLength: 36, maxLength: 36 }),
  }),
  UpgradePipelineStepDeleteResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('upgrade_step_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'upgrade_step_not_found: Upgrade step not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  UpgradePipelineStepUpdateParams: t.Object({
    organization_id: t.String(),
    step_id: t.String({ minLength: 36, maxLength: 36 }),
  }),
  UpgradePipelineStepUpdateResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('upgrade_step_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'upgrade_step_not_found: Upgrade step not found',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationMemberGroupsListParams: t.Object({
    organization_id: t.String(),
    member_user_id: t.String(),
  }),
  OrganizationMemberPermissionsListParams: t.Object({
    organization_id: t.String(),
    member_user_id: t.String(),
  }),
  OrganizationMemberPermissionsListResponse404: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('organization_not_found', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'organization_not_found: Organization not found.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationUserAuthenticationMethodsListParams: t.Object({
    organization_id: t.String(),
    member_user_id: t.String(),
  }),
  OrganizationUserGetParams: t.Object({ organization_id: t.String(), member_user_id: t.String() }),
  OrganizationUserDeleteParams: t.Object({
    organization_id: t.String(),
    member_user_id: t.String(),
  }),
  OrganizationUserDeleteResponse400: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.UnionEnum(
              [
                'cannot_remove_managed_users_from_organization',
                'organization_must_have_one_super_admin',
              ],
              {
                title:
                  'Machine processable error code. Clients must be prepared to handle new codes.',
                description:
                  'cannot_remove_managed_users_from_organization: Cannot remove managed users from organization. organization_must_have_one_super_admin: Organization must contain at least one super admin.',
                default: undefined,
              },
            ),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationUserDeleteResponse403: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('action_forbidden_for_managed_users', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description:
                'action_forbidden_for_managed_users: Requested action not allowed for managed users',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  OrganizationUserUpdateParams: t.Object({
    organization_id: t.String(),
    member_user_id: t.String(),
  }),
  OrganizationUserListParams: t.Object({ organization_id: t.String() }),
  OrganizationUserListQuery: t.Object({ include_application_users: t.Optional(t.Boolean()) }),
  OrganizationUserPasswordResetParams: t.Object({
    organization_id: t.String(),
    member_user_id: t.String(),
  }),
  OrganizationUserRevokeTokenParams: t.Object({
    organization_id: t.String(),
    member_user_id: t.String(),
    token_prefix: t.String(),
  }),
  OrganizationUserTokensListParams: t.Object({
    organization_id: t.String(),
    member_user_id: t.String(),
  }),
} as const

export type OrganizationModel = {
  [k in keyof typeof OrganizationModel]: UnwrapSchema<(typeof OrganizationModel)[k]>
}
