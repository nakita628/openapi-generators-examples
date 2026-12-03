import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountConnectionCreateBodyRequestSchema,
  AccountConnectionDetailResponseSchema,
  AccountConnectionListResponseSchema,
  AccountConnectionUpdateBodyRequestSchema,
  AccountListEnvelopedSchema,
  AccountScopedPATResponseEnvelopedSchema,
  AccountScopedPATRotateRequestRequestSchema,
  AdapterSchemaResponseEnvelopedSchema,
  AdapterVersionEnumSchema,
  AnalyticsCredentialsDeleteResponseSchema,
  AnalyticsCredentialsDetailResponseSchema,
  AnalyticsCredentialsListResponseSchema,
  AssignGroupsRequestRequestSchema,
  AuditLogBulkExportDownloadResponseEnvelopedSchema,
  AuditLogBulkExportStatusResponseEnvelopedSchema,
  AuditLogStartBulkExportResponseEnvelopedSchema,
  BaseConnectionV3EnvelopedSchema,
  BaseConnectionV3ListEnvelopedSchema,
  BaseConnectionV3RequestSchema,
  BulkPutErrorResponseEnvelopedSchema,
  BulkPutSuccessResponseEnvelopedSchema,
  ConnectionMethodSchema,
  ConnectionTypeEnumSchema,
  CreateAccountScopedPATBodyRequestSchema,
  CreateAnalyticsCredentialBodyRequestSchema,
  CreateEnvironmentVariablesBulkBodyRequestSchema,
  CreateGroupBodyRequestSchema,
  CreateIPRestrictionBodyRequestSchema,
  CreateManagedRepositoryRequestRequestSchema,
  CreateOrReplaceGroupSCIMRequestRequestSchema,
  CreateProfileBodyRequestSchema,
  CreateSCIMConfigurationRequestRequestSchema,
  CreateSCIMTokenRequestRequestSchema,
  CreateServiceTokenRequestRequestSchema,
  CreateSubscriptionResponseEnvelopeSchema,
  CreateUserSCIMRequestRequestSchema,
  CredentialsRequestRequestSchema,
  CredentialsResponseEnvelopedSchema,
  CredentialsResponseListEnvelopedSchema,
  CustomEnvironmentVariableBulkResponseFailListEnvelopedSchema,
  CustomEnvironmentVariableBulkResponseListEnvelopedSchema,
  CustomEnvironmentVariableEnvelopedSchema,
  CustomEnvironmentVariableRequestSchema,
  CustomEnvironmentVariableTypeEnumSchema,
  DbtAdapterEnvelopedSchema,
  DbtAdapterRequestSchema,
  DbtAdapterVersionSchema,
  DeleteSubscriptionResponseEnvelopeSchema,
  DeploymentEnvironmentAuthTypeSchema,
  DeploymentTypeEnumSchema,
  DetailAccountUserResponseSchema,
  DetailCreateAccountScopedPATResponseSchema,
  DetailCreateSCIMTokenResponseSchema,
  DetailCreateServiceTokenResponseSchema,
  DetailFavoriteAssetResponseSchema,
  DetailGithubApplicationResponseSchema,
  DetailGroupSCIMResponseSchema,
  DetailLineageIntegrationResponseSchema,
  DetailSCIMConfigResponseSchema,
  DetailSCIMListResponseSchema,
  DetailSCIMResourceTypeResponseSchema,
  DetailSCIMTokenResponseSchema,
  DetailServiceTokenResponseSchema,
  DetailUserSCIMResponseSchema,
  DisableEnvironmentOverridesBodyRequestSchema,
  EnableEnvironmentOverridesBodyRequestSchema,
  EnableIPRestrictionsBodyRequestSchema,
  EncryptedJSONValueRequestSchema,
  EntraExtraDataRequestSchema,
  EnvVarEnvironmentResponseSchema,
  EnvVarJobResponseSchema,
  EnvVarUserResponseSchema,
  EnvironmentOverridesResponseSchema,
  EnvironmentV3EnvelopedSchema,
  EnvironmentV3ListEnvelopedSchema,
  EnvironmentV3RequestSchema,
  EventResponseEnvelopeSchema,
  ExtendedAttributesCreateBodyRequestSchema,
  ExtendedAttributesResponseSchema,
  ExtendedAttributesUpdateBodyRequestSchema,
  GetLineageIntegrationWatchSelectionResponseSchema,
  GetWebhooksReceiptResponseEnvelopeSchema,
  GitCloneStrategyEnumSchema,
  GroupEnvelopedSchema,
  GroupListEnvelopedSchema,
  GroupPermissionListEnvelopedSchema,
  GroupPermissionListRequestSchema,
  GroupRequestSchema,
  IPRestrictionRuleSchema,
  IPRestrictionRuleEnvelopedSchema,
  IPRestrictionRuleListEnvelopedSchema,
  IPRestrictionRuleSetEnvelopedSchema,
  IPRestrictionSetValidateSchema,
  IPRestrictionTypeSchema,
  InventoryEnvironmentResponseSchema,
  InventoryJobGroupsResponseSchema,
  InventorySummaryResponseSchema,
  InviteUsersRequestRequestSchema,
  InviteUsersResponseEnvelopedSchema,
  JobTimezonesResponseSchema,
  LicenseMapEnvelopedSchema,
  LicenseMapListEnvelopedSchema,
  LicenseMapRequestSchema,
  LicenseTypeEnumSchema,
  LineageIntegrationConfigSchemaSchema,
  LineageIntegrationTypeSchema,
  ListGithubApplicationResponseSchema,
  ListGroupSCIMResponseSchema,
  ListLineageIntegrationCollectionResponseSchema,
  ListLineageIntegrationResponseSchema,
  ListSCIMTokenResponseSchema,
  ListServiceTokenResponseSchema,
  ListUserSCIMResponseSchema,
  ListWebhooksReceiptsResponseEnvelopeSchema,
  MantleEligibilityResponseSchema,
  MethodSchema,
  NotFoundSchema,
  OAuthConfigurationEnvelopedSchema,
  OAuthConfigurationListEnvelopedSchema,
  OAuthConfigurationRequestSchema,
  OptionalLineageIntegrationConfigSchemaSchema,
  PaginatedWebhooksEventsSchema,
  PaginatedWebhooksSubscriptionsSchema,
  PatchGithubApplicationRequestRequestSchema,
  PatchGroupSCIMRequestRequestSchema,
  PatchLineageIntegrationRequestSchema,
  PermissionSetEnumSchema,
  PostGithubApplicationRequestRequestSchema,
  PostLineageIntegrationRequestSchema,
  PostLineageIntegrationWatchSelectionRequestSchema,
  PredefinedPermissionSetSchema,
  PrivateEndpointDetailResponseSchema,
  PrivateEndpointListResponseSchema,
  ProfileDetailResponseSchema,
  ProfileListResponseSchema,
  ProjectEnvelopedSchema,
  ProjectListEnvelopedSchema,
  ProjectRequestSchema,
  PublicAuditLogListEnvelopedSchema,
  RedshiftCredentialsAuthTypeEnumSchema,
  RemoteBackendEnumSchema,
  ReplaceUserSCIMRequestRequestSchema,
  RepositoryV3EnvelopedSchema,
  RepositoryV3ListEnvelopedSchema,
  RepositoryV3RequestSchema,
  SemanticLayerCredentialsListEnvelopedSchema,
  ServiceTokenListEnvelopedSchema,
  ServiceTokenPermissionListEnvelopedSchema,
  SnowflakeCredentialsAuthTypeEnumSchema,
  SubscriptionRequestSchema,
  SubscriptionResponseEnvelopeSchema,
  TestSubscriptionResponseEnvelopeSchema,
  Type24eEnumSchema,
  Type76eEnumSchema,
  UpdateAnalyticsCredentialBodyRequestSchema,
  UpdateEnvironmentVariablesBulkBodyRequestSchema,
  UpdateIPRestrictionBodyRequestSchema,
  UpdateProfileBodyRequestSchema,
  UpdateServiceTokenRequestRequestSchema,
  UpdateSubscriptionResponseEnvelopeSchema,
  UpdateUserSCIMRequestRequestSchema,
  UserCredentialsEnvelopedSchema,
  UserCredentialsListEnvelopedSchema,
  UserCredentialsRequestSchema,
  UserListEnvelopedSchema,
  WatchSelectionTypeSchema,
  SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema,
  SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema,
  SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const apiHandler = new Hono()
  .get(
    '/api/v3/accounts/',
    describeRoute({
      operationId: 'List Accounts',
      description: 'List the Accounts that your API Token is authorized to access.',
      tags: ['Accounts'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountListEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/analytics-credentials/',
    describeRoute({
      operationId: 'List Analytics Credentialss',
      description: 'List all Analytics Credentialss.',
      tags: ['Analytics Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AnalyticsCredentialsListResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          adapter_version: Type.Optional(Type.String()),
          connection_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_related: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/analytics-credentials/',
    describeRoute({
      operationId: 'Create Analytics Credentials',
      description: 'Create a new Analytics Credentials.',
      tags: ['Analytics Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AnalyticsCredentialsDetailResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateAnalyticsCredentialBodyRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            connection_id: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            config: Type.Optional(
              Type.Object(
                {},
                { description: 'The adapter-specific configuration for the credentials' },
              ),
            ),
            account_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          { additionalProperties: false, description: 'Analytics credentials for a connection.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/analytics-credentials/:id/',
    describeRoute({
      operationId: 'Retrieve Analytics Credentials',
      description: 'Retrieve details of a specific Analytics Credentials.',
      tags: ['Analytics Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AnalyticsCredentialsDetailResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/analytics-credentials/:id/',
    describeRoute({
      operationId: 'Delete Analytics Credentials Detail View',
      description: 'Delete an existing Analytics Credentials Detail View.',
      tags: ['Analytics Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AnalyticsCredentialsDeleteResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/accounts/:account_id/analytics-credentials/:id/',
    describeRoute({
      operationId: 'Update Analytics Credentials',
      description: 'Update an existing Analytics Credentials.',
      tags: ['Analytics Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AnalyticsCredentialsDetailResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateAnalyticsCredentialBodyRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            config: Type.Optional(
              Type.Object(
                {},
                { description: 'The adapter-specific configuration for the credentials' },
              ),
            ),
            account_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          { additionalProperties: false, description: 'New values for analytics credentials.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/assign-groups/',
    describeRoute({
      operationId: 'Assign User to Groups',
      tags: ['Groups'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GroupListEnvelopedSchema)) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AssignGroupsRequestRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          desired_group_ids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          add_group_ids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          remove_group_ids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/audit-logs/',
    describeRoute({
      operationId: 'List Recent Audit Log Events',
      description:
        'Fetch paginated audit log events.\n\nNote: This API is only available to enterprise customers.',
      tags: ['Audit Logs'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicAuditLogListEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/audit-logs/download/',
    describeRoute({
      operationId: 'Get Recent Audit Log Events CSV',
      description:
        'Generate audit log CSV\n\nNote: This API is only available to enterprise customers.',
      tags: ['Audit Logs'],
      security: [{ BearerAuthentication: [] }],
      responses: { '200': { description: 'A CSV file' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/audit-logs/export/',
    describeRoute({
      operationId: 'Get Bulk Audit Log Export Status',
      description:
        'Check the status of a bulk export request.\n\nNote: This API is only available to enterprise customers.',
      tags: ['Audit Logs'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AuditLogBulkExportStatusResponseEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/audit-logs/export/',
    describeRoute({
      operationId: 'Submit Bulk Audit Log Export Request',
      description:
        'Submit a bulk export request.\n\nNote: This API is only available to enterprise customers.',
      tags: ['Audit Logs'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AuditLogStartBulkExportResponseEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/audit-logs/export/:job_identifier/download/',
    describeRoute({
      operationId: 'Download Bulk Audit Log Export',
      description:
        'Download a bulk export of audit log events.\n\nNote: This API is only available to enterprise customers.',
      tags: ['Audit Logs'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(AuditLogBulkExportDownloadResponseEnvelopedSchema),
              ),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          job_identifier: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/connections/',
    describeRoute({
      operationId: 'List Account Connections',
      description: 'List all Account Connections.',
      tags: ['Connections'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountConnectionListResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          adapter_version: Type.Optional(
            Type.Union([
              Type.Literal('apache_spark_v0'),
              Type.Literal('athena_v0'),
              Type.Literal('bigquery_v0'),
              Type.Literal('bigquery_v1'),
              Type.Literal('clickhouse_v0'),
              Type.Literal('databricks_spark_v0'),
              Type.Literal('databricks_v0'),
              Type.Literal('fabric_v0'),
              Type.Literal('postgres_v0'),
              Type.Literal('redshift_v0'),
              Type.Literal('salesforce_v0'),
              Type.Literal('snowflake_v0'),
              Type.Literal('synapse_v0'),
              Type.Literal('teradata_v0'),
              Type.Literal('trino_v0'),
            ]),
          ),
          has_analytics_credentials: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          has_catalog_ingestion_enabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          has_cost_insights_enabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          has_cost_management_enabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          has_platform_metadata_credentials: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_related: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name__icontains: Type.Optional(Type.String()),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          private_endpoint_id: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/connections/',
    describeRoute({
      operationId: 'Create Account Connection',
      description: 'Create a new Account Connection.',
      tags: ['Connections'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountConnectionDetailResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountConnectionCreateBodyRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            account_id: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            name: Type.String({ description: 'The name of the connection' }),
            adapter_version: DbtAdapterVersionSchema,
            private_link_endpoint_id: Type.Optional(Type.String()),
            is_ssh_tunnel_enabled: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            oauth_configuration_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            config: Type.Union(
              [
                Type.Object({
                  account: Type.String({ minLength: 1, maxLength: 255 }),
                  database: Type.String({ minLength: 1, maxLength: 255 }),
                  warehouse: Type.String({ minLength: 1, maxLength: 255 }),
                  client_session_keep_alive: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  role: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
                  allow_sso: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        default: 'false',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  oauth_client_id: Type.Optional(Type.String({ writeOnly: true })),
                  oauth_client_secret: Type.Optional(Type.String({ writeOnly: true })),
                }),
                Type.Object({
                  hostname: Type.String({ minLength: 1, maxLength: 1024 }),
                  dbname: Type.String({ minLength: 1, maxLength: 63 }),
                  port: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5432' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) > 0,
                          () => 'must be > 0',
                        ),
                        (value) => Number(value) <= 65535,
                        () => 'must be <= 65535',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  retries: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                        (value) => Number(value) <= 10,
                        () => 'must be <= 10',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                }),
                Type.Object({
                  hostname: Type.String(),
                  dbname: Type.String(),
                  port: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5439' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) > 0,
                          () => 'must be > 0',
                        ),
                        (value) => Number(value) <= 65535,
                        () => 'must be <= 65535',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  retries: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                        (value) => Number(value) <= 10,
                        () => 'must be <= 10',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                }),
                Type.Object({
                  project_id: Type.String({ minLength: 1, maxLength: 255 }),
                  timeout_seconds: Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) > 0,
                        () => 'must be > 0',
                      ),
                      (value) => Number(value) <= 86400,
                      () => 'must be <= 86400',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  private_key_id: Type.String({ minLength: 1, maxLength: 255 }),
                  private_key: Type.String({ writeOnly: true }),
                  client_email: Type.String({ minLength: 1, maxLength: 1024 }),
                  client_id: Type.String({ minLength: 1, maxLength: 255 }),
                  auth_uri: Type.String(),
                  token_uri: Type.String(),
                  auth_provider_x509_cert_url: Type.String(),
                  client_x509_cert_url: Type.String(),
                  priority: Type.Optional(SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema),
                  scopes: Type.Optional(Type.Array(Type.String())),
                  location: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
                  maximum_bytes_billed: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  execution_project: Type.Optional(Type.String()),
                  impersonate_service_account: Type.Optional(Type.String()),
                  retries: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                        (value) => Number(value) <= 60,
                        () => 'must be <= 60',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  job_retry_deadline_seconds: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  job_creation_timeout_seconds: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  application_id: Type.Optional(Type.String({ writeOnly: true })),
                  application_secret: Type.Optional(Type.String({ writeOnly: true })),
                  gcs_bucket: Type.Optional(Type.String()),
                  dataproc_region: Type.Optional(Type.String()),
                  dataproc_cluster_name: Type.Optional(Type.String()),
                  api_endpoint: Type.Optional(Type.String()),
                }),
                Type.Object({
                  deployment_env_auth_type: Type.Optional(
                    Type.Intersect([DeploymentEnvironmentAuthTypeSchema], {
                      default: 'service-account-json',
                    }),
                  ),
                  project_id: Type.String({ minLength: 1, maxLength: 255 }),
                  private_key_id: Type.Optional(Type.String({ maxLength: 255 })),
                  private_key: Type.Optional(Type.String({ writeOnly: true })),
                  client_email: Type.Optional(Type.String({ maxLength: 1024 })),
                  client_id: Type.Optional(Type.String({ maxLength: 255 })),
                  auth_uri: Type.Optional(Type.String()),
                  token_uri: Type.Optional(Type.String()),
                  auth_provider_x509_cert_url: Type.Optional(Type.String()),
                  client_x509_cert_url: Type.Optional(Type.String()),
                  job_execution_timeout_seconds: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) > 0,
                          () => 'must be > 0',
                        ),
                        (value) => Number(value) <= 86400,
                        () => 'must be <= 86400',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  priority: Type.Optional(SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema),
                  scopes: Type.Optional(Type.Array(Type.String())),
                  location: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
                  maximum_bytes_billed: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  execution_project: Type.Optional(Type.String()),
                  impersonate_service_account: Type.Optional(Type.String()),
                  retries: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 0,
                          () => 'must be >= 0',
                        ),
                        (value) => Number(value) <= 60,
                        () => 'must be <= 60',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  job_retry_deadline_seconds: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  job_creation_timeout_seconds: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  application_id: Type.Optional(Type.String({ writeOnly: true })),
                  application_secret: Type.Optional(Type.String({ writeOnly: true })),
                  gcs_bucket: Type.Optional(Type.String()),
                  dataproc_region: Type.Optional(Type.String()),
                  dataproc_cluster_name: Type.Optional(Type.String()),
                  api_endpoint: Type.Optional(Type.String()),
                  adapter_id: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                }),
                Type.Object({
                  host: Type.String({ minLength: 1, maxLength: 1024 }),
                  port: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '8443' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) > 0,
                          () => 'must be > 0',
                        ),
                        (value) => Number(value) <= 65535,
                        () => 'must be <= 65535',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  database: Type.Optional(Type.String({ maxLength: 255, default: '' })),
                  adapter_id: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                }),
                Type.Object({
                  host: Type.String({ pattern: '.*databricks.*' }),
                  http_path: Type.String({ pattern: '^(\\/sql\\/|sql\\/)' }),
                  catalog: Type.Optional(Type.String({ default: '' })),
                  client_id: Type.Optional(Type.String({ writeOnly: true })),
                  client_secret: Type.Optional(Type.String({ writeOnly: true })),
                  scopes: Type.Optional(Type.Array(Type.String())),
                  adapter_id: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                }),
                Type.Object({
                  host: Type.String(),
                  method: Type.Optional(Type.Intersect([MethodSchema], { default: 'odbc' })),
                  port: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '443' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 1,
                          () => 'must be >= 1',
                        ),
                        (value) => Number(value) <= 65535,
                        () => 'must be <= 65535',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  cluster: Type.Optional(Type.String({ default: '' })),
                  endpoint: Type.Optional(Type.String({ default: '' })),
                  driver: Type.Optional(
                    Type.String({ default: '/opt/simba/spark/lib/64/libsparkodbc_sb64.so' }),
                  ),
                  organization: Type.Optional(Type.String({ default: '' })),
                  user: Type.Optional(Type.String({ default: '' })),
                  adapter_id: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                }),
                Type.Object({
                  host: Type.String(),
                  method: Type.Optional(Type.String({ default: 'ldap' })),
                  port: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '443' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) > 0,
                          () => 'must be > 0',
                        ),
                        (value) => Number(value) <= 65535,
                        () => 'must be <= 65535',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  adapter_id: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                }),
                Type.Object({
                  server: Type.String(),
                  database: Type.String(),
                  driver: Type.Optional(Type.String({ default: 'ODBC Driver 18 for SQL Server' })),
                  port: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1433' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 1,
                          () => 'must be >= 1',
                        ),
                        (value) => Number(value) <= 65535,
                        () => 'must be <= 65535',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  retries: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  login_timeout: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  query_timeout: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  adapter_id: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                }),
                Type.Object({
                  host: Type.String(),
                  database: Type.String(),
                  driver: Type.Optional(Type.String({ default: 'ODBC Driver 18 for SQL Server' })),
                  port: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1433' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) > 0,
                          () => 'must be > 0',
                        ),
                        (value) => Number(value) <= 65535,
                        () => 'must be <= 65535',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  retries: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  login_timeout: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  query_timeout: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  adapter_id: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                }),
                Type.Object({
                  host: Type.String(),
                  cluster: Type.String(),
                  method: Type.Optional(
                    Type.Intersect([ConnectionMethodSchema], { default: 'http' }),
                  ),
                  connect_timeout: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  connect_retries: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  organization: Type.Optional(Type.String({ default: '' })),
                  user: Type.Optional(Type.String({ default: '' })),
                  auth: Type.Optional(Type.String({ default: '' })),
                  kerberos_service_name: Type.Optional(Type.String({ default: '' })),
                  port: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '443' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                          (value) => Number(value) >= 1,
                          () => 'must be >= 1',
                        ),
                        (value) => Number(value) <= 65535,
                        () => 'must be <= 65535',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  adapter_id: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                }),
                Type.Object({
                  region_name: Type.String(),
                  database: Type.String(),
                  work_group: Type.Optional(Type.String()),
                  spark_work_group: Type.Optional(Type.String()),
                  s3_staging_dir: Type.String(),
                  s3_data_dir: Type.Optional(Type.String()),
                  s3_data_naming: Type.Optional(Type.String()),
                  s3_tmp_table_dir: Type.Optional(Type.String()),
                  poll_interval: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  num_retries: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  num_boto3_retries: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  num_iceberg_retries: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  adapter_id: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                }),
                Type.Object({
                  login_url: Type.String({ minLength: 1, maxLength: 255 }),
                  database: Type.Optional(
                    Type.String({ minLength: 1, maxLength: 255, default: 'default' }),
                  ),
                  data_transform_run_timeout: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '180000' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  auth_type: Type.Optional(
                    Type.Intersect([SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema], {
                      default: 'jwt_bearer',
                    }),
                  ),
                  adapter_id: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                }),
                Type.Object({
                  port: Type.Optional(Type.String()),
                  tmode: Type.Optional(Type.Literal('ANSI', { default: 'ANSI' })),
                  host: Type.String(),
                  retries: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  request_timeout: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  adapter_id: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                }),
              ],
              { description: 'The adapter-specific configuration for the connection' },
            ),
          },
          {
            additionalProperties: false,
            description:
              'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/connections/:id/',
    describeRoute({
      operationId: 'Retrieve Account Connection',
      description: 'Retrieve details of a specific Account Connection.',
      tags: ['Connections'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountConnectionDetailResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/connections/:id/',
    describeRoute({
      operationId: 'Delete Account Connection Delete',
      description: 'Delete an existing Account Connection Delete.',
      tags: ['Connections'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/accounts/:account_id/connections/:id/',
    describeRoute({
      operationId: 'Update Account Connection',
      description: 'Update an existing Account Connection.',
      tags: ['Connections'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountConnectionDetailResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountConnectionUpdateBodyRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            account_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            name: Type.Optional(Type.String({ description: 'The name of the connection' })),
            private_link_endpoint_id: Type.Optional(Type.String()),
            is_ssh_tunnel_enabled: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            oauth_configuration_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            config: Type.Optional(
              Type.Union(
                [
                  Type.Object({
                    account: Type.Optional(Type.String()),
                    database: Type.Optional(Type.String()),
                    warehouse: Type.Optional(Type.String()),
                    client_session_keep_alive: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    role: Type.Optional(Type.String()),
                    allow_sso: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    oauth_client_id: Type.Optional(Type.String({ writeOnly: true })),
                    oauth_client_secret: Type.Optional(Type.String({ writeOnly: true })),
                  }),
                  Type.Object({
                    hostname: Type.Optional(Type.String()),
                    dbname: Type.Optional(Type.String()),
                    port: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    retries: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  }),
                  Type.Object({
                    hostname: Type.Optional(Type.String()),
                    dbname: Type.Optional(Type.String()),
                    port: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    retries: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  }),
                  Type.Object({
                    project_id: Type.Optional(Type.String()),
                    timeout_seconds: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    private_key_id: Type.Optional(Type.String()),
                    private_key: Type.Optional(Type.String({ writeOnly: true })),
                    client_email: Type.Optional(Type.String()),
                    client_id: Type.Optional(Type.String()),
                    auth_uri: Type.Optional(Type.String()),
                    token_uri: Type.Optional(Type.String()),
                    auth_provider_x509_cert_url: Type.Optional(Type.String()),
                    client_x509_cert_url: Type.Optional(Type.String()),
                    priority: Type.Optional(
                      SchemasAdaptersBigqueryV0ConnectionSchemaPrioritySchema,
                    ),
                    scopes: Type.Optional(Type.Array(Type.String())),
                    location: Type.Optional(Type.String()),
                    maximum_bytes_billed: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    execution_project: Type.Optional(Type.String()),
                    impersonate_service_account: Type.Optional(Type.String()),
                    retries: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    job_retry_deadline_seconds: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    job_creation_timeout_seconds: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    application_id: Type.Optional(Type.String({ writeOnly: true })),
                    application_secret: Type.Optional(Type.String({ writeOnly: true })),
                    gcs_bucket: Type.Optional(Type.String()),
                    dataproc_region: Type.Optional(Type.String()),
                    dataproc_cluster_name: Type.Optional(Type.String()),
                    api_endpoint: Type.Optional(Type.String()),
                  }),
                  Type.Object({
                    deployment_env_auth_type: Type.Optional(DeploymentEnvironmentAuthTypeSchema),
                    project_id: Type.Optional(Type.String()),
                    private_key_id: Type.Optional(Type.String()),
                    private_key: Type.Optional(Type.String({ writeOnly: true })),
                    client_email: Type.Optional(Type.String()),
                    client_id: Type.Optional(Type.String()),
                    auth_uri: Type.Optional(Type.String()),
                    token_uri: Type.Optional(Type.String()),
                    auth_provider_x509_cert_url: Type.Optional(Type.String()),
                    client_x509_cert_url: Type.Optional(Type.String()),
                    job_execution_timeout_seconds: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    priority: Type.Optional(
                      SchemasAdaptersBigqueryV1ConnectionSchemaPrioritySchema,
                    ),
                    scopes: Type.Optional(Type.Array(Type.String())),
                    location: Type.Optional(Type.String()),
                    maximum_bytes_billed: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    execution_project: Type.Optional(Type.String()),
                    impersonate_service_account: Type.Optional(Type.String()),
                    retries: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    job_retry_deadline_seconds: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    job_creation_timeout_seconds: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    application_id: Type.Optional(Type.String({ writeOnly: true })),
                    application_secret: Type.Optional(Type.String({ writeOnly: true })),
                    gcs_bucket: Type.Optional(Type.String()),
                    dataproc_region: Type.Optional(Type.String()),
                    dataproc_cluster_name: Type.Optional(Type.String()),
                    api_endpoint: Type.Optional(Type.String()),
                    adapter_id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  }),
                  Type.Object({
                    host: Type.Optional(Type.String()),
                    port: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    database: Type.Optional(Type.String()),
                    adapter_id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  }),
                  Type.Object({
                    host: Type.Optional(Type.String()),
                    http_path: Type.Optional(Type.String()),
                    catalog: Type.Optional(Type.String()),
                    client_id: Type.Optional(Type.String({ writeOnly: true })),
                    client_secret: Type.Optional(Type.String({ writeOnly: true })),
                    scopes: Type.Optional(Type.Array(Type.String())),
                    adapter_id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  }),
                  Type.Object({
                    host: Type.Optional(Type.String()),
                    method: Type.Optional(MethodSchema),
                    port: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    cluster: Type.Optional(Type.String()),
                    endpoint: Type.Optional(Type.String()),
                    driver: Type.Optional(Type.String()),
                    organization: Type.Optional(Type.String()),
                    user: Type.Optional(Type.String()),
                    adapter_id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  }),
                  Type.Object({
                    host: Type.Optional(Type.String()),
                    method: Type.Optional(Type.String()),
                    port: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    adapter_id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  }),
                  Type.Object({
                    server: Type.Optional(Type.String()),
                    database: Type.Optional(Type.String()),
                    driver: Type.Optional(Type.String()),
                    port: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    retries: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    login_timeout: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    query_timeout: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    adapter_id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  }),
                  Type.Object({
                    host: Type.Optional(Type.String()),
                    database: Type.Optional(Type.String()),
                    driver: Type.Optional(Type.String()),
                    port: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    retries: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    login_timeout: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    query_timeout: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    adapter_id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  }),
                  Type.Object({
                    host: Type.Optional(Type.String()),
                    cluster: Type.Optional(Type.String()),
                    method: Type.Optional(ConnectionMethodSchema),
                    connect_timeout: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    connect_retries: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    organization: Type.Optional(Type.String()),
                    user: Type.Optional(Type.String()),
                    auth: Type.Optional(Type.String()),
                    kerberos_service_name: Type.Optional(Type.String()),
                    port: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    adapter_id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  }),
                  Type.Object({
                    region_name: Type.Optional(Type.String()),
                    database: Type.Optional(Type.String()),
                    work_group: Type.Optional(Type.String()),
                    spark_work_group: Type.Optional(Type.String()),
                    s3_staging_dir: Type.Optional(Type.String()),
                    s3_data_dir: Type.Optional(Type.String()),
                    s3_data_naming: Type.Optional(Type.String()),
                    s3_tmp_table_dir: Type.Optional(Type.String()),
                    poll_interval: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    num_retries: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    num_boto3_retries: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    num_iceberg_retries: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    adapter_id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  }),
                  Type.Object({
                    login_url: Type.Optional(Type.String()),
                    database: Type.Optional(Type.String()),
                    data_transform_run_timeout: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    auth_type: Type.Optional(
                      SchemasAdaptersSalesforceConnectionSchemaAuthTypeSchema,
                    ),
                    adapter_id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  }),
                  Type.Object({
                    port: Type.Optional(Type.String()),
                    tmode: Type.Optional(Type.String()),
                    host: Type.Optional(Type.String()),
                    retries: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    request_timeout: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    adapter_id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  }),
                ],
                { description: 'The adapter-specific configuration for the connection' },
              ),
            ),
          },
          {
            additionalProperties: false,
            description:
              'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/environments/:environment_id/sao-cache/',
    describeRoute({
      operationId: 'Delete Environment SAO Cache',
      description:
        'Clear the environment SAO (State Aware Orchestration) cache in Redis for the given environment',
      tags: ['Environments'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          environment_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/favorite-assets/',
    describeRoute({
      operationId: 'List Favorite Asset Responses',
      description: 'List all Favorite Asset Responses.',
      tags: ['Favorite Assets'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DetailFavoriteAssetResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          environment_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_related: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          project_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          user_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/github-applications/',
    describeRoute({
      operationId: 'List Github Applications',
      description: 'List all Github Applications.',
      tags: ['Github Applications'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListGithubApplicationResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          app_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          github_base_url: Type.Optional(Type.String()),
          include_related: Type.Optional(Type.String()),
          install_url: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/github-applications/',
    describeRoute({
      operationId: 'Create Github Application',
      description: 'Create a new Github Application.',
      tags: ['Github Applications'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DetailGithubApplicationResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PostGithubApplicationRequestRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            github_base_url: Type.String(),
            app_id: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            client_id: Type.String(),
            private_key: Type.String({ writeOnly: true }),
            client_secret: Type.String({ writeOnly: true }),
            install_url: Type.Optional(Type.String()),
            private_link_endpoint_id: Type.Optional(Type.String()),
          },
          {
            additionalProperties: false,
            description:
              'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/github-applications/:id/',
    describeRoute({
      operationId: 'Retrieve Github Application',
      description: 'Retrieve details of a specific Github Application.',
      tags: ['Github Applications'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DetailGithubApplicationResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/github-applications/:id/',
    describeRoute({
      operationId: 'Delete Github Application',
      description: 'Delete an existing Github Application.',
      tags: ['Github Applications'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/accounts/:account_id/github-applications/:id/',
    describeRoute({
      operationId: 'Update Github Application',
      description: 'Update an existing Github Application.',
      tags: ['Github Applications'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DetailGithubApplicationResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchGithubApplicationRequestRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            app_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            github_base_url: Type.Optional(
              Type.String({ description: 'The base URL of the GitHub instance' }),
            ),
            install_url: Type.Optional(
              Type.String({ description: 'The URL used to install the GitHub App' }),
            ),
            client_id: Type.Optional(
              Type.String({ description: 'The OAuth client ID for the GitHub App' }),
            ),
            client_secret: Type.Optional(
              Type.String({
                description: 'The OAuth client secret for the GitHub App',
                writeOnly: true,
              }),
            ),
            private_key: Type.Optional(
              Type.String({ description: 'The private key for the GitHub App', writeOnly: true }),
            ),
            private_link_endpoint_id: Type.Optional(
              Type.String({
                description:
                  'The PrivateLink endpoint used to reach a GitHub Enterprise Server; null unlinks it',
              }),
            ),
          },
          {
            additionalProperties: false,
            description:
              'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/group-permissions/:group_id/',
    describeRoute({
      operationId: 'Assign Group Permissions',
      tags: ['Groups'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GroupPermissionListEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          group_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GroupPermissionListRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          '': Type.Array(
            Type.Object({
              account_id: Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              group_id: Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              project_id: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              all_projects: Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              permission_set: PermissionSetEnumSchema,
              permission_level: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              state: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              writable_environment_categories: Type.Array(Type.String({ minLength: 1 }), {
                description:
                  'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
              }),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/groups/',
    describeRoute({
      operationId: 'List Groups',
      tags: ['Groups'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GroupListEnvelopedSchema)) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_related: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String()),
          name__icontains: Type.Optional(Type.String()),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(Type.String({ default: 'id' })),
          pk: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pk__in: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          state: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Union([Type.Literal('active'), Type.Literal('deleted'), Type.Literal('all')]),
              ],
              { default: 'active' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/groups/',
    describeRoute({
      operationId: 'Create Group',
      tags: ['Groups'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GroupEnvelopedSchema)) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateGroupBodyRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.String(),
            account_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            state: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            assign_by_default: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            sso_mapping_groups: Type.Optional(Type.Array(Type.String())),
            id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            created_at: Type.Optional(
              Type.String({ format: 'date-time', description: 'Read-only, ignored.' }),
            ),
            updated_at: Type.Optional(
              Type.String({ format: 'date-time', description: 'Read-only, ignored.' }),
            ),
            group_permissions: Type.Optional(
              Type.Array(Type.Object({}), { description: 'Read-only, ignored.' }),
            ),
            member_count: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            scim_managed: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
          },
          { additionalProperties: false, description: 'A permission group.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/groups/:id/',
    describeRoute({
      operationId: 'Retrieve Group',
      tags: ['Groups'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GroupEnvelopedSchema)) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/groups/:id/',
    describeRoute({
      operationId: 'Update Group',
      tags: ['Groups'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GroupEnvelopedSchema)) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GroupRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          name: Type.String({ minLength: 1 }),
          state: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          assign_by_default: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          sso_mapping_groups: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/invites/',
    describeRoute({
      operationId: 'Send user invites',
      description: 'Send email invites to users who you wish to add to this account',
      tags: ['Invites'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InviteUsersResponseEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(InviteUsersRequestRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          email_addresses: Type.Array(Type.String({ minLength: 1 })),
          license_type: LicenseTypeEnumSchema,
          group_ids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/ip-restrictions/',
    describeRoute({
      operationId: 'List IP Restrictions',
      tags: ['IP Restriction Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IPRestrictionRuleListEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/ip-restrictions/',
    describeRoute({
      operationId: 'Save IP Restriction',
      description:
        'Save net-new ip restriction rule\n\nNote: As long as at least one cidr was successfully saved a 2XX will be returned.\nCheck the `extra` key within the response for a list of cidrs that failed to save.',
      tags: ['IP Restriction Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IPRestrictionRuleEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateIPRestrictionBodyRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.String({ minLength: 1 }),
            type: IPRestrictionTypeSchema,
            description: Type.Optional(Type.String()),
            rule_set_enabled: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            cidrs: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    cidr: Type.String(),
                    enabled: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          default: 'true',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    state: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    ip_restriction_rule_id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    cidr_ipv6: Type.Optional(Type.String({ description: 'Read-only, ignored.' })),
                    created_at: Type.Optional(
                      Type.String({ format: 'date-time', description: 'Read-only, ignored.' }),
                    ),
                    updated_at: Type.Optional(
                      Type.String({ format: 'date-time', description: 'Read-only, ignored.' }),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'A CIDR range in an IP restriction rule. Include `id` to update an existing range.',
                  },
                ),
                { default: [] },
              ),
            ),
            account_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            ip_restriction_rule_set_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            state: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            created_by_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            enabled_for_service_tokens: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
          },
          {
            additionalProperties: false,
            description: 'An IP restriction rule and its CIDR ranges.',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/ip-restrictions-set/',
    describeRoute({
      operationId: 'Enable IP Restrictions',
      description: 'Toggle the enablement of the IP restriction feature.',
      tags: ['IP Restriction Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IPRestrictionRuleSetEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EnableIPRestrictionsBodyRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            enabled: Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            account_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            state: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          {
            additionalProperties: false,
            description: 'Turns IP restrictions on or off for the account.',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/ip-restrictions-set/:id/validate/',
    describeRoute({
      operationId: 'Validate Client IP Against IP Restrictions',
      description:
        'This endpoint returns whether the client ip is acceptable based on the\nconfigured ip restriction rules associated to the rule set.',
      tags: ['IP Restriction Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IPRestrictionSetValidateSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/ip-restrictions-set/:id/validate/:rule_id',
    describeRoute({
      operationId: 'Validate Client IP Against IP Restrictions Excluding Specified IP Rule',
      description:
        'This endpoint returns whether the client ip is acceptable based on the\nconfigured ip restriction rules associated to the rule set - excluding the ip rule id\npassed into the url',
      tags: ['IP Restriction Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IPRestrictionSetValidateSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          rule_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/ip-restrictions/:id',
    describeRoute({
      operationId: 'Retrieve IP Restriction',
      tags: ['IP Restriction Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IPRestrictionRuleEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/accounts/:account_id/ip-restrictions/:id',
    describeRoute({
      operationId: 'Update IP Restriction',
      description:
        'Update an existing ip restriction rule\n\nNote: As long as at least one cidr was successfully saved a 2XX will be returned.\nCheck the `extra` key within the response for a list of cidrs that failed to save.',
      tags: ['IP Restriction Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IPRestrictionRuleSchema)) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateIPRestrictionBodyRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.String({ minLength: 1 }),
            type: IPRestrictionTypeSchema,
            description: Type.Optional(Type.String()),
            rule_set_enabled: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            cidrs: Type.Optional(
              Type.Array(
                Type.Object(
                  {
                    id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    cidr: Type.String(),
                    enabled: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          default: 'true',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    state: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    ip_restriction_rule_id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    cidr_ipv6: Type.Optional(Type.String({ description: 'Read-only, ignored.' })),
                    created_at: Type.Optional(
                      Type.String({ format: 'date-time', description: 'Read-only, ignored.' }),
                    ),
                    updated_at: Type.Optional(
                      Type.String({ format: 'date-time', description: 'Read-only, ignored.' }),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'A CIDR range in an IP restriction rule. Include `id` to update an existing range.',
                  },
                ),
                { default: [] },
              ),
            ),
            account_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            ip_restriction_rule_set_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            state: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            created_by_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            enabled_for_service_tokens: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          {
            additionalProperties: false,
            description: 'New values for an IP restriction rule and its CIDR ranges.',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/ip-restrictions/:id',
    describeRoute({
      operationId: 'Delete IP Restriction',
      tags: ['IP Restriction Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/jobs/timezones/',
    describeRoute({
      operationId: 'Retrieve Job Timezones',
      description: 'The IANA timezone names a job schedule may use.',
      tags: ['Jobs'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(JobTimezonesResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/license-maps/',
    describeRoute({
      operationId: 'List License Maps',
      tags: ['License Maps'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LicenseMapListEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_related: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(Type.String({ default: 'id' })),
          pk: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          state: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Union([Type.Literal('active'), Type.Literal('deleted'), Type.Literal('all')]),
              ],
              { default: 'active' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/license-maps/',
    describeRoute({
      operationId: 'Create License Map',
      tags: ['License Maps'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LicenseMapEnvelopedSchema)) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LicenseMapRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          license_type: LicenseTypeEnumSchema,
          state: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sso_license_mapping_groups: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/license-maps/:id/',
    describeRoute({
      operationId: 'Retrieve License Map',
      tags: ['License Maps'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LicenseMapEnvelopedSchema)) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/license-maps/:id/',
    describeRoute({
      operationId: 'Update License Map',
      tags: ['License Maps'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LicenseMapEnvelopedSchema)) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LicenseMapRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          license_type: LicenseTypeEnumSchema,
          state: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sso_license_mapping_groups: Type.Optional(Type.Array(Type.String({ minLength: 1 }))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/license-maps/:id/',
    describeRoute({
      operationId: 'Destroy License Map',
      tags: ['License Maps'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/mantle-migration/status/',
    describeRoute({
      operationId: 'Retrieve Wizard Migration Eligibility',
      description:
        'Return ordered eligibility results for 1-100 projects. Unavailable projects have no status.',
      tags: ['Mantle Migration'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MantleEligibilityResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          project_ids: Type.Array(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { minItems: 1, maxItems: 100, uniqueItems: true },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/migration-inventory/environment-overrides/disable/',
    describeRoute({
      operationId: 'Disable Environment Overrides',
      description:
        'Revert environments to their configured versions without changing version pins. Each actual revert records a new migration change; already reverted or never upgraded environments are unchanged. Explicit 1-100 IDs are atomic. all:true with view applies to the next slice of up to 1000 matching environments in one transaction and returns a cursor when more remain. 408 means a slice timed out and nothing in it changed. For explicit IDs, 404 hides unavailable resources; 403 indicates insufficient token scopes. Invalid selections return 400.',
      tags: ['Migration Inventory'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EnvironmentOverridesResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DisableEnvironmentOverridesBodyRequestSchema)),
    validator('form', toStandardSchemaV1(DisableEnvironmentOverridesBodyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/migration-inventory/environment-overrides/enable/',
    describeRoute({
      operationId: 'Enable Environment Overrides',
      description:
        'Upgrade environments to latest. Each actual change records a new migration change; environments already on latest keep their current change. Explicit 1-100 IDs are atomic. all:true with view applies to the next slice of up to 1000 matching environments in one transaction, skips environments the actor cannot change, and returns a cursor when more remain. 408 means a slice timed out and nothing in it changed. For explicit IDs, 404 hides unavailable resources; 403 indicates insufficient token scopes; 409 means an environment no longer has legacy workloads. Invalid selections or unsupported targets return 400.',
      tags: ['Migration Inventory'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EnvironmentOverridesResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EnableEnvironmentOverridesBodyRequestSchema)),
    validator('form', toStandardSchemaV1(EnableEnvironmentOverridesBodyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/migration-inventory/environments/',
    describeRoute({
      operationId: 'List Inventory Environments',
      description:
        'List readable environments with legacy workloads or a saved migration override, in ascending ID order. include_summary adds the same scoped summary as GET /summary/ under extra.migration_summary, using the same read permissions. Returns 400 for invalid pagination or ordering and 404 for an unavailable account or project. Write capabilities are advisory: insufficient_permissions blocks changes, and no_legacy_workloads blocks enabling an environment without legacy workloads.',
      tags: ['Migration Inventory'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InventoryEnvironmentResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_run_summary: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_summary: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          project_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          view: Type.Optional(Type.Union([Type.Literal('all'), Type.Literal('enabled')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/migration-inventory/environments/:environment_id/job-groups/',
    describeRoute({
      operationId: 'Retrieve Inventory Job Groups',
      description:
        'Return independently paginated compliant and legacy jobs with all-history last runs and runs attributed to the current migration change.',
      tags: ['Migration Inventory'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InventoryJobGroupsResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          environment_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          compliant_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          compliant_offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_related: Type.Optional(Type.String()),
          legacy_limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          legacy_offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/migration-inventory/summary/',
    describeRoute({
      operationId: 'Retrieve Inventory Summary',
      description:
        'Summarize readable inventory for an account or project. The view filters environment_count; compliance covers all readable resources in scope. Pagination and ordering parameters are rejected. include_action_counts adds advisory counts for all matching environments after optional deselections. Returns 404 for an unavailable account or project.',
      tags: ['Migration Inventory'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InventorySummaryResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          excluded_environment_ids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              { maxItems: 100, uniqueItems: true },
            ),
          ),
          include_action_counts: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          project_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          view: Type.Optional(Type.Union([Type.Literal('all'), Type.Literal('enabled')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/oauth-configurations/',
    describeRoute({
      operationId: 'List OAuthConfigurations',
      description: 'List OAuthConfigurations',
      tags: ['OAuth Configurations'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OAuthConfigurationListEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          client_id: Type.Optional(Type.String()),
          include_related: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(Type.String({ default: 'id' })),
          pk: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          state: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Union([Type.Literal('active'), Type.Literal('deleted'), Type.Literal('all')]),
              ],
              { default: 'active' },
            ),
          ),
          type: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/oauth-configurations/',
    describeRoute({
      operationId: 'Create OAuthConfiguration',
      description: 'Create a new OAuthConfiguration',
      tags: ['OAuth Configurations'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OAuthConfigurationEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(OAuthConfigurationRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          type: Type.String({ minLength: 1 }),
          name: Type.Optional(Type.String({ minLength: 1 })),
          extra_data: Type.Optional(EntraExtraDataRequestSchema),
          client_id: Type.Optional(Type.String({ minLength: 1 })),
          client_secret: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
          authorize_url: Type.Optional(Type.String({ minLength: 1 })),
          token_url: Type.Optional(Type.String({ minLength: 1 })),
          redirect_uri: Type.Optional(Type.String({ minLength: 1 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/oauth-configurations/:id/',
    describeRoute({
      operationId: 'Retrieve OAuth Configuration',
      description: 'Retrieve an OAuth Configuration',
      tags: ['OAuth Configurations'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OAuthConfigurationEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/oauth-configurations/:id/',
    describeRoute({
      operationId: 'Update OAuth Configuration',
      description: 'Update an OAuthConfiguration',
      tags: ['OAuth Configurations'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OAuthConfigurationEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(OAuthConfigurationRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          type: Type.String({ minLength: 1 }),
          name: Type.Optional(Type.String({ minLength: 1 })),
          extra_data: Type.Optional(EntraExtraDataRequestSchema),
          client_id: Type.Optional(Type.String({ minLength: 1 })),
          client_secret: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
          authorize_url: Type.Optional(Type.String({ minLength: 1 })),
          token_url: Type.Optional(Type.String({ minLength: 1 })),
          redirect_uri: Type.Optional(Type.String({ minLength: 1 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/oauth-configurations/:id/',
    describeRoute({
      operationId: 'Destroy OAuth Configuration',
      description: 'Delete an OAuth Configuration',
      tags: ['OAuth Configurations'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/private-endpoints/',
    describeRoute({
      operationId: 'List Private Endpoints',
      description: 'List all Private Endpoints.',
      tags: ['Private Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PrivateEndpointListResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_related: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/private-endpoints/',
    describeRoute({
      operationId: 'Create Private Endpoint',
      description: 'Create a new Private Endpoints List Alias View.',
      tags: ['Private Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: { '200': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/private-endpoints/:pl_endpoint_ksuid/',
    describeRoute({
      operationId: 'Retrieve Private Endpoint',
      description: 'Retrieve details of a specific Private Endpoint.',
      tags: ['Private Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PrivateEndpointDetailResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          pl_endpoint_ksuid: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/private-endpoints/:pl_endpoint_ksuid/',
    describeRoute({
      operationId: 'Delete Private Endpoint',
      description: '-',
      tags: ['Private Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          pl_endpoint_ksuid: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/accounts/:account_id/private-endpoints/:pl_endpoint_ksuid/',
    describeRoute({
      operationId: 'Update Private Endpoint',
      description: '-',
      tags: ['Private Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: { '200': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          pl_endpoint_ksuid: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/',
    describeRoute({
      operationId: 'List Projects',
      description: 'List Projects',
      tags: ['Projects'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProjectListEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_related: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name__icontains: Type.Optional(Type.String()),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(Type.String({ default: 'id' })),
          pk: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pk__gt: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pk__in: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          state: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Union([Type.Literal('active'), Type.Literal('deleted'), Type.Literal('all')]),
              ],
              { default: 'active' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/',
    describeRoute({
      operationId: 'Create Project',
      description: 'Create a new Project',
      tags: ['Projects'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProjectEnvelopedSchema)) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProjectRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ minLength: 1, description: 'The name of the project' }),
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          description: Type.Optional(
            Type.String({ minLength: 1, description: 'The description of the project' }),
          ),
          connection_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          repository_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          semantic_layer_config_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          state: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dbt_project_subdirectory: Type.Optional(
            Type.String({
              minLength: 1,
              description: 'The path in the associated repository where a dbt project can be found',
            }),
          ),
          docs_job_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          freshness_job_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          type: Type24eEnumSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:id/',
    describeRoute({
      operationId: 'Retrieve Project',
      description: 'Retrieve a Project',
      tags: ['Projects'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProjectEnvelopedSchema)) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:id/',
    describeRoute({
      operationId: 'Update Project',
      description: 'Update a Project',
      tags: ['Projects'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProjectEnvelopedSchema)) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProjectRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ minLength: 1, description: 'The name of the project' }),
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          description: Type.Optional(
            Type.String({ minLength: 1, description: 'The description of the project' }),
          ),
          connection_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          repository_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          semantic_layer_config_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          state: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          dbt_project_subdirectory: Type.Optional(
            Type.String({
              minLength: 1,
              description: 'The path in the associated repository where a dbt project can be found',
            }),
          ),
          docs_job_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          freshness_job_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          type: Type24eEnumSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:id/',
    describeRoute({
      operationId: 'Destroy Project',
      description: 'Delete Project',
      tags: ['Projects'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/adapters/',
    describeRoute({
      operationId: 'Create Adapter',
      description:
        'Create a new adapter for a project. The ID from this adapter can be used to create Connections or Credentials when necessary.',
      tags: ['Adapters'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DbtAdapterEnvelopedSchema)) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DbtAdapterRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          created_by_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          created_by_service_token_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          adapter_version: AdapterVersionEnumSchema,
          metadata_json: Type.Any(),
          state: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/adapters/:id/',
    describeRoute({
      operationId: 'Retrieve Adapter',
      description: 'Get an adapter by ID.',
      tags: ['Adapters'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DbtAdapterEnvelopedSchema)) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/adapters/:id/',
    describeRoute({
      operationId: 'Update Adapter',
      description: 'Update an adapter.',
      tags: ['Adapters'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DbtAdapterEnvelopedSchema)) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DbtAdapterRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          created_by_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          created_by_service_token_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          adapter_version: AdapterVersionEnumSchema,
          metadata_json: Type.Any(),
          state: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/adapters/:id/',
    describeRoute({
      operationId: 'Destroy Adapter',
      description: 'Delete an adapter.',
      tags: ['Adapters'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/connections/',
    describeRoute({
      operationId: 'List Connections',
      description: 'List Connections',
      tags: ['Connections'],
      security: [{ BearerAuthentication: [] }],
      deprecated: true,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BaseConnectionV3ListEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          adapter_version: Type.Optional(
            Type.Union([
              Type.Literal('apache_spark_v0'),
              Type.Literal('databricks_spark_v0'),
              Type.Literal('databricks_v0'),
              Type.Literal('trino_v0'),
              Type.Literal('snowflake_v0'),
              Type.Literal('bigquery_v0'),
              Type.Literal('bigquery_v1'),
              Type.Literal('postgres_v0'),
              Type.Literal('redshift_v0'),
              Type.Literal('salesforce_v0'),
              Type.Literal('synapse_v0'),
              Type.Literal('fabric_v0'),
              Type.Literal('athena_v0'),
              Type.Literal('teradata_v0'),
              Type.Literal('clickhouse_v0'),
            ]),
          ),
          has_catalog_ingestion_enabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          has_cost_insights_enabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          has_cost_management_enabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          has_platform_metadata_credentials: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_related: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(Type.String({ default: 'id' })),
          pk: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          state: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Union([Type.Literal('active'), Type.Literal('deleted'), Type.Literal('all')]),
              ],
              { default: 'active' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/connections/',
    describeRoute({
      operationId: 'Create Connection',
      description: 'Create a new Connection',
      tags: ['Connections'],
      security: [{ BearerAuthentication: [] }],
      deprecated: true,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BaseConnectionV3EnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BaseConnectionV3RequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          name: Type.String({ minLength: 1, description: 'The name of the connection' }),
          type: ConnectionTypeEnumSchema,
          adapter_version: Type.Optional(AdapterVersionEnumSchema),
          created_by_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          created_by_service_token_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          state: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          private_link_endpoint_id: Type.Optional(Type.String({ minLength: 1 })),
          oauth_configuration_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/connections/:id/',
    describeRoute({
      operationId: 'Retrieve Connection',
      description: 'Retrieve a Connection',
      tags: ['Connections'],
      security: [{ BearerAuthentication: [] }],
      deprecated: true,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BaseConnectionV3EnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/connections/:id/',
    describeRoute({
      operationId: 'Update Connection',
      description: 'Update a Connection',
      tags: ['Connections'],
      security: [{ BearerAuthentication: [] }],
      deprecated: true,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BaseConnectionV3EnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BaseConnectionV3RequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          name: Type.String({ minLength: 1, description: 'The name of the connection' }),
          type: ConnectionTypeEnumSchema,
          adapter_version: Type.Optional(AdapterVersionEnumSchema),
          created_by_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          created_by_service_token_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          state: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          private_link_endpoint_id: Type.Optional(Type.String({ minLength: 1 })),
          oauth_configuration_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/connections/:id/',
    describeRoute({
      operationId: 'Destroy Connection',
      description: 'Delete a Connection',
      tags: ['Connections'],
      security: [{ BearerAuthentication: [] }],
      deprecated: true,
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/',
    describeRoute({
      operationId: 'List Credentials',
      description:
        'List the credentials for a given project.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. To view non-secret settings in `unencrypted_credential_details`, call Get Credentials for a specific credential ID.',
      tags: ['Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CredentialsResponseListEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/',
    describeRoute({
      operationId: 'Create Credentials',
      description:
        'Create a new set of credentials to associate with a user or environment.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. Call Get Credentials for the credential ID to view non-secret settings.',
      tags: ['Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CredentialsResponseEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CredentialsRequestRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({
            account_id: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            project_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            type: ConnectionTypeEnumSchema,
            state: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            threads: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            username: Type.String({ minLength: 1 }),
            default_schema: Type.String({ minLength: 1 }),
            target_name: Type.String({ minLength: 1 }),
            password: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
            adapter_version: Type.Optional(AdapterVersionEnumSchema),
          }),
          Type.Object({
            account_id: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            project_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            type: ConnectionTypeEnumSchema,
            state: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            threads: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            auth_type: RedshiftCredentialsAuthTypeEnumSchema,
            username: Type.Optional(Type.String({ minLength: 1, default: '' })),
            default_schema: Type.String({ minLength: 1 }),
            target_name: Type.String({ minLength: 1 }),
            password: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
            adapter_version: Type.Optional(AdapterVersionEnumSchema),
          }),
          Type.Object({
            account_id: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            project_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            type: ConnectionTypeEnumSchema,
            state: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            threads: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
            schema: Type.String({ minLength: 1 }),
            user: Type.Optional(Type.String({ minLength: 1 })),
            target_name: Type.String({ minLength: 1 }),
            role: Type.Optional(Type.String({ minLength: 1 })),
            database: Type.Optional(Type.String({ minLength: 1 })),
            warehouse: Type.Optional(Type.String({ minLength: 1 })),
            _refresh_token: Type.Optional(Type.String({ minLength: 1 })),
            password: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
            private_key: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
            private_key_passphrase: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
            adapter_version: Type.Optional(AdapterVersionEnumSchema),
          }),
          Type.Object({
            account_id: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            project_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            type: ConnectionTypeEnumSchema,
            state: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            threads: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            schema: Type.String({ minLength: 1 }),
            target_name: Type.String({ minLength: 1 }),
            _refresh_token: Type.Optional(Type.String({ minLength: 1 })),
            adapter_version: Type.Optional(AdapterVersionEnumSchema),
          }),
          Type.Object({
            account_id: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            project_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            type: ConnectionTypeEnumSchema,
            state: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            threads: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            adapter_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            credential_details: Type.Optional(EncryptedJSONValueRequestSchema),
            target_name: Type.String({ minLength: 1 }),
            adapter_version: Type.Optional(AdapterVersionEnumSchema),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/:id/',
    describeRoute({
      operationId: 'Get Credentials',
      description:
        'Fetch a specific set of credentials.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns non-secret settings in `unencrypted_credential_details`. Non-adapter credential types omit this field. Other project credentials endpoints (List, Create, Update, and Partial Update) return `null` for `unencrypted_credential_details`.',
      tags: ['Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CredentialsResponseEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/:id/',
    describeRoute({
      operationId: 'Update Credentials',
      description:
        'Update a set of credentials.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. Call Get Credentials for the credential ID to view non-secret settings.',
      tags: ['Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CredentialsResponseEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CredentialsRequestRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({
            account_id: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            project_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            type: ConnectionTypeEnumSchema,
            state: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            threads: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            username: Type.String({ minLength: 1 }),
            default_schema: Type.String({ minLength: 1 }),
            target_name: Type.String({ minLength: 1 }),
            password: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
            adapter_version: Type.Optional(AdapterVersionEnumSchema),
          }),
          Type.Object({
            account_id: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            project_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            type: ConnectionTypeEnumSchema,
            state: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            threads: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            auth_type: RedshiftCredentialsAuthTypeEnumSchema,
            username: Type.Optional(Type.String({ minLength: 1, default: '' })),
            default_schema: Type.String({ minLength: 1 }),
            target_name: Type.String({ minLength: 1 }),
            password: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
            adapter_version: Type.Optional(AdapterVersionEnumSchema),
          }),
          Type.Object({
            account_id: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            project_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            type: ConnectionTypeEnumSchema,
            state: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            threads: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
            schema: Type.String({ minLength: 1 }),
            user: Type.Optional(Type.String({ minLength: 1 })),
            target_name: Type.String({ minLength: 1 }),
            role: Type.Optional(Type.String({ minLength: 1 })),
            database: Type.Optional(Type.String({ minLength: 1 })),
            warehouse: Type.Optional(Type.String({ minLength: 1 })),
            _refresh_token: Type.Optional(Type.String({ minLength: 1 })),
            password: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
            private_key: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
            private_key_passphrase: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
            adapter_version: Type.Optional(AdapterVersionEnumSchema),
          }),
          Type.Object({
            account_id: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            project_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            type: ConnectionTypeEnumSchema,
            state: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            threads: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            schema: Type.String({ minLength: 1 }),
            target_name: Type.String({ minLength: 1 }),
            _refresh_token: Type.Optional(Type.String({ minLength: 1 })),
            adapter_version: Type.Optional(AdapterVersionEnumSchema),
          }),
          Type.Object({
            account_id: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            project_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            type: ConnectionTypeEnumSchema,
            state: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            threads: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            adapter_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            credential_details: Type.Optional(EncryptedJSONValueRequestSchema),
            target_name: Type.String({ minLength: 1 }),
            adapter_version: Type.Optional(AdapterVersionEnumSchema),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/:id/',
    describeRoute({
      operationId: 'Delete Credentials',
      description: 'Delete a set of credentials.',
      tags: ['Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/accounts/:account_id/projects/:project_id/credentials/:id/',
    describeRoute({
      operationId: 'Partial Update Credentials',
      description:
        'Partially update a set of credentials.\n\nFor adapter credentials (`type: "adapter"`), this endpoint returns `null` for `unencrypted_credential_details`. Call Get Credentials for the credential ID to view non-secret settings.',
      tags: ['Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CredentialsResponseEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CredentialsRequestRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({
            account_id: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            project_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            type: ConnectionTypeEnumSchema,
            state: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            threads: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            username: Type.String({ minLength: 1 }),
            default_schema: Type.String({ minLength: 1 }),
            target_name: Type.String({ minLength: 1 }),
            password: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
            adapter_version: Type.Optional(AdapterVersionEnumSchema),
          }),
          Type.Object({
            account_id: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            project_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            type: ConnectionTypeEnumSchema,
            state: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            threads: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            auth_type: RedshiftCredentialsAuthTypeEnumSchema,
            username: Type.Optional(Type.String({ minLength: 1, default: '' })),
            default_schema: Type.String({ minLength: 1 }),
            target_name: Type.String({ minLength: 1 }),
            password: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
            adapter_version: Type.Optional(AdapterVersionEnumSchema),
          }),
          Type.Object({
            account_id: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            project_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            type: ConnectionTypeEnumSchema,
            state: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            threads: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            auth_type: SnowflakeCredentialsAuthTypeEnumSchema,
            schema: Type.String({ minLength: 1 }),
            user: Type.Optional(Type.String({ minLength: 1 })),
            target_name: Type.String({ minLength: 1 }),
            role: Type.Optional(Type.String({ minLength: 1 })),
            database: Type.Optional(Type.String({ minLength: 1 })),
            warehouse: Type.Optional(Type.String({ minLength: 1 })),
            _refresh_token: Type.Optional(Type.String({ minLength: 1 })),
            password: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
            private_key: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
            private_key_passphrase: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
            adapter_version: Type.Optional(AdapterVersionEnumSchema),
          }),
          Type.Object({
            account_id: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            project_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            type: ConnectionTypeEnumSchema,
            state: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            threads: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            schema: Type.String({ minLength: 1 }),
            target_name: Type.String({ minLength: 1 }),
            _refresh_token: Type.Optional(Type.String({ minLength: 1 })),
            adapter_version: Type.Optional(AdapterVersionEnumSchema),
          }),
          Type.Object({
            account_id: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            project_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            type: ConnectionTypeEnumSchema,
            state: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            threads: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            adapter_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            credential_details: Type.Optional(EncryptedJSONValueRequestSchema),
            target_name: Type.String({ minLength: 1 }),
            adapter_version: Type.Optional(AdapterVersionEnumSchema),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/',
    describeRoute({
      operationId: 'Create Projects Environment Variable',
      tags: ['Environment Variables'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CustomEnvironmentVariableEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CustomEnvironmentVariableRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          name: Type.String({ minLength: 1 }),
          type: CustomEnvironmentVariableTypeEnumSchema,
          user_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          environment_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          job_definition_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          raw_value: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
          display_value: Type.Optional(Type.String({ minLength: 1 })),
          state: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/:id/',
    describeRoute({
      operationId: 'Update Projects Environment Variable',
      tags: ['Environment Variables'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CustomEnvironmentVariableEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CustomEnvironmentVariableRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          name: Type.String({ minLength: 1 }),
          type: CustomEnvironmentVariableTypeEnumSchema,
          user_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          environment_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          job_definition_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          raw_value: Type.Optional(Type.String({ minLength: 1, writeOnly: true })),
          display_value: Type.Optional(Type.String({ minLength: 1 })),
          state: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/:id/',
    describeRoute({
      operationId: 'Destroy Projects Environment Variable',
      tags: ['Environment Variables'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/bulk/',
    describeRoute({
      operationId: 'Update Projects Environment Variables Bulk',
      tags: ['Environment Variables'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BulkPutSuccessResponseEnvelopedSchema)),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BulkPutErrorResponseEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateEnvironmentVariablesBulkBodyRequestSchema)),
    validator('form', toStandardSchemaV1(UpdateEnvironmentVariablesBulkBodyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/bulk/',
    describeRoute({
      operationId: 'Create Projects Environment Variables Bulk',
      tags: ['Environment Variables'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CustomEnvironmentVariableBulkResponseListEnvelopedSchema),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(CustomEnvironmentVariableBulkResponseFailListEnvelopedSchema),
              ),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateEnvironmentVariablesBulkBodyRequestSchema)),
    validator('form', toStandardSchemaV1(CreateEnvironmentVariablesBulkBodyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/bulk/',
    describeRoute({
      operationId: 'Destroy Projects Environment Variables Bulk',
      tags: ['Environment Variables'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/environment/',
    describeRoute({
      operationId: 'Retrieve Projects Environment Variables Environment',
      tags: ['Environment Variables'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EnvVarEnvironmentResponseSchema)),
              examples: {
                EnvironmentVariablesByEnvironment: {
                  value: {
                    data: {
                      environments: ['project', 'production', 'staging', 'dev'],
                      variables: {
                        DBT_ENV_SECRET_1: {
                          project: { id: 1, value: '**********' },
                          production: { id: 2, value: '**********' },
                        },
                        DBT_ENV_CUSTOM_2: {
                          project: { id: 3, value: 'project_default' },
                          staging: { id: 4, value: 'staging_value' },
                          dev: { id: 5, value: 'dev_value' },
                        },
                      },
                    },
                    status: {
                      code: 200,
                      is_success: true,
                      user_message: 'Success!',
                      developer_message: '',
                    },
                    extra: {},
                  },
                  summary: 'Environment variables by environment',
                },
              },
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/job/',
    describeRoute({
      operationId: 'Retrieve Projects Environment Variables Job',
      tags: ['Environment Variables'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EnvVarJobResponseSchema)),
              examples: {
                JobEnvironmentVariables: {
                  value: {
                    data: {
                      DBT_ENV_SECRET_1: { project: { id: 1, value: '**********' } },
                      DBT_ENV_CUSTOM_2: {
                        project: { id: 2, value: 'project_default' },
                        environment: { id: 3, value: 'dev_override' },
                        job: { id: 4, value: 'job_override' },
                      },
                    },
                    status: {
                      code: 200,
                      is_success: true,
                      user_message: 'Success!',
                      developer_message: '',
                    },
                    extra: {},
                  },
                  summary: 'Job environment variables',
                },
              },
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_related: Type.Optional(Type.String()),
          job_definition_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/environment-variables/user/',
    describeRoute({
      operationId: 'Retrieve Projects Environment Variables User',
      tags: ['Environment Variables'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EnvVarUserResponseSchema)),
              examples: {
                UserEnvironmentVariables: {
                  value: {
                    data: {
                      DBT_ENV_SECRET_1: { project: { id: 1, value: '**********' } },
                      DBT_ENV_CUSTOM_2: {
                        project: { id: 2, value: 'project_default' },
                        environment: { id: 3, value: 'dev_override' },
                        user: { id: 4, value: 'user_override' },
                      },
                    },
                    status: {
                      code: 200,
                      is_success: true,
                      user_message: 'Success!',
                      developer_message: '',
                    },
                    extra: {},
                  },
                  summary: 'User environment variables',
                },
              },
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_related: Type.Optional(Type.String()),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/environments/',
    describeRoute({
      operationId: 'List Environments',
      description: 'List Environments',
      tags: ['Environments'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EnvironmentV3ListEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          credentials_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dbt_version: Type.Optional(Type.String()),
          dbt_version__in: Type.Optional(Type.Array(Type.String())),
          deployment_type: Type.Optional(
            Type.Union([Type.Literal('production'), Type.Literal('staging')]),
          ),
          deployment_type__in: Type.Optional(
            Type.Array(Type.Union([Type.Literal('production'), Type.Literal('staging')])),
          ),
          id__gt: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_related: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String()),
          name__icontains: Type.Optional(Type.String()),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(Type.String({ default: 'id' })),
          pk: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pk__in: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          project_id__in: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          state: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Union([Type.Literal('active'), Type.Literal('deleted'), Type.Literal('all')]),
              ],
              { default: 'active' },
            ),
          ),
          type: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/environments/',
    describeRoute({
      operationId: 'Create Environment',
      description: 'Create a new Environment',
      tags: ['Environments'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EnvironmentV3EnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EnvironmentV3RequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          credentials_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          connection_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          extended_attributes_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.String({ minLength: 1, description: 'The name of the environment' }),
          dbt_version: Type.String({
            minLength: 1,
            description: 'The default dbt Version to use for this environment',
          }),
          type: Type76eEnumSchema,
          use_custom_branch: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          custom_branch: Type.Optional(Type.String({ minLength: 1 })),
          supports_docs: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          deployment_type: Type.Optional(DeploymentTypeEnumSchema),
          enable_model_query_history: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          enable_dbt_state: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          enable_dbt_state_model_lock: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          state: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          primary_profile_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/environments/:id/',
    describeRoute({
      operationId: 'Retrieve Environment',
      description: 'Retrieve an Environment',
      tags: ['Environments'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EnvironmentV3EnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/environments/:id/',
    describeRoute({
      operationId: 'Update Environment',
      description:
        'Replace an Environment. This is a full replace operation — all fields must be provided. Any omitted fields will be reset to their default values (typically null). To avoid unintentionally clearing fields such as credentials_id or connection_id, first retrieve the environment with a GET request and include all current values in the update payload.',
      tags: ['Environments'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EnvironmentV3EnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EnvironmentV3RequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          credentials_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          connection_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          extended_attributes_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.String({ minLength: 1, description: 'The name of the environment' }),
          dbt_version: Type.String({
            minLength: 1,
            description: 'The default dbt Version to use for this environment',
          }),
          type: Type76eEnumSchema,
          use_custom_branch: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          custom_branch: Type.Optional(Type.String({ minLength: 1 })),
          supports_docs: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          deployment_type: Type.Optional(DeploymentTypeEnumSchema),
          enable_model_query_history: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          enable_dbt_state: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          enable_dbt_state_model_lock: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          state: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          primary_profile_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/environments/:id/',
    describeRoute({
      operationId: 'Destroy Environment',
      description: 'Delete an Environment',
      tags: ['Environments'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/extended-attributes/',
    describeRoute({
      operationId: 'Create Extended Attributes',
      description: 'Create a new Extended Attributes record.',
      tags: ['Extended Attributes'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ExtendedAttributesResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ExtendedAttributesCreateBodyRequestSchema)),
    validator('form', toStandardSchemaV1(ExtendedAttributesCreateBodyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/extended-attributes/:id/',
    describeRoute({
      operationId: 'Retrieve Extended Attributes',
      description: 'Retrieve an existing Extended Attributes record.',
      tags: ['Extended Attributes'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ExtendedAttributesResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/extended-attributes/:id/',
    describeRoute({
      operationId: 'Destroy Extended Attributes',
      description: 'Delete an existing Extended Attributes record.',
      tags: ['Extended Attributes'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/accounts/:account_id/projects/:project_id/extended-attributes/:id/',
    describeRoute({
      operationId: 'Update Extended Attributes',
      description: 'Update an existing Extended Attributes record.',
      tags: ['Extended Attributes'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ExtendedAttributesResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ExtendedAttributesUpdateBodyRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            extended_attributes: Type.Object(
              {},
              {
                description:
                  'The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form.',
              },
            ),
            state: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          {
            description:
              'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/',
    describeRoute({
      operationId: 'List Lineage Integrations',
      tags: ['Lineage Integrations'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListLineageIntegrationResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/',
    describeRoute({
      operationId: 'Create Lineage Integration',
      tags: ['Lineage Integrations'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DetailLineageIntegrationResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PostLineageIntegrationRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            name: LineageIntegrationTypeSchema,
            account_id: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            project_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            config: Type.Optional(LineageIntegrationConfigSchemaSchema),
          },
          {
            additionalProperties: false,
            description:
              'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/',
    describeRoute({
      operationId: 'Get Lineage Integration',
      tags: ['Lineage Integrations'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DetailLineageIntegrationResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/',
    describeRoute({
      operationId: 'Delete Lineage Integration',
      tags: ['Lineage Integrations'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/',
    describeRoute({
      operationId: 'Update Lineage Integration',
      tags: ['Lineage Integrations'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DetailLineageIntegrationResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchLineageIntegrationRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.Optional(LineageIntegrationTypeSchema),
            account_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            project_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            config: Type.Optional(OptionalLineageIntegrationConfigSchemaSchema),
          },
          {
            additionalProperties: false,
            description:
              'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/collections/',
    describeRoute({
      operationId: 'List collections from BI tool',
      tags: ['Lineage Integrations'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListLineageIntegrationCollectionResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Type.Optional(Type.String()),
          include_related: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/collections/:collection_id/',
    describeRoute({
      operationId: 'List collections from BI tool_2',
      tags: ['Lineage Integrations'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListLineageIntegrationCollectionResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          collection_id: Type.String(),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/integrations/lineage/:id/selections',
    describeRoute({
      operationId: 'Update Lineage Integration Selections',
      tags: ['Lineage Integrations'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(GetLineageIntegrationWatchSelectionResponseSchema),
              ),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PostLineageIntegrationWatchSelectionRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            to_add: Type.Optional(
              Type.Array(
                Type.Object({
                  identifier: Type.String(),
                  name: Type.String(),
                  type: WatchSelectionTypeSchema,
                  watching: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                }),
                { description: 'Collections to start watching' },
              ),
            ),
            to_remove: Type.Optional(
              Type.Array(Type.String(), {
                description: 'Identifiers of collections to stop watching',
              }),
            ),
          },
          {
            additionalProperties: false,
            description:
              'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/managed-repositories/',
    describeRoute({
      operationId: 'Create Managed Repository',
      description: 'Create a new dbt Cloud managed repository.',
      tags: ['Repositories'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RepositoryV3EnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateManagedRepositoryRequestRequestSchema)),
    validator('form', toStandardSchemaV1(CreateManagedRepositoryRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/managed-repositories/:repository_id/download/',
    describeRoute({
      operationId: 'Retrieve Projects Managed Repositories Download',
      description: 'Download a managed repository as a ZIP archive',
      tags: ['Projects Managed Repositories'],
      security: [{ BearerAuthentication: [] }],
      responses: { '200': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          repository_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/profiles/',
    describeRoute({
      operationId: 'List Profiles',
      description:
        'List profiles.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
      tags: ['Profiles'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProfileListResponseSchema)) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          connection_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_related: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          profile_ids: Type.Optional(Type.Any()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/profiles/',
    describeRoute({
      operationId: 'Create Profile',
      description:
        'Create a new profile.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
      tags: ['Profiles'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProfileDetailResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateProfileBodyRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            key: Type.String({
              description:
                'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
            }),
            connection_id: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            credentials_id: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            extended_attributes_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            account_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            project_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          {
            additionalProperties: false,
            description: 'A profile: a connection, credentials and optional extended attributes.',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/profiles/:id/',
    describeRoute({
      operationId: 'Retrieve Profile',
      description:
        'Retrieve a specific profile.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
      tags: ['Profiles'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProfileDetailResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/profiles/:id/',
    describeRoute({
      operationId: 'Delete Profile',
      description:
        'Delete an existing profile. The profile must not be assigned to any deployment environments in order to be deleted.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
      tags: ['Profiles'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/accounts/:account_id/projects/:project_id/profiles/:id/',
    describeRoute({
      operationId: 'Update Profile',
      description:
        'Update an existing profile.\n\nProfiles are the set of connection, credentials, and attributes used to connect to a data warehouse. They can be assigned to deployment environments to run jobs.',
      tags: ['Profiles'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProfileDetailResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateProfileBodyRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            key: Type.Optional(
              Type.String({
                description:
                  'Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores.',
              }),
            ),
            connection_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            credentials_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            extended_attributes_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            account_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            project_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          },
          { additionalProperties: false, description: 'New values for a profile.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/repositories/',
    describeRoute({
      operationId: 'List Repositories',
      description: 'List repositories for the given project',
      tags: ['Repositories'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RepositoryV3ListEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_related: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(Type.String({ default: 'id' })),
          pk: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          project_id__in: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          remote_url: Type.Optional(Type.String()),
          state: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Union([Type.Literal('active'), Type.Literal('deleted'), Type.Literal('all')]),
              ],
              { default: 'active' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/repositories/',
    describeRoute({
      operationId: 'Create Repository',
      description: 'Create a new repository for the given project',
      tags: ['Repositories'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RepositoryV3EnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RepositoryV3RequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          full_name: Type.Optional(
            Type.String({
              minLength: 1,
              description:
                "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
            }),
          ),
          remote_backend: Type.Optional(RemoteBackendEnumSchema),
          git_clone_strategy: Type.Optional(GitCloneStrategyEnumSchema),
          deploy_key_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          repository_credentials_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          github_installation_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          github_webhook_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          state: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          private_link_endpoint_id: Type.Optional(Type.String({ minLength: 1 })),
          git_provider_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/projects/:project_id/repositories/:id/',
    describeRoute({
      operationId: 'Retrieve Repository',
      description: 'Get a repository by ID',
      tags: ['Repositories'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RepositoryV3EnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/projects/:project_id/repositories/:id/',
    describeRoute({
      operationId: 'Update Repository',
      description: 'Update a repository',
      tags: ['Repositories'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RepositoryV3EnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RepositoryV3RequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          full_name: Type.Optional(
            Type.String({
              minLength: 1,
              description:
                "(Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'.",
            }),
          ),
          remote_backend: Type.Optional(RemoteBackendEnumSchema),
          git_clone_strategy: Type.Optional(GitCloneStrategyEnumSchema),
          deploy_key_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          repository_credentials_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          github_installation_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          github_webhook_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          state: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          private_link_endpoint_id: Type.Optional(Type.String({ minLength: 1 })),
          git_provider_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/projects/:project_id/repositories/:id/',
    describeRoute({
      operationId: 'Destroy Repository',
      description: 'Delete a repository',
      tags: ['Repositories'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim-config/',
    describeRoute({
      operationId: 'Retrieve SCIM configuration',
      description: 'Retrieve the SCIM configuration for the account',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DetailSCIMConfigResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/scim-config/',
    describeRoute({
      operationId: 'Create SCIM configuration',
      description: 'Create SCIM configuration for the account',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DetailSCIMConfigResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateSCIMConfigurationRequestRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            enabled: Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            manual_updates_allowed: Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            scim_controlled_license_type: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
          },
          {
            additionalProperties: false,
            description:
              'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim-config/tokens/',
    describeRoute({
      operationId: 'Retrieve SCIM tokens',
      description: 'Retrieve all SCIM tokens',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListSCIMTokenResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/scim-config/tokens/',
    describeRoute({
      operationId: 'Create SCIM token',
      description: 'Create a SCIM token',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DetailCreateSCIMTokenResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateSCIMTokenRequestRequestSchema)),
    validator('form', toStandardSchemaV1(CreateSCIMTokenRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim-config/tokens/:id/',
    describeRoute({
      operationId: 'Retrieve SCIM token',
      description: 'Retrieve the specified SCIM token',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DetailSCIMTokenResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/scim-config/tokens/:id/',
    describeRoute({
      operationId: 'Delete SCIM token',
      description: 'Delete the specified SCIM token',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/Groups',
    describeRoute({
      operationId: 'List SCIM Groups',
      description: 'List all groups via SCIM',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/scim+json': {
              schema: resolver(toStandardSchemaV1(ListGroupSCIMResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/scim/v2/Groups',
    describeRoute({
      operationId: 'Create SCIM Group',
      description: 'Create a group via SCIM',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/scim+json': {
              schema: resolver(toStandardSchemaV1(DetailGroupSCIMResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateOrReplaceGroupSCIMRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/Groups/:group_id',
    describeRoute({
      operationId: 'Get SCIM Group',
      description: 'Get a group via SCIM',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/scim+json': {
              schema: resolver(toStandardSchemaV1(DetailGroupSCIMResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          group_id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/accounts/:account_id/scim/v2/Groups/:group_id',
    describeRoute({
      operationId: 'Update SCIM Group',
      description: 'Update a group via SCIM using PUT',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/scim+json': {
              schema: resolver(toStandardSchemaV1(DetailGroupSCIMResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          group_id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateOrReplaceGroupSCIMRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/scim/v2/Groups/:group_id',
    describeRoute({
      operationId: 'Delete SCIM Group',
      description: 'Delete a group via SCIM',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          group_id: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/accounts/:account_id/scim/v2/Groups/:group_id',
    describeRoute({
      operationId: 'Patch SCIM Group',
      description: 'Update a group via SCIM using PATCH',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/scim+json': {
              schema: resolver(toStandardSchemaV1(DetailGroupSCIMResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          group_id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchGroupSCIMRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/ResourceTypes',
    describeRoute({
      operationId: 'Get SCIM Resource Types',
      description: 'Get Supported SCIM Resource Types',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/scim+json': {
              schema: resolver(toStandardSchemaV1(DetailSCIMListResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/ResourceTypes/:resource_type',
    describeRoute({
      operationId: 'Get SCIM Resource Type Details',
      description: 'Get Supported SCIM Resource Type Details',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/scim+json': {
              schema: resolver(toStandardSchemaV1(DetailSCIMResourceTypeResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          resource_type: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/Schemas',
    describeRoute({
      operationId: 'Get SCIM Schemas',
      description: 'Get Supported SCIM Schemas',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/scim+json': {
              schema: resolver(toStandardSchemaV1(DetailSCIMListResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/Schemas/:schema_uri',
    describeRoute({
      operationId: 'Get SCIM Schema Details',
      description: 'Get Supported SCIM Schema Details',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/scim+json': {
              schema: resolver(toStandardSchemaV1(DetailSCIMResourceTypeResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          schema_uri: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/ServiceProviderConfig',
    describeRoute({
      operationId: 'Retrieve Scim V2 Serviceproviderconfig',
      description: 'Get the SCIM Service Provider Config',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: { '200': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/Users',
    describeRoute({
      operationId: 'List SCIM Users',
      description: 'List all users via SCIM',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/scim+json': {
              schema: resolver(toStandardSchemaV1(ListUserSCIMResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/scim/v2/Users',
    describeRoute({
      operationId: 'Create SCIM User',
      description: 'Create a user via SCIM',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/scim+json': {
              schema: resolver(toStandardSchemaV1(DetailUserSCIMResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateUserSCIMRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/scim/v2/Users/:user_id',
    describeRoute({
      operationId: 'Get SCIM User',
      description: 'Get a user via SCIM',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/scim+json': {
              schema: resolver(toStandardSchemaV1(DetailUserSCIMResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/accounts/:account_id/scim/v2/Users/:user_id',
    describeRoute({
      operationId: 'Replace SCIM User',
      description: 'Replace a user via SCIM using PUT',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/scim+json': {
              schema: resolver(toStandardSchemaV1(DetailUserSCIMResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ReplaceUserSCIMRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/scim/v2/Users/:user_id',
    describeRoute({
      operationId: 'Delete SCIM User',
      description:
        'Delete a user via SCIM. This endpoint will remove the users license from the account.',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/accounts/:account_id/scim/v2/Users/:user_id',
    describeRoute({
      operationId: 'Update SCIM User',
      description: 'Update a user attribute(s) via SCIM',
      tags: ['SCIM Endpoints'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/scim+json': {
              schema: resolver(toStandardSchemaV1(DetailUserSCIMResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateUserSCIMRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/semantic-layer-credentials/',
    describeRoute({
      operationId: 'List Semantic Layer Credentials',
      tags: ['Semantic Layer Credentials'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SemanticLayerCredentialsListEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_related: Type.Optional(Type.String()),
          order_by: Type.Optional(Type.String({ default: 'id' })),
          pk: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          project_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          state: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Union([Type.Literal('active'), Type.Literal('deleted'), Type.Literal('all')]),
              ],
              { default: 'active' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/service-tokens/',
    describeRoute({
      operationId: 'List Service Tokens',
      description:
        "Lists the tokens the caller can see. With `service_principal_id`, that principal's tokens, or\nnone if the caller can't see it. Without it, a caller who can read service tokens gets the\naccount's tokens as before; anyone else gets the tokens of every principal they can see.",
      tags: ['Service Tokens'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListServiceTokenResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_related: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/service-tokens/',
    describeRoute({
      operationId: 'Create Service Token',
      description: 'This endpoint is used to generate a new service token for the account.',
      tags: ['Service Tokens'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DetailCreateServiceTokenResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateServiceTokenRequestRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.String({ description: 'The name of the service token' }),
            permission_grants: Type.Optional(
              Type.Array(
                Type.Object({
                  permission_set: PredefinedPermissionSetSchema,
                  project_id: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  writable_environment_categories: Type.Optional(
                    Type.Array(Type.String(), {
                      description:
                        'Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI.',
                    }),
                  ),
                }),
                { description: 'Permissions to assign to the service token' },
              ),
            ),
            expires_at: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'When the token stops authenticating. Omit for no expiry. Must be in the future, no more than 365 days out, with a timezone offset.',
              }),
            ),
            service_principal_id: Type.Optional(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            metadata_only: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            webhooks_only: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
          },
          {
            description:
              'Base class for all request payloads.\nIt is expected that each endpoint extends this class to define its own payload format',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/service-tokens/:id/',
    describeRoute({
      operationId: 'Retrieve Service Token',
      tags: ['Service Tokens'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DetailServiceTokenResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/accounts/:account_id/service-tokens/:id/',
    describeRoute({
      operationId: 'Update Service Token',
      tags: ['Service Tokens'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DetailServiceTokenResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateServiceTokenRequestRequestSchema)),
    validator('form', toStandardSchemaV1(UpdateServiceTokenRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/service-tokens/:id/',
    describeRoute({
      operationId: 'Destroy Service Token',
      tags: ['Service Tokens'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/service-tokens/:service_token_id/permissions/',
    describeRoute({
      operationId: 'Retrieve Service Tokens Permission',
      description: 'List permissions of a given ServiceToken for an account.',
      tags: ['Service Tokens'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceTokenPermissionListEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          service_token_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/users/',
    describeRoute({
      operationId: 'List Users',
      description: 'List users for a given account.',
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserListEnvelopedSchema)) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          group_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_related: Type.Optional(Type.String()),
          license_type: Type.Optional(
            Type.Union([
              Type.Literal('analyst'),
              Type.Literal('developer'),
              Type.Literal('it'),
              Type.Literal('read_only'),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          omit_permissions: Type.Optional(Type.Union([Type.Literal('0'), Type.Literal('1')])),
          order_by: Type.Optional(
            Type.Union([
              Type.Literal('-created_at'),
              Type.Literal('-date_joined'),
              Type.Literal('-email'),
              Type.Literal('-email_verified'),
              Type.Literal('-first_name'),
              Type.Literal('-id'),
              Type.Literal('-last_login'),
              Type.Literal('-last_name'),
              Type.Literal('-license_type'),
              Type.Literal('-pk'),
              Type.Literal('-scim_managed'),
              Type.Literal('-updated_at'),
              Type.Literal('-username'),
              Type.Literal('created_at'),
              Type.Literal('date_joined'),
              Type.Literal('email'),
              Type.Literal('email_verified'),
              Type.Literal('first_name'),
              Type.Literal('id'),
              Type.Literal('last_login'),
              Type.Literal('last_name'),
              Type.Literal('license_type'),
              Type.Literal('pk'),
              Type.Literal('scim_managed'),
              Type.Literal('updated_at'),
              Type.Literal('username'),
            ]),
          ),
          pk: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pk__in: Type.Optional(Type.String()),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/users/:id/',
    describeRoute({
      operationId: 'Retrieve User',
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DetailAccountUserResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/users/:user_id/account-apikeys/',
    describeRoute({
      operationId: 'List Account Scoped PATs',
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceTokenListEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/users/:user_id/account-apikeys/',
    describeRoute({
      operationId: 'Create Account Scoped PAT',
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DetailCreateAccountScopedPATResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateAccountScopedPATBodyRequestSchema)),
    validator('form', toStandardSchemaV1(CreateAccountScopedPATBodyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/users/:user_id/account-apikeys/:id/',
    describeRoute({
      operationId: 'Get Account Scoped PAT',
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccountScopedPATResponseEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/users/:user_id/account-apikeys/:id/',
    describeRoute({
      operationId: 'Rotate Account Scoped PAT',
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DetailCreateAccountScopedPATResponseSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountScopedPATRotateRequestRequestSchema)),
    validator('form', toStandardSchemaV1(AccountScopedPATRotateRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/users/:user_id/account-apikeys/:id/',
    describeRoute({
      operationId: 'Delete Account Scoped PAT',
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/event/:event_id',
    describeRoute({
      operationId: 'Retrieve Webhooks Event',
      description:
        'Get a specific event given an event_id.\nThis endpoint is deprecated and should not be called anymore.',
      tags: ['Webhooks'],
      security: [{ BearerAuthentication: [] }],
      deprecated: true,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EventResponseEnvelopeSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NotFoundSchema)) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          event_id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/event/:event_id/receipts',
    describeRoute({
      operationId: 'List Webhooks Event Receipts',
      description:
        'Get all receipts for a given event id.\nThis endpoint is deprecated and should not be called anymore.',
      tags: ['Webhooks'],
      security: [{ BearerAuthentication: [] }],
      deprecated: true,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListWebhooksReceiptsResponseEnvelopeSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NotFoundSchema)) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          event_id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/receipt/:receipt_id',
    describeRoute({
      operationId: 'Retrieve Webhooks Receipt',
      description:
        'Get a specific receipt given its id.\nThis endpoint is deprecated and should not be called anymore.',
      tags: ['Webhooks'],
      security: [{ BearerAuthentication: [] }],
      deprecated: true,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetWebhooksReceiptResponseEnvelopeSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NotFoundSchema)) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          receipt_id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id',
    describeRoute({
      operationId: 'Retrieve Webhooks Subscription',
      description: 'Get a specific subscription with a subscription id',
      tags: ['Webhooks'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionResponseEnvelopeSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NotFoundSchema)) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          subscription_id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id',
    describeRoute({
      operationId: 'Update Webhooks Subscription',
      description: 'Edit a subscription given a subscription id',
      tags: ['Webhooks'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateSubscriptionResponseEnvelopeSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NotFoundSchema)) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          subscription_id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SubscriptionRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String({ minLength: 1 })),
          name: Type.String({ minLength: 1, description: 'Webhook name' }),
          description: Type.Optional(
            Type.String({ minLength: 1, description: 'Webhook description' }),
          ),
          event_types: Type.Array(Type.Any(), {
            description: 'Event types that trigger this webhook. Must not be empty.',
          }),
          job_ids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              {
                description:
                  'Job IDs that trigger this webhook. Leave empty to trigger for all jobs.',
              },
            ),
          ),
          client_url: Type.String({ minLength: 1, description: 'Endpoint where events are sent' }),
          active: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          http_status_code: Type.Optional(
            Type.String({
              minLength: 1,
              description:
                'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
            }),
          ),
          dispatched_at: Type.Optional(
            Type.String({
              minLength: 1,
              description: 'Timestamp of when the webhook was last dispatched.',
            }),
          ),
          deactivate_reason: Type.Optional(
            Type.String({ minLength: 1, description: 'Reason for deactivation' }),
          ),
          account_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          account_identifier: Type.Optional(Type.String({ minLength: 1 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id',
    describeRoute({
      operationId: 'Destroy Webhooks Subscription',
      description: 'Delete a specific subscription',
      tags: ['Webhooks'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteSubscriptionResponseEnvelopeSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NotFoundSchema)) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          subscription_id: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id/event/:event_id/receipt',
    describeRoute({
      operationId: 'List Webhooks Subscription Event Receipt',
      description: 'Get the receipt for a given subscription id and event id.',
      tags: ['Webhooks'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListWebhooksReceiptsResponseEnvelopeSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NotFoundSchema)) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          event_id: Type.String(),
          subscription_id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id/events',
    describeRoute({
      operationId: 'List Webhooks Events',
      description: 'Get all events for a specific subscription',
      tags: ['Webhooks'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedWebhooksEventsSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NotFoundSchema)) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          subscription_id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscription/:subscription_id/test',
    describeRoute({
      operationId: 'Test Webhooks Subscription',
      description: 'Test the client endpoint for a given subscription',
      tags: ['Webhooks'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TestSubscriptionResponseEnvelopeSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NotFoundSchema)) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          subscription_id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/accounts/:account_id/webhooks/subscriptions',
    describeRoute({
      operationId: 'List Webhooks Subscriptions',
      description: 'Given an account id list all webhook subscriptions',
      tags: ['Webhooks'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedWebhooksSubscriptionsSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_related: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/accounts/:account_id/webhooks/subscriptions',
    describeRoute({
      operationId: 'Create Webhooks Subscription',
      description: 'Create a new webhook subscription',
      tags: ['Webhooks'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateSubscriptionResponseEnvelopeSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(NotFoundSchema)) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SubscriptionRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String({ minLength: 1 })),
          name: Type.String({ minLength: 1, description: 'Webhook name' }),
          description: Type.Optional(
            Type.String({ minLength: 1, description: 'Webhook description' }),
          ),
          event_types: Type.Array(Type.Any(), {
            description: 'Event types that trigger this webhook. Must not be empty.',
          }),
          job_ids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              {
                description:
                  'Job IDs that trigger this webhook. Leave empty to trigger for all jobs.',
              },
            ),
          ),
          client_url: Type.String({ minLength: 1, description: 'Endpoint where events are sent' }),
          active: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          http_status_code: Type.Optional(
            Type.String({
              minLength: 1,
              description:
                'The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched.',
            }),
          ),
          dispatched_at: Type.Optional(
            Type.String({
              minLength: 1,
              description: 'Timestamp of when the webhook was last dispatched.',
            }),
          ),
          deactivate_reason: Type.Optional(
            Type.String({ minLength: 1, description: 'Reason for deactivation' }),
          ),
          account_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          account_identifier: Type.Optional(Type.String({ minLength: 1 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/adapter-schema/',
    describeRoute({
      operationId: 'Retrieve Adapter Schema',
      description:
        '"\n        Fetch the schema for a given adapter. The schema will include details on available fields for connections and credentials.\n\n        Notes:\n        - salesforce_v0 is currently in beta and not available to all users.\n        ',
      tags: ['Adapter Schema'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AdapterSchemaResponseEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          adapter_version: Type.Union([
            Type.Literal('apache_spark_v0'),
            Type.Literal('athena_v0'),
            Type.Literal('bigquery_v0'),
            Type.Literal('bigquery_v1'),
            Type.Literal('clickhouse_v0'),
            Type.Literal('databricks_spark_v0'),
            Type.Literal('databricks_v0'),
            Type.Literal('fabric_v0'),
            Type.Literal('postgres_v0'),
            Type.Literal('redshift_v0'),
            Type.Literal('salesforce_v0'),
            Type.Literal('snowflake_v0'),
            Type.Literal('synapse_v0'),
            Type.Literal('teradata_v0'),
            Type.Literal('trino_v0'),
          ]),
          include_related: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/users/:user_id/credentials/',
    describeRoute({
      operationId: 'List User Credentials',
      description:
        "List the development credentials associated with a given user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserCredentialsListEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/users/:user_id/credentials/',
    describeRoute({
      operationId: 'Create User Credentials',
      description:
        "Associate a set of development credentials with a given user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserCredentialsEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserCredentialsRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          credentials_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          state: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/users/:user_id/credentials/:id/',
    describeRoute({
      operationId: 'Get User Credentials',
      description:
        "Get a development credentials association for a given user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserCredentialsListEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include_related: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/users/:user_id/credentials/:id/',
    describeRoute({
      operationId: 'Update User Credentials',
      description:
        "Update which development credentials are associated with a specific user. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserCredentialsEnvelopedSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserCredentialsRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          project_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          credentials_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          state: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/users/:user_id/credentials/:id/',
    describeRoute({
      operationId: 'Delete User Credentials',
      description:
        "Delete a development credentials / user association. Authentication: Requires a personal access token (PAT) for the user specified by `user_id`. The authenticated user must match `user_id`. Service tokens are not supported, including Account Admin service tokens. An admin cannot use their PAT to manage another user's credentials.",
      tags: ['Users'],
      security: [{ BearerAuthentication: [] }],
      responses: { '204': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
